import { stack } from '../content.js';
import Reveal from './Reveal.jsx';

export default function Stack() {
  return (
    <Reveal as="section" id="stack">
      <div className="section-head">
        <h2>Dependencies</h2>
        <p>The stack I reach for most, by category.</p>
      </div>
      <div className="code-block">
        <div className="code-block-head">
          <span className="dot"></span> package.json
        </div>
        <div className="code-body">
          <div className="code-line">
            <span className="punc">{'{'}</span>
          </div>
          {Object.entries(stack).map(([category, tools], idx, arr) => (
            <div className="code-line code-indent" key={category}>
              <span className="key">"{category}"</span>
              <span className="punc">:</span>{' '}
              <span className="val">[{tools.map((t) => `"${t}"`).join(', ')}]</span>
              {idx < arr.length - 1 && <span className="punc">,</span>}
            </div>
          ))}
          <div className="code-line">
            <span className="comment">// always learning something new</span>
          </div>
          <div className="code-line">
            <span className="punc">{'}'}</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
