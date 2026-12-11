import { Arrow } from "@/components/arrow";
import { ContactEntryLink } from "@/components/contact-entry-link";
import { bestFitScenarios, careerImpact, leadershipComparison, profileUpdatedAt } from "@/lib/seo";

export function CareerImpact() {
  return (
    <section className="career-impact wrap" aria-labelledby="career-impact-title">
      <div className="career-impact-heading">
        <div><p className="eyebrow section-label">STRATEGY INTO RESULTS</p><h2 id="career-impact-title">Leadership with <em>real-world impact.</em></h2></div>
        <p>Selected outcomes and experience across my marketing career.</p>
      </div>
      <dl className="career-impact-metrics">
        {careerImpact.map((metric) => <div key={metric.label}><dt><span className="career-impact-value">{metric.value}</span><span className="career-impact-label">{metric.label}</span></dt><dd>{metric.context}</dd></div>)}
      </dl>
    </section>
  );
}

export function LeadershipOptions() {
  return (
    <div className="leadership-options">
      <section id="best-fit" tabIndex={-1} className="leadership-fit" aria-labelledby="leadership-fit-title">
        <header className="leadership-options-heading">
          <p className="eyebrow section-label">THE RIGHT PERSPECTIVE FOR YOUR NEXT CHAPTER</p>
          <h3 id="leadership-fit-title">Where could we make <em>the biggest difference?</em></h3>
          <p>I work with founders, boards and leadership teams who need senior marketing judgment and a practical way forward. These are challenges where my experience can bring a different perspective.</p>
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
      <section id="leadership-models" tabIndex={-1} className="leadership-models" aria-labelledby="leadership-models-title">
        <header className="leadership-options-heading">
          <p className="eyebrow section-label">A MODEL THAT FITS YOUR BUSINESS</p>
          <h3 id="leadership-models-title">What kind of marketing leadership <em>do you need?</em></h3>
          <p>A fractional CMO leads alongside your team; an executive marketing advisor helps you make sharper strategic decisions. A full-time VP or CMO owns the function as a permanent member of your organization.</p>
        </header>
        <p id="leadership-table-help" className="leadership-table-help">Swipe or scroll to compare all three roles.</p>
        <div className="leadership-table-scroll" role="region" aria-labelledby="leadership-models-title" aria-describedby="leadership-table-help" tabIndex={0}>
          <table className="leadership-comparison">
            <caption>Compare the stage, scope and engagement model that fit your needs.</caption>
            <thead><tr><th scope="col">Consideration</th><th scope="col">Fractional CMO</th><th scope="col">Executive Marketing Advisor</th><th scope="col">Full-Time VP/CMO</th></tr></thead>
            <tbody>{leadershipComparison.map((row) => <tr key={row.criterion}><th scope="row">{row.criterion}</th><td>{row.fractional}</td><td>{row.advisory}</td><td>{row.fullTime}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="leadership-models-footer">
          <ContactEntryLink className="text-link" conversation="advisory">Let’s find the right way to work together <Arrow /></ContactEntryLink>
          <p className="profile-freshness">Updated <time dateTime={profileUpdatedAt}>December 2026</time></p>
        </div>
      </section>
    </div>
  );
}
