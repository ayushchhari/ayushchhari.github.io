// Diagrams in the style of old patent drawings: black ink on white, fine shading lines, hatched cut walls, numbered parts.
// Drawn as plain SVG. h() takes nested arrays of children, so no keys are needed.
import { createElement } from 'react';

const INK = '#000', PAPER = '#fff', BOLD = 2.2, FINE = 0.9;
const h = (tag, props, ...kids) => createElement(tag, props, ...kids.flat(9));
const range = (n) => Array.from({ length: n }, (_, i) => i);
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647); // fixed seeds: same picture every time

const path = (d, w = BOLD, fill = 'none', rest) => h('path', { d, stroke: INK, strokeWidth: w, fill, strokeLinecap: 'round', strokeLinejoin: 'round', ...rest });
const line = (x, y, X, Y, w = BOLD, dash) => path(`M${x} ${y}L${X} ${Y}`, w, 'none', { strokeDasharray: dash });
const axis = (x, y, X, Y) => line(x, y, X, Y, 1, '12 4 2 4');
const rect = (x, y, w, ht, fill = PAPER, sw = BOLD) => path(`M${x} ${y}h${w}v${ht}h${-w}Z`, sw, fill);
const dot = (cx, cy, r, fill = INK, sw = 0) => h('circle', { cx, cy, r, fill, stroke: INK, strokeWidth: sw });
const text = (x, y, s, size = 17) => h('text', { x, y, fontSize: size, fill: INK, textAnchor: 'middle' }, s);
const move = (name, i, ...kids) => h('g', { className: `mv ${name}`, style: { '--i': i } }, ...kids); // animated in styles.css

const head = (x, y, a) => path(`M${x} ${y}L${x - 11 * Math.cos(a - 0.32)} ${y - 11 * Math.sin(a - 0.32)}L${x - 11 * Math.cos(a + 0.32)} ${y - 11 * Math.sin(a + 0.32)}Z`, 0.5, INK);
const arrow = (x, y, X, Y) => { const a = Math.atan2(Y - y, X - x); return [line(x, y, X - 8 * Math.cos(a), Y - 8 * Math.sin(a)), head(X, Y, a)]; };

// Part number with a curved pointer from (x, y) to the part at (X, Y).
const part = (n, x, y, X, Y, arrowed) => {
  const len = Math.hypot(X - x, Y - y), ux = (X - x) / len, uy = (Y - y) / len, L = len - 12, sx = x + ux * 12, sy = y + uy * 12, b = L * 0.3;
  if (arrowed) {
    const qx = (sx + X) / 2 + uy * L * 0.35, qy = (sy + Y) / 2 - ux * L * 0.35, a = Math.atan2(Y - qy, X - qx);
    return [path(`M${sx} ${sy}Q${qx} ${qy} ${X - 8 * Math.cos(a)} ${Y - 8 * Math.sin(a)}`, 1.3), head(X, Y, a), text(x, y + 6, n)];
  }
  const c = [sx + ux * L * 0.35 - uy * b, sy + uy * L * 0.35 + ux * b, sx + ux * L * 0.65 + uy * b, sy + uy * L * 0.65 - ux * b];
  return [path(`M${sx} ${sy}C${c[0]} ${c[1]} ${c[2]} ${c[3]} ${X} ${Y}`, 1.3), n && text(x, y + 6, n)];
};

const hatch = (x, y, w, ht, gap = 6) => [rect(x, y, w, ht, PAPER, 1.8), range(Math.floor((w + ht) / gap)).map((i) => {
  const c = x + y + (i + 0.6) * gap, a = Math.max(x, c - y - ht), b = Math.min(x + w, c - y);
  return b > a && line(a, c - a, b, c - b, i % 4 === 1 ? 2.6 : FINE);
})];
const SHADE = [0.05, 0.7, 0.79, 0.86, 0.92, 0.96];
const tube = (x, y, w, ht, r = 6) => [ // lying cylinder, open end on the right
  path(`M${x + w} ${y}H${x}a${r} ${ht / 2} 0 0 0 0 ${ht}H${x + w}`, BOLD, PAPER),
  SHADE.map((k, i) => line(x + (i % 2 ? 2 : 6), y + ht * k, x + w - (i % 2 ? 8 : 2), y + ht * k, FINE)),
  h('ellipse', { cx: x + w, cy: y + ht / 2, rx: r, ry: ht / 2, fill: PAPER, stroke: INK, strokeWidth: BOLD })];
