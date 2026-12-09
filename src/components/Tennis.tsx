import { useEffect, useRef, useState } from 'react';

// Low-res internal canvas, scaled up with pixelated rendering for the 8-bit look.
const W = 160;
const H = 240;
const PAD_W = 26;
const PLAYER_Y = H - 28; // leaves room for the racket handle below the hit line
const CPU_Y = 40;
// Mascot overlay size in court units (drawn as a crisp <img> above the canvas).
const MASCOT_H = 31;
const MASCOT_W = MASCOT_H * 0.812; // mascot-tennis.png aspect
// Racket overlay: width in court units; the head centre sits on the hit line.
const RACKET_W = 16;
const TOSS_Y = PLAYER_Y - 16; // ball waits above the strings before the serve
const COURT = { x: 14, y: 10, w: W - 28, h: H - 20 };

const INK = '#0d0d0d';
const COURT_FILL = '#9cc7dc';
const LINE = '#ffffff';
const BALL = '#d7f034';

const CALLS = ['0', '15', '30', '40'];

function callScore(you: number, cpu: number) {
  if (you >= 3 && cpu >= 3) {
    if (you === cpu) return 'DEUCE';
    return you > cpu ? 'ADV YOU' : 'ADV RAHUL';
  }
  return `${CALLS[you]} – ${CALLS[cpu]}`;
}

type Hud = { call: string; games: [number, number]; msg: string; rally: number };

