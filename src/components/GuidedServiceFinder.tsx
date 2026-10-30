import { useRef, useState } from "react";
import { Building2, FileText, House, Landmark, Store, Trees } from "lucide-react";
import { serviceCategories, serviceIntents, type CivicCategory } from "../data/service-intents";
import { districtResource } from "../data/district";
import { matchCivicServices } from "../lib/service-matcher";
import { discoveryTranslations } from "../translations/discovery";
import type { Language } from "../types/service";
import type { SpeechController } from "../hooks/useSpeechSynthesis";
import ListenToPageControls from "./ListenToPageControls";
import ServiceRecommendation from "./ServiceRecommendation";

const icons = { property: House, development: Building2, records: FileText, parks: Trees, business: Store, government: Landmark };

export default function GuidedServiceFinder({ language, speech, onMeetings }: {
  language: Language; speech: SpeechController; onMeetings: () => void;
}) {
  const [category, setCategory] = useState<CivicCategory | null>(null);
  const [intent, setIntent] = useState<string | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const t = discoveryTranslations[language];
  const selected = serviceCategories.find((entry) => entry.id === category);
  const issue = serviceIntents.find((entry) => entry.id === intent);
  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());
  const instructions = selected
    ? `${selected.title[language]}. ${t.chooseIssue}. ${serviceIntents.filter((entry) => entry.category === category).map((entry) => entry.question[language]).join(" ")}`
    : `${t.heading}. ${t.description}. ${serviceCategories.map((entry) => entry.title[language]).join(". ")}`;

  return (
    <section className="guided-finder" aria-labelledby="guided-heading">
      <h2 id="guided-heading" tabIndex={-1} ref={headingRef}>{selected ? selected.title[language] : t.heading}</h2>
      <p>{t.description}</p>
      {category ? (
        <>
          <div className="guided-navigation">
            <button type="button" className="secondary-button" onClick={() => { speech.stop(); setCategory(null); setIntent(null); focusHeading(); }}>{t.back}</button>
            {intent && <button type="button" className="secondary-button" onClick={() => { speech.stop(); setCategory(null); setIntent(null); focusHeading(); }}>{t.reset}</button>}
          </div>
          <h3>{t.chooseIssue}</h3>
          <div className="guided-issues">
            {serviceIntents.filter((entry) => entry.category === category).map((entry) => (
              <button type="button" className="assistant-suggestion" key={entry.id} aria-pressed={intent === entry.id} onClick={() => { speech.stop(); setIntent(entry.id); }}>{entry.question[language]}</button>
            ))}
          </div>
        </>
      ) : (
        <div className="guided-categories">
          {serviceCategories.map((entry) => {
            const Icon = icons[entry.id];
            return (
              <button type="button" className="guided-category" key={entry.id} onClick={() => { speech.stop(); setCategory(entry.id); focusHeading(); }}>
                <Icon size={24} aria-hidden="true" />
                <span><strong>{entry.title[language]}</strong><span>{entry.description[language]}</span></span>
              </button>
            );
          })}
        </div>
      )}
      {issue ? <ServiceRecommendation match={matchCivicServices(issue.question[language], language, issue.id)} language={language} speech={speech} onMeetings={onMeetings} />
        : <ListenToPageControls text={instructions} language={language} speech={speech} />}
      <p className="verification-note">{t.notice}</p>
      <details className="district-map" onToggle={(event) => setMapOpen(event.currentTarget.open)}>
        <summary>{t.mapTitle}</summary>
        {mapOpen && (
          <div className="district-map-content">
            <figure>
              <a href={`${import.meta.env.BASE_URL}mableton-district-reference.png`} target="_blank" rel="noreferrer" aria-label={t.mapOpen}>
                <img src={`${import.meta.env.BASE_URL}mableton-district-reference.png`} alt={t.mapAlt} width="490" height="500" loading="lazy" />
              </a>
              <figcaption>{t.mapNotice}</figcaption>
            </figure>
            <a className="primary-button" href={districtResource.sourceUrl} target="_blank" rel="noreferrer">{t.district}<span aria-hidden="true"> ↗</span></a>
            <ListenToPageControls text={`${t.mapTitle}. ${t.mapNotice}`} language={language} speech={speech} />
          </div>
        )}
      </details>
    </section>
  );
}
