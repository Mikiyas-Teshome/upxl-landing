"use client";

import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const VIDEO_SRC = "/bgvideo.webm";
/** 1 = normal; 0.5 = half speed */
const PLAYBACK_RATE = 0.8;

export function HeroVideoBackground() {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = PLAYBACK_RATE;

    if (reduced) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    const play = () => {
      video.playbackRate = PLAYBACK_RATE;
      video.play().catch(() => {});
    };

    play();
    video.addEventListener("loadeddata", play);
    return () => video.removeEventListener("loadeddata", play);
  }, [reduced]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-bg">
      <video
        ref={videoRef}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={VIDEO_SRC} type="video/webm" />
      </video>

      {/* Darken video so headline stays readable */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Top/bottom gradients for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      {/* Center vignette — keeps focus on copy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 42%, transparent 25%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Subtle green brand tint */}
      <div className="absolute inset-0 bg-primary/8 mix-blend-overlay" />
    </div>
  );
}