const can = (x, y, w, ht, r = 6) => [ // standing cylinder
  path(`M${x} ${y}V${y + ht}a${w / 2} ${r} 0 0 0 ${w} 0V${y}`, BOLD, PAPER),
  SHADE.map((k, i) => line(x + w * k, y + (i % 2 ? 7 : 4), x + w * k, y + ht - (i % 2 ? 6 : 0), FINE)),
  h('ellipse', { cx: x + w / 2, cy: y, rx: w / 2, ry: r, fill: PAPER, stroke: INK, strokeWidth: BOLD })];
const crate = (x, y, w, ht, d = 14) => [ // box seen from above and to the right
  path(`M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}ZM${x + w} ${y}l${d} ${-d}v${ht}l${-d} ${d}Z`, BOLD, PAPER),
  range(4).map((i) => { const k = (d * (i + 1)) / 5; return line(x + w + k, y - k + 3, x + w + k, y + ht - k - 3, FINE); }), rect(x, y, w, ht)];
const pipe = (d) => [path(d, 9, 'none', { strokeLinecap: 'butt' }), path(d, 5, 'none', { stroke: PAPER, strokeLinecap: 'butt' })];
const ball = (cx, cy, r) => [dot(cx, cy, r, PAPER, r > 8 ? BOLD : 1.4), (r > 8 ? [0.8, 0.64, 0.48] : r > 4 ? [0.55] : []).map((k, i) => {
  const R = r * k, a = 0.1 + i * 0.14, b = 1.45 - i * 0.14;
  return path(`M${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}A${R} ${R} 0 0 1 ${cx + R * Math.cos(b)} ${cy + R * Math.sin(b)}`, FINE);
})];
const cloud = (x, y, k, inside) => [ // inside: droplets drawn in place of the shading
  path(`M${x - 46 * k} ${y + 20 * k}a${20 * k} ${20 * k} 0 0 1 ${4 * k} ${-39 * k}a${28 * k} ${28 * k} 0 0 1 ${52 * k} ${-9 * k}a${24 * k} ${24 * k} 0 0 1 ${30 * k} ${48 * k}Z`, BOLD, PAPER),
  inside ? inside.map(([dx, dy, r]) => ball(x + dx * k, y + dy * k, r)) : [[-44, 15, 36], [-34, 10, 34], [-10, 5, 38], [8, 0, 40], [18, -5, 40]].map(([a, dy, b]) => line(x + a * k, y + dy * k, x + b * k, y + dy * k, FINE))];
const drop = (x, y, r) => [path(`M${x} ${y - r * 2.1}C${x + r * 0.5} ${y - r} ${x + r} ${y - r * 0.5} ${x + r} ${y}A${r} ${r} 0 0 1 ${x - r} ${y}C${x - r} ${y - r * 0.5} ${x - r * 0.5} ${y - r} ${x} ${y - r * 2.1}Z`, 1.8, PAPER),
  path(`M${x + r * 0.55} ${y - r * 0.3}Q${x + r * 0.7} ${y + r * 0.5} ${x} ${y + r * 0.6}`, FINE)];

const figure = (w, ht, key, ...kids) => <>
  {h('svg', { viewBox: `0 0 ${w} ${ht}`, className: 'fig', 'aria-hidden': true }, ...kids)}
  <span className="key">{key.map((name, i) => <span key={name}><b>{i + 1}</b> {name}</span>)}</span>
</>;

