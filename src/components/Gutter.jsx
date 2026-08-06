import useScrollSpy from '../hooks/useScrollSpy.js';

const LINE_COUNT = 44;
const LINE_HEIGHT = 40;

export default function Gutter() {
  const { scrollY } = useScrollSpy();
  const activeIndex = Math.floor(scrollY / LINE_HEIGHT) % LINE_COUNT;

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
