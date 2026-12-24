import { useState } from "react";
import { EXPERIENCES } from "../../data/experiences";
import { Award, CheckCircle2 } from "lucide-react";

export function ExperienceInterior({
  initial = 0,
}: {
  initial?: number;
  onExit: () => void;
}) {
  const [index, select] = useState(initial);
  const job = EXPERIENCES[index];
  return (
    <article className="folio">
      <header>
        <small>KEHAD / CAREER TIMELINE</small>
        <h1>Experience gallery</h1>
      </header>
      <div className="stations">
        {EXPERIENCES.map((e, i) => (
          <button
            key={e.id}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <Award size={21} />
            {e.company}
          </button>
        ))}
      </div>
      <div className="spread timeline" key={job.id}>
        <aside>
          <small>{job.period}</small>
          <h2>{job.role}</h2>
          <b>
            {job.company} · {job.location} · {job.type}
          </b>
          <p>{job.summary}</p>
          {job.metrics?.map((m) => (
            <span key={m.label}>
              {m.value} {m.label}
            </span>
          ))}
        </aside>
        <aside>
          <small>KEY ACCOMPLISHMENTS</small>
          <ul>
            {job.highlights.map((h) => (
              <li key={h}>
                <CheckCircle2 size={16} />
                {h}
              </li>
            ))}
          </ul>
          {job.techStack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </aside>
      </div>
    </article>
  );
}
