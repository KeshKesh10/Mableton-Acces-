import assert from "node:assert/strict";
import test from "node:test";
import { getCivicResource, matchCivicServices } from "./service-matcher.ts";
import { serviceCategories, serviceIntents } from "../data/service-intents.ts";
import { discoveryTranslations } from "../translations/discovery.ts";
import { isOfficialSourceUrl } from "./official-sources.ts";
import { selectSpeechVoice, speechContent, speechLocales } from "./speech.ts";
import departments from "../data/departments.json" with { type: "json" };
import services from "../data/services.json" with { type: "json" };
import updates from "../data/official-updates.json" with { type: "json" };

test("every guided choice resolves through the same engine in all six languages", () => {
  for (const language of ["en", "es", "zh", "vi", "ko", "pt"] as const) {
    assert.equal(serviceCategories.length, 6);
    for (const text of Object.values(discoveryTranslations[language])) assert.ok(text.trim());
    for (const category of serviceCategories) {
      assert.ok(category.title[language]);
      assert.ok(serviceIntents.some((intent) => intent.category === category.id));
    }
    for (const intent of serviceIntents) {
      const match = matchCivicServices(intent.question[language], language, intent.id);
      assert.equal(match.unresolved, Boolean(intent.unresolved), `${language}: ${intent.id}`);
      for (const resource of match.resources) {
        assert.ok(isOfficialSourceUrl(resource.sourceUrl));
        assert.ok(resource.name[language]);
        assert.ok(resource.description[language]);
        assert.match(resource.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
      }
    }
  }
});

test("every suggested issue also works as a typed question in its own language", () => {
  for (const language of ["en", "es", "zh", "vi", "ko", "pt"] as const) {
    for (const intent of serviceIntents) {
      const match = matchCivicServices(intent.question[language], language);
      assert.equal(match.unresolved, Boolean(intent.unresolved), `${language}: ${intent.id}`);
      if (!intent.unresolved) assert.ok(match.resources.some((resource) => intent.resources.includes(resource.id)), `${language}: ${intent.id}`);
    }
  }
});

test("resident phrases, spelling errors, and Spanish route to curated starting points", () => {
  const cases = [
    ["There's an abandoned property near my house.", "en", "department:code-enforcement"],
    ["There's a neglected house on my street.", "en", "department:code-enforcement"],
    ["Where do I find zoning information?", "en", "department:community-development"],
    ["Where do I find zonning information?", "en", "department:community-development"],
    ["abandonedd property", "en", "department:code-enforcement"],
    ["When is the next city council meeting?", "en", "update:calendar"],
    ["I need to see what the council discussed.", "en", "update:agendas"],
    ["Where can I find city ordinances?", "en", "department:city-clerk"],
    ["Necesito información de zonificación", "es", "department:community-development"],
    ["Hay una casa abandonada", "es", "department:code-enforcement"],
    ["Finance", "en", "department:finance"],
  ] as const;
  for (const [question, language, expected] of cases) {
    assert.ok(matchCivicServices(question, language).resources.some((resource) => resource.id === expected), question);
  }
});

test("unknown ownership, unrelated questions, and empty input cannot invent a route", () => {
  for (const question of ["Who handles broken streetlights?", "code enforcement streetlight", "help me", "file my federal taxes", "pothole", "", "parked car"]) {
    const match = matchCivicServices(question, "en");
    assert.equal(match.unresolved, true, question);
    assert.deepEqual(match.resources, []);
  }
  assert.throws(() => getCivicResource("department:invented"), /Missing or unsafe/);
});

test("voting searches find the reviewed elections resource rather than the generic guide", () => {
  const cases = [
    ["voting", "en"], ["Where do I vote?", "en"], ["voter registration", "en"],
    ["Where is my polling place?", "en"], ["absentee ballot", "en"],
    ["votación", "es"], ["选民登记", "zh"], ["đăng ký cử tri", "vi"],
    ["투표소", "ko"], ["cadastro eleitoral", "pt"],
  ] as const;
  for (const [question, language] of cases) {
    const match = matchCivicServices(question, language);
    assert.equal(match.unresolved, false, question);
    assert.ok(match.resources.some((resource) =>
      resource.id === "resident:elections" && resource.sourceUrl === "https://www.cobbcounty.gov/elections",
    ), question);
  }
});

test("saved resource names and every department remain reachable in local search", () => {
  for (const language of ["en", "es", "zh", "vi", "ko", "pt"] as const) {
    for (const entry of [...departments, ...services.filter((service) => isOfficialSourceUrl(service.sourceUrl))]) {
      const match = matchCivicServices(entry.name[language], language);
      assert.ok(match.resources.some((resource) => resource.sourceUrl === entry.sourceUrl), `${language}: ${entry.id}`);
    }
  }
  assert.ok(matchCivicServices("comprehensive plan", "en").resources.some((resource) => resource.id === "service:comprehensive-plan"));
});

test("curated links are complete HTTPS destinations without placeholder paths", () => {
  for (const entry of [...departments, ...services, ...updates]) {
    const url = "sourceUrl" in entry ? entry.sourceUrl : entry.url;
    assert.ok(url.startsWith("https://"));
    assert.equal(url.trim(), url);
    assert.equal(/\s|#(?:$)|placeholder|example\.com/.test(url), false, entry.id);
    assert.ok(new URL(url).hostname);
    assert.match(entry.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("ambiguous requests return at most three distinct resources and never invent dates", () => {
  const match = matchCivicServices("parks zoning ordinances", "en");
  assert.equal(match.resources.length, 3);
  assert.equal(new Set(match.resources.map((resource) => resource.id)).size, 3);
  const meetings = matchCivicServices("When is the next city council meeting?", "en");
  assert.ok(meetings.resources.every((resource) => !/\d{1,2}:\d{2}|tomorrow/i.test(resource.description.en)));
});

test("speech selects an exact locale before a same-language voice and never another language", () => {
  const voices = [{ lang: "en-GB" }, { lang: "es-MX" }, { lang: "en-US" }];
  assert.equal(selectSpeechVoice(voices, "en"), voices[2]);
  assert.equal(selectSpeechVoice(voices, "es"), voices[1]);
  assert.equal(selectSpeechVoice(voices, "ko"), undefined);
  assert.equal(selectSpeechVoice([], "en"), undefined);
  for (const language of ["en", "es", "zh", "vi", "ko", "pt"] as const) {
    const voice = { lang: speechLocales[language] };
    assert.equal(selectSpeechVoice([voice], language), voice);
  }
  assert.equal(selectSpeechVoice([{ lang: "enochian" }], "en"), undefined);
});

test("spoken content excludes raw URLs without removing readable instructions", () => {
  assert.equal(speechContent("Visit https://www.mableton.gov/ for details.\n Read www.example.gov now."), "Visit for details. Read now.");
});
