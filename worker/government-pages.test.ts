import assert from "node:assert/strict";
import { mock, test } from "node:test";
import dns from "node:dns/promises";
import { readWorkerGovernmentPage } from "./government-pages.ts";

const html = "<html><title>City Services</title><main>Contact the City Clerk for public records and meeting information.</main></html>";

test("Worker page reader validates DNS, redirects and bounded HTML responses", async () => {
  const dns4 = mock.method(dns, "resolve4", async () => ["8.8.8.8"]);
  const dns6 = mock.method(dns, "resolve6", async () => ["2606:4700:4700::1111"]);
  const fetchMock = mock.method(globalThis, "fetch", async () =>
    new Response(html, { headers: { "Content-Type": "text/html" } }));
  try {
    const page = await readWorkerGovernmentPage("https://www.mableton.gov/");
    assert.equal(page.title, "City Services");
    assert.match(page.text, /City Clerk/);
    assert.equal(fetchMock.mock.calls[0].arguments[1]?.redirect, "manual");
    await assert.rejects(readWorkerGovernmentPage("https://evil.test/"), /unsafe_government_url/);
    dns4.mock.mockImplementation(async () => ["127.0.0.1"]);
    await assert.rejects(readWorkerGovernmentPage("https://www.mableton.gov/"), /non_public_government_address/);
    dns4.mock.mockImplementation(async () => ["8.8.8.8"]);
    fetchMock.mock.mockImplementation(async () => new Response(null, {
      status: 302, headers: { Location: "https://evil.test/" },
    }));
    await assert.rejects(readWorkerGovernmentPage("https://www.mableton.gov/"), /unsafe_government_url/);
    fetchMock.mock.mockImplementation(async () => new Response(null, {
      status: 302, headers: { Location: "/loop" },
    }));
    await assert.rejects(readWorkerGovernmentPage("https://www.mableton.gov/"), /unsafe_government_url/);
    fetchMock.mock.mockImplementation(async () => new Response("x".repeat(1_048_577), {
      headers: { "Content-Type": "text/html" },
    }));
    await assert.rejects(readWorkerGovernmentPage("https://www.mableton.gov/"), /body_too_large/);
    fetchMock.mock.mockImplementation(async () => new Response("PDF", {
      headers: { "Content-Type": "application/pdf" },
    }));
    await assert.rejects(readWorkerGovernmentPage("https://www.mableton.gov/"), /government_page_unavailable/);
  } finally {
    fetchMock.mock.restore();
    dns4.mock.restore();
    dns6.mock.restore();
  }
});
