import { projects } from '../content.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <Reveal as="section" id="work">
      <div className="section-head">
        <h2>Projects</h2>
        <p>A few projects that show how I think about structure, performance, and UX.</p>
      </div>

      {projects.map((p, i) => (
        <Reveal className="project-card" key={p.title} delay={i * 120}>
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
        </Reveal>
      ))}
    </Reveal>
  );
}