const q = rng(9);
const few = [[-42, 2, 7], [-14, 6, 8], [14, 0, 7], [38, 4, 8], [-8, -20, 7]];
const many = range(34).map((i) => [-48 + (i % 9) * 11.5 + q() * 4, 13 - Math.floor(i / 9) * 10 + q() * 4, 2.3]).filter(([x, y]) => y > -8 || (x > -24 && x < 8));
const jar = (x) => [ // bell jar standing in a dish of water, on a cut base plate
  hatch(x - 10, 192, 150, 14), path(`M${x} 192V82a65 58 0 0 1 130 0V192Z`, BOLD, PAPER), ball(x + 65, 18, 6),
  [118, 122, 125].map((k, i) => line(x + k, 84 + i * 3, x + k, 172, FINE)), path(`M${x + 12} 78q3 -26 26 -38`, FINE),
  path(`M${x + 14} 172h102l-6 16h-90Z`, 1.8, PAPER), path(`M${x + 18} 177q6 -4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t11 0`, 1.1), line(x + 26, 183, x + 104, 183, FINE)];
const gauge = (x, level) => [ // rain gauge: funnel on a graduated glass
  level && range(5).map((i) => line(x - 10, level + i * 6, x + 10, level + i * 6, i ? FINE : 1.6)),
  path(`M${x - 38} 142H${x + 38}L${x + 13} 164V214H${x - 13}V164Z`, BOLD), h('ellipse', { cx: x, cy: 142, rx: 38, ry: 5, fill: PAPER, stroke: INK, strokeWidth: BOLD }),
  range(6).map((i) => line(x + 13, 172 + i * 7, x + (i % 2 ? 8 : 5), 172 + i * 7, 1.1)), path(`M${x + 24} 150l-9 8M${x + 29} 149l-12 11`, FINE), rect(x - 24, 214, 48, 6)];
const [LX, LY, RX, RY] = [70.6, 63.5, 289.4, 40.5]; // beam ends, tilted 6 degrees: warming outweighs cooling
const pan = (x, y) => [path(`M${x} ${y}L${x - 32} ${y + 70}M${x} ${y}L${x + 32} ${y + 70}`, 1.2), path(`M${x - 40} ${y + 70}h80q-8 16 -40 16t-40 -16Z`, BOLD, PAPER), [77, 81].map((d, i) => line(x - 14 + i * 8, y + d, x + 26 - i * 4, y + d, FINE))];
const polar = (r, deg) => [180 + r * Math.sin(deg * Math.PI / 180), 52 + r * Math.cos(deg * Math.PI / 180)];

