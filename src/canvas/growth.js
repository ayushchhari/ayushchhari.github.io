// Figure 2, moving: vapour molecules meet, stick into clusters, grow into particles, and some particles seed a cloud droplet.
// Inked like the patent drawings in figures.jsx: open, solid and barred circles are the three kinds of vapour.
// Every position is a function of time only, so a still frame (reduced motion) is a complete picture.
import { sketch } from './sketch.js';

const W = 720, H = 430, LOOP = 26, STILL = 3.1;
const INK = '#000', PAPER = '#fff';
const STAGES = [['Vapours', 90], ['Clusters', 270], ['Particles', 412], ['Cloud droplet', 580]];
const TAU = Math.PI * 2, DROP_Y = 188;

const clamp = (u) => Math.min(1, Math.max(0, u));
const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const between = (u, a, b) => ease((u - a) / (b - a));
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

const rand = rng(77);
const vapour = Array.from({ length: 210 }, (_, i) => ({ x: rand(), y: 34 + rand() * 312, r: 1 + rand() * 1.6, a: 0.35 + rand() * 0.6, ph: rand() * TAU, sp: 0.6 + rand() * 0.8, c: i % 3 }));
// Small clusters that form and fall apart again: most never grow.
const brief = [[232, 80], [322, 330], [205, 318], [338, 70], [240, 205]].map(([x, y], i) => ({ x, y, off: i / 5, ph: rand() * TAU }));
// Growing ones. Even entries go on to seed the droplet, odd ones drift off as particles.
const growers = Array.from({ length: 8 }, (_, i) => ({
  off: i / 8,
  seeds: i % 2 === 0,
  y: i % 2 ? 275 + rand() * 25 : 105 + rand() * 40,
  spin: (rand() - 0.5) * 0.8,
  mol: Array.from({ length: 62 }, (_, j) => {
    const a = rand() * TAU, d = 45 + rand() * 60;
    return { join: j < 7 ? 0.1 + j * 0.013 : 0.2 + ((j - 7) / 55) * 0.34, dx: Math.cos(a) * d - 15, dy: Math.sin(a) * d, ang: j * 2.39996, rad: 4.4 * Math.sqrt(j), c: j % 3, ph: rand() * TAU };
  }),
}));
const water = Array.from({ length: 46 }, () => ({ a: rand() * TAU, off: rand(), sp: 0.16 + rand() * 0.14 }));

