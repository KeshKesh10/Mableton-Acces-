import type { IncomingMessage } from "node:http";

export interface ApiRequest extends Pick<IncomingMessage, "method" | "headers"> {
  body: unknown;
}

export interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(statusCode: number): ApiResponse;
  json(body: unknown): ApiResponse;
}
