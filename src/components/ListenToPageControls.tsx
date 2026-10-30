import { useEffect, useId } from "react";
import type { SpeechController } from "../hooks/useSpeechSynthesis";
import { discoveryTranslations } from "../translations/discovery";
import type { Language } from "../types/service";

export default function ListenToPageControls({ text, language, speech }: {
  text: string; language: Language; speech: SpeechController;
}) {
  const id = useId();
  const t = discoveryTranslations[language];
  const { stopFor } = speech;
  useEffect(() => () => stopFor(id), [id, text, language, stopFor]);
  const current = speech.activeId === id;
  const status = current ? speech.status : "idle";
  const error = current ? speech.error : null;
  const notice = !speech.supported ? t.unavailable
    : error ? t[error]
    : !speech.hasVoice ? t.noVoice
    : status === "speaking" ? t.speaking
    : status === "paused" ? t.paused : "";

  return (
    <details className="listen-controls">
      <summary>{t.listen}</summary>
      <div className="listen-actions">
        <button type="button" className="secondary-button" disabled={!speech.supported || !text.trim() || status !== "idle"} onClick={() => speech.play(id, text)}>{t.play}</button>
        <button type="button" className="secondary-button" disabled={status !== "speaking"} onClick={speech.pause}>{t.pause}</button>
        <button type="button" className="secondary-button" disabled={status !== "paused"} onClick={speech.resume}>{t.resume}</button>
        <button type="button" className="secondary-button" disabled={!current || (status === "idle" && !error)} onClick={speech.stop}>{t.stop}</button>
        <button type="button" className="secondary-button" disabled={!speech.supported || !text.trim()} onClick={() => speech.play(id, text)}>{t.replay}</button>
        <label htmlFor={`${id}-rate`}>{t.rate}</label>
        <select id={`${id}-rate`} value={speech.rate} onChange={(event) => speech.changeRate(Number(event.target.value))}>
          {[0.75, 1, 1.25, 1.5].map((rate) => <option key={rate} value={rate}>{rate}x</option>)}
        </select>
      </div>
      <p className="speech-status" role="status">{notice}</p>
    </details>
  );
}