export default function Tennis({ best, onRally }: { best: number; onRally: (rally: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLImageElement>(null);
  const youRacketRef = useRef<HTMLImageElement>(null);
  const onRallyRef = useRef(onRally);
  onRallyRef.current = onRally;

  const [hud, setHud] = useState<Hud>({ call: '0 – 0', games: [0, 0], msg: 'CLICK OR PRESS SPACE TO SERVE', rally: 0 });

  useEffect(() => {
    const cv = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = cv.getContext('2d')!;
    const mascot = mascotRef.current!;
    const youRacket = youRacketRef.current!;
    const timers: number[] = [];
    // (Re)start a one-shot CSS animation class on an element.
    const pulse = (el: HTMLElement, cls: string, ms: number) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      timers.push(window.setTimeout(() => el.classList.remove(cls), ms));
    };
    const cheer = () => pulse(mascot, 'cheer', 900);

    const s = {
      px: W / 2,
      cx: W / 2,
      bx: W / 2,
      by: TOSS_Y,
      vx: 0,
      vy: 0,
      hitY: PLAYER_Y,
      targetY: CPU_Y,
      live: false,
      left: false,
      right: false,
      cpuErr: 0,
      pts: [0, 0] as [number, number],
      games: [0, 0] as [number, number],
      rally: 0,
    };

    const speed = () => Math.min(1.5 + s.rally * 0.09, 3.4);

    const push = (msg: string) =>
      setHud({ call: callScore(s.pts[0], s.pts[1]), games: [...s.games] as [number, number], msg, rally: s.rally });

    const serve = () => {
      if (s.live) return;
      s.live = true;
      s.rally = 0;
      s.bx = s.px;
      s.by = TOSS_Y;
      s.vx = (Math.random() - 0.5) * 1.2;
      s.vy = -speed();
      s.hitY = s.by;
      s.targetY = CPU_Y;
      s.cpuErr = (Math.random() - 0.5) * 22;
      push('');
    };

    const point = (winner: 0 | 1) => {
      s.live = false;
      onRallyRef.current(s.rally);
      s.pts[winner]++;
      const [a, b] = [s.pts[winner], s.pts[1 - winner]];
      let msg = winner === 0 ? 'POINT YOU!' : 'POINT RAHUL';
      if (winner === 1) cheer();
      if (a >= 4 && a - b >= 2) {
        s.games[winner]++;
        s.pts = [0, 0];
        msg = winner === 0 ? '★ GAME YOU ★' : 'GAME RAHUL';
      }
      push(`${msg} — SERVE AGAIN`);
      s.rally = 0;
    };

    const hit = (fromY: number, rackX: number, dir: 1 | -1) => {
      const off = (s.bx - rackX) / (PAD_W / 2);
      s.rally++;
      s.vx = off * 1.7 + (dir === 1 ? (Math.random() - 0.5) * 0.6 : 0);
      s.vy = dir * speed();
      s.hitY = fromY;
      s.targetY = dir === 1 ? PLAYER_Y : CPU_Y;
      if (dir === -1) s.cpuErr = (Math.random() - 0.5) * (18 + s.rally * 1.5);
      pulse(dir === -1 ? youRacket : mascot, 'swing', 220);
      setHud((h) => ({ ...h, rally: s.rally }));
    };

    // Ball height: one arc to the bounce, a smaller arc after it.
    const ballZ = () => {
      const t = Math.min(1, Math.max(0, (s.by - s.hitY) / (s.targetY - s.hitY)));
      return t < 0.72 ? 18 * Math.sin((Math.PI * t) / 0.72) : 6 * Math.sin((Math.PI * (t - 0.72)) / 0.28);
    };

    const rect = (x: number, y: number, w: number, h: number, c: string) => {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const draw = () => {
      rect(0, 0, W, H, '#cfe6f1');
      rect(COURT.x, COURT.y, COURT.w, COURT.h, COURT_FILL);
      // lines
      ctx.strokeStyle = LINE;
      ctx.lineWidth = 1;
      ctx.strokeRect(COURT.x + 0.5, COURT.y + 0.5, COURT.w - 1, COURT.h - 1);
      const alley = 12;
      rect(COURT.x + alley, COURT.y, 1, COURT.h, LINE);
      rect(COURT.x + COURT.w - alley - 1, COURT.y, 1, COURT.h, LINE);
      rect(COURT.x + alley, H / 2 - 52, COURT.w - alley * 2, 1, LINE);
      rect(COURT.x + alley, H / 2 + 52, COURT.w - alley * 2, 1, LINE);
      rect(W / 2, H / 2 - 52, 1, 104, LINE);
      // net
      for (let x = COURT.x - 4; x < COURT.x + COURT.w + 4; x += 2) rect(x, H / 2 - 1, 1, 3, INK);
      rect(COURT.x - 4, H / 2 - 2, COURT.w + 8, 1, INK);

      // players + rackets are crisp <img> overlays positioned in tick()

      const z = s.live ? ballZ() : 0;
      ctx.globalAlpha = 0.3;
      rect(s.bx - 2, s.by, 4, 2, INK);
      ctx.globalAlpha = 1;
      rect(s.bx - 2, s.by - 2 - z, 4, 4, INK);
      rect(s.bx - 1, s.by - 1 - z, 2, 2, BALL);
    };

    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;

      if (s.left) s.px -= 3 * dt;
      if (s.right) s.px += 3 * dt;
      s.px = Math.max(PAD_W / 2, Math.min(W - PAD_W / 2, s.px));

      if (s.live) {
        // CPU tracks the ball (with a little human error) when it's coming its way.
        const goal = s.vy < 0 ? s.bx + s.cpuErr : W / 2;
        const maxStep = 1.45 * dt;
        s.cx += Math.max(-maxStep, Math.min(maxStep, goal - s.cx));

        s.bx += s.vx * dt;
        s.by += s.vy * dt;
        if (s.bx < COURT.x + 2 || s.bx > COURT.x + COURT.w - 2) {
          s.vx = -s.vx;
          s.bx = Math.max(COURT.x + 2, Math.min(COURT.x + COURT.w - 2, s.bx));
        }

        const reach = PAD_W / 2 + 2;
        if (s.vy > 0 && s.by >= PLAYER_Y - 3 && s.by <= PLAYER_Y + 4 && Math.abs(s.bx - s.px) <= reach) hit(PLAYER_Y, s.px, -1);
        else if (s.vy < 0 && s.by <= CPU_Y + 4 && s.by >= CPU_Y - 3 && Math.abs(s.bx - s.cx) <= reach) hit(CPU_Y, s.cx, 1);

        if (s.by > H + 6) point(1);
        else if (s.by < -6) point(0);
      } else {
        s.bx = s.px;
        s.by = TOSS_Y;
        s.cx += Math.max(-1, Math.min(1, W / 2 - s.cx));
      }

      draw();
      mascot.style.left = `${(s.cx / W) * 100}%`; // CSS shifts it so his racket head sits on cx
      youRacket.style.left = `${(s.px / W) * 100}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const toCourtX = (clientX: number) => {
      const r = cv.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * W;
    };
    const onMove = (e: PointerEvent) => {
      s.px = toCourtX(e.clientX);
    };
    const onDown = (e: PointerEvent) => {
      s.px = toCourtX(e.clientX);
      wrap.focus();
      serve();
    };
    const onKey = (down: boolean) => (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) s.left = down;
      else if (['ArrowRight', 'd', 'D'].includes(e.key)) s.right = down;
      else if (e.key === ' ' && down) serve();
      else return;
      e.preventDefault();
    };
    const kd = onKey(true);
    const ku = onKey(false);

    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerdown', onDown);
    wrap.addEventListener('keydown', kd);
    wrap.addEventListener('keyup', ku);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('keydown', kd);
      wrap.removeEventListener('keyup', ku);
    };
  }, []);

  return (
    <div className="tennis" ref={wrapRef} tabIndex={0} aria-label="Tennis minigame. Use left and right arrow keys to move, space to serve.">
      <div className="tennis-hud pixel">
        <span>
          GAMES · YOU {hud.games[0]}–{hud.games[1]} RAHUL
        </span>
        <span>POINTS · {hud.call}</span>
      </div>
      <div className="tennis-court">
        <canvas ref={canvasRef} width={W} height={H} className="tennis-canvas" />
        <img
          ref={mascotRef}
          className="tennis-mascot"
          src="/mascot-tennis.png"
          alt=""
          draggable={false}
          style={{
            width: `${(MASCOT_W / W) * 100}%`,
            top: `${((CPU_Y + 1) / H) * 100}%`,
          }}
        />
        <img
          ref={youRacketRef}
          className="tennis-racket you"
          src="/racket.png"
          alt=""
          draggable={false}
          style={{ width: `${(RACKET_W / W) * 100}%`, top: `${((PLAYER_Y + 1) / H) * 100}%` }}
        />
      </div>
      <div className="tennis-hud pixel">
        <span>RALLY {hud.rally}</span>
        <span>BEST {best}</span>
      </div>
      <p className="tennis-msg pixel blink">{hud.msg}</p>
      <p className="tennis-controls mono">
        <span className="keys-only">move: mouse or ← → · serve: click or space</span>
        <span className="touch-only">drag to move · tap to serve</span>
      </p>
    </div>
  );
}
