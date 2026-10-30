import { lookup } from "node:dns/promises";
import { request } from "node:https";
import { isIP } from "node:net";
import { load } from "cheerio";
import { isOfficialSourceUrl } from "../src/lib/official-sources.ts";

export interface GovernmentPage {
  url: string;
  title: string;
  text: string;
  links: { url: string; title: string }[];
  retrievedAt: string;
}

export function isPublicAddress(address: string): boolean {
  if (isIP(address) === 6) {
    const normalized = new URL(`https://[${address}]/`).hostname.slice(1, -1);
    return /^[23]/i.test(normalized) && !/^(?:2001:(?:db8|0|2|10|20):|2002:)/i.test(normalized);
  }
  if (isIP(address) !== 4) return false;
  const [a, b] = address.split(".").map(Number);
  return !(
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 0 || b === 168)) || (a === 198 && (b === 18 || b === 19))
  );
}

export function extractGovernmentPage(html: string, url: string): GovernmentPage {
  const $ = load(html);
  $("script, style, noscript, template, svg, iframe").remove();
  const title = $("title").first().text().trim() || new URL(url).hostname;
  const links = new Map<string, { url: string; title: string }>();
  $("a[href]").each((_index, element) => {
    const anchor = $(element);
    const href = anchor.attr("href");
    const label = anchor.text().replace(/\s+/g, " ").trim();
    if (!href || !label) return;
    try {
      const target = new URL(href, url);
      target.hash = "";
      if (isOfficialSourceUrl(target.href) && target.href !== url) {
        links.set(target.href, { url: target.href, title: label.slice(0, 180) });
      }
    } catch {
      // Ignore malformed navigation links, never page retrieval failures.
    }
  });
  const main = $("main").first();
  const content = main.length ? main : $("body");
  content.find("br").replaceWith("\n");
  content.find("p, li, h1, h2, h3, h4, section").append("\n");
  const text = content.text().replace(/[ \t]+/g, " ").replace(/\n\s*\n/g, "\n").trim();
  if (text.length < 40) throw new Error("empty_government_page");
  return {
    url,
    title: title.slice(0, 250),
    text: text.slice(0, 18_000),
    links: [...links.values()].slice(0, 160),
    retrievedAt: new Date().toISOString(),
  };
}

export async function readGovernmentPage(
  value: string,
  signal: AbortSignal = AbortSignal.timeout(10_000),
  redirects = 0,
): Promise<GovernmentPage> {
  if (!isOfficialSourceUrl(value) || redirects > 3) throw new Error("unsafe_government_url");
  const url = new URL(value);
  const addresses = await lookup(url.hostname, { all: true });
  const address = addresses.find((entry) => isPublicAddress(entry.address));
  if (!address) throw new Error("non_public_government_address");
  return new Promise((resolve, reject) => {
    const req = request(url, {
      signal,
      method: "GET",
      family: address.family,
      lookup: (_hostname, _options, callback) => callback(null, address.address, address.family),
      headers: {
        Accept: "text/html",
        "User-Agent": "MabletonAccess/1.0 (public government information reader)",
      },
    }, (response) => {
      const status = response.statusCode ?? 0;
      if (status >= 300 && status < 400 && response.headers.location) {
        response.resume();
        const next = new URL(response.headers.location, url).href;
        void readGovernmentPage(next, signal, redirects + 1).then(resolve, reject);
        return;
      }
      if (status !== 200 || !response.headers["content-type"]?.includes("text/html")) {
        response.resume();
        reject(new Error("government_page_unavailable"));
        return;
      }
      const chunks: Buffer[] = [];
      let size = 0;
      response.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > 1_048_576) {
          response.destroy(new Error("government_page_too_large"));
        } else {
          chunks.push(chunk);
        }
      });
      response.on("error", reject);
      response.on("end", () => {
        try {
          resolve(extractGovernmentPage(Buffer.concat(chunks).toString("utf8"), url.href));
        } catch (error) {
          reject(error);
        }
      });
    });
    req.on("error", reject);
    req.end();
  });
}
