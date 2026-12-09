import { useEffect, useState, type ReactNode } from 'react';
import { logos, type Job, type Project, type Publication } from '../content';

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Small pixel label that opens each block inside a level (SAVE POINT, QUEST LOG …).
 *  `hint` is the plain-English meaning, shown alongside for non-gamers. */
export function StageLabel({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <h3 className="stage-label pixel">
      {children}
      {hint && <span className="stage-hint mono"> · {hint}</span>}
    </h3>
  );
}

/** Classic RPG text box. `portrait` is the image of the mascot outfit speaking. */
export function Dialogue({ speaker, portrait, children }: { speaker?: string; portrait?: string; children: ReactNode }) {
  return (
    <div className={`dialogue${portrait ? ' has-portrait' : ''}`}>
      {speaker && <span className="dialogue-speaker pixel">{speaker}</span>}
      {portrait && <img className="dialogue-portrait" src={portrait} alt="" />}
      <div className="dialogue-text">{children}</div>
    </div>
  );
}

const WIDE = '(min-width: 901px)';

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

/** A level's skills, shown as collected power-ups.
 *  Desktop: open sidebar. Tablet/phone: a collapsed pill in the top-right that expands into chips. */
export function SuperPowers({ items }: { items: string[] }) {
  const wide = useWide();
  const [open, setOpen] = useState(wide);
  useEffect(() => {
    setOpen(wide);
  }, [wide]);

  return (
    <details className="powers" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="powers-title pixel">
        ★ SUPER POWERS ★ <span className="powers-count">{items.length}</span>
        <span className="powers-caret" aria-hidden>
          {open ? '▴' : '▾'}
        </span>
      </summary>
      <ul>
        {items.map((s) => (
          <li key={s}>
            <span className="power-gem" aria-hidden />
            {s}
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

/** Pixelated org logo, if we have one for this name. */
export function Logo({ name, className = 'logo' }: { name: string; className?: string }) {
  const src = logos[name];
  return src ? <img className={className} src={src} alt={`${name} logo`} title={name} /> : null;
}

export function JobEntry({ job }: { job: Job }) {
  return (
    <article className="entry stacked">
      <div className="entry-body">
        <h4 className="serif-italic org-line">
          <Logo name={job.org} />
          {job.org}
        </h4>
        <p className="entry-role mono">
          <strong className="role-name">{job.role}</strong>
          {job.team && <span className="dim"> · {job.team}</span>}
        </p>
        <p className="mono dim entry-when">
          {job.dates} · {job.place}
        </p>
        {job.summary && <p className="entry-summary">{job.summary}</p>}
        <Bullets items={job.bullets} />
        {job.link && (
          <p className="mono links">
            <a className="link" href={job.link.href} target="_blank" rel="noreferrer">
              → {job.link.label}
            </a>
          </p>
        )}
      </div>
    </article>
  );
}

type Edu = { school: string; short?: string; campus?: string; degree: string; dates: string; place: string; note?: string };

/** Single-column: short name as the heading, full campus name underneath, dates last. */
export function EduEntry({ ed }: { ed: Edu }) {
  return (
    <article className="entry stacked">
      <div className="entry-body">
        <h4 className="serif-italic org-line">
          <Logo name={ed.school} />
          {ed.short ?? ed.school}
        </h4>
        {ed.campus && <p className="edu-campus">{ed.campus}</p>}
        <p className="entry-role mono">
          {ed.degree}
          {ed.note && <span className="dim"> · {ed.note}</span>}
        </p>
        <p className="mono dim">
          {ed.dates} · {ed.place}
        </p>
      </div>
    </article>
  );
}

export function ProjectCard({ p, n, featured }: { p: Project; n: number; featured?: boolean }) {
  return (
    <article className={`card${featured ? ' featured' : ''}`}>
      <div className="card-head mono">
        <span className="qblock pixel">{String(n).padStart(2, '0')}</span>
        <span className="dim">{p.dates}</span>
      </div>
      <h4 className="serif-italic">{p.title}</h4>
      {p.badge && <span className="slant-tag small serif-italic">{p.badge}</span>}
      <p>{p.description}</p>
      {p.bullets && <Bullets items={p.bullets} />}
      <Tags items={p.tags} />
      {p.link && (
        <a className="mono link" href={p.link} target="_blank" rel="noreferrer">
          → open
        </a>
      )}
    </article>
  );
}

export function PubEntry({ pub }: { pub: Publication }) {
  return (
    <article className="entry stacked">
      <div className="entry-body">
        <p className="mono dim pub-meta">
          {pub.dates} · {pub.venue}
        </p>
        <h4 className="serif-italic">“{pub.title}”</h4>
        <p className="entry-role mono dim">{pub.status}</p>
        <p className="entry-summary">{pub.description}</p>
        <p className="mono links">
          {pub.links.map((l) => (
            <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
              → {l.label}
            </a>
          ))}
        </p>
      </div>
    </article>
  );
}

/** A pixelated ellipse built from stacked rows — the stepped 8-bit glow. */
export function PixelBlob({ cols = 72, rows = 28, className = 'pixel-blob' }: { cols?: number; rows?: number; className?: string }) {
  const rects = [];
  for (let y = 0; y < rows; y++) {
    const dy = (y + 0.5 - rows / 2) / (rows / 2);
    const half = Math.round(Math.sqrt(Math.max(0, 1 - dy * dy)) * (cols / 2));
    if (!half) continue;
    rects.push(<rect key={y} x={cols / 2 - half} y={y} width={half * 2} height={1.05} />);
  }
  return (
    <svg className={className} viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="none" aria-hidden>
      {rects}
    </svg>
  );
}

/** The mascot: pixel-art Rahul as a paper-doll rig (body, presenting arm, two legs)
 *  so the limbs can animate. Used on the title screen, where his arm gently waves. */
export function Mascot({ className = '', alt = '' }: { className?: string; alt?: string }) {
  return (
    <div
      className={`rig ${className}`}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <img className="rig-part rig-leg-l" src="/mascot/leg-l.png" alt="" draggable={false} />
      <img className="rig-part rig-leg-r" src="/mascot/leg-r.png" alt="" draggable={false} />
      <img className="rig-part rig-body" src="/mascot/body.png" alt="" draggable={false} />
      <img className="rig-part rig-arm" src="/mascot/arm.png" alt="" draggable={false} />
    </div>
  );
}