// one per entry of SIGNIFICANCE in data.jsx
export const WHY_FIGURES = [
  figure(360, 230, ['glass jar', 'cloud', 'particles', 'water', 'clean air, no cloud'], jar(30), jar(200),
    range(18).map((i) => move('mv-rise', (i * 11) % 20, ball(52 + ((i * 5) % 18) * 5, 124 + ((i * 7) % 6) * 7 + q() * 3, 2 + q() * 2.6))), move('mv-swell', 0, cloud(95, 90, 0.86)),
    range(3).map((i) => path(`M${240 + i * 25} 162q-6 -8 0 -16t0 -16`, 1, 'none', { strokeDasharray: '4 3' })),
    part(1, 12, 40, 32, 68), part(2, 180, 50, 141, 84), part(3, 180, 116, 134, 138), part(4, 180, 164, 138, 179), part(5, 346, 62, 290, 100)),
  figure(360, 230, ['clean air: few big drops', 'rain', 'rain gauge', 'polluted air: many tiny drops', 'empty gauge'],
    [[70, 108, 6], [90, 122, 8], [108, 104, 6]].map(([x, y, r], i) => move('mv-rain', i * 1.33, drop(x, y, r))), gauge(90, 184), gauge(264, 0), cloud(90, 52, 0.98, few), cloud(264, 52, 0.98, many),
    part(1, 14, 20, 45, 50), part(2, 26, 108, 61, 106), part(3, 34, 194, 76, 186), part(4, 346, 18, 306, 48), part(5, 322, 196, 278, 190)),
  figure(360, 230, ['sun', 'sunlight', 'cloud of tiny drops', 'reflected light', 'satellite', 'ground'],
    hatch(16, 204, 328, 14), dot(36, 36, 15, PAPER, BOLD), range(12).map((i) => { const a = i * Math.PI / 6, R = i % 2 ? 25 : 29; return line(36 + 20 * Math.cos(a), 36 + 20 * Math.sin(a), 36 + R * Math.cos(a), 36 + R * Math.sin(a), 1.5); }), [0, 1, 2].map((i) => path(`M${40 + i * 3} ${47 - i * 3}q6 -4 7 -${10 - i * 2}`, FINE)),
    cloud(166, 124, 1.25, many), path('M150 154L156 194M184 154L190 194', 1.2, 'none', { strokeDasharray: '5 4' }), head(157, 201, 1.42), head(191, 201, 1.42),
    hatch(256, 18, 32, 14, 5), hatch(322, 18, 32, 14, 5), line(288, 25, 322, 25), crate(296, 14, 16, 24, 5), path('M299 38h10l5 10h-20Z', 1.8, PAPER),
    move('mv-in', 0, arrow(64, 50, 118, 90), arrow(56, 66, 97, 110)), move('mv-out', 0, arrow(188, 74, 282, 50), arrow(216, 92, 294, 64), part(4, 282, 104, 262, 77)),
    part(1, 88, 18, 54, 28), part(2, 122, 44, 94, 71), part(3, 44, 156, 102, 134), part(5, 342, 66, 313, 46), part(6, 300, 172, 282, 203)),
  figure(360, 230, ['warming gases', 'cooling aerosols', 'beam', 'pointer: net warming'],
    can(173, 58, 14, 118, 3), path('M136 176q4 -14 44 -14t44 14Z', BOLD, PAPER), hatch(112, 176, 136, 14), rect(122, 190, 16, 8), rect(222, 190, 16, 8),
    path('M134 104H226V132Q180 152 134 132Z', 1.8, PAPER), range(13).map((i) => { const d = -30 + i * 5, a = polar(80, d), b = polar(i % 3 ? 86 : 90, d); return line(...a, ...b, i % 3 ? 1 : 1.8); }), path(`M${polar(80, -30).join(' ')}A80 80 0 0 0 ${polar(80, 30).join(' ')}`, 1.2),
    move('mv-tip', 0, path(`M${LX} ${LY}L178 43L${RX} ${RY}L182 61Z`, BOLD, PAPER), line(LX + 16, LY - 1, RX - 16, RY + 1, FINE), path(`M176 56L${polar(77, 6).join(' ')}L184 55Z`, 1, INK)), ball(180, 52, 10),
    move('mv-left', 0, can(LX - 13, LY + 27, 26, 42, 5), path(`M${LX - 5} ${LY + 24}v-9h10v9`, 1.8, PAPER), rect(LX - 9, LY + 11, 18, 4, INK), rect(LX - 11, LY + 42, 22, 16, PAPER, 1), text(LX - 2.5, LY + 54, 'CO', 11), text(LX + 6.5, LY + 56, '2', 8), pan(LX, LY)),
    move('mv-right', 0, [[-21, 0], [-7, 0], [7, 0], [21, 0], [-14, -12], [0, -12], [14, -12], [-7, -24], [7, -24]].map(([x, y]) => ball(RX + x, RY + 63 + y, 6.8)), pan(RX, RY)),
    part(1, 16, 92, 57, 108), part(2, 344, 66, 308, 92), part(3, 112, 24, 124, 55), part(4, 250, 150, 191, 126)),
  figure(360, 230, ['vapours', 'cluster', 'growing particle', 'cloud seed', 'cloud droplet'],
    rect(14, 46, 246, 96, PAPER, 0), axis(8, 94, 356, 94), hatch(14, 40, 246, 10), hatch(14, 138, 246, 10),
    range(16).map((i) => move('mv-grow mv-small', i % 5, ball(24 + (i % 4) * 11 + q() * 5, 62 + Math.floor(i / 4) * 19 + q() * 7, 2.2))),
    move('mv-grow', 1, range(7).map((i) => { const d = i ? 8.4 : 0, a = i * Math.PI / 3; return ball(92 + d * Math.cos(a), 94 + d * Math.sin(a), 4.3); })), move('mv-grow', 2, ball(144, 94, 15)), move('mv-grow', 3, ball(208, 94, 25)), move('mv-grow', 4, ball(309, 94, 38), ball(301, 88, 12)),
    rect(14, 172, 332, 34), range(33).map((i) => line(20 + i * 10, 172, 20 + i * 10, i % 5 ? 177 : 180, FINE)), [['1 nm', 92], ['10 nm', 144], ['100 nm', 208], ['0.01 mm', 309]].map(([name, x]) => [line(x, 172, x, 184), line(x, 152, x, 168, 1, '3 3'), text(x, 199, name, 12)]),
    part(1, 26, 18, 38, 62), part(2, 86, 18, 91, 80), part(3, 142, 18, 146, 78), part(4, 212, 18, 212, 68), part(5, 344, 26, 331, 62)),
];

