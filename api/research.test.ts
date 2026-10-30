import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { researchAnswer, ResearchError, validateResearchPlan } from "./research.ts";
import { extractGovernmentPage, isPublicAddress, type GovernmentPage } from "./government-pages.ts";
import { isOfficialSourceUrl } from "../src/lib/official-sources.ts";
import { assistantTranslations } from "../src/translations/translations.ts";

test("government-page planning rejects unsafe or unrelated hosts", () => {
  for (const url of [
    "http://www.irs.gov/filing", "https://irs.gov.evil.test/", "https://evilgov/",
    "https://127.0.0.1/", "https://user:password@irs.gov/", "https://irs.gov:8080/",
    "javascript:alert(1)", "https://example.com/", "https://other.portal.civicclerk.com/",
  ]) {
    assert.equal(isOfficialSourceUrl(url), false, url);
    assert.equal(validateResearchPlan({ urls: [url] }), null);
  }
  assert.deepEqual(validateResearchPlan({ urls: [
    "https://www.irs.gov/filing#options", "https://www.irs.gov/filing",
    "https://dor.georgia.gov/", "https://www.cobbtax.gov/",
  ] }), [
    "https://www.irs.gov/filing", "https://dor.georgia.gov/", "https://www.cobbtax.gov/",
  ]);
  assert.equal(validateResearchPlan({ urls: [1] }), null);
  assert.equal(validateResearchPlan({ urls: Array(5).fill("https://www.irs.gov/") }), null);
  assert.equal(validateResearchPlan({}), null);
  assert.deepEqual(validateResearchPlan({ urls: [] }), []);
});

test("page reading rejects private network addresses including IPv6 mapped addresses", () => {
  for (const address of ["127.0.0.1", "10.1.1.1", "172.16.0.1", "192.168.1.1",
    "169.254.169.254", "100.64.0.1", "::1", "::ffff:127.0.0.1", "fc00::1", "fe80::1", "2001:db8::1",
    "2001:0db8::1", "2002:7f00:1::1"]) {
    assert.equal(isPublicAddress(address), false, address);
  }
  for (const address of ["8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"]) {
    assert.equal(isPublicAddress(address), true, address);
  }
});

test("HTML reading extracts actual content and navigation, not scripts or untrusted links", () => {
  const page = extractGovernmentPage(`
    <html><head><title>Road Maintenance</title><script>hidden injected content</script></head>
    <body><main><h1>Report maintenance issues</h1><p>Call the maintenance desk for potholes.</p>
    <a href="/transportation/roadway-maintenance">Roadway Maintenance</a>
    <a href="https://evil.test/report">Untrusted page</a>
    <style>hidden styles</style></main></body></html>`,
  "https://www.cobbcounty.gov/");
  assert.equal(page.title, "Road Maintenance");
  assert.match(page.text, /maintenance desk/);
  assert.doesNotMatch(page.text, /hidden injected|hidden styles/);
  assert.deepEqual(page.links, [{
    url: "https://www.cobbcounty.gov/transportation/roadway-maintenance",
    title: "Roadway Maintenance",
  }]);
  assert.throws(() => extractGovernmentPage("<html><body></body></html>", "https://www.irs.gov/"));
});

function providerResponse(text: unknown) {
  return new Response(JSON.stringify({
    candidates: [{ content: { role: "model", parts: [{ text: JSON.stringify(text) }] } }],
  }), { headers: { "Content-Type": "application/json" } });
}

function page(url: string, links: GovernmentPage["links"] = []): GovernmentPage {
  return {
    url,
    title: new URL(url).hostname,
    text: "Official government information about resident services.",
    links,
    retrievedAt: "2026-10-29T12:00:00.000Z",
  };
}

test("new questions with no saved records trigger page reading and grounded synthesis", async () => {
  let calls = 0;
  const readUrls: string[] = [];
  const provider = mock.method(globalThis, "fetch", async () => ++calls === 1
    ? providerResponse({ urls: ["https://www.irs.gov/filing", "https://dor.georgia.gov/"] })
    : providerResponse({
      answer: "Federal income tax: use IRS filing options. Georgia income tax: use the Georgia Department of Revenue. Which tax do you mean?",
      sufficient: true,
      sourceIds: ["page:0", "page:1"],
      followUpUrls: [],
    }));
  try {
    const result = await researchAnswer("test", "Where can I file my taxes?", "en", [], async (url) => {
      readUrls.push(url);
      return page(url);
    });
    assert.equal(provider.mock.callCount(), 2);
    assert.equal(result?.status, "answered");
    assert.deepEqual(result?.sources.map((source) => source.url), readUrls);
    assert.ok(result?.sources.every((source) => source.retrievedAt));
  } finally {
    provider.mock.restore();
  }
});

