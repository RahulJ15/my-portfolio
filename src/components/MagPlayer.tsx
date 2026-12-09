import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

type Issue = { vol: number; title: string; date: string; link: string; description: string };

// Cover colours cycle through the site palette; fg keeps text readable on each.
const COVERS = [
  { bg: '#6e40c9', fg: '#ffffff' },
  { bg: '#63c5b8', fg: '#0d0d0d' },
  { bg: '#f08a24', fg: '#0d0d0d' },
  { bg: '#5f9fc0', fg: '#0d0d0d' },
  { bg: '#e0453a', fg: '#ffffff' },
  { bg: '#d7f034', fg: '#0d0d0d' },
];

const pad = (n: number) => String(n).padStart(2, '0');

/** iPod-style cover flow: one issue in focus, neighbours angled and blurred, ◀◀ / ▶▶ to skip. */
export default function MagPlayer({ issues, name, link, handle }: { issues: Issue[]; name: string; link: string; handle: string }) {
  const [i, setI] = useState(0);
  const n = issues.length;
  const cur = issues[i];
  const swipeX = useRef<number | null>(null);

  const step = (d: number) => setI((x) => (x + d + n) % n);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else return;
    e.preventDefault();
  };
  const onDown = (e: PointerEvent) => {
    swipeX.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (swipeX.current == null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  return (
    <div className="mag-player" tabIndex={0} onKeyDown={onKey} aria-label={`${name} issues. Use left and right arrow keys to browse.`}>
      <div className="mag-screen" onPointerDown={onDown} onPointerUp={onUp}>
        <div className="coverflow">
          {issues.map((iss, k) => {
            // shortest signed distance around the loop
            let off = k - i;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const d = Math.abs(off);
            if (d > 2) return null;
            const c = COVERS[(iss.vol - 1) % COVERS.length];
            return (
              <button
                key={iss.vol}
                className={`cover${off === 0 ? ' active' : ''}`}
                style={{
                  background: c.bg,
                  color: c.fg,
                  zIndex: 10 - d,
                  opacity: 1 - d * 0.28,
                  filter: d ? `blur(${d * 1.5}px)` : 'none',
                  transform: `translate(-50%, -50%) translateX(${off * 58}%) scale(${1 - d * 0.16}) perspective(600px) rotateY(${off * -32}deg)`,
                }}
                onClick={() => (off === 0 ? window.open(iss.link, '_blank', 'noopener') : setI(k))}
                aria-label={off === 0 ? `Read Vol ${iss.vol}: ${iss.title}` : `Go to Vol ${iss.vol}: ${iss.title}`}
                tabIndex={off === 0 ? 0 : -1}
              >
                <span className="mono cover-brand">{name.toUpperCase()}</span>
                <span className="pixel cover-num">{pad(iss.vol)}</span>
                <span className="serif-italic cover-title">{iss.title}</span>
                <span className="mono cover-date">{iss.date}</span>
              </button>
            );
          })}
        </div>

        <div className="now-reading">
          <p className="pixel np-meta">
            NOW READING · VOL {pad(cur.vol)} / {n} · {cur.date.toUpperCase()}
          </p>
          <p className="serif-italic np-title">{cur.title}</p>
          <p className="np-desc">{cur.description}</p>
          <div className="np-progress" aria-hidden>
            <div style={{ width: `${((i + 1) / n) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="mag-controls">
        <button className="pixel mag-btn" onClick={() => step(-1)} aria-label="Previous issue">
          ◀◀
        </button>
        <a className="pixel mag-btn play" href={cur.link} target="_blank" rel="noreferrer" aria-label={`Read Vol ${cur.vol}: ${cur.title}`}>
          ▶ READ
        </a>
        <button className="pixel mag-btn" onClick={() => step(1)} aria-label="Next issue">
          ▶▶
        </button>
      </div>
      <p className="mono dim mag-source">
        all posts available on{' '}
        <a className="link" href={link} target="_blank" rel="noreferrer">
          {handle} ↗
        </a>
      </p>
    </div>
  );
}
