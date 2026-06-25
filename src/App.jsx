import { useEffect, useState } from 'react';
import EditorBar, { sections } from './components/EditorBar.jsx';
import Gutter from './components/Gutter.jsx';
import Hero from './components/Hero.jsx';
import Stack from './components/Stack.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import { profile } from './content.js';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    function onScroll() {
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = s.id;
        }
      }
      setActiveSection(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <EditorBar activeSection={activeSection} />
      <div className="editor-shell">
        <Gutter />
        <div className="code-col">
          <Hero />
          <Stack />
          <Projects />
          <Experience />
          <Contact />
          <footer>// built by {profile.name} — 2026</footer>
        </div>
      </div>
    </>
  );
}
