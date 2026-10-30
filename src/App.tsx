import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import departmentsJson from "./data/departments.json";
import { departmentDetailLabels, departmentGuides } from "./data/department-guides";
import officialUpdateLinks from "./data/official-updates.json";
import servicesJson from "./data/services.json";
import { serviceCategories, serviceIntents, type ServiceIntent } from "./data/service-intents";
import { fetchCityCalendar } from "./lib/city-calendar";
import { isOfficialSourceUrl } from "./lib/official-sources";
import { matchCivicServices, type CivicMatch } from "./lib/service-matcher";
import { speechLocales } from "./lib/speech";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import ListenToPageControls from "./components/ListenToPageControls";
import GuidedServiceFinder from "./components/GuidedServiceFinder";
import ServiceRecommendation from "./components/ServiceRecommendation";
import HomePhotoCarousel from "./components/HomePhotoCarousel";
import { MAX_CONVERSATION_TURNS } from "./lib/conversation";
import {
  assistantTranslations,
  translations,
} from "./translations/translations";
import { meetingTranslations } from "./translations/meeting";
import { discoveryTranslations } from "./translations/discovery";
import type {
  Department,
  Language,
  LocalizedText,
  Service,
  ServiceCategory,
} from "./types/service";
import type {
  CityCalendarData,
  CityMeeting,
  MeetingDocument,
} from "./types/meeting";

const PdfPreview = lazy(() => import("./components/PdfPreview"));

const categories: ServiceCategory[] = [
  "government",
  "resident-resources",
  "planning",
  "city-clerk",
  "public-participation",
];

const appViews = ["services", "help", "departments", "updates"] as const;
type AppView = (typeof appViews)[number];
const helpModes = ["ai", "guided", "local"] as const;
type HelpMode = (typeof helpModes)[number];

interface AssistantSource {
  id: string;
  title: string;
  url: string;
  checkedAt: string;
  retrievedAt?: string;
}

interface AssistantResponse {
  answer: string;
  sources: AssistantSource[];
  status: "answered" | "unsupported";
}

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

function isDepartment(value: unknown): value is Department {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    isLocalizedText(value.name) &&
    isLocalizedText(value.description) &&
    typeof value.sourceName === "string" &&
    typeof value.sourceUrl === "string" &&
    value.sourceUrl.startsWith("https://") &&
    typeof value.checkedAt === "string"
  );
}

function isAssistantResponse(value: unknown): value is AssistantResponse {
  if (
    !isRecord(value) ||
    typeof value.answer !== "string" ||
    (value.status !== "answered" && value.status !== "unsupported") ||
    !Array.isArray(value.sources) ||
    value.sources.length > 4 ||
    (value.status === "answered" && value.sources.length === 0) ||
    (value.status === "unsupported" && value.sources.length > 0)
  ) {
    return false;
  }

  return value.sources.every(
    (source) =>
      isRecord(source) &&
      typeof source.id === "string" &&
      typeof source.title === "string" &&
      typeof source.checkedAt === "string" &&
      typeof source.url === "string" &&
      isOfficialSourceUrl(source.url) &&
      (source.retrievedAt === undefined ||
        (typeof source.retrievedAt === "string" && Number.isFinite(Date.parse(source.retrievedAt)))),
  );
}

