"use client";

import { useEffect, useRef, useState } from "react";

import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SCORE = 84;
const ARC = 176;

export function HeroMockup() {
  const mockRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const gaugeRef = useRef<SVGPathElement>(null);
  const gaugeNumRef = useRef<HTMLSpanElement>(null);
  const qbarRef = useRef<HTMLElement>(null);
  const [fired, setFired] = useState(false);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (gaugeRef.current) {
        gaugeRef.current.style.strokeDashoffset = String(ARC * (1 - SCORE / 100));
      }
      if (qbarRef.current) qbarRef.current.style.width = "92%";
      setFired(true);

      document.querySelectorAll<HTMLElement>(".fable-opp-bar i").forEach((bar) => {
        const w = bar.getAttribute("data-w");
        if (w) bar.style.width = w;
      });

      if (gaugeNumRef.current) {
        if (reduced) {
          gaugeNumRef.current.textContent = String(SCORE);
          return;
        }
        const dur = 1600;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          if (gaugeNumRef.current) {
            gaugeNumRef.current.textContent = String(Math.round(SCORE * eased));
          }
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, reduced ? 0 : 600);

    return () => clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    const mock = mockRef.current;
    const scene = sceneRef.current;
    if (!mock || !scene || !finePointer || reduced) return;

    const onMove = (e: MouseEvent) => {
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      mock.style.transform = `rotateX(${(4 - y * 7).toFixed(2)}deg) rotateY(${(-7 + x * 9).toFixed(2)}deg)`;
    };

    const onLeave = () => {
      mock.style.transform = "rotateX(4deg) rotateY(-7deg)";
    };

    scene.addEventListener("mousemove", onMove);
    scene.addEventListener("mouseleave", onLeave);
    return () => {
      scene.removeEventListener("mousemove", onMove);
      scene.removeEventListener("mouseleave", onLeave);
    };
  }, [finePointer, reduced]);

  return (
    <div className="fable-mock-scene" ref={sceneRef}>
      <div className={`fable-mock${fired ? " fired" : ""}`} ref={mockRef} id="mock">
        <div className="fable-chip fable-card fable-chip-1">
          <span className="cl">Proposal quality</span>
          <span className="cv">92 / 100</span>
        </div>
        <div className="fable-card fable-mock-main">
          <div className="fable-mock-head">
            <span className="fable-mock-title">UPXL Job Review · Live</span>
            <span className="fable-tag-go">STRONG MATCH</span>
          </div>
          <div className="fable-mock-match">
            <div className="fable-gauge-wrap">
              <svg width="150" height="90" viewBox="0 0 140 84" aria-hidden>
                <defs>
                  <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#16a34a" />
                    <stop offset="100%" stopColor="#a3e635" />
                  </linearGradient>
                </defs>
                <path className="fable-gauge-bg" d="M14 76 A56 56 0 0 1 126 76" />
                <path className="fable-gauge-val" ref={gaugeRef} d="M14 76 A56 56 0 0 1 126 76" />
              </svg>
              <div className="fable-gauge-num">
                <span ref={gaugeNumRef}>0</span>%
              </div>
            </div>
            <div className="fable-gauge-cap">Strong match. High potential for response.</div>
            <div className="fable-match-stats">
              <div className="fable-mrow">
                <span className="k">Matching skills</span>
                <span className="v">6</span>
              </div>
              <div className="fable-mrow">
                <span className="k">Missing skills</span>
                <span className="v">2</span>
              </div>
              <div className="fable-mrow">
                <span className="k">Relevant portfolios</span>
                <span className="v">2</span>
              </div>
            </div>
          </div>
          <div className="fable-mock-duo">
            <div className="fable-mini">
              <div className="fable-mini-t">Skill match</div>
              <svg width="100%" viewBox="0 0 150 130" aria-hidden>
                <g className="fable-radar-grid">
                  <polygon points="75,17 116.6,41 116.6,89 75,113 33.4,89 33.4,41" />
                  <polygon points="75,33 102.7,49 102.7,81 75,97 47.3,81 47.3,49" />
                  <polygon points="75,49 88.9,57 88.9,73 75,81 61.1,73 61.1,57" />
                  <path d="M75 65L75 17M75 65L116.6 41M75 65L116.6 89M75 65L75 113M75 65L33.4 89M75 65L33.4 41" />
                </g>
                <polygon className="fable-radar-data" points="75,35 113.1,43 104.4,82 75,105 55.9,76 50.8,51" />
                <text className="fable-radar-lab" x="75" y="11" textAnchor="middle">Front-end</text>
                <text className="fable-radar-lab" x="121" y="38" textAnchor="start">Full stack</text>
                <text className="fable-radar-lab" x="121" y="96" textAnchor="start">Java</text>
                <text className="fable-radar-lab" x="75" y="124" textAnchor="middle">Framework</text>
                <text className="fable-radar-lab" x="29" y="96" textAnchor="end">ML</text>
                <text className="fable-radar-lab" x="29" y="38" textAnchor="end">Python</text>
              </svg>
            </div>
            <div className="fable-mini">
              <div className="fable-mini-t">Opportunity score</div>
              <div className="fable-opp">
                <div className="fable-opp-row">
                  <div className="t">
                    <span>Budget alignment</span>
                    <b>HIGH</b>
                  </div>
                  <div className="fable-opp-bar">
                    <i data-w="88%" />
                  </div>
                </div>
                <div className="fable-opp-row">
                  <div className="t">
                    <span>Competition level</span>
                    <b>MEDIUM</b>
                  </div>
                  <div className="fable-opp-bar">
                    <i data-w="54%" />
                  </div>
                </div>
                <div className="fable-opp-row">
                  <div className="t">
                    <span>Client history</span>
                    <b>STRONG</b>
                  </div>
                  <div className="fable-opp-bar">
                    <i data-w="84%" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fable-mock-bar">
            <div className="row">
              <span>AI proposal — your voice</span>
              <b>generated in 12s</b>
            </div>
            <div className="fable-qbar">
              <i ref={qbarRef} />
            </div>
          </div>
        </div>
        <div className="fable-chip fable-card fable-chip-2">
          <span className="cl">Pipeline</span>
          <span className="cv">APPLIED → INTERVIEWING</span>
        </div>
      </div>
    </div>
  );
}
