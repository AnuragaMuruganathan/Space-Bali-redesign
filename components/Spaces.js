'use client';

import { useEffect, useState } from 'react';
import { spaces } from '../lib/content';
import ResponsiveImage from './ResponsiveImage';

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>;
}

export default function Spaces() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get('space');
      const index = spaces.findIndex((space) => space.slug === slug);
      if (index >= 0) setSelected(index);
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const selectSpace = (index) => {
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set('space', spaces[index].slug);
    url.hash = 'spaces';
    window.history.replaceState(null, '', url);
  };

  const onKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % spaces.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + spaces.length) % spaces.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = spaces.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectSpace(next);
    document.getElementById(`space-tab-${next}`)?.focus();
  };

  const current = spaces[selected];

  return (
    <section className="section spaces" id="spaces" aria-labelledby="spaces-title" tabIndex={-1}>
      <div className="section-inner spaces-inner">
        <div className="spaces-menu">
          <h2 id="spaces-title">Work, practice,<br /> connect.</h2>
          <div className="spaces-mini">
            <ResponsiveImage src="/images/professional-practice.webp" alt="A student practicing a supported backbend" sizes="(max-width: 760px) 100vw, 30vw" />
          </div>
          <div className="space-tabs" role="tablist" aria-label="Explore The Space Bali">
            {spaces.map((space, index) => (
              <button
                key={space.name}
                id={`space-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected === index}
                aria-controls="space-panel"
                tabIndex={selected === index ? 0 : -1}
                className={selected === index ? 'selected' : ''}
                onClick={() => selectSpace(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span>{space.name}</span><Arrow />
              </button>
            ))}
          </div>
        </div>
        <div className="space-panel" id="space-panel" role="tabpanel" aria-labelledby={`space-tab-${selected}`}>
          <div className="space-photo">
            <ResponsiveImage src={current.image} alt={current.alt} sizes="(max-width: 760px) 100vw, 58vw" />
          </div>
          <div className="space-copy">
            <h3>{current.name}</h3>
            <p>{current.text}</p>
            <ul>{current.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {current.rates && (
              <details className="rate-details">
                <summary>View coworking rates</summary>
                <dl>{current.rates.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
              </details>
            )}
            <a href="#contact" className="text-link">Ask about {current.name.toLowerCase()} <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
