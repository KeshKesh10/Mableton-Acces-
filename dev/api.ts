import type { Plugin } from "vite";
import { handleAsk } from "../api/http.ts";

export function localApi(): Plugin {
  return {
    name: "mableton-local-api",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url?.split("?")[0] !== "/api/ask") {
          next();
          return;
        }
        void handleAsk(request, response);
      });
    },
  };
}
