import useScrollSpy from './hooks/useScrollSpy.js';
import EditorBar from './components/EditorBar.jsx';
import Gutter from './components/Gutter.jsx';
import Hero from './components/Hero.jsx';
import Stack from './components/Stack.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import { profile } from './content.js';

export default function App() {
  const { activeSection } = useScrollSpy();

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
