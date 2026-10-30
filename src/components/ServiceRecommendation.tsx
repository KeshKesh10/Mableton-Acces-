import { fallbackResource, type CivicMatch } from "../lib/service-matcher";
import { discoveryTranslations } from "../translations/discovery";
import type { Language } from "../types/service";
import type { SpeechController } from "../hooks/useSpeechSynthesis";
import ListenToPageControls from "./ListenToPageControls";

export default function ServiceRecommendation({ match, language, speech, onMeetings }: {
  match: CivicMatch; language: Language; speech: SpeechController; onMeetings: () => void;
}) {
  const t = discoveryTranslations[language];
  const resources = match.unresolved ? [fallbackResource] : match.resources;
  const text = [
    t.result, match.unresolved ? t.fallback : resources.length > 1 ? t.ambiguous : "",
    ...resources.flatMap((resource) => [resource.name[language], resource.description[language]]),
    t.notice,
  ].join(". ");
  return (
    <section className="guided-results" aria-label={t.result}>
      <h3>{t.result}</h3>
      <p role="status">{match.unresolved ? t.fallback : `${t.result}: ${resources.map((resource) => resource.name[language]).join("; ")}.`}</p>
      {!match.unresolved && resources.length > 1 && <p>{t.ambiguous}</p>}
      <div className="recommendation-grid">
        {resources.map((resource) => (
          <article className="service-card" key={resource.id}>
            <h4>{resource.name[language]}</h4>
            <p>{resource.description[language]}</p>
            <p className="verification-note">{t.checked}: {resource.checkedAt}{resource.linkOnly && <> · {t.linkOnly}</>}</p>
            <a className="primary-button" href={resource.sourceUrl} target="_blank" rel="noreferrer">{t.open}<span aria-hidden="true"> ↗</span></a>
          </article>
        ))}
      </div>
      {match.intentIds.includes("meetings") && !match.unresolved && (
        <button type="button" className="secondary-button" onClick={onMeetings}>{t.meetings}</button>
      )}
      <ListenToPageControls text={text} language={language} speech={speech} />
    </section>
  );
}
