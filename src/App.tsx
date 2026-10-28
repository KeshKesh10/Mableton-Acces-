import { useEffect, useMemo, useState } from "react";
import servicesJson from "./data/services.json";
import { translations } from "./translations/translations";
import type {
  Language,
  LocalizedText,
  Service,
  ServiceCategory,
} from "./types/service";

const categories: ServiceCategory[] = [
  "government",
  "resident-resources",
  "planning",
  "city-clerk",
  "public-participation",
];

const speechLocales: Record<Language, string> = {
  en: "en-US",
  es: "es-ES",
  zh: "zh-CN",
  vi: "vi-VN",
  ko: "ko-KR",
  pt: "pt-BR",
};

const languageNames: Record<Language, string> = {
  en: "English",
  es: "español",
  zh: "chino",
  vi: "vietnamita",
  ko: "coreano",
  pt: "portugués",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return (
    isRecord(value) &&
    typeof value.en === "string" &&
    typeof value.es === "string" &&
    typeof value.zh === "string" &&
    typeof value.vi === "string" &&
    typeof value.ko === "string" &&
    typeof value.pt === "string"
  );
}

function isService(value: unknown): value is Service {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.category === "string" &&
    categories.some((category) => category === value.category) &&
    isLocalizedText(value.name) &&
    isLocalizedText(value.description) &&
    isLocalizedText(value.agency) &&
    isLocalizedText(value.instructions) &&
    typeof value.sourceName === "string" &&
    typeof value.sourceUrl === "string" &&
    value.sourceUrl.startsWith("https://") &&
    typeof value.checkedAt === "string" &&
    value.verificationStatus === "link-only"
  );
}

