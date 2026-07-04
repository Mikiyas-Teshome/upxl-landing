"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const INTERVAL_MS = 4200;

type Slide = {
  src: string;
  alt: string;
};

type ShowcaseCarouselProps = {
  slides: readonly Slide[];
  featureLabel: string;
  tagline: string;
  url: string;
  active: boolean;
};

export function ShowcaseCarousel({
  slides,
  featureLabel,
  tagline,
  url,
  active,
}: ShowcaseCarouselProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const multi = slides.length > 1;

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!active) return;
    setIndex(0);
  }, [active]);

  useEffect(() => {
    if (!active || !multi || reduced || paused) return;

    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [active, multi, paused, reduced, slides.length]);

  return (
    <div
      className={`fable-show-pane${active ? " active" : ""}`}
      role="tabpanel"
      aria-label={`${featureLabel} screenshots`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="fable-browser">
        <div className="fable-browser-bar">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="url">{url}</span>
          <span className="fable-show-live">
            <i className="fable-show-live-dot" aria-hidden />
            Live
          </span>
        </div>

        <div className="fable-show-stage">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className={`fable-show-slide${i === index ? " active" : ""}`}
              aria-hidden={i !== index}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 980px) 100vw, 1124px"
                className="fable-show-img"
                priority={active && i === 0}
              />
            </div>
          ))}

          {multi && (
            <>
              <button
                type="button"
                className="fable-show-nav fable-show-nav-prev"
                onClick={prev}
                aria-label={`Previous ${featureLabel} screen`}
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                className="fable-show-nav fable-show-nav-next"
                onClick={next}
                aria-label={`Next ${featureLabel} screen`}
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </>
          )}
        </div>

        <div className="fable-show-footer">
          <p className="fable-show-tagline">{tagline}</p>
          {multi ? (
            <div className="fable-show-dots" role="tablist" aria-label={`${featureLabel} screens`}>
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show screen ${i + 1} of ${slides.length}`}
                  className={`fable-show-dot${i === index ? " active" : ""}`}
                  onClick={() => goTo(i)}
                >
                  <span
                    key={i === index ? `fill-${index}` : `fill-idle-${i}`}
                    className="fable-show-dot-fill"
                    style={
                      i === index && !reduced && !paused
                        ? { animationDuration: `${INTERVAL_MS}ms` }
                        : undefined
                    }
                  />
                </button>
              ))}
            </div>
          ) : (
            <span className="fable-show-single">Production UI</span>
          )}
          <span className="fable-show-counter">
            {index + 1} / {slides.length}
          </span>
        </div>
      </div>
    </div>
  );
}
