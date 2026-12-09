import { useCallback, useEffect, useState } from 'react';
import Level from './components/Level';
import Title from './components/Title';
import WorldMap from './components/WorldMap';
import { LEVELS } from './levels';
import { useRoute } from './router';

const load = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v == null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
};

export default function App() {
  const route = useRoute();
  const [cleared, setCleared] = useState<string[]>(() => load('rj-cleared', []));
  const [best, setBest] = useState<number>(() => load('rj-best-rally', 0));

  useEffect(() => { localStorage.setItem('rj-cleared', JSON.stringify(cleared)); }, [cleared]);
  useEffect(() => { localStorage.setItem('rj-best-rally', JSON.stringify(best)); }, [best]);
  // jump (not smooth-scroll) to the top on a route change: the visible scroll was the "jitter"
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [route]);

  const clear = useCallback((id: string) => setCleared((c) => (c.includes(id) ? c : [...c, id])), []);
  const reportRally = useCallback((r: number) => setBest((b) => Math.max(b, r)), []);

  const done = cleared.filter((id) => LEVELS.some((l) => l.id === id));
  const score = done.length * 1000 + best * 50;

  const level = route.startsWith('level/') ? LEVELS.find((l) => l.id === route.slice(6)) : undefined;
  const onTitle = !level && route !== 'map';

  let where = 'WORLD MAP';
  if (level) where = level.bonus ? 'BONUS ★' : `LEVEL ${level.code}`;

  return (
    <>
      <div className="grain" aria-hidden />

      {!onTitle && (
        <header className="hud pixel">
          <a href="#/">P1 RAHUL</a>
          <a href="#/map" className="hud-where">
            {where}
          </a>
          <span>
            ★ {done.length}/{LEVELS.length} · SCORE {String(score).padStart(6, '0')}
          </span>
        </header>
      )}

      {/* keyed by route so each page gets a short, motion-free fade-in */}
      <div key={route} className="route-view">
        {level ? (
          <Level level={level} onClear={clear} best={best} onRally={reportRally} />
        ) : route === 'map' ? (
          <WorldMap cleared={cleared} />
        ) : (
          <Title />
        )}
      </div>
    </>
  );
}
