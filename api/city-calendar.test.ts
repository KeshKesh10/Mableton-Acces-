import assert from "node:assert/strict";
import { test } from "node:test";
import handler, { getCalendarWindow } from "./city-calendar.ts";
import { fetchCityCalendar } from "../src/lib/city-calendar.ts";
import type { ApiRequest, ApiResponse } from "./types.ts";

interface CapturedResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

async function callEndpoint(method = "GET"): Promise<CapturedResponse> {
  const result: CapturedResponse = {
    statusCode: 200,
    headers: {},
    body: undefined,
  };
  const response = {
    setHeader(name: string, value: string) {
      result.headers[name.toLowerCase()] = value;
      return this;
    },
    status(statusCode: number) {
      result.statusCode = statusCode;
      return this;
    },
    json(value: unknown) {
      result.body = value;
      return this;
    },
  };
  await handler(
    { method } as unknown as ApiRequest,
    response as unknown as ApiResponse,
  );
  return result;
}

function event(
  id: number,
  eventDate: string,
  extra: Record<string, unknown> = {},
) {
  return {
    id,
    eventName: `Meeting ${id}`,
    eventDate,
    categoryName: "City Council",
    eventNotice: "Public meeting",
    eventLocation: {
      address1: "100 Main Street",
      city: "Mableton",
      state: "GA",
      zipCode: "30126",
    },
    externalMediaUrl: "https://www.youtube.com/watch?v=example",
    hasMedia: true,
    publishedFiles: [
      {
        fileId: 3145,
        fileType: 1,
        name: "Meeting agenda",
        type: "Agenda",
      },
      {
        fileId: 3146,
        fileType: 3,
        name: "Meeting minutes",
        type: "Minutes",
      },
    ],
    ...extra,
  };
}

test("uses three calendar months and City-local dates for its window", () => {
  const window = getCalendarWindow(new Date("2026-03-10T12:00:00.000Z"));
  assert.equal(window.today, "2026-03-10");
  assert.equal(window.timestamp, Date.UTC(2026, 2, 10, 8));
  assert.equal(window.recentRangeStart, "2025-12-10");
  assert.equal(window.upcomingRangeEnd, "2026-06-10");
});

test("clamps month-end dates and uses the prior City day before Eastern midnight", () => {
  const monthEnd = getCalendarWindow(new Date("2026-05-31T16:00:00Z"));
  assert.equal(monthEnd.recentRangeStart, "2026-02-28");
  assert.equal(monthEnd.upcomingRangeEnd, "2026-08-31");
  const midnight = getCalendarWindow(new Date("2026-01-01T02:00:00Z"));
  assert.equal(midnight.today, "2025-12-31");
});

test("rejects unsupported methods", async () => {
  const response = await callEndpoint("POST");
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.allow, "GET");
  assert.deepEqual(response.body, { error: "method_not_allowed" });
});

test("returns recent and upcoming CivicClerk records with safe source links", async () => {
  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  const now = Date.now();
  const pastMeeting = event(
    1001,
    new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
  );
  const futureMeeting = event(
    1002,
    new Date(now + 2 * 24 * 60 * 60 * 1000).toISOString(),
    { externalMediaUrl: "https://unsafe.example/watch" },
  );
  const requests: string[] = [];
  globalThis.fetch = async (input) => {
    const url = String(input);
    requests.push(url);
    const cursor = url.match(/cursorId=(\d+)/)?.[1];
    const items = cursor === "0" ? [pastMeeting, futureMeeting] : [futureMeeting];
    return new Response(JSON.stringify({ items, hasMore: cursor === "0" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  console.error = () => {};

  try {
    const response = await callEndpoint();
    assert.equal(response.statusCode, 200);
    assert.equal(requests.length, 4);
    assert.ok(requests.every((url) => /cursorId=\d+/.test(url)));
    assert.ok(requests.some((url) => /cursorId=1002/.test(url)));

    const body = response.body as {
      calendarUrl: string;
      portalUrl: string;
      recentEvents: Array<{
        id: number;
        documents: Array<{ url: string }>;
        videoUrl: string | null;
      }>;
      upcomingEvents: Array<{
        id: number;
        eventUrl: string;
        documents: Array<{ url: string }>;
        videoUrl: string | null;
      }>;
    };
    assert.equal(body.calendarUrl, "https://www.mableton.gov/Calendar.aspx");
    assert.equal(
      body.portalUrl,
      "https://mabletonga.portal.civicclerk.com",
    );
    assert.deepEqual(
      body.recentEvents.map((meeting) => meeting.id),
      [1001],
    );
    assert.deepEqual(
      body.upcomingEvents.map((meeting) => meeting.id),
      [1002],
    );
    assert.equal(
      body.upcomingEvents[0]?.eventUrl,
      "https://mabletonga.portal.civicclerk.com/event/1002",
    );
    assert.equal(
      body.upcomingEvents[0]?.documents[0]?.url,
      "https://mabletonga.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=3145,plainText=false)",
    );
    assert.equal(
      body.upcomingEvents[0]?.documents[1]?.url,
      "https://mabletonga.api.civicclerk.com/v1/Meetings/GetAttachmentFile(fileId=3146)",
    );
    assert.equal(
      body.upcomingEvents[0]?.videoUrl,
      "https://mabletonga.portal.civicclerk.com/event/1002/media",
    );
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
  }
});

test("reports upstream failures without returning partial calendar data", async () => {
  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  globalThis.fetch = async () => {
    throw new Error("upstream failure");
  };
  console.error = () => {};

  try {
    const response = await callEndpoint();
    assert.equal(response.statusCode, 502);
    assert.equal(response.headers["cache-control"], "no-store");
    assert.deepEqual(response.body, { error: "city_calendar_unavailable" });
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
  }
});

test("the browser loader rejects malformed feeds rather than supplying mock records", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ items: [], hasMore: "invalid" }));
  try {
    await assert.rejects(fetchCityCalendar(), /invalid event list/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("rejects repeating pagination cursors instead of returning an incomplete calendar", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        items: [event(100, new Date().toISOString())],
        hasMore: true,
      }),
    );
  try {
    await assert.rejects(fetchCityCalendar(), /valid next-page cursor/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("passes cancellation to the public-feed requests", async () => {
  const originalFetch = globalThis.fetch;
  const controller = new AbortController();
  controller.abort();
  globalThis.fetch = async (_input, options) => {
    assert.equal(options?.signal?.aborted, true);
    options?.signal?.throwIfAborted();
    throw new Error("Expected an aborted signal");
  };
  try {
    await assert.rejects(fetchCityCalendar(controller.signal), {
      name: "AbortError",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
