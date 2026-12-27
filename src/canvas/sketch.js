// Makes a 2D canvas draw as if by hand: lines and circles wobble, and each stroke has a faint second pass.
// The wobble depends only on position, so a still drawing does not shimmer.
const STEP = 9;
const wx = (x, y, a) => x + a * (Math.sin(x * 0.09 + y * 0.13) + 0.6 * Math.sin(y * 0.23 - x * 0.07));
const wy = (x, y, a) => y + a * (Math.cos(x * 0.12 - y * 0.08) + 0.6 * Math.cos(x * 0.19 + y * 0.17));

export function sketch(ctx) {
  if (ctx.sketched) return ctx;
  ctx.sketched = true;
  const proto = Object.getPrototypeOf(ctx);
  const raw = (name, ...args) => proto[name].apply(ctx, args);
  let at = null; // the last point of the current path, before wobble

  const move = (x, y) => { raw('moveTo', wx(x, y, 0.8), wy(x, y, 0.8)); at = [x, y]; };
  const line = (x, y) => {
    if (!at) return move(x, y);
    const [x0, y0] = at, n = Math.max(1, Math.min(80, Math.ceil(Math.hypot(x - x0, y - y0) / STEP)));
    for (let i = 1; i <= n; i++) {
      const px = x0 + ((x - x0) * i) / n, py = y0 + ((y - y0) * i) / n;
      raw('lineTo', wx(px, py, 0.8), wy(px, py, 0.8));
    }
    at = [x, y];
  };

  ctx.beginPath = () => { at = null; raw('beginPath'); };
  ctx.moveTo = move;
  ctx.lineTo = line;
  ctx.arc = (cx, cy, r, a0, a1, ccw) => {
    const full = Math.PI * 2;
    let sweep = a1 - a0;
    if (!ccw) sweep = sweep >= full ? full : ((sweep % full) + full) % full;
    else sweep = sweep <= -full ? -full : -(((-sweep % full) + full) % full);
    const n = Math.max(8, Math.min(120, Math.ceil((Math.abs(sweep) * r) / STEP)));
    const amp = Math.min(1, r / 9) * 0.9; // small dots stay round
    for (let i = 0; i <= n; i++) {
      const a = a0 + (sweep * i) / n, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      raw(i === 0 && !at ? 'moveTo' : 'lineTo', wx(px, py, amp), wy(px, py, amp));
      at = [px, py];
    }
  };
  ctx.rect = (x, y, w, h) => { move(x, y); line(x + w, y); line(x + w, y + h); line(x, y + h); line(x, y); raw('closePath'); };
  ctx.strokeRect = (x, y, w, h) => { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.stroke(); };
  ctx.stroke = (...args) => {
    ctx.save();
    ctx.shadowColor = 'rgba(30,30,30,.32)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 1.4;
    ctx.shadowOffsetY = -1;
    raw('stroke', ...args);
    ctx.restore();
  };
  return ctx;
}
