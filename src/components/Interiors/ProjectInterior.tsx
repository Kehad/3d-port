import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../../data/projects";
import { projectImages } from "../../data/projectImages";

export function ProjectInterior({
  initial = 0,
}: {
  initial?: number;
  onExit: () => void;
}) {
  const [index, choose] = useState(initial);
  const project = PROJECTS[index];
  return (
    <article className="folio">
      <header>
        <small>KEHAD / SELECTED WORK</small>
        <h1>Project studio</h1>
      </header>
      <div className="film">
        {PROJECTS.map((p, i) => (
          <button
            key={p.id}
            aria-pressed={index === i}
            title={p.title}
            aria-label={p.title}
            onClick={() => choose(i)}
          >
            <img src={projectImages[p.id]} alt="" />
          </button>
        ))}
      </div>
      <div className="spread" key={project.id}>
        <figure>
          <img
            src={projectImages[project.id]}
            alt={project.title + " preview"}
          />
        </figure>
        <aside>
          <small>PROJECT 0{index + 1} / 09</small>
          <h2>{project.title}</h2>
          <b>{project.subtitle}</b>
          <p>{project.description}</p>
          <div>
            {project.techStack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <footer>
            {!project.liveUrl && <span>Preview only</span>}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit live site <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
            )}
          </footer>
        </aside>
      </div>
    </article>
  );
}
