import { useEffect, useState } from 'react';

const LINE_COUNT = 44;
const LINE_HEIGHT = 40;

export default function Gutter() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function onScroll() {
      const idx = Math.floor(window.scrollY / LINE_HEIGHT) % LINE_COUNT;
      setActiveIndex(idx);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="gutter">
      {Array.from({ length: LINE_COUNT }, (_, i) => (
        <div key={i} className={`gutter-num ${i === activeIndex ? 'active' : ''}`}>
          {i + 1}
        </div>
      ))}
    </div>
  );
}
