import type { Language } from "../types/service";

export const speechLocales: Record<Language, string> = {
  en: "en-US", es: "es-ES", zh: "zh-CN", vi: "vi-VN", ko: "ko-KR", pt: "pt-BR",
};

export function selectSpeechVoice<T extends { lang: string }>(voices: T[], language: Language): T | undefined {
  const locale = speechLocales[language].toLowerCase();
  return voices.find((voice) => voice.lang.toLowerCase().replaceAll("_", "-") === locale)
    ?? voices.find((voice) => voice.lang.toLowerCase().replaceAll("_", "-").split("-")[0] === language);
}

export function speechContent(text: string): string {
  return text.replace(/https?:\/\/\S+|www\.\S+/gi, "").replace(/\s+/g, " ").trim();
}
