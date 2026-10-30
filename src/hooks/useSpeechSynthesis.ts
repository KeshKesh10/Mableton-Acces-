import { useCallback, useEffect, useRef, useState } from "react";
import { selectSpeechVoice, speechContent, speechLocales } from "../lib/speech";
import type { Language } from "../types/service";

type SpeechStatus = "idle" | "speaking" | "paused";
type SpeechError = "unavailable" | "noVoice" | "error" | null;

export function useSpeechSynthesis(language: Language, context: string) {
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [error, setError] = useState<SpeechError>(null);
  const [rate, setRate] = useState(1);
  const active = useRef<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window
    && "SpeechSynthesisUtterance" in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const stop = useCallback(() => {
    // Invalidate callbacks before cancellation emits an interrupted/canceled error.
    utteranceRef.current = null;
    active.current = null;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setStatus("idle");
    setActiveId(null);
    setError(null);
  }, []);

  const stopFor = useCallback((id: string) => {
    if (active.current === id) stop();
  }, [stop]);

  useEffect(() => {
    if (!supported) return;
    const updateVoices = () => setVoices(window.speechSynthesis.getVoices());
    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
  }, [supported]);

  useEffect(() => {
    stop();
    return stop;
  }, [language, context, stop]);

  const play = useCallback((id: string, text: string) => {
    stop();
    active.current = id;
    setActiveId(id);
    if (!supported) { setError("unavailable"); return; }
    const voice = selectSpeechVoice(window.speechSynthesis.getVoices(), language);
    if (!voice) { setError("noVoice"); return; }
    const content = speechContent(text);
    if (!content) { setError("error"); return; }
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = speechLocales[language];
    utterance.voice = voice;
    utterance.rate = rate;
    utteranceRef.current = utterance;
    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setStatus("idle");
      }
    };
    utterance.onerror = (event) => {
      if (utteranceRef.current !== utterance) return;
      console.error("Speech playback failed", event.error);
      utteranceRef.current = null;
      setStatus("idle");
      setError("error");
    };
    try {
      window.speechSynthesis.speak(utterance);
      setStatus("speaking");
    } catch (failure) {
      console.error("Speech playback could not start", failure instanceof Error ? failure.name : "UnknownError");
      utteranceRef.current = null;
      setStatus("idle");
      setError("error");
    }
  }, [language, rate, stop, supported]);

  const pause = () => {
    if (status !== "speaking") return;
    window.speechSynthesis.pause();
    setStatus("paused");
  };
  const resume = () => {
    if (status !== "paused") return;
    window.speechSynthesis.resume();
    setStatus("speaking");
  };
  const changeRate = (value: number) => {
    stop();
    setRate(value);
  };

  return {
    status, activeId, error, rate, supported,
    hasVoice: Boolean(selectSpeechVoice(voices, language)),
    play, pause, resume, stop, stopFor, changeRate,
  };
}

export type SpeechController = ReturnType<typeof useSpeechSynthesis>;
