import { Arrow } from "@/components/arrow";
import { ContactEntryLink } from "@/components/contact-entry-link";
import { bestFitScenarios, careerImpact } from "@/lib/seo";

export function CareerImpact() {
  return (
    <section className="career-impact wrap" aria-labelledby="career-impact-title">
      <div className="career-impact-heading">
        <div><p className="eyebrow section-label">STRATEGY INTO RESULTS</p><h2 id="career-impact-title">Leadership with <em>real-world impact.</em></h2></div>
        <p>Selected outcomes and experience across my marketing career.</p>
      </div>
      <div className="career-impact-panel">
        <dl className="career-impact-metrics career-impact-featured">
          {careerImpact.slice(1, 3).map((metric) => metric.label === "Acquisition turnaround" ? (
            <div className="career-impact-turnaround" key={metric.label}>
              <dt><span className="career-impact-label">{metric.label}</span></dt>
              <dd>
                <div className="turnaround-visual">
                  <span className="turnaround-reference">Plan</span>
                  <span className="turnaround-start"><strong>−11 <span>pts</span></strong><span>Below plan</span></span>
                  <svg className="turnaround-arrow" viewBox="0 0 120 160" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
                    <path className="turnaround-arrow-line" d="M8 137C47 137 65 63 103 19" />
                    <path className="turnaround-arrow-tip" d="M83 16L113 5L106 38Z" />
                  </svg>
                  <span className="turnaround-end"><strong>Above<br />plan</strong></span>
                </div>
                <p className="turnaround-time">{metric.value}</p>
                <p className="turnaround-context">{metric.context}</p>
              </dd>
            </div>
          ) : (
            <div key={metric.label}>
              <dt><span className="career-impact-value">{metric.value.startsWith("Up to ") ? <><span className="career-impact-qualifier">Up to </span>{metric.value.slice(6)}</> : metric.value}</span><span className="career-impact-label">{metric.label}</span></dt>
              <dd>{metric.context}</dd>
            </div>
          ))}
        </dl>
        <dl className="career-impact-metrics career-impact-supporting">
          {[careerImpact[0], ...careerImpact.slice(3)].map((metric) => <div key={metric.label}><dt><span className="career-impact-value">{metric.value}</span><span className="career-impact-label">{metric.label}</span></dt><dd>{metric.context}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function LeadershipOptions() {
  return (
    <div className="leadership-options">
      <section id="best-fit" tabIndex={-1} className="leadership-fit" aria-labelledby="leadership-fit-title">
        <header className="leadership-options-heading">
          <p className="eyebrow section-label">THE RIGHT PERSPECTIVE FOR YOUR NEXT CHAPTER</p>
          <h3 id="leadership-fit-title">Where I can make <em>the biggest difference.</em></h3>
          <p>I bring strategic clarity, commercial discipline and the ability to bring teams together around change. Here’s how that experience can help organizations facing their next growth or transformation challenge.</p>
        </header>
        <div className="leadership-fit-grid">
          {bestFitScenarios.map((scenario, index) => (
            <article className="leadership-fit-card" key={scenario.title}>
              <span className="leadership-fit-index" aria-hidden="true">0{index + 1}</span>
              <h4>{scenario.title}</h4><p>{scenario.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="leadership-models" tabIndex={-1} className="leadership-support" aria-labelledby="leadership-support-title">
        <header className="leadership-support-heading">
          <h3 id="leadership-support-title">Also available for select engagements.</h3>
        </header>
        <div className="leadership-support-options">
          <article><h4>Fractional CMO</h4><p>Hands-on leadership to connect strategy, priorities and execution.</p></article>
          <article><h4>Marketing Advisory</h4><p>A strategic sounding board for growth, brand and transformation decisions.</p></article>
        </div>
        <div className="leadership-support-footer">
          <ContactEntryLink className="text-link" conversation="advisory">Let’s connect <Arrow /></ContactEntryLink>
        </div>
      </section>
    </div>
  );
}
