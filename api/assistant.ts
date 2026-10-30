export type AssistantLanguage = "en" | "es";

export interface KnowledgeRecord {
  id: string;
  title: string;
  agency: string;
  description: string;
  searchText?: string;
  url: string;
  checkedAt: string;
}

export interface ModelAnswer {
  answer: string;
  sourceIds: string[];
  sufficient: boolean;
}

const stopWords = new Set([
  "a", "about", "an", "and", "are", "can", "city", "do", "does", "find",
  "by", "for", "how", "i", "in", "is", "it", "me", "my", "of", "on", "the",
  "to", "what", "where", "which", "who", "with", "you", "your", "ciudad",
  "como", "cómo", "cual", "cuál", "de", "del", "donde", "dónde", "el",
  "en", "es", "está", "la", "las", "los", "mi", "para", "por", "que",
  "qué", "se", "un", "una", "y", "mableton", "government", "information",
  "service", "services", "governmental", "municipal", "市", "市政府", "시",
  "thành", "phố", "cidade", "municipalidad",
  "go", "get", "need", "want", "tell", "encuentro", "encontrar", "buscar",
  "busco", "puedo", "obtener",
]);

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase();
}

function getQueryTerms(question: string): string[] {
  return [
    ...new Set(
      (normalize(question).match(/[\p{L}\p{N}]+/gu) ?? [])
        .filter((term) => term.length > 1 && !stopWords.has(term)),
    ),
  ];
}

export function retrieveRelevantSources(
  question: string,
  records: KnowledgeRecord[],
  limit = 4,
): KnowledgeRecord[] {
  const terms = getQueryTerms(question);
  if (terms.length === 0) return [];

  return records
    .map((record) => {
      const title = normalize(record.title);
      const searchableText = normalize(
        `${record.searchText ?? ""} ${record.agency} ${record.description}`,
      );
      const score = terms.reduce(
        (total, term) =>
          total + (title.includes(term) ? 3 : searchableText.includes(term) ? 1 : 0),
        0,
      );
      return { record, score };
    })
    .filter(({ score }) => score >= (terms.length > 1 ? 2 : 1))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map(({ record }) => record);
}

export function validateModelAnswer(
  value: unknown,
  availableSources: KnowledgeRecord[],
): ModelAnswer | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }

  const answer = value as Record<string, unknown>;
  if (
    typeof answer.answer !== "string" ||
    answer.answer.trim().length === 0 ||
    answer.answer.length > 1500 ||
    typeof answer.sufficient !== "boolean" ||
    !Array.isArray(answer.sourceIds) ||
    answer.sourceIds.length > 4 ||
    !answer.sourceIds.every((sourceId) => typeof sourceId === "string")
  ) {
    return null;
  }

  const sourceIds = answer.sourceIds as string[];
  const knownIds = new Set(availableSources.map((source) => source.id));
  const verifiedEmails = new Set(
    availableSources.filter((source) => sourceIds.includes(source.id)).flatMap((source) =>
      source.description.match(/\b[a-z\d._%+-]+@[a-z\d.-]+\.[a-z]{2,}\b/gi) ?? [],
    ).map((email) => email.toLowerCase()),
  );
  if (
    new Set(sourceIds).size !== sourceIds.length ||
    sourceIds.some((sourceId) => !knownIds.has(sourceId)) ||
    (answer.answer.match(
      /\b[a-z\d._%+-]+@[a-z\d.-]+\.[a-z]{2,}\b|\b(?:https?:\/\/|www\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|org|gov|net|edu|info|io)\b/gi,
    ) ?? []).some((link) => !verifiedEmails.has(link.toLowerCase())) ||
    (answer.sufficient && sourceIds.length === 0)
  ) {
    return null;
  }

  return {
    answer: answer.answer.trim(),
    sourceIds,
    sufficient: answer.sufficient,
  };
}

export function unsupportedAnswer(
  question: string,
  language: AssistantLanguage,
): string {
  const urgent =
    /\b(emergency|emergencies|urgent|911|fire|police|ambulance|emergencia|urgente|incendio|incendios|polic[ií]a|ambulancia)\b/i.test(
      question,
    );
  if (urgent) {
    return language === "es"
      ? "No puedo brindar servicios de emergencia. Si hay una emergencia inmediata, llame al 911."
      : "I cannot provide emergency dispatch. For an immediate emergency, call 911.";
  }

  return language === "es"
    ? "No puedo verificar esa información con los registros públicos disponibles. Consulte directamente las fuentes oficiales."
    : "I can't verify that from the available public records. Please check the official sources directly.";
}
