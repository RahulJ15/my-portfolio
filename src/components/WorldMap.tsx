import { useEffect, useRef, useState } from 'react';
import { contact, profile, skills } from '../content';
import { DEFAULT_LEVEL, LEVELS } from '../levels';
import { go } from '../router';
import { Dialogue, Mascot, PixelBlob, Tags } from './blocks';

export function ContactLinks() {
  return (
    <div className="contact-grid mono">
      <a href={`mailto:${contact.email}`}>email ↗ {contact.email}</a>
      <a href={contact.linkedin} target="_blank" rel="noreferrer">linkedin ↗</a>
      <a href={contact.github} target="_blank" rel="noreferrer">github ↗</a>
      <a href={contact.resume} target="_blank" rel="noreferrer">resume.pdf ↗</a>
    </div>
  );
}

export default function WorldMap({ cleared }: { cleared: string[] }) {
  const [sel, setSel] = useState(() => {
    const saved = sessionStorage.getItem('rj-sel');
    return saved == null ? DEFAULT_LEVEL : Math.min(LEVELS.length - 1, Number(saved) || 0);
  });
  const selRef = useRef(sel);
  selRef.current = sel;

  useEffect(() => { sessionStorage.setItem('rj-sel', String(sel)); }, [sel]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setSel((s) => Math.min(LEVELS.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setSel((s) => Math.max(0, s - 1));
      } else if (e.key === 'Enter') {
        // let focused links/buttons handle their own Enter
        if ((e.target as HTMLElement).closest?.('a,button')) return;
        go(`level/${LEVELS[selRef.current].id}`);
      } else if (e.key === 'Escape') {
        go('');
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const cur = LEVELS[sel];

  return (
    <main className="screen">
      <header className="screen-title">
        <span className="mono idx">WORLD 1 /</span>
        <h2>
          <span className="serif-italic">Select a</span> <span className="pixel">LEVEL</span>
        </h2>
      </header>

      <div className="map-stage">
        <PixelBlob cols={18} rows={6} className="cloud c1" />
        <PixelBlob cols={14} rows={5} className="cloud c2" />
        <PixelBlob cols={20} rows={6} className="cloud c3" />
        <svg className="map-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline points={LEVELS.map((l) => `${l.x},${l.y}`).join(' ')} />
        </svg>
        {LEVELS.map((l, i) => {
          const done = cleared.includes(l.id);
          return (
            <button
              key={l.id}
              className={`node${i === sel ? ' sel' : ''}${done ? ' done' : ''}${l.bonus ? ' bonus' : ''}`}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => go(`level/${l.id}`)}
            >
              {i === sel && <Mascot className="node-sprite" />}
              <span className="node-block pixel">{l.bonus ? '?' : l.code}</span>
              <span className="node-name serif-italic">
                {l.name}
                {done && <span className="node-star"> ★</span>}
              </span>
            </button>
          );
        })}
      </div>

      <Dialogue speaker={cur.bonus ? 'BONUS STAGE' : `LEVEL ${cur.code}`} portrait>
        <strong className="serif-italic">{cur.name}</strong> — {cur.blurb}{' '}
        <span className="pixel blink nowrap keys-only">▶ ENTER</span>
      </Dialogue>
      <p className="mono dim map-hint">
        <span className="keys-only">← → or hover to choose · enter or click to play</span>
        <span className="touch-only">tap a level to play</span>
      </p>

      <section className="continue">
        <h3 className="stage-label pixel">CONTINUE? ▶ SAY HELLO</h3>
        <ContactLinks />
      </section>

      <div className="map-panels">
        <section className="panel">
          <h3 className="stage-label pixel">PLAYER 1</h3>
          <div className="mono term">
            <p className="prompt">$ whoami</p>
            <p className="whoami-name">{profile.name}</p>
            <p>
              {profile.role} · {profile.location}
            </p>
            <p className="prompt">$ looking_for</p>
            <p>
              {profile.seeking} · graduating {profile.grad}
            </p>
          </div>
          <div className="prose">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
        <section className="panel">
          <h3 className="stage-label pixel">INVENTORY</h3>
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="skill-group">
              <p className="mono dim">{group.toLowerCase()}/</p>
              <Tags items={list} />
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
