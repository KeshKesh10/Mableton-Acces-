import type {
  CityCalendarData,
  CityMeeting,
  MeetingDocument,
} from "../types/meeting.ts";

const CIVICCLERK_API = "https://mabletonga.api.civicclerk.com/v1";
const CIVICCLERK_PORTAL = "https://mabletonga.portal.civicclerk.com";
const CITY_CALENDAR = "https://www.mableton.gov/Calendar.aspx";
const CITY_TIME_ZONE = "America/New_York";
const PAGE_LIMIT = 20;

interface CityDateTime {
  date: string;
  timestamp: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getCityDateTime(now: Date): CityDateTime {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CITY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const year = value("year");
  const month = value("month");
  const day = value("day");
  const hour = value("hour");
  const minute = value("minute");
  const second = value("second");
  return {
    date: `${year}-${month}-${day}`,
    timestamp: Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute),
      Number(second),
    ),
  };
}

function shiftMonth(date: string, offset: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const monthStart = new Date(Date.UTC(year, month - 1 + offset, 1));
  const lastDay = new Date(
    Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 0),
  ).getUTCDate();
  return new Date(
    Date.UTC(
      monthStart.getUTCFullYear(),
      monthStart.getUTCMonth(),
      Math.min(day, lastDay),
    ),
  )
    .toISOString()
    .slice(0, 10);
}

export function getCalendarWindow(now = new Date()) {
  const cityNow = getCityDateTime(now);
  return {
    today: cityNow.date,
    timestamp: cityNow.timestamp,
    recentRangeStart: shiftMonth(cityNow.date, -3),
    upcomingRangeEnd: shiftMonth(cityNow.date, 3),
  };
}

function normalizedLocation(value: unknown): string {
  if (!isRecord(value)) return "";
  return [
    value.address1,
    value.address2,
    value.city,
    value.state,
    value.zipCode,
  ]
    .filter((part): part is string => typeof part === "string")
    .map((part) => part.trim())
    .filter(Boolean)
    .filter((part, index, parts) => parts.indexOf(part) === index)
    .join(", ");
}

function getVideoUrl(value: unknown, hasMedia: boolean, eventId: number) {
  if (typeof value === "string" && value.trim()) {
    try {
      const url = new URL(value);
      const videoHosts = new Set([
        "drive.google.com",
        "youtube.com",
        "www.youtube.com",
        "youtu.be",
        "vimeo.com",
        "www.vimeo.com",
      ]);
      if (url.protocol === "https:" && videoHosts.has(url.hostname)) {
        return url.toString();
      }
    } catch {
      return hasMedia
        ? `${CIVICCLERK_PORTAL}/event/${eventId}/media`
        : null;
    }
  }
  return hasMedia ? `${CIVICCLERK_PORTAL}/event/${eventId}/media` : null;
}

function normalizeDocument(
  value: unknown,
  eventId: number,
  index: number,
): MeetingDocument | null {
  if (!isRecord(value)) return null;
  const fileId = value.fileId;
  const fileType = value.fileType;
  const name = typeof value.name === "string" ? value.name.trim() : "";
  const type = typeof value.type === "string" ? value.type.trim() : "";
  if (
    typeof fileId !== "number" ||
    !Number.isSafeInteger(fileId) ||
    fileId <= 0 ||
    typeof fileType !== "number" ||
    !Number.isSafeInteger(fileType) ||
    !name
  ) {
    return null;
  }
  const filePath =
    fileType === 3
      ? `Meetings/GetAttachmentFile(fileId=${fileId})`
      : `Meetings/GetMeetingFileStream(fileId=${fileId},plainText=false)`;
  return {
    id: `${eventId}-${fileId}-${index}`,
    name: name.slice(0, 240),
    type: type.slice(0, 60) || "Document",
    url: `${CIVICCLERK_API}/${filePath}`,
  };
}

