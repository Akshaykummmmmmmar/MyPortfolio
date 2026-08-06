import { sections } from '../sections.js';

export default function EditorBar({ activeSection }) {
  return (
    <div className="editor-bar">
      <div className="traffic-lights">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <nav className="file-tabs">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={activeSection === s.id ? 'active' : ''}>
            {s.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
