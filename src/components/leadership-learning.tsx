import { Arrow } from "@/components/arrow";
import { contactLinkedIn } from "@/lib/contact";

const lenses = [
  {
    kind: "people",
    title: "Understand people",
    description: "Human-centred design and AI-assisted problem solving.",
    credentials: [
      { provider: "Stanford Graduate School of Education", title: "Design Thinking" },
      { provider: "IDEO", title: "AI X Design Thinking" },
      { provider: "Forrester", title: "Certification for CX Foundations" },
    ],
  },
  {
    kind: "change",
    title: "Lead change",
    description: "Agile leadership and structured change management.",
    credentials: [
      { provider: "Prosci", title: "Certified Change Practitioner" },
      { provider: "Scrum Alliance", title: "Certified Agile Leadership — Essentials & Organizations (CAL-E,\u00a0CAL-O)" },
      { provider: "ICAgile", title: "Leading with Agility" },
    ],
  },
  {
    kind: "future",
    title: "Shape what’s next",
    description: "Strategy, innovation and signals of what comes next.",
    credentials: [
      { provider: "MIT", title: "Executive Certificate in Strategy & Innovation" },
      { provider: "IDEO", title: "Designing Strategy" },
      { provider: "Trend Hunter", title: "Futurist Program Graduate | FuturistU" },
      { provider: "Foresight Essentials", title: "Trends, signals & future thinking" },
    ],
  },
] as const;

export function LeadershipLearning() {
  return (
    <section className="leadership-learning" aria-labelledby="human-learning-title">
      <h4 id="human-learning-title">The learning behind my leadership</h4>
      <div className="leadership-learning-lenses">
        {lenses.map((lens) => (
          <article className={`leadership-learning-lens learning-${lens.kind}`} key={lens.kind} aria-labelledby={`learning-${lens.kind}-title`}>
            <svg className="leadership-learning-art" viewBox="0 0 220 100" fill="none" aria-hidden="true" focusable="false">
              {lens.kind === "people" && <>
                <circle cx="88" cy="50" r="34" fill="var(--eucalyptus)" fillOpacity=".25" />
                <circle cx="132" cy="50" r="34" fill="var(--iris)" fillOpacity=".15" />
                <circle cx="88" cy="50" r="34" stroke="var(--eucalyptus-dark)" strokeOpacity=".65" />
                <circle cx="132" cy="50" r="34" stroke="var(--iris)" strokeOpacity=".65" />
                <circle cx="110" cy="50" r="5" fill="var(--aubergine)" />
              </>}
              {lens.kind === "change" && <>
                <path d="M25 75C65 75 67 52 110 52S154 25 195 25" />
                <circle cx="25" cy="75" r="10" fill="var(--eucalyptus-tint)" stroke="var(--iris)" />
                <circle cx="110" cy="52" r="13" fill="var(--iris)" fillOpacity=".2" stroke="var(--iris)" />
                <circle cx="195" cy="25" r="17" fill="var(--eucalyptus)" fillOpacity=".4" stroke="var(--eucalyptus-dark)" />
              </>}
              {lens.kind === "future" && <>
                <circle cx="134" cy="43" r="29" fill="var(--eucalyptus)" fillOpacity=".2" />
                <path d="M20 78H200M42 78C72 28 142 13 187 38M65 78C91 42 139 32 170 45" />
                <circle cx="134" cy="23" r="4" fill="var(--iris)" />
                <circle cx="176" cy="33" r="5" fill="var(--eucalyptus-dark)" />
              </>}
            </svg>
            <h5 id={`learning-${lens.kind}-title`}>{lens.title}</h5>
            <p className="leadership-learning-purpose">{lens.description}</p>
            <ul aria-label={`${lens.title}: supporting credentials and training`}>
              {lens.credentials.map((credential) => (
                <li key={`${credential.provider}-${credential.title}`}><strong>{credential.provider}</strong><span>{credential.title}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <a className="text-link leadership-learning-link" href={contactLinkedIn} target="_blank" rel="noopener noreferrer">View credentials on LinkedIn <Arrow diagonal /><span className="sr-only"> (opens in a new tab)</span></a>
    </section>
  );
}
