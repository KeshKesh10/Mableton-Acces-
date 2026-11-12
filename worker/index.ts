import ask from "../api/ask.ts";
import type { ApiResponse } from "../api/types.ts";
import { MAX_ASSISTANT_BODY_BYTES } from "../src/lib/conversation.ts";
import { BodyTooLargeError, readBoundedText } from "./body.ts";
import { readWorkerGovernmentPage } from "./government-pages.ts";

function jsonError(status: number, error: string): Response {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function handleWorkerAsk(request: Request): Promise<Response> {
  try {
    let body: unknown;
    if (request.method === "POST" && request.headers.get("content-type")?.includes("application/json")) {
      if (Number(request.headers.get("content-length")) > MAX_ASSISTANT_BODY_BYTES) {
        return jsonError(413, "request_too_large");
      }
      const text = await readBoundedText(request.body, MAX_ASSISTANT_BODY_BYTES);
      try {
        body = JSON.parse(text);
      } catch {
        return jsonError(400, "invalid_request");
      }
    }
    let statusCode = 200;
    let responseBody: unknown;
    const headers = new Headers({ "Cache-Control": "no-store" });
    const result: ApiResponse = {
      setHeader(name, value) {
        headers.set(name, value);
      },
      status(code) {
        statusCode = code;
        return this;
      },
      json(value) {
        responseBody = value;
        return this;
      },
    };
    await ask({
      method: request.method,
      body,
      headers: {
        "content-type": request.headers.get("content-type") ?? undefined,
        "content-length": request.headers.get("content-length") ?? undefined,
        // Cloudflare supplies this header; ignore caller-provided forwarding identities.
        "x-forwarded-for": request.headers.get("cf-connecting-ip") ?? "unknown",
      },
    }, result, readWorkerGovernmentPage);
    return Response.json(responseBody, { status: statusCode, headers });
  } catch (error) {
    if (error instanceof BodyTooLargeError) return jsonError(413, "request_too_large");
    console.error("Worker assistant request failed.", {
      type: error instanceof Error ? error.name : "UnknownError",
    });
    return jsonError(500, "assistant_unavailable");
  }
}

export default {
  async fetch(request: Request, env: Pick<Env, "ASSETS">): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (path === "/api/ask") return handleWorkerAsk(request);
    if (path.startsWith("/api/")) return jsonError(404, "not_found");
    return env.ASSETS.fetch(request);
  },
};
