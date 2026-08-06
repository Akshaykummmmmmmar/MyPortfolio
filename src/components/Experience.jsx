import { experience } from '../content.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <Reveal as="section" id="experience">
      <div className="section-head">
        <h2>Experience</h2>
      </div>
      {experience.map((e, i) => (
        <Reveal className="exp-row" key={e.role + e.period} delay={i * 120}>
          <div className="exp-period">{e.period}</div>
          <div>
            <div className="exp-role">{e.role}</div>
            <div className="exp-company">@ {e.company}</div>
            <p className="exp-desc">{e.description}</p>
          </div>
        </Reveal>
      ))}
    </Reveal>
  );
}
