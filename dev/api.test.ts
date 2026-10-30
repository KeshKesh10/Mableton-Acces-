import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { test } from "node:test";
import { handleAsk } from "../api/http.ts";

test("the local HTTP bridge serves the real assistant handler and validates requests", async () => {
  const server = createServer((request, response) => {
    void handleAsk(request, response);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const url = `http://127.0.0.1:${address.port}/api/ask`;
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-key-not-used";
  try {
    const invalidMethod = await fetch(url);
    assert.equal(invalidMethod.status, 405);
    assert.equal(invalidMethod.headers.get("allow"), "POST");
    const invalidType = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "{invalid",
    });
    assert.equal(invalidType.status, 415);
    const invalidJson = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{invalid",
    });
    assert.equal(invalidJson.status, 400);
    assert.equal(invalidJson.headers.get("cache-control"), "no-store");
    const tooLarge = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "x".repeat(32769),
    });
    assert.equal(tooLarge.status, 413);
    const unsupported = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: "There is an emergency",
        language: "en",
      }),
    });
    assert.equal(unsupported.status, 200);
    assert.match(unsupported.headers.get("content-type") ?? "", /application\/json/);
    assert.equal(unsupported.headers.get("cache-control"), "no-store");
    assert.deepEqual(await unsupported.json(), {
      answer:
        "I cannot provide emergency dispatch. For an immediate emergency, call 911.",
      sources: [],
      status: "unsupported",
    });
    delete process.env.GEMINI_API_KEY;
    const missingKey = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: "What does the City Clerk help residents with?",
        language: "en",
      }),
    });
    assert.equal(missingKey.status, 503);
    assert.deepEqual(await missingKey.json(), { error: "assistant_unavailable" });
  } finally {
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
});
