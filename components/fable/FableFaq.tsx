import { ALL_FAQ_ITEMS } from "@/lib/fable/aeo";

import { Reveal } from "./Reveal";

export function FableFaq() {
  return (
    <section id="faq" className="fable-section fable-faq">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">FAQ</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">
            Upwork ToS, auto-apply, and account safety
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub">
            Straight answers on UPXL, auto-bidding, GigRadar, U Never Sleep, and what
            Upwork&apos;s automation policy actually allows.
          </p>
        </Reveal>
        <div className="fable-faq-list">
          {ALL_FAQ_ITEMS.map((item, i) => (
            <Reveal key={item.question} delay={(i % 3) as 0 | 1 | 2}>
              <details className="fable-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
