import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../content';
import { Bullets, StageLabel, Tags } from './blocks';

/* ─────────────────────────── Pixel products ─────────────────────────── */

// Packs are 16px wide bitmaps built from symmetric rows. K = outline, W = the label (where the claim lives).
const WIDTH = 16;
const row = (indent: number, fill: string, label = false) => {
  const inner = WIDTH - 2 * indent - 2;
  const body = label ? fill + 'W'.repeat(inner - 2) + fill : fill.repeat(inner);
  return '.'.repeat(indent) + 'K' + body + 'K' + '.'.repeat(indent);
};
const edge = (indent: number) => '.'.repeat(indent) + 'K'.repeat(WIDTH - 2 * indent) + '.'.repeat(indent);
const times = (n: number, s: string) => Array<string>(n).fill(s);

type Product = {
  id: string;
  name: string;
  palette: Record<string, string>;
  rows: string[];
  claims: string[];
};

const INK = '#0d0d0d';

const PRODUCTS: Product[] = [
  {
    id: 'haircare',
    name: 'Haircare',
    palette: { K: INK, B: '#63c5b8', C: '#6e40c9', W: '#ffffff' },
    rows: [edge(5), ...times(2, row(5, 'C')), edge(4), row(6, 'B'), row(5, 'B'), row(4, 'B'), row(3, 'B'), ...times(2, row(2, 'B')), ...times(6, row(2, 'B', true)), ...times(4, row(2, 'B')), row(3, 'B'), edge(3)],
    claims: ['Stronger hair in 14 days', 'Visibly smoother hair after one wash', 'The best shampoo ever made', '100% frizz-free forever'],
  },
  {
    id: 'oral',
    name: 'Oral Hygiene',
    palette: { K: INK, B: '#5f9fc0', C: '#f4f4f4', D: '#e0453a', W: '#ffffff' },
    rows: [edge(1), row(1, 'D'), ...times(2, row(1, 'B')), ...times(6, row(1, 'B', true)), ...times(3, row(2, 'B')), row(3, 'B'), row(4, 'B'), edge(4), ...times(3, row(5, 'C')), edge(5)],
    claims: ['2x whiter teeth', 'Whiter teeth in 7 days', 'Fights cavities and freshens breath all day', 'Revolutionary oral care experience'],
  },
  {
    id: 'skincare',
    name: 'Skin Care',
    // pump bottle: nozzle, stem, pump head, then the body with its label
    palette: { K: INK, B: '#f4a6b8', C: '#ffffff', W: '#ffffff' },
    rows: [edge(6), row(7, 'C'), row(7, 'C'), edge(5), row(5, 'C'), edge(4), row(4, 'C'), edge(3), ...times(2, row(3, 'B')), ...times(6, row(3, 'B', true)), ...times(3, row(3, 'B')), edge(3)],
    claims: ['Visibly smoother skin in 7 days', 'Hydrates for 24 hours', 'The most amazing moisturizer ever', '100% flawless skin overnight'],
  },
  {
    id: 'detergent',
    name: 'Detergent',
    palette: { K: INK, B: '#f08a24', W: '#ffffff' },
    rows: [edge(4), row(4, '.'), edge(1), ...times(2, row(1, 'B')), ...times(7, row(1, 'B', true)), ...times(4, row(1, 'B')), edge(1)],
    claims: ['Removes tough stains in one wash', 'Brighter whites in cold water', 'Removes 99% of stains', 'Unbelievable cleaning power'],
  },
];

/** Placeholder suggestions for the "write your own" box. */
const EXAMPLE_CLAIM: Record<string, string> = {
  haircare: 'Softer hair in 3 washes',
  oral: 'Fresher breath for 12 hours',
  skincare: 'Brighter skin in 2 weeks',
  detergent: 'Fresh smell that lasts all week',
};