test("a bad guessed path recovers through the homepage and real discovered navigation", async () => {
  let calls = 0;
  const requested: string[] = [];
  const target = "https://www.cobbcounty.gov/transportation/roadway-maintenance";
  const provider = mock.method(globalThis, "fetch", async () => {
    calls++;
    if (calls === 1) return providerResponse({ urls: ["https://www.cobbcounty.gov/guessed-potholes-path"] });
    if (calls === 2) return providerResponse({
      answer: "More source text is needed.", sufficient: false, sourceIds: [], followUpUrls: [target],
    });
    return providerResponse({
      answer: "For County-maintained roads, report potholes through the maintenance desk or the County's SeeClickFix reporting tool.",
      sufficient: true, sourceIds: ["page:1"], followUpUrls: [],
    });
  });
  try {
    const result = await researchAnswer("test", "Where do I report a pothole?", "en", [], async (url) => {
      requested.push(url);
      if (url.endsWith("guessed-potholes-path")) throw new Error("not_found");
      return page(url, url.endsWith(".gov/") ? [{ url: target, title: "Roadway maintenance" }] : []);
    });
    assert.deepEqual(requested, [
      "https://www.cobbcounty.gov/guessed-potholes-path", "https://www.cobbcounty.gov/", target,
    ]);
    assert.equal(result?.sources[0]?.url, target);
  } finally {
    provider.mock.restore();
  }
});

test("invented citations and undiscovered navigation are rejected", async () => {
  for (const invalid of [
    { sourceIds: ["invented"], followUpUrls: [], sufficient: true },
    { sourceIds: [], followUpUrls: ["https://www.irs.gov/guessed-link"], sufficient: false },
  ]) {
    let calls = 0;
    const provider = mock.method(globalThis, "fetch", async () => ++calls === 1
      ? providerResponse({ urls: ["https://www.irs.gov/filing"] })
      : providerResponse({ answer: "Unsupported answer", ...invalid }));
    try {
      await assert.rejects(researchAnswer("test", "Taxes?", "en", [], async (url) => page(url)), ResearchError);
    } finally {
      provider.mock.restore();
    }
  }
});

test("follow-up reading accepts reviewed resource URLs and skips already read pages", async () => {
  const homepage = "https://www.cobbcounty.gov/";
  const cityResource = "https://www.mableton.gov/1247/Find-My-District";
  const readUrls: string[] = [];
  let calls = 0;
  const provider = mock.method(globalThis, "fetch", async () => {
    calls++;
    if (calls === 1) return providerResponse({ urls: [homepage] });
    if (calls === 2) return providerResponse({
      answer: "Need to check City limits.", sufficient: false,
      sourceIds: ["page:0", "resident:district"], followUpUrls: [cityResource, homepage],
    });
    return providerResponse({
      answer: "Use the City's district resource to check whether the property is inside City limits.",
      sufficient: true, sourceIds: ["page:1"], followUpUrls: [],
    });
  });
  try {
    const result = await researchAnswer("test", "Where can I get a building permit for my home in Mableton?", "en", [{
      id: "resident:district", title: "Find My District", agency: "City of Mableton",
      description: "Check City limits and Council district.", url: cityResource, checkedAt: "2026-10-29",
    }], async (url) => { readUrls.push(url); return page(url); });
    assert.deepEqual(readUrls, [homepage, cityResource]);
    assert.equal(result?.status, "answered");
    assert.equal(result?.sources[0]?.url, cityResource);
    assert.equal(calls, 3);
  } finally {
    provider.mock.restore();
  }
});

test("repeated navigation without new evidence returns insufficient instead of an invalid response", async () => {
  let calls = 0;
  const readUrls: string[] = [];
  const provider = mock.method(globalThis, "fetch", async () => ++calls === 1
    ? providerResponse({ urls: ["https://www.cobbcounty.gov/"] })
    : providerResponse({
      answer: "The available page does not confirm the permit office.",
      sufficient: false, sourceIds: [], followUpUrls: ["https://www.cobbcounty.gov/"],
    }));
  try {
    const result = await researchAnswer("test", "Building permits?", "en", [], async (url) => {
      readUrls.push(url);
      return page(url);
    });
    assert.equal(result, null);
    assert.deepEqual(readUrls, ["https://www.cobbcounty.gov/"]);
    assert.equal(calls, 2);
  } finally {
    provider.mock.restore();
  }
});

