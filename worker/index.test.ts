import assert from "node:assert/strict";
import { mock, test } from "node:test";
import dns from "node:dns/promises";
import worker, { handleWorkerAsk } from "./index.ts";

let client = 0;
function request(body: string, headers: Record<string, string> = {}): Request {
  return new Request("https://mableton-access.example/api/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CF-Connecting-IP": `worker-test-${++client}`,
      ...headers,
    },
    body,
  });
}

test("Worker API preserves method, content type, JSON and size validation", async () => {
  const invalidMethod = await handleWorkerAsk(new Request("https://example.test/api/ask"));
  assert.equal(invalidMethod.status, 405);
  assert.equal(invalidMethod.headers.get("allow"), "POST");
  assert.equal((await handleWorkerAsk(request("{}", { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await handleWorkerAsk(request("{invalid"))).status, 400);
  assert.equal((await handleWorkerAsk(request("x".repeat(32769)))).status, 413);
  assert.equal((await handleWorkerAsk(request("{}", { "Content-Length": "32769" }))).status, 413);
  assert.equal((await handleWorkerAsk(request(JSON.stringify({ question: "Hello", language: "zh" })))).status, 400);
});

test("Worker reports missing configuration and serves a real JSON answer", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  Reflect.deleteProperty(process.env, "GEMINI_API_KEY");
  try {
    const missing = await handleWorkerAsk(request(JSON.stringify({ question: "City Clerk", language: "en" })));
    assert.equal(missing.status, 503);
    assert.deepEqual(await missing.json(), { error: "assistant_unavailable" });
    process.env.GEMINI_API_KEY = "test-key-not-used";
    const answer = await handleWorkerAsk(request(JSON.stringify({ question: "There is an emergency", language: "en" })));
    assert.equal(answer.status, 200);
    assert.equal(answer.headers.get("cache-control"), "no-store");
    assert.deepEqual(await answer.json(), {
      answer: "I cannot provide emergency dispatch. For an immediate emergency, call 911.",
      sources: [],
      status: "unsupported",
    });
  } finally {
    if (previousKey === undefined) Reflect.deleteProperty(process.env, "GEMINI_API_KEY");
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("Worker rate limiting ignores spoofed forwarding headers", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  try {
    for (let index = 0; index < 9; index++) {
      const answer = await handleWorkerAsk(request(JSON.stringify({ question: "911", language: "en" }), {
        "CF-Connecting-IP": "rate-limit-worker-client",
        "X-Forwarded-For": `spoofed-${index}`,
      }));
      assert.equal(answer.status, index < 8 ? 200 : 429);
      if (index === 8) assert.equal(answer.headers.get("retry-after"), "60");
    }
  } finally {
    if (previousKey === undefined) Reflect.deleteProperty(process.env, "GEMINI_API_KEY");
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("Worker sends a normal question through page reading and grounded Gemini synthesis", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  const dns4 = mock.method(dns, "resolve4", async () => ["8.8.8.8"]);
  const dns6 = mock.method(dns, "resolve6", async () => ["2606:4700:4700::1111"]);
  let modelCalls = 0;
  let pageReads = 0;
  const fetchMock = mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const url = input instanceof Request ? input.url : input.toString();
    if (new URL(url).hostname === "www.mableton.gov") {
      pageReads++;
      return new Response("<html><title>City Clerk</title><main>The City Clerk provides access to public records and meeting information.</main></html>", {
        headers: { "Content-Type": "text/html" },
      });
    }
    const value = modelCalls++ === 0 ? { urls: ["https://www.mableton.gov/"] } : {
      sufficient: true,
      answer: "The City Clerk provides public records and meeting information.",
      sourceIds: ["page:0"],
      followUpUrls: [],
    };
    return Response.json({
      candidates: [{ content: { role: "model", parts: [{ text: JSON.stringify(value) }] } }],
    });
  });
  try {
    const response = await handleWorkerAsk(request(JSON.stringify({
      question: "How can I find public records?", language: "en",
    })));
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.partialDeepStrictEqual(result, {
      status: "answered",
      sources: [{ url: "https://www.mableton.gov/" }],
    });
    assert.equal(pageReads, 1);
    assert.equal(modelCalls, 2);
  } finally {
    fetchMock.mock.restore();
    dns4.mock.restore();
    dns6.mock.restore();
    if (previousKey === undefined) Reflect.deleteProperty(process.env, "GEMINI_API_KEY");
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("Worker routes unknown APIs to JSON errors and non-API requests to assets", async () => {
  const assetFetch = mock.fn(async () => new Response("frontend"));
  const env = { ASSETS: {
    fetch: assetFetch,
    connect() { throw new Error("Asset sockets are not used by this test."); },
  } };
  const unknown = await worker.fetch(new Request("https://example.test/api/missing"), env);
  assert.equal(unknown.status, 404);
  assert.deepEqual(await unknown.json(), { error: "not_found" });
  const home = await worker.fetch(new Request("https://example.test/"), env);
  assert.equal(await home.text(), "frontend");
  assert.equal(assetFetch.mock.callCount(), 1);
});