function Pack({ p, pointing, scale = 6 }: { p: Product; pointing?: boolean; scale?: number }) {
  const h = p.rows.length;
  return (
    <svg
      className={`pack${pointing ? ' is-pointing' : ''}`}
      width={WIDTH * scale}
      height={h * scale}
      viewBox={`0 0 ${WIDTH} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {p.rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === '.' ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={p.palette[c]} className={c === 'W' ? 'label-px' : undefined} />
          ),
        ),
      )}
    </svg>
  );
}

/* ─────────────────────────── Toy claim scorer ───────────────────────────
   A few transparent rules so visitors can *feel* what MEDHA does.
   (The real model is gradient boosting + NLP embeddings trained on consumer-testing data.) */

const HYPE = ['amazing', 'revolutionary', 'unbelievable', 'incredible', 'ultimate', 'irresistibl', 'best', 'awesome', 'magical', 'perfect', 'world-class', 'game-chang', 'experience'];
const ABSOLUTE = ['100%', 'forever', 'never', 'always', 'universe', 'ever ', 'ever.', '#1', 'number one', 'guaranteed', 'instantly', 'miracle', 'best'];
const BENEFIT = ['strong', 'smooth', 'soft', 'shin', 'white', 'bright', 'fresh', 'clean', 'remov', 'fight', 'protect', 'less', 'reduc', 'crunch', 'real ', 'natural', 'healthy', 'repair', 'frizz', 'stain', 'cavit', 'breath', 'fat', 'salt', 'taste', 'hydrat', 'moistur', 'gentle', 'cold water', 'one wash', 'lasting'];

type Factor = { key: string; label: string; score: number; note: string };
type Result = { total: number; verdict: 'WORTH TESTING' | 'TWEAK IT' | 'REWRITE'; factors: Factor[] };

const count = (text: string, words: string[]) => words.filter((w) => text.includes(w)).length;

export function scoreClaim(raw: string): Result {
  const t = ` ${raw.toLowerCase().trim()} `;
  const words = raw.trim().split(/\s+/).filter(Boolean).length;

  const hasNumber = /\d/.test(t);
  const hasTime = /(in|after|within)\s+\w+\s+(days?|weeks?|washes?|wash|uses?|minutes?|brushes?)|all day|24 hours|overnight/.test(t);
  const specific = hasNumber || hasTime ? 90 : 20;

  const benefits = count(t, BENEFIT);
  const benefit = benefits >= 2 ? 95 : benefits === 1 ? 75 : 15;

  let believable = 90 - 35 * count(t, ABSOLUTE);
  const mult = t.match(/(\d+(?:\.\d+)?)\s*x\b/);
  if (mult && Number(mult[1]) > 3) believable -= 30;
  const pct = t.match(/(\d+)\s*%/);
  if (pct && Number(pct[1]) >= 95) believable -= 25;
  if (/\b\w+iest\b/.test(t)) believable -= 20;
  believable = Math.max(5, believable);

  const simple = words <= 6 ? 95 : words <= 9 ? 80 : words <= 12 ? 60 : 35;
  const hypeN = count(t, HYPE);
  const noHype = hypeN === 0 ? 95 : hypeN === 1 ? 45 : 5;

  let total = Math.round(specific * 0.2 + benefit * 0.2 + believable * 0.3 + simple * 0.1 + noHype * 0.2);
  if (believable < 40) total = Math.min(total, 40); // nobody tests a claim people won't believe
  if (hypeN >= 2) total = Math.min(total, 40); // all hype, no substance

  const factors: Factor[] = [
    {
      key: 'specific',
      label: 'Specific',
      score: specific,
      note: specific > 50 ? 'Has a number or timeframe people can check.' : "No number or timeframe. Try adding one, like 'in 14 days'.",
    },
    {
      key: 'benefit',
      label: 'Clear benefit',
      score: benefit,
      note: benefit > 50 ? 'Says what the product actually does for you.' : "Doesn't name a concrete benefit.",
    },
    {
      key: 'believable',
      label: 'Believable',
      score: believable,
      note: believable >= 60 ? 'Sounds credible.' : "Absolute promises like '100%', 'forever' or 'best ever' make people doubt it.",
    },
    {
      key: 'simple',
      label: 'Short & simple',
      score: simple,
      note: simple >= 80 ? 'Easy to read at a glance on a shelf.' : 'Long lines get skimmed. Cut it down.',
    },
    {
      key: 'hype',
      label: 'No empty hype',
      score: noHype,
      note: noHype > 50 ? 'No filler hype words.' : "Words like 'amazing' or 'revolutionary' don't tell anyone anything.",
    },
  ];

  const verdict = total >= 70 ? 'WORTH TESTING' : total >= 45 ? 'TWEAK IT' : 'REWRITE';
  return { total, verdict, factors };
}

const verdictClass = (v: Result['verdict']) => (v === 'WORTH TESTING' ? 'good' : v === 'TWEAK IT' ? 'mid' : 'bad');

function Meter({ value }: { value: number }) {
  const on = Math.round(value / 10);
  return (
    <span className="meter" aria-label={`${value} out of 100`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={i < on ? `seg on ${value >= 70 ? 'good' : value >= 45 ? 'mid' : 'bad'}` : 'seg'} />
      ))}
    </span>
  );
}

/* ─────────────────────────── 1 · Spot the claim ─────────────────────────── */

function Shelf({ sel, onSel }: { sel: number; onSel: (i: number) => void }) {
  const p = PRODUCTS[sel];
  return (
    <div className="shelf-wrap">
      <div className="shelf" role="tablist" aria-label="Pick a product">
        {PRODUCTS.map((prod, i) => (
          <button key={prod.id} role="tab" aria-selected={i === sel} className={`shelf-item${i === sel ? ' sel' : ''}`} onClick={() => onSel(i)}>
            <Pack p={prod} scale={4} />
            <span className="pixel">{prod.name.toUpperCase()}</span>
          </button>
        ))}
      </div>
      <div className="spotlight">
        <Pack p={p} pointing scale={9} />
        <div className="spot-copy">
          <p className="claim-on-pack serif-italic">“{p.claims[0]}”</p>
          <p className="pixel this-is">◀ THIS IS A CLAIM</p>
          <p>
            Every pack has a line like this on it. Before a big brand prints one, they pay to test it on real customers. That takes
            weeks and costs a lot.
          </p>
          <p className="dim fmcg">It's what the industry calls FMCG: fast-moving consumer goods.</p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── 2 · The race ─────────────────────────── */

const OLD_STAGES = ['Recruit shoppers', 'Ship samples', 'Run surveys', 'Crunch results'];
const OLD_MS = 6000;
const MEDHA_MS = 900;

function Race() {
  const [elapsed, setElapsed] = useState<number | null>(null);
  const raf = useRef(0);

  const run = () => {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const e = now - start;
      setElapsed(e);
      if (e < OLD_MS) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const e = elapsed ?? 0;
  const oldP = Math.min(1, e / OLD_MS);
  const medP = Math.min(1, e / MEDHA_MS);
  const stage = Math.min(OLD_STAGES.length - 1, Math.floor(oldP * OLD_STAGES.length));
  const done = elapsed !== null && oldP >= 1;

  return (
    <div className="race">
      <div className="lane">
        <div className="lane-head">
          <span className="pixel">THE OLD WAY</span>
          <span className="mono dim">consumer testing</span>
        </div>
        <div className="track">
          <div className="fill old" style={{ width: `${oldP * 100}%` }} />
        </div>
        <div className="lane-foot mono">
          <span>{elapsed === null ? 'waiting…' : done ? 'done… weeks later' : `${OLD_STAGES[stage]}…`}</span>
          <span className="cost">{elapsed === null ? '' : '$'.repeat(1 + Math.min(3, Math.floor(oldP * 4)))}</span>
        </div>
      </div>
      <div className="lane">
        <div className="lane-head">
          <span className="pixel">MEDHA</span>
          <span className="mono dim">scores the claim</span>
        </div>
        <div className="track">
          <div className="fill medha" style={{ width: `${medP * 100}%` }} />
        </div>
        <div className="lane-foot mono">
          <span>{elapsed === null ? 'waiting…' : medP >= 1 ? '✓ scored, with reasons, in seconds' : 'scoring…'}</span>
          <span className="cost">{elapsed === null ? '' : '¢'}</span>
        </div>
      </div>
      <div className="race-actions">
        <button className="pixel-btn" onClick={run}>
          {elapsed === null ? '▶ RUN THE RACE' : '↺ RACE AGAIN'}
        </button>
        <span className="mono dim">Sped up for the web. The old way really takes weeks.</span>
      </div>
    </div>
  );
}

/* ─────────────────────────── 3 · Claim lab ─────────────────────────── */

function ClaimLab({ product }: { product: Product }) {
  const [custom, setCustom] = useState<Record<string, string[]>>({});
  const [draft, setDraft] = useState('');
  const [active, setActive] = useState<string>(product.claims[0]);
  const [scoring, setScoring] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    setActive(product.claims[0]);
    setDraft('');
  }, [product.id]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const mine = custom[product.id] ?? [];
  const lineup = useMemo(
    () =>
      [...product.claims, ...mine]
        .map((c) => ({ claim: c, mine: mine.includes(c), ...scoreClaim(c) }))
        .sort((a, b) => b.total - a.total),
    [product, mine],
  );
  const current = lineup.find((l) => l.claim === active) ?? lineup[0];

  const pick = (c: string) => {
    setActive(c);
    setScoring(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setScoring(false), 550);
  };

  const add = () => {
    const c = draft.trim().replace(/\s+/g, ' ');
    if (!c) return;
    if (![...product.claims, ...mine].includes(c)) setCustom((m) => ({ ...m, [product.id]: [...(m[product.id] ?? []), c] }));
    setDraft('');
    pick(c);
  };
  const remove = (c: string) => {
    setCustom((m) => ({ ...m, [product.id]: (m[product.id] ?? []).filter((x) => x !== c) }));
    if (active === c) setActive(product.claims[0]);
  };

  const worth = lineup.filter((l) => l.verdict === 'WORTH TESTING').length;

  return (
    <div className="lab">
      <form
        className="lab-input"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <label className="pixel" htmlFor="claim-input">
          WRITE YOUR OWN {product.name.toUpperCase()} CLAIM
        </label>
        <div className="lab-input-row">
          <input
            id="claim-input"
            value={draft}
            maxLength={90}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`e.g. '${EXAMPLE_CLAIM[product.id] ?? 'A line you would print on the pack'}'`}
            autoComplete="off"
          />
          <button className="pixel-btn" type="submit" disabled={!draft.trim()}>
            SCORE IT ▶
          </button>
        </div>
      </form>

      <div className="lab-grid">
        <div className="lineup">
          <p className="pixel lineup-title">
            CLAIM LINEUP <span className="dim">· {worth} worth testing</span>
          </p>
          <ol>
            {lineup.map((l, i) => (
              <li key={l.claim}>
                <button className={`lineup-row${l.claim === current.claim ? ' sel' : ''}`} onClick={() => pick(l.claim)}>
                  <span className="pixel rank">{i + 1}</span>
                  <span className="lineup-claim">
                    {l.claim}
                    {l.mine && <span className="mono yours"> · yours</span>}
                  </span>
                  <span className={`pixel score-chip ${verdictClass(l.verdict)}`}>{l.total}</span>
                </button>
                {l.mine && (
                  <button className="mono remove" onClick={() => remove(l.claim)} aria-label={`Remove ${l.claim}`}>
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className={`report${scoring ? ' scoring' : ''}`} aria-live="polite">
          {scoring ? (
            <div className="report-loading pixel">
              SCORING<span className="blink">…</span>
            </div>
          ) : (
            <>
              <p className="serif-italic report-claim">“{current.claim}”</p>
              <div className="report-score">
                <span className="pixel big-score">{current.total}</span>
                <span className={`pixel verdict ${verdictClass(current.verdict)}`}>
                  {current.verdict === 'WORTH TESTING' ? '✓ ' : ''}
                  {current.verdict}
                </span>
              </div>
              <p className="pixel why">WHY IT SCORED THAT WAY</p>
              <ul className="factors">
                {current.factors.map((f) => (
                  <li key={f.key}>
                    <span className="mono f-label">{f.label}</span>
                    <Meter value={f.score} />
                    <span className="f-note">{f.note}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <p className="mono dim disclaimer">
        This is a toy scorer for this page: a handful of simple rules so you can see the idea. The real MEDHA model combines gradient
        boosting with NLP embeddings trained on consumer-testing data.
      </p>
    </div>
  );
}

/* ─────────────────────────── Level body ─────────────────────────── */

export default function Medha() {
  const [sel, setSel] = useState(0);
  const medha = projects.find((p) => p.title === 'MEDHA');

  return (
    <div className="medha">
      {medha && (
        <>
          <StageLabel hint="what I built">BUILD LOG</StageLabel>
          <Bullets items={medha.bullets ?? []} />
          <Tags items={medha.tags} />
        </>
      )}

      <StageLabel>STEP 1 · SPOT THE CLAIM</StageLabel>
      <Shelf sel={sel} onSel={setSel} />

      <StageLabel>STEP 2 · CLAIM LAB</StageLabel>
      <p className="lede">MEDHA scores a claim in seconds, shows why it scored that way, and tells the team which ones are worth testing. Try it.</p>
      <div className="lab-products">
        {PRODUCTS.map((p, i) => (
          <button key={p.id} className={`chip-btn mono${i === sel ? ' sel' : ''}`} onClick={() => setSel(i)}>
            {p.name}
          </button>
        ))}
      </div>
      <ClaimLab product={PRODUCTS[sel]} />

      <StageLabel>STEP 3 · THE OLD WAY vs MEDHA</StageLabel>
      <Race />
    </div>
  );
}
