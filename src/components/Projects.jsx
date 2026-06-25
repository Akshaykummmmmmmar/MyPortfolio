import { projects } from '../content.js';

export default function Projects() {
  return (
    <section id="work">
      <div className="section-head">
        <h2>Projects</h2>
        <p>A few projects that show how I think about structure, performance, and UX.</p>
      </div>

      {projects.map((p) => (
        <div className="project-card" key={p.title}>
          <div className="project-top">
            <div className="project-title">{p.title}</div>
            <div className="project-period">{p.period}</div>
          </div>
          <p className="project-desc">{p.description}</p>
          <div className="project-tags">
            {p.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="project-links">
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
              → live demo
            </a>
            <a href={p.codeUrl} target="_blank" rel="noopener noreferrer">
              → source code
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
