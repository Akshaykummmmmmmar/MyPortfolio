import { experience } from '../content.js';

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <h2>Experience</h2>
      </div>
      {experience.map((e) => (
        <div className="exp-row" key={e.role + e.period}>
          <div className="exp-period">{e.period}</div>
          <div>
            <div className="exp-role">{e.role}</div>
            <div className="exp-company">@ {e.company}</div>
            <p className="exp-desc">{e.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
