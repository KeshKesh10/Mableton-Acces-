import type { IncomingMessage, ServerResponse } from "node:http";
import ask from "./ask.ts";
import type { ApiResponse } from "./types.ts";

function apiResponse(response: ServerResponse): ApiResponse {
  return Object.assign(response, {
    status(statusCode: number): ApiResponse {
      response.statusCode = statusCode;
      return apiResponse(response);
    },
    json(body: unknown): ApiResponse {
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.end(JSON.stringify(body));
      return apiResponse(response);
    },
  });
}

export async function handleAsk(request: IncomingMessage, response: ServerResponse): Promise<void> {
  const result = apiResponse(response);
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST" || !request.headers["content-type"]?.includes("application/json")) {
    await ask(Object.assign(request, { body: undefined }), result);
    return;
  }
  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of request) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      size += buffer.length;
      if (size > MAX_ASSISTANT_BODY_BYTES) {
        result.status(413).json({ error: "request_too_large" });
        return;
      }
      chunks.push(buffer);
    }
    let body: unknown;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      result.status(400).json({ error: "invalid_request" });
      return;
    }
    await ask(Object.assign(request, { body }), result);
  } catch {
    console.error("Assistant HTTP request failed.");
    if (!response.headersSent) result.status(500).json({ error: "assistant_unavailable" });
    else response.destroy();
  }
}
import { MAX_ASSISTANT_BODY_BYTES } from "../src/lib/conversation.ts";