function meetingDateTime(value: string, language: Language): string {
  // CivicClerk encodes the City's published wall-clock time with a Z suffix.
  return new Intl.DateTimeFormat(speechLocales[language], {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

function documentTypeLabel(
  document: MeetingDocument,
  labels: (typeof meetingTranslations)[Language],
): string {
  const type = `${document.type} ${document.name}`.toLocaleLowerCase();
  if (type.includes("minute")) return labels.minutes;
  if (type.includes("packet")) return labels.agendaPacket;
  if (type.includes("agenda")) return labels.agenda;
  return labels.document;
}

const services = servicesJson.map((service, index) => {
  if (!isService(service)) {
    throw new Error(`Invalid service data at index ${index} in services.json`);
  }
  return service;
});

const departments = departmentsJson.map((department, index) => {
  const guide = departmentGuides[department.id];
  if (!isDepartment(department) || !isLocalizedText(guide)) {
    throw new Error(`Invalid department data at index ${index} in departments.json`);
  }
  return department;
});

function findServices(
  query: string,
  language: Language,
  categoryNames: Record<ServiceCategory, string>,
): Service[] {
  const normalizedQuery = query.trim().toLocaleLowerCase(language);
  if (!normalizedQuery) return services;

  return services.filter((service) => {
    const searchableText = [
      service.name[language],
      service.description[language],
      service.agency[language],
      categoryNames[service.category],
    ]
      .join(" ")
      .toLocaleLowerCase(language);
    return searchableText.includes(normalizedQuery);
  });
}

function findDepartments(query: string, language: Language): Department[] {
  const normalizedQuery = query.trim().toLocaleLowerCase(language);
  if (!normalizedQuery) return departments;

  return departments.filter((department) =>
    [
      department.name[language],
      department.description[language],
      departmentGuides[department.id][language],
    ]
      .join(" ")
      .toLocaleLowerCase(language)
      .includes(normalizedQuery),
  );
}

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeView, setActiveView] = useState<AppView>("services");
  const [helpMode, setHelpMode] = useState<HelpMode>("ai");
  const [query, setQuery] = useState("");
  const [departmentQuery, setDepartmentQuery] = useState("");
  const [expandedDepartment, setExpandedDepartment] = useState<string | null>(null);
  const [expandedMeeting, setExpandedMeeting] = useState<number | null>(null);
  const [meetingPeriod, setMeetingPeriod] = useState<"upcoming" | "recent">("upcoming");
  const [residentQuestion, setResidentQuestion] = useState("");
  const [residentMatch, setResidentMatch] = useState<CivicMatch | null>(null);
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [conversation, setConversation] = useState<{ question: string; response: AssistantResponse }[]>([]);
  const assistantAnswer = conversation.at(-1)?.response;
  const [assistantMessage, setAssistantMessage] = useState("");
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [category, setCategory] = useState<ServiceCategory | "all">("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [textScale, setTextScale] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [calendarData, setCalendarData] = useState<CityCalendarData | null>(null);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [calendarError, setCalendarError] = useState(false);
  const [calendarRequestId, setCalendarRequestId] = useState(0);
  const [selectedDocument, setSelectedDocument] = useState<MeetingDocument | null>(
    null,
  );
  const assistantResponseRef = useRef<HTMLDivElement>(null);
  const assistantRequestRef = useRef<AbortController | null>(null);
  const documentPreviewRef = useRef<HTMLElement>(null);
  const previewTriggerRef = useRef<HTMLButtonElement | null>(null);
  const t = translations[language];
  const meetingText = meetingTranslations[language];
  const departmentText = departmentDetailLabels[language];
  const discovery = discoveryTranslations[language];
  const speech = useSpeechSynthesis(language, `${activeView}:${helpMode}`);
  const stopSpeech = speech.stop;
  useEffect(() => () => {
    assistantRequestRef.current?.abort();
    assistantRequestRef.current = null;
  }, []);
  const ai = assistantTranslations[language];
  const assistantLanguage = language === "es" ? "es" : language === "en" ? "en" : null;
  const assistantEnabled = import.meta.env.VITE_AI_ENABLED === "true";
  const pageHeading =
    activeView === "services"
      ? t.tagline
      : activeView === "help"
        ? discovery.helpHeading
        : activeView === "departments"
        ? t.departmentsHeading
        : t.updatesHeading;
  const pageDescription =
    activeView === "services"
      ? t.introduction
      : activeView === "help"
        ? discovery.helpDescription
        : activeView === "departments"
        ? t.departmentsDescription
        : meetingText.description;

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
    document.documentElement.style.fontSize = `${textScale}%`;
    document.title = `${t.brand} | ${pageHeading}`;
    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, [language, pageHeading, textScale, t.brand]);

  useEffect(() => {
    if (activeView !== "updates" || calendarData) return;

    const controller = new AbortController();
    let isCurrent = true;
    setCalendarLoading(true);
    setCalendarError(false);

    async function loadCalendar() {
      try {
        const body = await fetchCityCalendar(controller.signal);
        if (isCurrent) setCalendarData(body);
      } catch {
        if (isCurrent && !controller.signal.aborted) setCalendarError(true);
      } finally {
        if (isCurrent) setCalendarLoading(false);
      }
    }

    void loadCalendar();
    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [activeView, calendarData, calendarRequestId]);

  useEffect(() => {
    if (selectedDocument && activeView === "updates") {
      documentPreviewRef.current?.focus({ preventScroll: true });
      documentPreviewRef.current?.scrollIntoView({ block: "start" });
    }
  }, [selectedDocument, activeView]);

  function closeDocumentPreview() {
    setSelectedDocument(null);
    previewTriggerRef.current?.focus();
  }

  function renderDocumentPreview() {
    if (!selectedDocument) return null;
    return (
      <section
        id="document-preview"
        className="document-preview"
        aria-label={selectedDocument.name}
        ref={documentPreviewRef}
        tabIndex={-1}
      >
        <div className="document-preview-heading">
          <h4>{selectedDocument.name}</h4>
          <button
            type="button"
            className="secondary-button"
            onClick={closeDocumentPreview}
          >
            {meetingText.closePreview}
          </button>
        </div>
        <Suspense fallback={<p role="status">{meetingText.pdfLoading}</p>}>
          <PdfPreview
            key={selectedDocument.id}
            document={selectedDocument}
            language={language}
          />
        </Suspense>
        <a href={selectedDocument.url} target="_blank" rel="noreferrer">
          {meetingText.openDocument}
          <span className="external-icon" aria-hidden="true">↗</span>
        </a>
      </section>
    );
  }

  const filteredServices = useMemo(() => {
    const results = findServices(query, language, t.categoryNames);
    return category === "all"
      ? results
      : results.filter((service) => service.category === category);
  }, [category, language, query, t.categoryNames]);

  const filteredDepartments = useMemo(
    () => findDepartments(departmentQuery, language),
    [departmentQuery, language],
  );

  const localizedUpdateLinks = [
    {
      ...officialUpdateLinks[0],
      title: t.calendarTitle,
      description: t.calendarDescription,
    },
    {
      ...officialUpdateLinks[1],
      title: t.agendasTitle,
      description: t.agendasDescription,
    },
    {
      ...officialUpdateLinks[2],
      title: t.archivesTitle,
      description: t.archivesDescription,
    },
  ];

  function renderMeetingSection(
    heading: string,
    emptyMessage: string,
    meetings: CityMeeting[],
  ) {
    return (
      <section className="meeting-section" aria-label={heading}>
        <h2>{heading}</h2>
        {meetings.length > 0 ? (
          <div className="meeting-grid compact-list" role="group" aria-label={heading} tabIndex={0}>
            {meetings.map((meeting) => (
              <article className="meeting-card" key={meeting.id}>
                <h3>
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={expandedMeeting === meeting.id}
                    aria-controls={`meeting-${meeting.id}`}
                    onClick={() => {
                      setExpandedMeeting((current) =>
                        current === meeting.id ? null : meeting.id,
                      );
                      setSelectedDocument(null);
                    }}
                  >
                    <span>
                      <span className="meeting-date">
                        {meetingDateTime(meeting.startsAt, language)}
                      </span>
                      <span>{meeting.title}</span>
                    </span>
                    <span className="accordion-action">
                      {expandedMeeting === meeting.id
                        ? meetingText.collapse
                        : meetingText.expand}
                      <span aria-hidden="true">{expandedMeeting === meeting.id ? " −" : " +"}</span>
                    </span>
                  </button>
                </h3>
                <div id={`meeting-${meeting.id}`} hidden={expandedMeeting !== meeting.id}>
                  {expandedMeeting === meeting.id && (
                    <>
                      {meeting.category && (
                        <p className="meeting-category">{meeting.category}</p>
                      )}
                      {meeting.description && (
                        <p className="meeting-description">{meeting.description}</p>
                      )}
                      {meeting.location && (
                        <p className="meeting-location">
                          <strong>{meetingText.location}:</strong> {meeting.location}
                        </p>
                      )}
                      {meeting.documents.length > 0 && (
                        <div className="meeting-documents">
                          <h4>{meetingText.documentsHeading}</h4>
                          <ul>
                            {meeting.documents.map((document) => (
                              <li key={document.id}>
                                <span>
                                  <span className="meeting-document-type">
                                    {documentTypeLabel(document, meetingText)}
                                  </span>
                                  <a
                                    href={document.url}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {document.name}
                                    <span className="external-icon" aria-hidden="true">↗</span>
                                  </a>
                                </span>
                                <button
                                  type="button"
                                  className="text-link"
                                  aria-controls="document-preview"
                                  aria-expanded={selectedDocument?.id === document.id}
                                  onClick={(event) => {
                                    previewTriggerRef.current = event.currentTarget;
                                    setSelectedDocument((current) =>
                                      current?.id === document.id ? null : document,
                                    );
                                  }}
                                >
                                  {selectedDocument?.id === document.id
                                    ? meetingText.hidePreview
                                    : meetingText.previewDocument}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="meeting-actions">
                        {meeting.videoUrl && (
                          <a
                            className="secondary-button"
                            href={meeting.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {meetingText.watchMeeting}
                            <span className="external-icon" aria-hidden="true">↗</span>
                          </a>
                        )}
                        <a
                          className="text-link"
                          href={meeting.eventUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {meetingText.openMeeting}
                          <span className="external-icon" aria-hidden="true">↗</span>
                        </a>
                      </div>
                      {meeting.documents.some((document) => document.id === selectedDocument?.id) &&
                        renderDocumentPreview()}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="meeting-empty">{emptyMessage}</p>
        )}
      </section>
    );
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % appViews.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + appViews.length) % appViews.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = appViews.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextView = appViews[nextIndex];
    navigateToView(nextView);
    document.getElementById(`tab-${nextView}`)?.focus();
  }

  function navigateToView(view: AppView) {
    setActiveView(view);
    stopSpeech();
    window.scrollTo(0, 0);
  }

  function getResidentHelp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = residentQuestion.trim();
    if (!question) return;

    stopSpeech();
    setResidentMatch(matchCivicServices(question, language));
  }

  function openHomeTopic(intent: ServiceIntent) {
    setResidentQuestion(intent.question[language]);
    setResidentMatch(matchCivicServices(intent.question[language], language, intent.id));
    setHelpMode("local");
    navigateToView("help");
    document.getElementById("tab-help")?.focus();
  }

  async function askAssistant(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = assistantQuestion.trim();
    if (!question || !assistantLanguage || !assistantEnabled) {
      setAssistantMessage(
        assistantEnabled ? ai.languageNotice : ai.staticUnavailable,
      );
      return;
    }

    setAssistantLoading(true);
    stopSpeech();
    setAssistantMessage("");
    const controller = new AbortController();
    assistantRequestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 80_000);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question, language: assistantLanguage,
          history: conversation.map((turn) => ({ question: turn.question, answer: turn.response.answer })),
        }),
        signal: controller.signal,
      });
      const body: unknown = await response.json();
      if (assistantRequestRef.current !== controller) return;

      if (response.status === 429) {
        setAssistantMessage(ai.rateLimited);
        return;
      }
      if (isRecord(body) && body.error === "sources_unavailable") {
        setAssistantMessage(ai.sourcesUnavailable);
        return;
      }
      if (isRecord(body) && body.error === "assistant_timeout") {
        setAssistantMessage(ai.timeout);
        return;
      }
      if (!response.ok || !isAssistantResponse(body)) {
        setAssistantMessage(ai.unavailable);
        return;
      }

      setConversation((turns) => [...turns, { question, response: body }].slice(-MAX_CONVERSATION_TURNS));
      setAssistantQuestion("");
      requestAnimationFrame(() => assistantResponseRef.current?.focus());
    } catch {
      if (assistantRequestRef.current === controller) {
        setAssistantMessage(controller.signal.aborted ? ai.timeout : ai.unavailable);
      }
    } finally {
      window.clearTimeout(timeout);
      if (assistantRequestRef.current === controller) {
        assistantRequestRef.current = null;
        setAssistantLoading(false);
      }
    }
  }

  const expandedDepartmentRecord = departments.find((entry) => entry.id === expandedDepartment);
  const pageSpeech = [
    pageHeading, pageDescription,
    activeView === "departments" && expandedDepartmentRecord
      ? `${expandedDepartmentRecord.name[language]}. ${expandedDepartmentRecord.description[language]}. ${departmentGuides[expandedDepartmentRecord.id][language]}`
      : "",
    activeView === "services" && selectedService
      ? `${selectedService.name[language]}. ${selectedService.description[language]}. ${selectedService.instructions[language]}`
      : "",
    activeView === "help" && helpMode === "ai" ? assistantAnswer?.answer ?? "" : "",
    activeView === "updates"
      ? (meetingPeriod === "upcoming" ? calendarData?.upcomingEvents : calendarData?.recentEvents)
        ?.filter((meeting) => meeting.id === expandedMeeting)
        .map((meeting) => `${meeting.title}. ${meetingDateTime(meeting.startsAt, language)}. ${meeting.description ?? ""} ${meeting.location ?? ""}`).join(" ") ?? ""
      : "",
  ].filter(Boolean).join(". ");

  return (
    <div
      className={`app-shell${highContrast ? " high-contrast" : ""}`}
    >
      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#top"
            aria-label={`${t.brand} — ${t.homeLabel}`}
            onClick={() => {
              setSelectedService(null);
              navigateToView("services");
            }}
          >
            <img
              className="brand-logo"
              src="mableton-access-logo.svg"
              alt=""
              width="360"
              height="72"
            />
          </a>
          <nav className="main-navigation" aria-label={t.mainNavigation}>
            <div
              className="navigation-tabs"
              role="tablist"
              aria-label={t.primaryNavigation}
            >
              {appViews.map((view, index) => (
                <button
                  key={view}
                  id={`tab-${view}`}
                  type="button"
                  role="tab"
                  aria-selected={activeView === view}
                  aria-controls="main-view"
                  tabIndex={activeView === view ? 0 : -1}
                  onClick={() => navigateToView(view)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {view === "services"
                    ? t.navServices
                    : view === "help"
                      ? discovery.helpNav
                      : view === "departments"
                      ? t.navDepartments
                      : t.navUpdates}
                </button>
              ))}
            </div>
          </nav>
          <div className="header-controls">
            <div className="language-control">
              <label htmlFor="language-select">{t.language}</label>
              <select
                id="language-select"
                value={language}
                onChange={(event) => {
                  setLanguage(event.target.value as Language);
                  stopSpeech();
                  setResidentMatch(null);
                  setConversation([]);
                  setAssistantMessage("");
                  assistantRequestRef.current?.abort();
                  assistantRequestRef.current = null;
                  setAssistantLoading(false);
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
          </div>
        </div>
      </header>

      <main id="main-content">
        <section
          className={`hero ${activeView === "services" ? "hero-home" : "hero-compact"}`}
          id="top"
          aria-labelledby="page-title"
        >
          {activeView === "services" && <HomePhotoCarousel language={language} highContrast={highContrast} />}
          <div className="hero-content">
            <div className={activeView === "services" ? "hero-welcome" : undefined}>
            <p className="eyebrow">
              {activeView === "services"
                ? t.heroEyebrow
                : activeView === "help"
                  ? discovery.helpNav
                  : activeView === "departments"
                  ? t.navDepartments
                  : t.navUpdates}
            </p>
            <h1 id="page-title">{pageHeading}</h1>
            <p className="hero-description">{pageDescription}</p>
            {activeView === "services" && (
              <div className="welcome-actions">
                <button type="button" className="primary-button" onClick={() => {
                  navigateToView("help");
                  document.getElementById("tab-help")?.focus();
                }}>{discovery.helpNav}<span aria-hidden="true"> →</span></button>
                <button type="button" className="secondary-button" onClick={() => {
                  navigateToView("departments");
                  document.getElementById("tab-departments")?.focus();
                }}>{t.navDepartments}</button>
              </div>
            )}
            <ListenToPageControls text={pageSpeech} language={language} speech={speech} />
            </div>
          </div>
        </section>

        <div className="content-layout">
          <section
            className="view-panel"
            id="main-view"
            role="tabpanel"
            aria-labelledby={`tab-${activeView}`}
            tabIndex={0}
          >
        {activeView === "services" && (
          <section className="home-topics" aria-labelledby="home-topics-heading">
            <h2 id="home-topics-heading">{discovery.howDoI}</h2>
            <p>{discovery.homeTopics}</p>
            <div className="home-topic-grid">
              {serviceCategories.map((topic) => (
                <section className="home-topic-group" key={topic.id} aria-labelledby={`home-topic-${topic.id}`}>
                  <h3 id={`home-topic-${topic.id}`}>{topic.title[language]}</h3>
                  <ul>
                    {serviceIntents.filter((intent) => intent.category === topic.id).map((intent) => (
                      <li key={intent.id}>
                        <button type="button" className="text-link" onClick={() => openHomeTopic(intent)}>
                          {intent.question[language]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        )}
        {activeView === "help" && (
          <div className="help-mode-switch" role="group" aria-label={discovery.helpModes}>
            {helpModes.map((mode) => (
              <button
                type="button"
                className="secondary-button"
                key={mode}
                aria-pressed={helpMode === mode}
                aria-controls="help-content"
                onClick={() => { stopSpeech(); setHelpMode(mode); }}
              >
                {mode === "ai" ? discovery.aiMode : mode === "guided" ? discovery.guidedMode : discovery.localMode}
              </button>
            ))}
          </div>
        )}
        {activeView === "help" && <div id="help-content">
        {helpMode === "ai" && (
          <section className="assistant-panel" aria-labelledby="assistant-heading">
            <div className="assistant-copy">
              <p className="eyebrow">{ai.automatedLabel}</p>
              <h2 id="assistant-heading">{ai.title}</h2>
              <p>{ai.description}</p>
              <p className="assistant-disclaimer">{discovery.aiPrivacy}</p>
              <p className="assistant-disclaimer">{discovery.freshQuestion}</p>
              <details className="assistant-about">
                <summary>{discovery.aboutAi}</summary>
                <p className="assistant-disclaimer">{ai.disclaimer}</p>
              </details>
            </div>
            <div className="assistant-content">
              <button type="button" className="secondary-button" disabled={!conversation.length && !assistantLoading}
                onClick={() => {
                  assistantRequestRef.current?.abort();
                  assistantRequestRef.current = null;
                  setAssistantLoading(false);
                  setConversation([]);
                  setAssistantQuestion("");
                  setAssistantMessage("");
                  stopSpeech();
                }}>{discovery.clearConversation}</button>
              <form className="helper-form" onSubmit={askAssistant}>
                <label htmlFor="assistant-question">{ai.questionLabel}</label>
                <div className="helper-input-row">
                  <input
                    id="assistant-question"
                    type="search"
                    value={assistantQuestion}
                    onChange={(event) => setAssistantQuestion(event.target.value)}
                    placeholder={ai.placeholder}
                    maxLength={500}
                    required
                    disabled={assistantLoading || !assistantLanguage || !assistantEnabled}
                  />
                  <button
                    type="submit"
                    className="helper-submit"
                    disabled={assistantLoading || !assistantLanguage || !assistantEnabled}
                  >
                    {assistantLoading ? ai.loading : ai.submit}
                  </button>
                </div>
              </form>
              <details className="assistant-examples">
                <summary>{ai.suggestionsLabel}</summary>
                <div className="assistant-suggestions">
                {ai.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="assistant-suggestion"
                    onClick={() => setAssistantQuestion(suggestion)}
                    disabled={assistantLoading || !assistantLanguage || !assistantEnabled}
                  >
                    {suggestion}
                  </button>
                ))}
                </div>
              </details>
              {!assistantEnabled ? (
                <p className="assistant-language-note" role="note">
                  {ai.staticUnavailable}
                </p>
              ) : !assistantLanguage ? (
                <p className="assistant-language-note">{ai.languageNotice}</p>
              ) : null}
              {assistantLoading && (
                <p className="helper-status" role="status" aria-live="polite">
                  {ai.loading}
                </p>
              )}
              {assistantMessage && (
                <p className="helper-status" role="status" aria-live="polite">
                  {assistantMessage}
                </p>
              )}
              {conversation.map((turn, index) => (
                <div
                  className="assistant-response"
                  key={index}
                  ref={index === conversation.length - 1 ? assistantResponseRef : undefined}
                  tabIndex={-1}
                  role="region"
                  aria-label={ai.responseLabel}
                >
                  <p><strong>{turn.question}</strong></p>
                  <p>{turn.response.answer}</p>
                  {turn.response.sources.length > 0 && (
                    <div className="assistant-sources">
                      <h3>{ai.sourcesLabel}</h3>
                      <ul>
                        {turn.response.sources.map((source) => (
                          <li key={source.id}>
                            <a href={source.url} target="_blank" rel="noreferrer">
                              {source.title}
                              <span className="external-icon" aria-hidden="true">↗</span>
                            </a>
                            <span className="assistant-source-date">
                              {source.retrievedAt ? ai.retrievedLabel : ai.checkedLabel}:{" "}
                              {source.retrievedAt
                                ? new Intl.DateTimeFormat(speechLocales[language], {
                                    dateStyle: "medium",
                                    timeZone: "America/New_York",
                                  }).format(new Date(source.retrievedAt))
                                : source.checkedAt}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <ListenToPageControls text={`${turn.question}. ${turn.response.answer}`} language={language} speech={speech} />
                </div>
              ))}
            </div>
          </section>
        )}

        {helpMode === "guided" && (
          <GuidedServiceFinder language={language} speech={speech} onMeetings={() => {
            navigateToView("updates");
            document.getElementById("tab-updates")?.focus();
          }} />
        )}

        {helpMode === "local" && (
        <section className="resident-helper" aria-labelledby="resident-helper-heading">
          <div className="helper-copy">
            <div className="helper-heading-row">
              <span className="helper-mark" aria-hidden="true">✦</span>
              <h2 id="resident-helper-heading">{t.residentHelp}</h2>
            </div>
            <p>{t.helperDescription}</p>
            <p className="helper-footnote">{t.helperFootnote}</p>
          </div>
          <form className="helper-form" onSubmit={getResidentHelp}>
            <label htmlFor="resident-question">{t.helperInputLabel}</label>
            <div className="helper-input-row">
              <input
                id="resident-question"
                type="search"
                value={residentQuestion}
                onChange={(event) => {
                  setResidentQuestion(event.target.value);
                  setResidentMatch(null);
                  stopSpeech();
                }}
                placeholder={t.helperPlaceholder}
                required
              />
              <button type="submit" className="helper-submit">
                {t.helperSubmit}<span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
          {residentMatch && (
            <ServiceRecommendation match={residentMatch} language={language} speech={speech} onMeetings={() => {
              navigateToView("updates");
              document.getElementById("tab-updates")?.focus();
            }} />
          )}
        </section>
        )}
        </div>}

          {activeView === "services" && (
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
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setSelectedService(null);
                    }}
                    placeholder={t.searchPlaceholder}
                  />
                </div>
              </div>
              <div className="field-group">
                <label htmlFor="category-select">{t.categoryLabel}</label>
                <select
                  id="category-select"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value as ServiceCategory | "all");
                    setSelectedService(null);
                  }}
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
                </div>
                <ListenToPageControls text={`${selectedService.name[language]}. ${selectedService.description[language]}. ${selectedService.instructions[language]}`} language={language} speech={speech} />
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
          )}

          {activeView === "departments" && (
            <section className="directory" aria-labelledby="page-title">
              <div className="directory-heading department-count">
                <p className="result-count" aria-live="polite">
                  {t.departmentResultCount(filteredDepartments.length)}
                </p>
              </div>

              <div className="source-notice" role="note">
                <span className="notice-icon" aria-hidden="true">i</span>
                <p>{t.departmentSourceNotice}</p>
              </div>

              <div className="search-filters department-search">
                <div className="field-group">
                  <label htmlFor="department-search">{t.departmentSearchLabel}</label>
                  <div className="search-input-wrap">
                    <span className="search-icon" aria-hidden="true">⌕</span>
                    <input
                      id="department-search"
                      type="search"
                      value={departmentQuery}
                      onChange={(event) => {
                        setDepartmentQuery(event.target.value);
                        setExpandedDepartment(null);
                      }}
                      placeholder={t.departmentSearchPlaceholder}
                    />
                  </div>
                </div>
              </div>

              {filteredDepartments.length > 0 ? (
                <div className="department-list compact-list" role="group" aria-label={t.departmentsHeading} tabIndex={0}>
                  {filteredDepartments.map((department) => (
                    <article className="service-card department-card" key={department.id}>
                      <h3>
                        <button
                          type="button"
                          className="accordion-trigger"
                          aria-expanded={expandedDepartment === department.id}
                          aria-controls={`department-${department.id}`}
                          onClick={() => setExpandedDepartment((current) =>
                            current === department.id ? null : department.id,
                          )}
                        >
                          <span>{department.name[language]}</span>
                          <span className="accordion-action">
                            {expandedDepartment === department.id ? meetingText.collapse : meetingText.expand}
                            <span aria-hidden="true">{expandedDepartment === department.id ? " −" : " +"}</span>
                          </span>
                        </button>
                      </h3>
                      <div id={`department-${department.id}`} hidden={expandedDepartment !== department.id}>
                        <p className="card-description">{department.description[language]}</p>
                        <div className="department-details">
                          <h4>{departmentText.help}</h4>
                          <p>{departmentGuides[department.id][language]}</p>
                          <h4>{departmentText.prepare}</h4>
                          <p>{departmentText.preparation}</p>
                          {(department.id === "city-clerk" ||
                            department.id === "community-development") && (
                            <button
                              type="button"
                              className="secondary-button"
                              onClick={() => {
                                navigateToView("updates");
                                document.getElementById("tab-updates")?.focus();
                              }}
                            >
                              {departmentText.meetings}
                            </button>
                          )}
                        </div>
                        {expandedDepartment === department.id && (
                          <ListenToPageControls text={`${department.name[language]}. ${department.description[language]}. ${departmentGuides[department.id][language]}. ${departmentText.preparation}`} language={language} speech={speech} />
                        )}
                        <p className="verification-note">
                          {t.departmentSource}: {department.sourceName}
                          <span aria-hidden="true"> · </span>
                          {t.departmentChecked}: {department.checkedAt}
                        </p>
                        <a
                          className="primary-button"
                          href={department.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${t.openOfficialPage}: ${department.name[language]}`}
                        >
                          {t.openOfficialPage}
                          <span className="external-icon" aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state" role="status">
                  <span aria-hidden="true">⌕</span>
                  <p>{t.departmentNoResults}</p>
                </div>
              )}
            </section>
          )}

          {activeView === "updates" && (
            <section className="directory" aria-labelledby="page-title">
              <div className="source-notice" role="note">
                <span className="notice-icon" aria-hidden="true">i</span>
                <p>{meetingText.sourceNotice}</p>
              </div>

              <div className="meeting-calendar">
                <div className="calendar-toolbar">
                  {calendarData && (
                    <p className="calendar-checked">
                      {meetingText.calendarChecked}:{" "}
                      {new Intl.DateTimeFormat(speechLocales[language], {
                        dateStyle: "medium",
                        timeStyle: "short",
                        timeZone: "America/New_York",
                      }).format(new Date(calendarData.checkedAt))}
                    </p>
                  )}
                  <button
                    type="button"
                    className="secondary-button"
                    disabled={calendarLoading}
                    onClick={() => {
                      setCalendarData(null);
                      setCalendarError(false);
                      setSelectedDocument(null);
                      setExpandedMeeting(null);
                      setCalendarRequestId((current) => current + 1);
                    }}
                  >
                    {meetingText.refresh}
                  </button>
                </div>
                {calendarLoading && (
                  <p className="meeting-status" role="status" aria-live="polite">
                    {meetingText.loading}
                  </p>
                )}
                {calendarError && (
                  <p className="meeting-error" role="alert">
                    {meetingText.error}
                  </p>
                )}
                {calendarData && (
                  <>
                    <div className="field-group">
                      <label htmlFor="meeting-period">{meetingText.meetingPeriod}</label>
                      <select
                        id="meeting-period"
                        value={meetingPeriod}
                        onChange={(event) => {
                          setMeetingPeriod(event.target.value === "recent" ? "recent" : "upcoming");
                          setExpandedMeeting(null);
                          setSelectedDocument(null);
                        }}
                      >
                        <option value="upcoming">{meetingText.upcomingHeading}</option>
                        <option value="recent">{meetingText.recentHeading}</option>
                      </select>
                    </div>
                    {meetingPeriod === "upcoming" ? renderMeetingSection(
                      meetingText.upcomingHeading,
                      meetingText.noUpcoming,
                      calendarData.upcomingEvents,
                    ) : renderMeetingSection(
                      meetingText.recentHeading,
                      meetingText.noRecent,
                      calendarData.recentEvents,
                    )}
                  </>
                )}
              </div>

              <div className="service-grid updates-grid">
                {localizedUpdateLinks.map((item) => (
                  <article className="service-card update-card" key={item.id}>
                    <span className="card-icon" aria-hidden="true">{item.icon}</span>
                    <p className="card-category">{t.navUpdates}</p>
                    <h3>{item.title}</h3>
                    <p className="card-description">{item.description}</p>
                    <a
                      className="primary-button"
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t.openOfficialPage}: ${item.title}`}
                    >
                      {t.openOfficialPage}
                      <span className="external-icon" aria-hidden="true">↗</span>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          )}
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-title">{t.brand}</p>
          <p>{t.footerLabel}</p>
        </div>
        <a className="footer-city-link" href="https://www.mableton.gov/" target="_blank" rel="noreferrer">
          <img
            src={`${import.meta.env.BASE_URL}mableton-georgia-logo.png`}
            alt=""
            width="808"
            height="188"
            loading="lazy"
          />
          <span>{t.cityResources}<span className="external-icon" aria-hidden="true">↗</span></span>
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
