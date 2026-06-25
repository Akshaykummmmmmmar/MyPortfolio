const sections = [
  { id: 'hero', label: 'profile.tsx' },
  { id: 'stack', label: 'package.json' },
  { id: 'work', label: 'projects.tsx' },
  { id: 'experience', label: 'experience.log' },
  { id: 'contact', label: 'contact.sh' },
];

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

export { sections };
