import { useEffect, useRef, useState } from 'react';
import { profile } from '../content.js';
import Reveal from './Reveal.jsx';

function Avatar() {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (imgFailed) {
    return (
      <div className="avatar avatar-fallback" aria-label={profile.name}>
        {initials}
      </div>
    );
  }

  return (
    <img
      src={profile.photo}
      alt={profile.name}
      className="avatar"
      onError={() => setImgFailed(true)}
    />
  );
}

export default function Hero() {
  const headlineRef = useRef(null);
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    if (reduceMotion) {
      el.textContent = profile.name;
      return;
    }

    const text = profile.name;
    el.textContent = '';
    const textNode = document.createTextNode('');
    const cursor = document.createElement('span');
    cursor.className = 'typed-cursor';
    el.appendChild(textNode);
    el.appendChild(cursor);

    let i = 0;
    const interval = setInterval(() => {
      i++;
      textNode.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(interval);
    }, 55);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <Reveal as="section" id="hero">
      <div className="hero-top">
        <div className="hero-text">
          <div className="tag-line">
            <span className="kw">import</span> dev <span className="kw">from</span>{' '}
            <span className="str">"akshay-kumar"</span>
          </div>
          <h1 className="hero-headline" ref={headlineRef}></h1>
          <div className="hero-role">
            <span className="punc">const</span> role <span className="punc">=</span>{' '}
            <span style={{ color: 'var(--mint)' }}>"{profile.role}"</span>
          </div>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              View Projects →
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <Avatar />
        </div>
      </div>

      <div className="hero-stats">
        {profile.stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="num">{s.num}</span>
            <span className="label">{s.label}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
