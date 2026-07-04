import { AEO_DIRECT_ANSWER, AEO_LAST_UPDATED } from "@/lib/fable/aeo";

import { Reveal } from "./Reveal";

type FableAnswerSummaryProps = {
  compact?: boolean;
};

export function FableAnswerSummary({ compact = false }: FableAnswerSummaryProps) {
  return (
    <section className={`fable-aeo-wrap${compact ? " fable-aeo-wrap-compact" : ""}`}>
      <div className="fable-wrap">
        <Reveal>
          <aside
            className={`fable-aeo-answer${compact ? " fable-aeo-answer-compact" : ""}`}
            aria-label="Quick answer about UPXL"
          >
            <p className="fable-aeo-label">Quick answer</p>
            <p>{AEO_DIRECT_ANSWER}</p>
            <p className="fable-aeo-updated">
              <time dateTime={AEO_LAST_UPDATED}>Updated {AEO_LAST_UPDATED}</time>
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