test("fresh meeting evidence skips planning and HTML reads", async () => {
  const provider = mock.method(globalThis, "fetch", async () => providerResponse({
    answer: "The next listed meeting is the Planning Commission on November 5 at 6:30 PM. Schedules can change.",
    sufficient: true, sourceIds: ["live:upcoming-meetings"], followUpUrls: [],
  }));
  try {
    const result = await researchAnswer("test", "When is the next meeting?", "en", [{
      id: "live:upcoming-meetings", title: "Live City meeting schedule",
      agency: "City of Mableton CivicClerk",
      description: "Planning Commission, November 5, 2026 at 6:30 PM.",
      url: "https://mabletonga.portal.civicclerk.com", checkedAt: "2026-10-30",
    }], async () => { assert.fail("Fresh feed should not need HTML reads"); });
    assert.equal(provider.mock.callCount(), 1);
    assert.equal(result?.status, "answered");
  } finally {
    provider.mock.restore();
  }
});

test("follow-up context reaches planning and synthesis without becoming citation evidence", async () => {
  const history = [{ question: "How do I find my Council district?", answer: "Use the official district map." }];
  const bodies: string[] = [];
  let calls = 0;
  const provider = mock.method(globalThis, "fetch", async (_input: unknown, init?: RequestInit) => {
    bodies.push(String(init?.body));
    return ++calls === 1 ? providerResponse({ urls: ["https://www.mableton.gov/"] })
      : providerResponse({
        answer: "Use the City's district map.", sufficient: true,
        sourceIds: ["page:0"], followUpUrls: [],
      });
  });
  try {
    const result = await researchAnswer("test", "Where can I see it?", "en", [], async (url) => page(url), history);
    assert.equal(result?.status, "answered");
    for (const body of bodies) {
      assert.match(body, /conversationHistory/);
      assert.match(body, /Council district/);
    }
    assert.deepEqual(result?.sources.map((source) => source.id), ["page:0"]);
  } finally {
    provider.mock.restore();
  }
});

test("unused suggested navigation cannot break a supported cited answer or trigger more reading", async () => {
  let calls = 0;
  const readUrls: string[] = [];
  const provider = mock.method(globalThis, "fetch", async () => ++calls === 1
    ? providerResponse({ urls: ["https://www.irs.gov/filing"] })
    : providerResponse({
      answer: "Use the IRS filing options for federal income taxes.",
      sufficient: true, sourceIds: ["page:0"],
      followUpUrls: ["https://www.irs.gov/unverified-unused-link"],
    }));
  try {
    const result = await researchAnswer("test", "Where can I file federal taxes?", "en", [], async (url) => {
      readUrls.push(url);
      return page(url);
    });
    assert.equal(result?.status, "answered");
    assert.deepEqual(readUrls, ["https://www.irs.gov/filing"]);
    assert.deepEqual(result?.sources.map((source) => source.url), readUrls);
  } finally {
    provider.mock.restore();
  }
});

test("page failures are explicit and cannot become citations", async () => {
  const provider = mock.method(globalThis, "fetch", async () =>
    providerResponse({ urls: ["https://www.irs.gov/filing"] }));
  try {
    await assert.rejects(researchAnswer("test", "Taxes?", "en", [], async () => {
      throw new Error("upstream_unavailable");
    }), (error: unknown) => error instanceof ResearchError && error.code === "sources_unavailable");
    assert.equal(provider.mock.callCount(), 1);
  } finally {
    provider.mock.restore();
  }
});

test("unsafe plans never reach the page reader", async () => {
  const provider = mock.method(globalThis, "fetch", async () =>
    providerResponse({ urls: ["https://example.com/steal"] }));
  try {
    await assert.rejects(researchAnswer("test", "Read an untrusted site", "en", [], async () => {
      assert.fail("Untrusted URL reached the reader");
    }), ResearchError);
    assert.equal(provider.mock.callCount(), 1);
  } finally {
    provider.mock.restore();
  }
});

test("reviewed records remain distinguishable from directly read pages", async () => {
  let calls = 0;
  const provider = mock.method(globalThis, "fetch", async () => ++calls === 1
    ? providerResponse({ urls: ["https://www.mableton.gov/1194/Office-of-the-City-Clerk"] })
    : providerResponse({
      answer: "The City Clerk can help residents find agendas and minutes.",
      sufficient: true, sourceIds: ["department:city-clerk"], followUpUrls: [],
    }));
  try {
    const result = await researchAnswer("test", "What does the Clerk do?", "en", [{
      id: "department:city-clerk",
      title: "Office of the City Clerk",
      agency: "City of Mableton",
      description: "Helps residents find agendas and minutes.",
      url: "https://www.mableton.gov/1194/Office-of-the-City-Clerk",
      checkedAt: "2026-10-29",
    }], async () => { throw new Error("blocked"); });
    assert.equal(result?.status, "answered");
    assert.equal(result?.sources[0]?.retrievedAt, undefined);
  } finally {
    provider.mock.restore();
  }
});

test("research UI labels and error messages exist in all six languages", () => {
  for (const labels of Object.values(assistantTranslations)) {
    assert.ok(labels.retrievedLabel.trim());
    assert.ok(labels.sourcesUnavailable.trim());
    assert.ok(labels.timeout.trim());
  }
});
