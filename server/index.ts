import { createServer } from "node:http";
import { fileURLToPath, pathToFileURL } from "node:url";
import sirv from "sirv";
import { handleAsk } from "../api/http.ts";

export function createAppServer(root = fileURLToPath(new URL("../dist/", import.meta.url))) {
  const serve = sirv(root, {
    etag: true,
    setHeaders(response, path) {
      response.setHeader("Cache-Control", /[/\\]assets[/\\]/.test(path)
        ? "public, max-age=31536000, immutable" : "no-cache");
    },
  });
  return createServer((request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    const pathname = request.url?.split("?")[0];
    if (pathname === "/api/ask") {
      // Direct clients cannot select their own rate-limit identity using proxy headers.
      request.headers["x-forwarded-for"] = request.socket.remoteAddress ?? "unknown";
      void handleAsk(request, response);
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(JSON.stringify({ error: "method_not_allowed" }));
      return;
    }
    if (pathname === "/healthz") {
      response.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : JSON.stringify({ status: "ok" }));
      return;
    }
    if (pathname?.startsWith("/api/")) {
      response.writeHead(404, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : JSON.stringify({ error: "not_found" }));
      return;
    }
    serve(request, response, () => {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : "Not found");
    });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? "8080");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be an integer from 1 to 65535.");
  const server = createAppServer();
  server.listen(port, process.env.HOST ?? "0.0.0.0", () => {
    console.log(`Mableton Access listening on port ${port}.`);
    if (!process.env.GEMINI_API_KEY) console.warn("GEMINI_API_KEY is not configured. AI requests will return unavailable; local resources remain usable.");
  });
  const shutdown = () => {
    server.close(() => { process.exitCode = 0; });
    setTimeout(() => {
      console.error("Server shutdown exceeded its grace period.");
      server.closeAllConnections();
      process.exitCode = 1;
    }, 90_000).unref();
  };
  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
}
