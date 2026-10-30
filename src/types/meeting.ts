export interface MeetingDocument {
  id: string;
  name: string;
  type: string;
  url: string;
}

export interface CityMeeting {
  id: number;
  title: string;
  startsAt: string;
  category: string;
  description: string;
  location: string;
  eventUrl: string;
  videoUrl: string | null;
  documents: MeetingDocument[];
}

export interface CityCalendarData {
  checkedAt: string;
  recentRangeStart: string;
  upcomingRangeEnd: string;
  recentEvents: CityMeeting[];
  upcomingEvents: CityMeeting[];
  calendarUrl: string;
  portalUrl: string;
}
