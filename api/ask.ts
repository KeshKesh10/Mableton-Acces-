import { getKnowledgeRecords, getUpcomingMeetingKnowledge } from "./knowledge.ts";
import { researchAnswer, ResearchError } from "./research.ts";
import { readGovernmentPage } from "./government-pages.ts";
import { isConversationHistory, MAX_ASSISTANT_BODY_BYTES } from "../src/lib/conversation.ts";
import type { ApiRequest, ApiResponse } from "./types.ts";
import {
  retrieveRelevantSources,
  unsupportedAnswer,
  type AssistantLanguage,
} from "./assistant.ts";

const MAX_QUESTION_LENGTH = 500;
const RATE_LIMIT = 8;
const RATE_WINDOW_MS = 60_000;
const rateCounts = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: ApiRequest): string {
  const forwarded = request.headers["x-forwarded-for"];
  const firstAddress = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return firstAddress?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  for (const [key, entry] of rateCounts) {
    if (entry.resetAt <= now) rateCounts.delete(key);
  }

  const entry = rateCounts.get(clientKey);
  if (!entry || entry.resetAt <= now) {
    rateCounts.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;

  entry.count += 1;
  return false;
}

function errorStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const status = "status" in error ? error.status : "code" in error ? error.code : undefined;
  return typeof status === "number" ? status : undefined;
}

function errorName(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null || !("name" in error)) {
    return undefined;
  }
  return typeof error.name === "string" ? error.name : undefined;
}

function setError(
  response: ApiResponse,
  statusCode: number,
  error: string,
): ApiResponse {
  return response.status(statusCode).json({ error });
}

export default async function handler(
  request: ApiRequest,
  response: ApiResponse,
  readPage: typeof readGovernmentPage = readGovernmentPage,
) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return setError(response, 405, "method_not_allowed");
  }

  const contentType = request.headers["content-type"];
  if (typeof contentType !== "string" || !contentType.includes("application/json")) {
    return setError(response, 415, "unsupported_media_type");
  }

  const contentLength = Number(request.headers["content-length"] ?? 0);
  if (contentLength > MAX_ASSISTANT_BODY_BYTES) {
    return setError(response, 413, "request_too_large");
  }

  const body: unknown = request.body;
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return setError(response, 400, "invalid_request");
  }

  const requestData = body as Record<string, unknown>;
  const question =
    typeof requestData.question === "string" ? requestData.question.trim() : "";
  const language = requestData.language;
  const history = requestData.history ?? [];
  if (
    question.length === 0 ||
    question.length > MAX_QUESTION_LENGTH ||
    !isConversationHistory(history) ||
    (language !== "en" && language !== "es")
  ) {
    return setError(response, 400, "invalid_request");
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return setError(response, 503, "assistant_unavailable");
  }

  if (isRateLimited(getClientKey(request))) {
    response.setHeader("Retry-After", "60");
    return setError(response, 429, "rate_limited");
  }

  const answerLanguage: AssistantLanguage = language;
  const contextQuestion = [...history.map((turn) => turn.question), question].join("\n");
  const relevantSources = retrieveRelevantSources(
    contextQuestion,
    getKnowledgeRecords(answerLanguage),
  );
  if (/\b(911|emergency|emergencia)\b/i.test(question)) {
    return response.status(200).json({
      answer: unsupportedAnswer(question, answerLanguage),
      sources: [],
      status: "unsupported",
    });
  }

  try {
    if (/\b(meetings?|reuni[oó]n|reuniones)\b/i.test(contextQuestion) &&
      /\b(next|upcoming|when|pr[oó]xim[ao]s?|cu[aá]ndo)\b/i.test(contextQuestion)) {
      try {
        relevantSources.unshift(await getUpcomingMeetingKnowledge());
      } catch {
        console.error("Live assistant meeting schedule could not be loaded.");
      }
    }
    const result = await researchAnswer(apiKey, question, answerLanguage, relevantSources, readPage, history);
    if (!result) {
      return response.status(200).json({
        answer: unsupportedAnswer(question, answerLanguage),
        sources: [],
        status: "unsupported",
      });
    }

    return response.status(200).json(result);
  } catch (error) {
    if (error instanceof ResearchError) {
      console.error("Government page research failed.", { code: error.code });
      return setError(response, 502, error.code);
    }
    const status = errorStatus(error);
    if (status === 429) {
      return setError(response, 429, "provider_rate_limited");
    }
    if (
      status === 408 ||
      status === 504 ||
      errorName(error) === "TimeoutError" ||
      errorName(error) === "AbortError"
    ) {
      console.error("Gemini request timed out.");
      return setError(response, 504, "assistant_timeout");
    }

    console.error("Gemini request failed.", { status });
    return setError(response, 502, "assistant_unavailable");
  }
}
