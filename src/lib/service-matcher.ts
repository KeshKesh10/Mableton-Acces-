import departments from "../data/departments.json" with { type: "json" };
import services from "../data/services.json" with { type: "json" };
import updates from "../data/official-updates.json" with { type: "json" };
import { districtResource } from "../data/district.ts";
import { electionsResource } from "../data/elections.ts";
import { serviceIntents } from "../data/service-intents.ts";
import { isOfficialSourceUrl } from "./official-sources.ts";
import { translations } from "../translations/translations.ts";
import { localized } from "../translations/discovery.ts";
import type { Language, LocalizedText } from "../types/service.ts";

export interface CivicResource {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  sourceUrl: string;
  checkedAt: string;
  linkOnly?: boolean;
}
export interface CivicMatch {
  intentIds: string[];
  resources: CivicResource[];
  unresolved: boolean;
}

function updateText(key: "calendarTitle" | "agendasTitle" | "archivesTitle" | "calendarDescription" | "agendasDescription" | "archivesDescription"): LocalizedText {
  return localized(translations.en[key], translations.es[key], translations.zh[key], translations.vi[key], translations.ko[key], translations.pt[key]);
}

const resources: CivicResource[] = [
  ...departments.map((entry) => ({ ...entry, id: `department:${entry.id}` })),
  ...services.map((entry) => ({ ...entry, id: `service:${entry.id}`, linkOnly: true })),
  ...updates.map((entry) => ({
    id: `update:${entry.id}`,
    name: updateText(entry.id === "calendar" ? "calendarTitle" : entry.id === "agendas" ? "agendasTitle" : "archivesTitle"),
    description: updateText(entry.id === "calendar" ? "calendarDescription" : entry.id === "agendas" ? "agendasDescription" : "archivesDescription"),
    sourceUrl: entry.url,
    checkedAt: entry.checkedAt,
  })),
  districtResource,
  electionsResource,
];

export function getCivicResource(id: string): CivicResource {
  const resource = resources.find((entry) => entry.id === id);
  if (!resource || !isOfficialSourceUrl(resource.sourceUrl)) {
    throw new Error(`Missing or unsafe civic resource: ${id}`);
  }
  return resource;
}

export const fallbackResource = getCivicResource("service:resident-resource-guide");

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function oneTypo(left: string, right: string): boolean {
  if (left.length < 5 || right.length < 5 || Math.abs(left.length - right.length) > 1) return false;
  let a = 0, b = 0, edits = 0;
  while (a < left.length && b < right.length) {
    if (left[a] === right[b]) { a++; b++; continue; }
    if (++edits > 1) return false;
    if (left.length >= right.length) a++;
    if (right.length >= left.length) b++;
  }
  return edits + Number(a < left.length || b < right.length) <= 1;
}

function termScore(query: string, term: string, language: Language): number {
  const normalized = normalize(term);
  const match = language === "zh" || language === "ko"
    ? query.includes(normalized)
    : ` ${query} `.includes(` ${normalized} `);
  if (match) return normalized.includes(" ") ? 8 : 4;
  const phrase = normalized.split(" ");
  const words = query.split(" ");
  if (phrase.length > 1 && words.some((_, start) =>
    phrase.every((word, offset) => word === words[start + offset] || oneTypo(word, words[start + offset] ?? "")),
  )) return 6;
  if (!normalized.includes(" ") && query.split(" ").some((word) => oneTypo(word, normalized))) return 3;
  return 0;
}

export function matchCivicServices(input: string, language: Language, selectedIntent?: string): CivicMatch {
  const query = normalize(input);
  const ranked = serviceIntents.map((intent) => ({
    intent,
    score: selectedIntent
      ? Number(intent.id === selectedIntent) * 100
      : Math.max(0, ...intent.terms[language].split("|").map((term) => termScore(query, term, language))),
  })).filter((entry) => entry.score >= 3).sort((a, b) => b.score - a.score);

  // Uncertain ownership must not acquire a City department through another keyword.
  if (ranked.some(({ intent }) => intent.unresolved)) {
    return { intentIds: ranked.map(({ intent }) => intent.id), resources: [], unresolved: true };
  }
  const best = ranked[0]?.score ?? 0;
  const relevant = ranked.filter(({ score }) => score >= best - 1);
  const namedResources = resources.filter((resource) =>
    isOfficialSourceUrl(resource.sourceUrl) && termScore(query, resource.name[language], language) >= 4,
  ).map((resource) => resource.id);
  const ids = [...new Set([...namedResources, ...relevant.flatMap(({ intent }) => intent.resources)])].slice(0, 3);
  return {
    intentIds: relevant.map(({ intent }) => intent.id),
    resources: ids.map(getCivicResource),
    unresolved: ids.length === 0,
  };
}
