import dns from "node:dns/promises";
import { extractGovernmentPage, isPublicAddress, type GovernmentPage } from "../api/government-pages.ts";
import { isOfficialSourceUrl } from "../src/lib/official-sources.ts";
import { readBoundedText } from "./body.ts";

export async function readWorkerGovernmentPage(
  value: string,
  signal: AbortSignal = AbortSignal.timeout(10_000),
  redirects = 0,
): Promise<GovernmentPage> {
  if (!isOfficialSourceUrl(value) || redirects > 3) throw new Error("unsafe_government_url");
  const url = new URL(value);
  // Workers does not implement dns.lookup or HTTPS address pinning.
  const resolved = await Promise.allSettled([dns.resolve4(url.hostname), dns.resolve6(url.hostname)]);
  const addresses = resolved.flatMap((result) => result.status === "fulfilled" ? result.value : []);
  if (!addresses.length || !addresses.every(isPublicAddress)) {
    throw new Error("non_public_government_address");
  }
  signal.throwIfAborted();
  const response = await fetch(url, {
    signal,
    redirect: "manual",
    headers: {
      Accept: "text/html",
      "User-Agent": "MabletonAccess/1.0 (public government information reader)",
    },
  });
  const location = response.headers.get("location");
  if (response.status >= 300 && response.status < 400 && location) {
    await response.body?.cancel();
    return readWorkerGovernmentPage(new URL(location, url).href, signal, redirects + 1);
  }
  if (response.status !== 200 || !response.headers.get("content-type")?.includes("text/html")) {
    await response.body?.cancel();
    throw new Error("government_page_unavailable");
  }
  const html = await readBoundedText(response.body, 1_048_576);
  return extractGovernmentPage(html, url.href);
}
