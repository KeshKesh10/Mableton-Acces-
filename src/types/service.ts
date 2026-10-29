export type Language = "en" | "es" | "zh" | "vi" | "ko" | "pt";

export type ServiceCategory =
  | "government"
  | "resident-resources"
  | "planning"
  | "city-clerk"
  | "public-participation";

export interface LocalizedText {
  en: string;
  es: string;
  zh: string;
  vi: string;
  ko: string;
  pt: string;
}

export interface Service {
  id: string;
  category: ServiceCategory;
  name: LocalizedText;
  description: LocalizedText;
  agency: LocalizedText;
  instructions: LocalizedText;
  sourceName: string;
  sourceUrl: string;
  checkedAt: string;
  verificationStatus: "link-only";
}

export interface Department {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  sourceName: string;
  sourceUrl: string;
  checkedAt: string;
}