const services = servicesJson.map((service, index) => {
  if (!isService(service)) {
    throw new Error(`Invalid service data at index ${index} in services.json`);
  }
  return service;
});

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategory | "all">("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [textScale, setTextScale] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [speechMessage, setSpeechMessage] = useState("");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
    document.documentElement.style.fontSize = `${textScale}%`;
    document.title = `${t.brand} | ${t.tagline}`;
    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, [language, textScale, t.brand, t.tagline]);

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(language);
    return services.filter((service) => {
      const matchesCategory =
        category === "all" || service.category === category;
      const searchableText = [
        service.name[language],
        service.description[language],
        service.agency[language],
        t.categoryNames[service.category],
      ]
        .join(" ")
        .toLocaleLowerCase(language);
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [category, language, query, t.categoryNames]);

  function readDescription(service: Service) {
    setSpeechMessage("");
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setSpeechMessage(t.speechUnavailable);
      return;
    }

    window.speechSynthesis.cancel();
    const locale = speechLocales[language];
    const voice = window.speechSynthesis
      .getVoices()
      .find((item) => item.lang.toLowerCase().startsWith(language));
    if (!voice) {
      setSpeechMessage(t.voiceUnavailable(languageNames[language]));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      `${service.name[language]}. ${service.description[language]} ${service.instructions[language]}`,
    );
    utterance.lang = voice.lang || locale;
    utterance.voice = voice;
    utterance.onerror = () => setSpeechMessage(t.speechError);
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechMessage("");
  }

  return (
    <div
      className={`app-shell${highContrast ? " high-contrast" : ""}`}
    >
      <a className="skip-link" href="#main-content">
        {language === "en" ? "Skip to main content" : "Saltar al contenido principal"}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#top"
            aria-label={`${t.brand} — ${language === "en" ? "home" : "inicio"}`}
            onClick={() => setSelectedService(null)}
          >
            <span className="brand-mark" aria-hidden="true">M</span>
            <span>{t.brand}</span>
          </a>
          <div className="header-controls">
            <label htmlFor="language-select">{t.language}</label>
            <select
              id="language-select"
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value as Language);
                setSpeechMessage("");
                if ("speechSynthesis" in window) window.speechSynthesis.cancel();
              }}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="zh">中文（简体）</option>
              <option value="vi">Tiếng Việt</option>
              <option value="ko">한국어</option>
              <option value="pt">Português</option>
            </select>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="page-title">
          <div className="hero-content">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1 id="page-title">{t.tagline}</h1>
            <p className="hero-description">{t.introduction}</p>
            <p className="prototype-notice">{t.prototypeNotice}</p>
          </div>
        </section>

        <div className="content-layout">
          <aside className="accessibility-panel" aria-labelledby="accessibility-heading">
            <h2 id="accessibility-heading">{t.accessibilityHeading}</h2>
            <div className="text-size-control">
              <span>{t.textSize}: {textScale}%</span>
              <div className="button-pair">
                <button
                  type="button"
                  className="icon-button"
                  aria-label={t.decreaseText}
                  onClick={() => setTextScale((size) => Math.max(85, size - 5))}
                >
                  A−
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label={t.increaseText}
                  onClick={() => setTextScale((size) => Math.min(140, size + 5))}
                >
                  A+
                </button>
              </div>
            </div>
            <label className="contrast-toggle">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(event) => setHighContrast(event.target.checked)}
              />
              <span>{t.highContrast}</span>
            </label>
          </aside>

          <section className="directory" aria-labelledby="directory-heading">
            <div className="directory-heading">
              <div>
                <p className="eyebrow">{t.cityResources}</p>
                <h2 id="directory-heading">{t.resourcesHeading}</h2>
              </div>
              <p className="result-count" aria-live="polite">
                {t.resultCount(filteredServices.length)}
              </p>
            </div>

            <div className="source-notice" role="note">
              <span className="notice-icon" aria-hidden="true">i</span>
              <p>{t.sourceNotice}</p>
            </div>

            <div className="search-filters">
              <div className="field-group">
                <label htmlFor="service-search">{t.searchLabel}</label>
                <div className="search-input-wrap">
                  <span className="search-icon" aria-hidden="true">⌕</span>
                  <input
                    id="service-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={t.searchPlaceholder}
                  />
                </div>
              </div>
              <div className="field-group">
                <label htmlFor="category-select">{t.categoryLabel}</label>
                <select
                  id="category-select"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as ServiceCategory | "all")
                  }
                >
                  <option value="all">{t.allCategories}</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {t.categoryNames[item]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedService ? (
              <article className="detail-card" aria-labelledby="detail-title">
                <button
                  type="button"
                  className="back-button"
                  onClick={() => {
                    stopSpeech();
                    setSelectedService(null);
                  }}
                >
                  <span aria-hidden="true">←</span> {t.backToResults}
                </button>
                <span className="category-pill">
                  {t.categoryNames[selectedService.category]}
                </span>
                <h2 id="detail-title">{selectedService.name[language]}</h2>
                <p className="detail-description">
                  {selectedService.description[language]}
                </p>
                <dl className="detail-list">
                  <div>
                    <dt>{t.agency}</dt>
                    <dd>{selectedService.agency[language]}</dd>
                  </div>
                  <div>
                    <dt>{t.accessInstructions}</dt>
                    <dd>{selectedService.instructions[language]}</dd>
                  </div>
                  <div>
                    <dt>{t.officialSource}</dt>
                    <dd>{selectedService.sourceName}</dd>
                  </div>
                </dl>
                <div className="detail-actions">
                  <a
                    className="primary-button"
                    href={selectedService.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.visitSource}<span className="external-icon" aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => readDescription(selectedService)}
                  >
                    {t.speech}
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={stopSpeech}
                  >
                    {t.stopSpeech}
                  </button>
                </div>
                {speechMessage && (
                  <p className="status-message" role="status">{speechMessage}</p>
                )}
                <p className="verification-note">
                  {t.sourceCouldNotBeReviewed} · {selectedService.checkedAt}
                </p>
              </article>
            ) : filteredServices.length > 0 ? (
              <div className="service-grid">
                {filteredServices.map((service) => (
                  <article className="service-card" key={service.id}>
                    <span className="card-icon" aria-hidden="true">
                      {categoryIcon[service.category]}
                    </span>
                    <p className="card-category">{t.categoryNames[service.category]}</p>
                    <h3>{service.name[language]}</h3>
                    <p className="card-description">{service.description[language]}</p>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setSelectedService(service)}
                    >
                      {t.openDetails}<span aria-hidden="true"> →</span>
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state" role="status">
                <span aria-hidden="true">⌕</span>
                <p>{t.noResults}</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-title">{t.brand}</p>
          <p>{t.footerLabel}</p>
        </div>
        <a href="https://www.mableton.gov/" target="_blank" rel="noreferrer">
          {t.cityResources}<span className="external-icon" aria-hidden="true">↗</span>
        </a>
      </footer>
    </div>
  );
}

const categoryIcon: Record<ServiceCategory, string> = {
  government: "⌂",
  "resident-resources": "▤",
  planning: "⌖",
  "city-clerk": "▣",
  "public-participation": "☷",
};

export default App;