export function mountGrowth(canvas) {
  const x = sketch(canvas.getContext('2d'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, last = 0, time = STILL, visible = false, scale = 1;

  // kind 0 open, 1 solid, 2 barred
  const dot = (px, py, r, kind, alpha = 1) => {
    if (alpha <= 0) return;
    x.globalAlpha = alpha; x.fillStyle = kind === 1 ? INK : PAPER; x.strokeStyle = INK; x.lineWidth = r > 3 ? 1.3 : 0.9;
    x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); x.stroke();
    if (kind === 2) { const d = r * 0.7; x.beginPath(); x.moveTo(px - d, py + d); x.lineTo(px + d, py - d); x.stroke(); }
    x.globalAlpha = 1;
  };

  // Part number with a curved pointer to (px, py).
  const part = (n, nx, ny, px, py, alpha = 1) => {
    if (alpha <= 0) return;
    const dx = px - nx, dy = py - ny, len = Math.hypot(dx, dy), k = 13 / len, sx = nx + dx * k, sy = ny + dy * k;
    x.globalAlpha = alpha; x.strokeStyle = x.fillStyle = INK; x.lineWidth = 1.4;
    x.beginPath(); x.moveTo(sx, sy);
    x.bezierCurveTo(sx + dx * 0.3 - dy * 0.25, sy + dy * 0.3 + dx * 0.25, sx + dx * 0.55 + dy * 0.25, sy + dy * 0.55 - dx * 0.25, px, py); x.stroke();
    x.textAlign = 'center'; x.font = `400 ${labelSize() + 4}px "YA Hand", "Roboto Mono", monospace`; x.fillText(n, nx, ny + 6);
    x.globalAlpha = 1;
  };
  const labelSize = () => Math.min(18, Math.max(14, 10 / scale));

  function drawBrief(b, t) {
    const u = (t / 6.5 + b.off) % 1, held = between(u, 0.05, 0.4) * (1 - between(u, 0.65, 0.95));
    const alpha = between(u, 0, 0.12) * (1 - between(u, 0.88, 1));
    for (let j = 0; j < 7; j++) {
      const a = j * 2.39996 + b.ph + t * 0.35, d = 3.8 * Math.sqrt(j) + (1 - held) * (22 + j * 4);
      dot(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d, 3.5, j % 3, alpha);
    }
  }

  function drawGrower(g, t) {
    const u = (t / LOOP + g.off) % 1;
    const gone = g.seeds ? between(u, 0.89, 0.95) : between(u, 0.6, 0.7);
    if (gone >= 1) return;
    const cx = 100 + 170 * between(u, 0, 0.24) + 142 * between(u, 0.3, 0.58) + (g.seeds ? 168 * between(u, 0.64, 0.78) : 30 * between(u, 0.56, 0.7));
    const cy = g.y + Math.sin(t * 0.7 + g.off * 20) * 5 * (1 - between(u, 0.6, 0.75)) + (g.seeds ? (DROP_Y - g.y) * between(u, 0.6, 0.78) : 0);

    const wet = g.seeds ? between(u, 0.77, 0.87) : 0;
    if (wet > 0) {
      const R = 36 + 68 * wet;
      x.globalAlpha = wet * (1 - gone);
      x.beginPath();
      for (let k = 0; k <= 72; k++) {
        const a = (k / 72) * TAU, r = R + Math.sin(a * 3 + t * 1.6) * 1.6 + Math.sin(a * 2 - t * 1.1) * 1.4;
        x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      x.closePath();
      x.fillStyle = PAPER; x.fill();
      x.strokeStyle = INK; x.lineWidth = 2.6; x.stroke();
      x.lineWidth = 1; // shading on the lower right
      [0.93, 0.86, 0.78, 0.69, 0.59].forEach((k, i) => { x.beginPath(); x.arc(cx, cy, R * k, 0.05 + i * 0.13, 1.5 - i * 0.13); x.stroke(); });
      x.globalAlpha = 1;
      for (const w of water) {
        const v = (t * w.sp + w.off) % 1;
        dot(cx + Math.cos(w.a + v * 0.5) * (R + 34 * (1 - v)), cy + Math.sin(w.a + v * 0.5) * (R + 34 * (1 - v)), 1.8, 0, Math.sin(v * Math.PI) * wet * (1 - gone));
      }
    }

    for (const m of g.mol) {
      const near = between(u, m.join - 0.1, m.join), alpha = between(u, m.join - 0.1, m.join - 0.06) * (1 - gone);
      if (alpha <= 0) continue;
      const a = m.ang + t * g.spin, shake = Math.sin(t * 5 + m.ph) * 0.5;
      dot(cx + Math.cos(a) * m.rad * near + m.dx * (1 - near) + shake, cy + Math.sin(a) * m.rad * near + m.dy * (1 - near), 2 + 2.2 * near, m.c, alpha);
    }

    if (!g.seeds) return;
    part(2, cx + 34, cy - 56, cx + 8, cy - 17, between(u, 0.17, 0.2) * (1 - between(u, 0.31, 0.34)));
    part(3, cx + 46, cy - 66, cx + 16, cy - 34, between(u, 0.5, 0.53) * (1 - between(u, 0.6, 0.63)));
    part(4, cx + 104, cy - 126, cx + 66, cy - 82, between(u, 0.85, 0.87) * (1 - gone));
  }

  function draw(t) {
    x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
    for (const v of vapour) {
      const k = (v.x + (t * v.sp) / 60) % 1; // slow drift to the right, thinning out on the way
      dot(20 + k * k * 340 + Math.sin(t * v.sp + v.ph) * 6, v.y + Math.cos(t * v.sp * 1.2 + v.ph) * 7, v.r, v.c, v.a * Math.min(1, k * 12) * Math.min(1, (1 - k) * 6));
    }
    brief.forEach((b) => drawBrief(b, t));
    growers.forEach((g) => drawGrower(g, t));

    part(1, 40, 24, 78, 66);
    x.lineWidth = 1.2; x.strokeStyle = x.fillStyle = INK; x.setLineDash([14, 4, 3, 4]);
    x.beginPath(); x.moveTo(24, 372); x.lineTo(W - 24, 372); x.stroke();
    x.setLineDash([]); x.lineWidth = 2; x.textAlign = 'center';
    x.font = `700 ${labelSize()}px "YA Hand", "Roboto Mono", monospace`;
    STAGES.forEach(([name, px], i) => {
      x.beginPath(); x.moveTo(px, 366); x.lineTo(px, 378); x.stroke();
      x.fillText(`${i + 1} ${name}`, px, 402);
    });
  }

  function fit() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth;
    if (!w) return;
    scale = w / W;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * dpr * H / W);
    x.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    draw(time);
  }
  function frame(now) {
    time += Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    draw(time);
    raf = requestAnimationFrame(frame);
  }

  // Runs only while on screen.
  const io = new IntersectionObserver(([e]) => {
    if (calm || e.isIntersecting === visible) return;
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  const ro = new ResizeObserver(fit);
  let alive = true;
  fit(); io.observe(canvas); ro.observe(canvas);
  document.fonts?.ready.then(() => alive && draw(time));
  return { destroy() { alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); } };
}
