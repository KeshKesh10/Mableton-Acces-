import assert from "node:assert/strict";
import { mock, test } from "node:test";
import handler from "./ask.ts";
import type { ApiRequest, ApiResponse } from "./types.ts";

interface CapturedResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

let clientIndex = 0;

async function callEndpoint(
  body: unknown,
  options: {
    method?: string;
    contentType?: string;
    contentLength?: string;
  } = {},
): Promise<CapturedResponse> {
  const result: CapturedResponse = {
    statusCode: 200,
    headers: {},
    body: undefined,
  };
  const request = {
    method: options.method ?? "POST",
    body,
    headers: {
      "content-type": options.contentType ?? "application/json",
      "content-length": options.contentLength,
      "x-forwarded-for": `test-client-${++clientIndex}`,
    },
  };
  const response = {
    setHeader(name: string, value: string) {
      result.headers[name.toLowerCase()] = value;
      return this;
    },
    status(statusCode: number) {
      result.statusCode = statusCode;
      return this;
    },
    json(value: unknown) {
      result.body = value;
      return this;
    },
  };

  await handler(
    request as unknown as ApiRequest,
    response as unknown as ApiResponse,
  );
  return result;
}

test("rejects unsupported methods and non-JSON requests", async () => {
  assert.equal((await callEndpoint({}, { method: "GET" })).statusCode, 405);
  assert.equal(
    (await callEndpoint({}, { contentType: "text/plain" })).statusCode,
    415,
  );
});

test("rejects oversized and invalid request inputs", async () => {
  assert.equal(
    (await callEndpoint({}, { contentLength: "32769" })).statusCode,
    413,
  );
  assert.equal(
    (await callEndpoint({ question: "x".repeat(501), language: "en" }))
      .statusCode,
    400,
  );
  assert.equal(
    (await callEndpoint({ question: "Hello", language: "zh" })).statusCode,
    400,
  );
});

test("rejects malformed or oversized conversation history", async () => {
  for (const history of [
    "not-an-array", [{}], [{ question: "Hello", answer: 42 }],
    [{ question: "x".repeat(501), answer: "Answer" }],
    [{ question: "Hello", answer: "x".repeat(1501) }],
    Array(5).fill({ question: "Hello", answer: "Answer" }),
  ]) {
    assert.equal((await callEndpoint({ question: "What next?", language: "en", history })).statusCode, 400);
  }
});
test("reports a missing Gemini key without exposing internal details", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    const result = await callEndpoint({
      question: "Where can I find zoning information?",
      language: "en",
    });
    assert.equal(result.statusCode, 503);
    assert.deepEqual(result.body, { error: "assistant_unavailable" });
  } finally {
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("returns unsupported when the AI cannot identify relevant government pages", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  const provider = mock.method(globalThis, "fetch", async () => new Response(
    JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"urls":[]}' }] } }] }),
    { headers: { "Content-Type": "application/json" } },
  ));
  try {
    const result = await callEndpoint({
      question: "Write a fantasy story",
      language: "en",
    });
    assert.equal(result.statusCode, 200);
    assert.deepEqual(result.body, {
      answer:
        "I can't verify that from the available public records. Please check the official sources directly.",
      sources: [],
      status: "unsupported",
    });
    assert.equal(provider.mock.callCount(), 1);
  } finally {
    provider.mock.restore();
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("reports provider timeouts explicitly without exposing provider details", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  const provider = mock.method(globalThis, "fetch", async () => {
    throw new DOMException("Provider request timed out", "TimeoutError");
  });
  try {
    const result = await callEndpoint({
      question: "Where can I find meeting records?",
      language: "en",
    });
    assert.equal(result.statusCode, 504);
    assert.deepEqual(result.body, { error: "assistant_timeout" });
    assert.equal(provider.mock.callCount(), 1);
  } finally {
    provider.mock.restore();
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("limits repeated requests from the same client", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  const clientIp = `rate-limit-client-${++clientIndex}`;
  const call = () => {
    const result: CapturedResponse = {
      statusCode: 200,
      headers: {},
      body: undefined,
    };
    const request = {
      method: "POST",
      body: {
        question: "There is an emergency",
        language: "en",
      },
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": clientIp,
      },
    };
    const response = {
      setHeader(name: string, value: string) {
        result.headers[name.toLowerCase()] = value;
        return this;
      },
      status(statusCode: number) {
        result.statusCode = statusCode;
        return this;
      },
      json(value: unknown) {
        result.body = value;
        return this;
      },
    };
    return handler(
      request as unknown as ApiRequest,
      response as unknown as ApiResponse,
    ).then(() => result);
  };

  try {
    for (let count = 0; count < 8; count += 1) {
      assert.equal((await call()).statusCode, 200);
    }
    const limited = await call();
    assert.equal(limited.statusCode, 429);
    assert.equal(limited.headers["retry-after"], "60");
  } finally {
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});