function normalizeMeeting(value: unknown): CityMeeting | null {
  if (!isRecord(value)) return null;
  const id = value.id;
  const title = typeof value.eventName === "string" ? value.eventName.trim() : "";
  const startsAt =
    typeof value.eventDate === "string" ? value.eventDate.trim() : "";
  const startsAtTime = Date.parse(startsAt);
  if (
    typeof id !== "number" ||
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !title ||
    !/^\d{4}-\d{2}-\d{2}T/.test(startsAt) ||
    !Number.isFinite(startsAtTime)
  ) {
    return null;
  }

  const category =
    typeof value.categoryName === "string" ? value.categoryName.trim() : "";
  const description =
    typeof value.eventNotice === "string" ? value.eventNotice.trim() : "";
  const documents = Array.isArray(value.publishedFiles)
    ? value.publishedFiles.flatMap((file, index) => {
        const document = normalizeDocument(file, id, index);
        return document ? [document] : [];
      })
    : [];
  return {
    id,
    title: title.slice(0, 240),
    startsAt,
    category: category.slice(0, 100),
    description: description.slice(0, 1200),
    location: normalizedLocation(value.eventLocation).slice(0, 300),
    eventUrl: `${CIVICCLERK_PORTAL}/event/${id}`,
    videoUrl: getVideoUrl(value.externalMediaUrl, value.hasMedia === true, id),
    documents,
  };
}

function eventListUrl(from: string, to: string, cursorId: number): string {
  const encodedFrom = encodeURIComponent(`${from}T00:00:00`);
  const encodedTo = encodeURIComponent(`${to}T23:59:59`);
  return (
    `${CIVICCLERK_API}/Events/GetEventsList(` +
    `fromDate=%27${encodedFrom}%27,toDate=%27${encodedTo}%27,` +
    `categoryIds=%5B%5D,skip=0,sortDescending=false,cursorId=${cursorId})`
  );
}

async function fetchEventRange(
  from: string,
  to: string,
  signal: AbortSignal,
): Promise<CityMeeting[]> {
  const meetings: CityMeeting[] = [];
  const seen = new Set<number>();
  let cursorId = 0;

  for (let pageNumber = 0; pageNumber < PAGE_LIMIT; pageNumber += 1) {
    const response = await fetch(eventListUrl(from, to, cursorId), {
      headers: { Accept: "application/json" },
      signal,
    });
    if (!response.ok) {
      throw new Error(`CivicClerk returned HTTP ${response.status}`);
    }

    const payload: unknown = await response.json();
    if (
      !isRecord(payload) ||
      !Array.isArray(payload.items) ||
      typeof payload.hasMore !== "boolean"
    ) {
      throw new Error("CivicClerk returned an invalid event list");
    }

    for (const item of payload.items) {
      const meeting = normalizeMeeting(item);
      if (meeting && !seen.has(meeting.id)) {
        meetings.push(meeting);
        seen.add(meeting.id);
      }
    }

    if (!payload.hasMore) return meetings;
    const lastItem = payload.items.at(-1);
    const nextCursor = isRecord(lastItem) ? lastItem.id : undefined;
    if (
      typeof nextCursor !== "number" ||
      !Number.isSafeInteger(nextCursor) ||
      nextCursor <= 0 ||
      nextCursor === cursorId
    ) {
      throw new Error("CivicClerk did not provide a valid next-page cursor");
    }
    cursorId = nextCursor;
  }

  throw new Error("CivicClerk event list exceeded the page limit");
}

export async function fetchCityCalendar(
  signal?: AbortSignal,
): Promise<CityCalendarData> {
  const requestSignal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(25_000)])
    : AbortSignal.timeout(25_000);
  const window = getCalendarWindow();
  const [allRecentEvents, allUpcomingEvents] = await Promise.all([
    fetchEventRange(window.recentRangeStart, window.today, requestSignal),
    fetchEventRange(window.today, window.upcomingRangeEnd, requestSignal),
  ]);
  const recentEvents = allRecentEvents
    .filter((meeting) => Date.parse(meeting.startsAt) < window.timestamp)
    .sort((left, right) => right.startsAt.localeCompare(left.startsAt));
  const upcomingEvents = allUpcomingEvents
    .filter((meeting) => Date.parse(meeting.startsAt) >= window.timestamp)
    .sort((left, right) => left.startsAt.localeCompare(right.startsAt));

  return {
    checkedAt: new Date().toISOString(),
    recentRangeStart: window.recentRangeStart,
    upcomingRangeEnd: window.upcomingRangeEnd,
    recentEvents,
    upcomingEvents,
    calendarUrl: CITY_CALENDAR,
    portalUrl: CIVICCLERK_PORTAL,
  };
}