const beads = rng(21);
// one per entry of INSTRUMENTS in data.jsx
export const INSTRUMENT_FIGURES = [
  figure(360, 230, ['inlet', 'nitrate ion source', 'pressure stages', 'flight tube', 'detector'],
    tube(16, 116, 52, 16, 4), tube(72, 92, 52, 64, 9), tube(66, 84, 10, 80, 10),
    rect(134, 88, 92, 72), hatch(134, 88, 92, 9), hatch(134, 151, 92, 9), [134, 164, 194].map((x) => [hatch(x, 97, 7, 21, 5), hatch(x, 130, 7, 21, 5)]),
    can(238, 26, 84, 160, 9), path('M250 50q30 -8 60 0V168q-30 8 -60 0Z', 1.6, PAPER), [56, 64, 72].map((y) => path(`M252 ${y}q28 -7 56 0`, 1.2)), path('M226 124H258L280 62L302 146', 1.5, 'none', { strokeDasharray: '5 4' }), dot(258, 124, 3), dot(268, 96, 2.6), dot(291, 104, 2.6), rect(292, 148, 20, 9, INK),
    axis(2, 124, 14, 124), part(1, 26, 74, 42, 116), part(2, 94, 54, 98, 90), part(3, 166, 194, 180, 161), part(4, 200, 40, 237, 66, true), part(5, 340, 196, 311, 156)),
  figure(360, 230, ['charger', 'size selector (DMA)', 'centre rod', 'exit slit', 'particle counter (CPC)'],
    pipe('M42 100V54H134'), pipe('M172 200V220H302V186'), can(16, 98, 52, 76, 8), text(35, 144, '±', 20),
    rect(128, 22, 90, 182), hatch(128, 32, 11, 164), hatch(207, 32, 11, 164), hatch(128, 20, 90, 12), hatch(128, 194, 90, 12), rect(139, 50, 6, 8, PAPER, 0), can(164, 34, 18, 158, 3),
    [96, 134, 176].map((y, i) => [path(`M141 54Q152 ${54 + (y - 54) * 0.35} 163 ${y}`, 1.2, 'none', { strokeDasharray: '4 3' }), dot(161, y - 3, 2.2 + i * 0.9)]), rect(165, 173, 14, 6, INK, 0),
    crate(262, 104, 68, 82), dot(296, 132, 15, PAPER, 1.8), line(296, 132, 305, 123, 1.8), range(4).map((i) => line(276, 158 + i * 6, 316, 158 + i * 6, FINE)),
    part(1, 18, 58, 30, 92), part(2, 254, 28, 219, 56, true), part(3, 242, 84, 183, 98), part(4, 104, 192, 164, 176), part(5, 338, 60, 316, 98)),
  figure(360, 230, ['inlet', 'corona charger', 'positive ion column', 'negative ion column', 'electrometer rings'],
    pipe('M8 116H40M42 116V66H74M42 112V166H74'),
    [66, 166].map((y, k) => [tube(74, y - 21, 38, 42, 6), line(80, y, 98, y, 2.6), path(`M98 ${y}l8 -5M98 ${y}h9M98 ${y}l8 5`, 1), tube(120, y - 29, 196, 58, 9),
      range(9).map((i) => path(`M${136 + i * 19} ${y - 29}q-9 29 0 58M${141 + i * 19} ${y - 29}q-9 29 0 58`, 1.4)), text(316, y + 6, k ? '−' : '+', 18)]),
    part(1, 16, 86, 22, 112), part(2, 90, 14, 92, 45), part(3, 342, 24, 302, 40, true), part(4, 342, 212, 302, 194, true), part(5, 214, 116, 200, 96), part('', 214, 116, 200, 138)),
  figure(360, 230, ['nozzle', 'laser', 'scattered light', 'photodetector'],
    pipe('M276 122H348'), rect(82, 66, 196, 112), hatch(82, 66, 196, 11), hatch(82, 167, 196, 11), hatch(82, 77, 11, 90), hatch(267, 77, 11, 90), rect(266, 118, 14, 8, PAPER, 0),
    path('M20 102H78L122 116V128L78 142H20a5 20 0 0 1 0 -40Z', BOLD, PAPER), [128, 133, 137].map((y) => line(24, y, 82, y, FINE)), line(78, 103, 78, 141, 1.2),
    axis(124, 122, 264, 122), [134, 146, 159, 184, 198, 214, 232, 250].map((x, i) => ball(x, 122 + (i % 3 - 1) * 3, 2.4 + (i % 3))),
    can(154, 16, 34, 58, 5), path('M168 80V166M174 80V166', 1.2), [[214, 166], [224, 162], [234, 158]].map(([x, y]) => line(176, 126, x, y, 1.2, '5 3')), can(208, 170, 40, 40, 5), pipe('M228 215V228'),
    part(1, 46, 70, 54, 101), part(2, 224, 30, 189, 46, true), part(3, 246, 98, 206, 150), part(4, 292, 208, 249, 192, true)),
  figure(360, 230, ['end cap', 'steel tube', 'porous Tenax beads', 'pump'],
    axis(2, 112, 82, 112), pipe('M252 112H290'), tube(18, 84, 28, 56, 8), [94, 104, 114, 124].map((y) => line(12, y, 37, y, 1.3)),
    tube(78, 86, 174, 52, 7), tube(74, 80, 14, 64, 7), tube(232, 80, 14, 64, 7),
    path('M108 92q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0V132q-6 5 -12 0t-12 0t-12 0t-12 0t-12 0t-12 0t-12 0t-12 0Z', 1.8, PAPER),
    range(27).map((i) => ball(114.5 + (i % 9) * 10.4, 101 + Math.floor(i / 9) * 11 + beads() * 2, 4.7)), 
    crate(290, 82, 48, 66), dot(314, 108, 13, PAPER, 1.8), path('M314 95q9 6 0 13q-9 6 0 13M301 108q6 9 13 0q7 -9 13 0', 1.3), line(300, 134, 328, 134, FINE), line(300, 139, 328, 139, FINE),
    part(1, 24, 44, 32, 83), part(2, 98, 180, 100, 139), part(3, 166, 42, 160, 98), part(4, 336, 186, 320, 149)),
  figure(360, 230, ['heated sample tube', 'oven', 'capillary column', 'quadrupole', 'detector'],
    pipe('M68 118H100M196 118H232'), tube(10, 104, 58, 28, 5), range(8).map((i) => path(`M${15 + i * 6.4} 101q-5 17 0 34`, 1.7)),
    crate(92, 62, 104, 118, 16), range(7).map((i) => h('ellipse', { cx: 144, cy: 116 + i * 1.6, rx: 44 - i * 3.4, ry: 44 - i * 3.8, fill: 'none', stroke: INK, strokeWidth: i % 2 ? 1 : 1.7 })), path('M92 118H100M188 118H196', 1.7),
    tube(240, 92, 66, 13, 4), tube(240, 132, 66, 13, 4), tube(230, 104, 66, 13, 4), tube(230, 120, 66, 13, 4), axis(218, 118.5, 322, 118.5),
    path('M320 100L344 88V150L320 138Z', BOLD, PAPER), [326, 331, 336, 340].map((x, i) => line(x, 99 - i * 2, x, 139 + i * 2, FINE)),
    part(1, 30, 66, 36, 100), part(2, 240, 32, 206, 62, true), part(3, 84, 206, 124, 152), part(4, 262, 178, 264, 146), part(5, 340, 54, 334, 92)),
];
