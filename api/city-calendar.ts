import { fetchCityCalendar } from "../src/lib/city-calendar.ts";
import type { ApiRequest, ApiResponse } from "./types.ts";

export { getCalendarWindow } from "../src/lib/city-calendar.ts";

export default async function handler(
  request: ApiRequest,
  response: ApiResponse,
) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "method_not_allowed" });
  }

  try {
    const result = await fetchCityCalendar();
    response.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=900",
    );
    return response.status(200).json(result);
  } catch (error) {
    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    console.error(
      timedOut
        ? "CivicClerk calendar request timed out."
        : "CivicClerk calendar request failed.",
    );
    return response
      .status(timedOut ? 504 : 502)
      .json({ error: "city_calendar_unavailable" });
  }
}
