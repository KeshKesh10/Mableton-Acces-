import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { discoveryTranslations } from "../translations/discovery";
import type { Language } from "../types/service";

const photos = [
  "home-community.jpg",
  "home-arts.jpg",
  "home-amphitheater.jpg",
  "home-playground.jpg",
  "home-trail.jpg",
  "home-greenspace.jpg",
];

export default function HomePhotoCarousel({ language, highContrast }: {
  language: Language; highContrast: boolean;
}) {
  const [slide, setSlide] = useState(0);
  const controlsRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(() => !document.hidden);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const t = discoveryTranslations[language];
  const playing = !paused && !reducedMotion && !highContrast;
  const current = slide % photos.length;

  useEffect(() => {
    const hero = controlsRef.current?.closest(".hero");
    const enter = () => setHovering(true);
    const leave = () => setHovering(false);
    const focus = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest("[data-photo-play]")) setPaused(true);
    };
    hero?.addEventListener("mouseenter", enter);
    hero?.addEventListener("mouseleave", leave);
    hero?.addEventListener("focusin", focus);
    return () => {
      hero?.removeEventListener("mouseenter", enter);
      hero?.removeEventListener("mouseleave", leave);
      hero?.removeEventListener("focusin", focus);
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const changeMotion = () => setReducedMotion(preference.matches);
    const changeVisibility = () => setVisible(!document.hidden);
    preference.addEventListener("change", changeMotion);
    document.addEventListener("visibilitychange", changeVisibility);
    return () => {
      preference.removeEventListener("change", changeMotion);
      document.removeEventListener("visibilitychange", changeVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovering || !visible) return;
    const timer = window.setInterval(() => setSlide((value) => value >= photos.length ? 1 : value + 1), 3000);
    return () => window.clearInterval(timer);
  }, [playing, hovering, visible]);

  function chooseSlide(value: number) {
    setPaused(true);
    setSlide(value);
  }

  return (
    <>
      <div className="home-photo-background" aria-hidden="true">
        <div
          className="home-photo-track"
          style={{
            transform: `translateX(-${slide * 100}%)`,
            transition: slide === 0 || reducedMotion ? "none" : undefined,
          }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && slide === photos.length) setSlide(0);
          }}
        >
          {[...photos, photos[0]].map((photo, index) => (
            <img
              key={`${photo}-${index}`}
              src={`${import.meta.env.BASE_URL}images/${photo}`}
              alt=""
              width={index === 4 || index === 5 ? 768 : 800}
              height={index === 4 || index === 5 ? 1024 : 500}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding={index === 0 ? "sync" : "async"}
              draggable={false}
            />
          ))}
        </div>
      </div>
      <div
        className="home-photo-controls"
        ref={controlsRef}
        role="group"
        aria-label={t.photos}
      >
        <button type="button" aria-label={t.previousPhoto} onClick={() => chooseSlide((current + photos.length - 1) % photos.length)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span className="home-photo-count" aria-live="off">{current + 1} / {photos.length}</span>
        <button type="button" aria-label={t.nextPhoto} onClick={() => chooseSlide((current + 1) % photos.length)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        {reducedMotion ? <span className="home-photo-preference">{t.motionOff}</span> : <button
          type="button"
          data-photo-play
          aria-label={playing ? t.pausePhotos : t.playPhotos}
          onClick={() => setPaused((value) => !value)}
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          <span>{playing ? t.pause : t.play}</span>
        </button>}
      </div>
    </>
  );
}
