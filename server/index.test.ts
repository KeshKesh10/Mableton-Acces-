import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createAppServer } from "./index.ts";

test("production server serves public assets and shared API without exposing source or environment", async () => {
  const root = await mkdtemp(join(tmpdir(), "mableton-server-"));
  await mkdir(join(root, "assets"));
  await writeFile(join(root, "index.html"), "<!doctype html><title>Mableton Access</title>");
  await writeFile(join(root, "assets", "app-123.js"), "console.log('public');");
  await writeFile(join(root, ".env.local"), "PRIVATE_TEST_VALUE=must-not-be-served");
  const server = createAppServer(root);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const url = `http://127.0.0.1:${address.port}`;
  const previous = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    const home = await fetch(url);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Mableton Access/);
    assert.equal(home.headers.get("cache-control"), "no-cache");
    const asset = await fetch(`${url}/assets/app-123.js`);
    assert.equal(asset.status, 200);
    assert.equal(asset.headers.get("x-content-type-options"), "nosniff");
    assert.match(asset.headers.get("cache-control") ?? "", /immutable/);
    assert.match(asset.headers.get("content-type") ?? "", /javascript/);
    const head = await fetch(url, { method: "HEAD" });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");
    const health = await fetch(`${url}/healthz`);
    assert.deepEqual(await health.json(), { status: "ok" });
    for (const path of ["/.env.local", "/src/App.tsx", "/api/missing", "/../package.json", "/missing.js"]) {
      assert.equal((await fetch(`${url}${path}`)).status, 404, path);
    }
    assert.equal((await fetch(url, { method: "POST" })).status, 405);
    assert.equal((await fetch(`${url}/api/ask`)).status, 405);
    const missingKey = await fetch(`${url}/api/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: "Help with city records", language: "en" }),
    });
    assert.equal(missingKey.status, 503);
    assert.deepEqual(await missingKey.json(), { error: "assistant_unavailable" });
    process.env.GEMINI_API_KEY = "test-key-not-used";
    for (let index = 0; index < 9; index++) {
      const response = await fetch(`${url}/api/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Forwarded-For": `192.0.2.${index + 1}` },
        body: JSON.stringify({ question: "There is an emergency", language: "en" }),
      });
      assert.equal(response.status, index < 8 ? 200 : 429);
    }
  } finally {
    if (previous === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previous;
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await rm(root, { recursive: true });
  }
});
