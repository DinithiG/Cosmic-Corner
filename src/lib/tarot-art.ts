// Tarot card art. The card fronts are the classic Rider-Waite-Smith deck (1909, Pamela Colman Smith),
// public domain, served from /cards. The card back and the drawing helpers below are original SVG art.

// The card front: a scan of the 1909 deck.
export const cardImg = (card: { id: string; name: string }, extra = "") =>
  `<img src="/cards/${card.id}.jpg" alt="${card.name} tarot card" width="360" height="620" loading="lazy" decoding="async" class="rws ${extra}"/>`;

// Each major arcana card has its own scene; minor arcana arrange detailed suit symbols by rank.

const INK = "#1c1714";
const PAPER = "#fff6e3";
const fillOf = (c: string) => `fill="${c}"`;
const C = {
  rose: "#f7988f", leaf: "#a8dcae", sun: "#ffd970", moon: "#ffe59a", cloud: "#ffffff", mountain: "#cdd6f4", fly: "#ffb6d3",
  bone: "#fffaf0", robe: "#c3b1ee", gold: "#f7c95f", wood: "#c98b5a", blade: "#e4eaf6", heart: "#ff92bb", pillar: "#dccff7",
  wing: "#ffffff", wheel: "#ffd3e8", stone: "#ecdcc4", scene: "#ffe3c6", hat: "#cfe6ff",
};
const W = 200, H = 320, CX = 100;
const F = `fill="${INK}" stroke="none"`;

// ---------- Basic shapes ----------
const g = (body: string, t = "") => `<g${t ? ` transform="${t}"` : ""}>${body}</g>`;
const circle = (x: number, y: number, r: number, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" ${extra}/>`;
const ellipse = (x: number, y: number, rx: number, ry: number, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${extra}/>`;
const path = (d: string, extra = "") => `<path d="${d}" ${extra}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;

const sparkle = (x: number, y: number, r: number) =>
  path(`M${x} ${y - r} C${x + r * 0.12} ${y - r * 0.12} ${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} C${x + r * 0.12} ${y + r * 0.12} ${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} C${x - r * 0.12} ${y + r * 0.12} ${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} C${x - r * 0.12} ${y - r * 0.12} ${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`, F);
const dot = (x: number, y: number, r = 1) => circle(x, y, r, F);

// Small stars scattered near the top corners, different for every card.
const stars = (seed: number, n = 6) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const left = i % 2 === 0;
    const x = left ? 24 + ((seed * 13 + i * 17) % 34) : 142 + ((seed * 7 + i * 23) % 34);
    const y = 52 + ((seed * 29 + i * 37) % 80);
    s += i % 3 === 0 ? sparkle(x, y, 3.2) : i % 3 === 1 ? dot(x, y, 1.1) : sparkle(x, y, 2);
  }
  return s;
};

// ---------- Nature ----------
const leaf = (x: number, y: number, len: number, deg: number) =>
  g(path(`M0 0 Q${len * 0.5} ${-len * 0.34} ${len} 0 Q${len * 0.5} ${len * 0.34} 0 0Z`, fillOf(C.leaf)) + path(`M1 0 L${len * 0.8} 0 M${len * 0.3} 0 l${len * 0.12} ${-len * 0.12} M${len * 0.5} 0 l${len * 0.12} ${len * 0.11}`, 'stroke-width="0.7"'), `translate(${x} ${y}) rotate(${deg})`);

const rose = (x: number, y: number, r: number) =>
  path(`M${x - r} ${y - r * 0.1} C${x - r * 1.05} ${y + r * 0.85} ${x + r * 1.05} ${y + r * 0.85} ${x + r} ${y - r * 0.1} C${x + r * 0.7} ${y - r * 0.95} ${x - r * 0.7} ${y - r * 0.95} ${x - r} ${y - r * 0.1}Z`, fillOf(C.rose))
  + path(`M${x - r * 0.95} ${y + r * 0.05} Q${x - r * 0.45} ${y + r * 0.6} ${x} ${y + r * 0.38} M${x + r * 0.95} ${y + r * 0.05} Q${x + r * 0.45} ${y + r * 0.6} ${x} ${y + r * 0.38} M${x - r * 0.62} ${y - r * 0.55} Q${x} ${y - r * 0.28} ${x + r * 0.62} ${y - r * 0.55}`, 'stroke-width="0.9"')
  + path(`M${x + r * 0.12} ${y - r * 0.02} a${r * 0.12} ${r * 0.12} 0 1 0 ${-r * 0.24} 0 a${r * 0.24} ${r * 0.24} 0 1 1 ${r * 0.48} 0 a${r * 0.36} ${r * 0.36} 0 1 0 ${-r * 0.72} 0`, 'stroke-width="0.9"');

// A spray of roses and leaves for a bottom corner. side 1 = left corner, -1 = right corner.
const roses = (x: number, y: number, side: 1 | -1, k = 1) =>
  leaf(x + 4 * side, y - 4, 16 * k, side === 1 ? -60 : -120) + leaf(x + 14 * side, y + 2, 14 * k, side === 1 ? -10 : 190)
  + leaf(x - 2 * side, y - 18 * k, 13 * k, side === 1 ? -100 : -80)
  + rose(x, y, 10 * k) + rose(x + 17 * side * k, y - 11 * k, 7.5 * k) + rose(x + 4 * side, y - 22 * k, 6 * k);

// A bare branch climbing up one side of the card. side 1 = left edge, -1 = right edge.
const twig = (x: number, y: number, len: number, ang: number, depth: number, side: number): string => {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  const bx = (x + x2) / 2 + Math.cos(ang + Math.PI / 2) * len * 0.1 * side, by = (y + y2) / 2 + Math.sin(ang + Math.PI / 2) * len * 0.1 * side;
  let s = path(`M${x} ${y} Q${bx} ${by} ${x2} ${y2}`, `stroke-width="${0.6 + depth * 0.35}"`);
  if (depth > 0) {
    s += twig(x2, y2, len * 0.8, ang - 0.07 * side, depth - 1, side);
    s += twig(x2, y2, len * 0.42, ang + 0.75 * side, depth - 2 < 0 ? 0 : depth - 2, side);
  }
  return s;
};
const branches = (k = 1) => `<g stroke="#6e4b3a">${twig(16, 276, 40 * k, -Math.PI / 2 + 0.2, 5, 1) + twig(184, 276, 40 * k, -Math.PI / 2 - 0.2, 5, -1)}</g>`;

const ground = (y: number) => {
  let s = path(`M10 ${y} Q55 ${y - 4} 100 ${y} T190 ${y}`);
  for (let x = 16; x < 186; x += 9) s += path(`M${x} ${y + 4} l-4 6`, 'stroke-width="0.7"');
  return s;
};
const grass = (x: number, y: number) => path(`M${x} ${y} q-2 -6 -6 -9 M${x} ${y} q0 -8 2 -12 M${x} ${y} q3 -5 7 -7`, 'stroke-width="0.8"');
const cloud = (x: number, y: number, w: number) =>
  path(`M${x - w} ${y} q0 -${w * 0.35} ${w * 0.35} -${w * 0.35} q${w * 0.1} -${w * 0.35} ${w * 0.55} -${w * 0.3} q${w * 0.35} -${w * 0.2} ${w * 0.6} ${w * 0.1} q${w * 0.45} 0 ${w * 0.5} ${w * 0.55}Z`, fillOf(C.cloud));
const waves = (y: number, x0 = 14, x1 = 186) => {
  let d = "";
  for (let x = x0; x < x1; x += 14) d += `M${x} ${y} q3.5 -4 7 0 t7 0 `;
  return path(d, `stroke="${C.hat}" stroke-width="2.4"`) + path(d, 'stroke-width="0.6" opacity="0.5"');
};
const mountains = (y: number) => path(`M10 ${y} L46 ${y - 38} L64 ${y - 20} L96 ${y - 52} L128 ${y - 18} L150 ${y - 34} L190 ${y}`, fillOf(C.mountain))
  + path(`M46 ${y - 38} l-6 14 M96 ${y - 52} l-8 18 l6 -4 l-4 12 M150 ${y - 34} l-5 12`, 'stroke-width="0.8"');
const butterfly = (x: number, y: number, s: number, deg = -20) =>
  g(path(`M0 0 C${-s * 1.2} ${-s * 1.4} ${-s * 2.2} ${-s * 0.4} ${-s * 0.9} ${s * 0.2}Z M0 0 C${s * 1.2} ${-s * 1.4} ${s * 2.2} ${-s * 0.4} ${s * 0.9} ${s * 0.2}Z M0 ${s * 0.1} C${-s * 0.9} ${s * 0.3} ${-s * 1.1} ${s * 1.2} ${-s * 0.2} ${s * 0.6}Z M0 ${s * 0.1} C${s * 0.9} ${s * 0.3} ${s * 1.1} ${s * 1.2} ${s * 0.2} ${s * 0.6}Z`, fillOf(C.fly))
    + path(`M0 ${-s * 0.3} V${s * 0.8} M0 ${-s * 0.3} q-${s * 0.2} -${s * 0.5} -${s * 0.5} -${s * 0.6} M0 ${-s * 0.3} q${s * 0.2} -${s * 0.5} ${s * 0.5} -${s * 0.6}`, 'stroke-width="1"')
    + dot(-s * 1.1, -s * 0.45, s * 0.12) + dot(s * 1.1, -s * 0.45, s * 0.12), `translate(${x} ${y}) rotate(${deg})`);

// ---------- Sky ----------
const sun = (x: number, y: number, r: number, rays = 16, face = false) => {
  let s = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    if (i % 2 === 0) s += path(`M${x + ca * (r + 3)} ${y + sa * (r + 3)} L${x + ca * r * 1.85} ${y + sa * r * 1.85}`);
    else {
      const px = -sa, py = ca, L = r * 1.6, w = r * 0.12;
      s += path(`M${x + ca * (r + 3)} ${y + sa * (r + 3)} Q${x + ca * (r + L) / 2 + px * w * 2} ${y + sa * (r + L) / 2 + py * w * 2} ${x + ca * L} ${y + sa * L}`, 'stroke-width="0.9"');
    }
  }
  s += circle(x, y, r, fillOf(C.sun)) + circle(x, y, r - 3, 'stroke-width="0.7"');
  if (face)
    s += path(`M${x - r * 0.5} ${y - r * 0.12} q${r * 0.17} ${r * 0.14} ${r * 0.34} 0 M${x + r * 0.16} ${y - r * 0.12} q${r * 0.17} ${r * 0.14} ${r * 0.34} 0 M${x} ${y - r * 0.05} q-${r * 0.08} ${r * 0.25} ${r * 0.06} ${r * 0.3} M${x - r * 0.3} ${y + r * 0.42} q${r * 0.3} ${r * 0.22} ${r * 0.6} 0`, 'stroke-width="1"')
      + dot(x - r * 0.45, y + r * 0.22, r * 0.07) + dot(x + r * 0.45, y + r * 0.22, r * 0.07);
  return s;
};
const crescent = (x: number, y: number, r: number, face = false) => {
  let s = path(`M${x + r * 0.2} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.2} ${y + r} A${r * 0.78} ${r * 0.78} 0 1 1 ${x + r * 0.2} ${y - r}Z`, fillOf(C.moon));
  if (face) s += path(`M${x - r * 0.52} ${y - r * 0.25} q${r * 0.12} ${r * 0.1} ${r * 0.24} 0 M${x - r * 0.62} ${y + r * 0.1} l${r * 0.12} ${r * 0.08} M${x - r * 0.6} ${y + r * 0.38} q${r * 0.14} ${r * 0.1} ${r * 0.26} 0`, 'stroke-width="1"');
  return s;
};
const eye = (x: number, y: number, w: number) =>
  path(`M${x - w} ${y} Q${x} ${y - w * 0.8} ${x + w} ${y} Q${x} ${y + w * 0.8} ${x - w} ${y}Z`, fillOf(C.wing)) + circle(x, y, w * 0.36) + circle(x, y, w * 0.16, F)
  + path(`M${x - w * 0.7} ${y - w * 0.42} l-${w * 0.12} -${w * 0.24} M${x - w * 0.25} ${y - w * 0.58} l-${w * 0.04} -${w * 0.26} M${x + w * 0.25} ${y - w * 0.58} l${w * 0.04} -${w * 0.26} M${x + w * 0.7} ${y - w * 0.42} l${w * 0.12} -${w * 0.24}`, 'stroke-width="0.9"');

// ---------- Skeleton ----------
type Arm = "down" | "up" | "hold" | "reach" | "out";
// A hollow bone: a thick ink stroke with a thinner paper stroke inside.
const bone = (x1: number, y1: number, x2: number, y2: number, w: number) =>
  path(`M${x1} ${y1} L${x2} ${y2}`, `stroke-width="${w}"`) + path(`M${x1} ${y1} L${x2} ${y2}`, `stroke="${C.bone}" stroke-width="${Math.max(w - 2, 0.6)}"`);
const skull = (x: number, y: number, s: number) =>
  path(`M${x - 0.9 * s} ${y + 0.25 * s} C${x - 1.02 * s} ${y - 1.3 * s} ${x + 1.02 * s} ${y - 1.3 * s} ${x + 0.9 * s} ${y + 0.25 * s} L${x + 0.62 * s} ${y + 0.72 * s} L${x + 0.5 * s} ${y + 1.18 * s} H${x - 0.5 * s} L${x - 0.62 * s} ${y + 0.72 * s}Z`, fillOf(C.bone))
  + ellipse(x - 0.38 * s, y + 0.08 * s, 0.27 * s, 0.24 * s, F) + ellipse(x + 0.38 * s, y + 0.08 * s, 0.27 * s, 0.24 * s, F)
  + path(`M${x} ${y + 0.38 * s} l${-0.12 * s} ${0.26 * s} h${0.24 * s}Z`, F)
  + path(`M${x - 0.45 * s} ${y + 0.86 * s} H${x + 0.45 * s} M${x - 0.3 * s} ${y + 0.74 * s} v${0.3 * s} M${x - 0.1 * s} ${y + 0.74 * s} v${0.34 * s} M${x + 0.1 * s} ${y + 0.74 * s} v${0.34 * s} M${x + 0.3 * s} ${y + 0.74 * s} v${0.3 * s}`, 'stroke-width="0.7"')
  + path(`M${x - 0.55 * s} ${y - 0.55 * s} q${0.25 * s} ${-0.2 * s} ${0.5 * s} ${-0.15 * s}`, 'stroke-width="0.6"');

// Skull centre at (x, y), s is the scale. Arms: [left, right]. Legs are optional.
const skeleton = (x: number, y: number, s: number, arms: [Arm, Arm] = ["down", "down"], legs = true) => {
  const w = 0.34 * s;
  let body = "";
  body += path(`M${x} ${y + 1.15 * s} V${y + 4.8 * s}`, `stroke-width="${w * 0.9}"`);
  for (let v = 1.35; v < 4.7; v += 0.38) body += path(`M${x - 0.2 * s} ${y + v * s} h${0.4 * s}`, 'stroke-width="1"');
  body += path(`M${x - 1.5 * s} ${y + 1.78 * s} Q${x} ${y + 1.45 * s} ${x + 1.5 * s} ${y + 1.78 * s}`, `stroke-width="1.6"`);
  body += path(`M${x} ${y + 1.8 * s} V${y + 3.35 * s}`, `stroke-width="2"`);
  for (let i = 0; i < 5; i++) {
    const yy = y + (2.05 + i * 0.45) * s, rw = (1.28 - i * 0.07) * s;
    body += path(`M${x} ${yy - 0.05 * s} Q${x - rw * 1.15} ${yy - 0.3 * s} ${x - rw} ${yy + 0.38 * s} M${x} ${yy - 0.05 * s} Q${x + rw * 1.15} ${yy - 0.3 * s} ${x + rw} ${yy + 0.38 * s}`, 'stroke-width="1.3"');
  }
  body += path(`M${x} ${y + 4.75 * s} C${x - 0.6 * s} ${y + 4.4 * s} ${x - 1.55 * s} ${y + 4.45 * s} ${x - 1.28 * s} ${y + 5.2 * s} C${x - 1.0 * s} ${y + 5.75 * s} ${x - 0.4 * s} ${y + 5.6 * s} ${x} ${y + 5.35 * s} C${x + 0.4 * s} ${y + 5.6 * s} ${x + 1.0 * s} ${y + 5.75 * s} ${x + 1.28 * s} ${y + 5.2 * s} C${x + 1.55 * s} ${y + 4.45 * s} ${x + 0.6 * s} ${y + 4.4 * s} ${x} ${y + 4.75 * s}Z`, fillOf(C.bone))
    + circle(x - 0.55 * s, y + 5.12 * s, 0.18 * s) + circle(x + 0.55 * s, y + 5.12 * s, 0.18 * s);
  if (legs) {
    for (const d of [-1, 1]) {
      body += bone(x + d * 0.55 * s, y + 5.4 * s, x + d * 0.68 * s, y + 7.5 * s, w) + bone(x + d * 0.68 * s, y + 7.5 * s, x + d * 0.6 * s, y + 9.4 * s, w * 0.9);
      body += circle(x + d * 0.68 * s, y + 7.5 * s, 0.2 * s, fillOf(C.bone)) + path(`M${x + d * 0.6 * s} ${y + 9.4 * s} l${d * 0.45 * s} ${0.2 * s} M${x + d * 0.6 * s} ${y + 9.45 * s} l${d * 0.3 * s} ${0.3 * s}`, 'stroke-width="1.2"');
    }
  }
  const pose = (a: Arm, d: number): [number, number, number, number] => {
    switch (a) {
      case "up": return [x + d * 2.1 * s, y + 0.5 * s, x + d * 2.25 * s, y - 1.1 * s];
      case "hold": return [x + d * 1.85 * s, y + 3.4 * s, x + d * 0.45 * s, y + 3.9 * s];
      case "reach": return [x + d * 2.2 * s, y + 3.0 * s, x + d * 3.5 * s, y + 2.4 * s];
      case "out": return [x + d * 2.5 * s, y + 2.2 * s, x + d * 3.7 * s, y + 0.9 * s];
      default: return [x + d * 1.8 * s, y + 3.4 * s, x + d * 1.75 * s, y + 5.0 * s];
    }
  };
  [-1, 1].forEach((d, i) => {
    const sx = x + d * 1.45 * s, sy = y + 1.82 * s;
    const [ex, ey, hx, hy] = pose(arms[i], d);
    body += bone(sx, sy, ex, ey, w) + bone(ex, ey, hx, hy, w * 0.85) + circle(ex, ey, 0.2 * s, fillOf(C.bone)) + circle(sx, sy, 0.2 * s, fillOf(C.bone));
    const ang = Math.atan2(hy - ey, hx - ex);
    for (const off of [-0.4, 0, 0.4]) body += path(`M${hx} ${hy} l${Math.cos(ang + off) * 0.5 * s} ${Math.sin(ang + off) * 0.5 * s}`, 'stroke-width="1"');
  });
  return body + skull(x, y, s);
};
// A hooded robe with the skull peeking out.
const robe = (x: number, y: number, s: number, bottom: number) =>
  path(`M${x - 1.35 * s} ${y + 1.6 * s} Q${x - 1.7 * s} ${y - 1.9 * s} ${x} ${y - 1.9 * s} Q${x + 1.7 * s} ${y - 1.9 * s} ${x + 1.35 * s} ${y + 1.6 * s} L${x + 2.6 * s} ${bottom} H${x - 2.6 * s}Z`, fillOf(C.robe))
  + path(`M${x - 1.0 * s} ${y + 3 * s} L${x - 1.6 * s} ${bottom} M${x + 0.2 * s} ${y + 3.5 * s} L${x + 0.1 * s} ${bottom} M${x + 1.1 * s} ${y + 3 * s} L${x + 1.6 * s} ${bottom}`, 'stroke-width="0.7"')
  + skull(x, y, s);

// ---------- Objects ----------
const cup = (x: number, y: number, s: number) =>
  path(`M${x - s} ${y - s} H${x + s} Q${x + s} ${y + s * 0.45} ${x} ${y + s * 0.6} Q${x - s} ${y + s * 0.45} ${x - s} ${y - s}Z`, fillOf(C.gold))
  + path(`M${x - s * 0.82} ${y - s * 0.55} H${x + s * 0.82} M${x - s * 0.75} ${y - s * 0.3} H${x + s * 0.75}`, 'stroke-width="0.7"')
  + path(`M${x} ${y + s * 0.6} V${y + s * 1.2}`, 'stroke-width="1.8"') + ellipse(x, y + s * 0.88, s * 0.22, s * 0.12, fillOf(C.gold))
  + path(`M${x - s * 0.6} ${y + s * 1.35} Q${x} ${y + s * 1.05} ${x + s * 0.6} ${y + s * 1.35}Z`, fillOf(C.gold))
  + dot(x - s * 0.5, y - s * 0.05, 0.9) + dot(x, y + s * 0.05, 0.9) + dot(x + s * 0.5, y - s * 0.05, 0.9);
const wand = (x: number, y: number, len: number, deg = 0) =>
  g(path(`M-2 ${-len / 2} L2 ${-len / 2} L2.4 ${len / 2} L-2.4 ${len / 2}Z`, fillOf(C.wood))
    + path(`M-2 ${-len * 0.25} h4 M-2.2 ${len * 0.05} h4.4 M-2.3 ${len * 0.3} h4.6`, 'stroke-width="0.7"')
    + leaf(2, -len * 0.18, len * 0.22, -35) + leaf(-2, len * 0.12, len * 0.2, 215), `translate(${x} ${y}) rotate(${deg})`);
const sword = (x: number, y: number, len: number, deg = 0) =>
  g(path(`M0 ${-len / 2} L${len * 0.055} ${-len / 2 + len * 0.1} V${len * 0.18} H${-len * 0.055} V${-len / 2 + len * 0.1}Z`, fillOf(C.blade))
    + path(`M0 ${-len / 2 + len * 0.1} V${len * 0.15}`, 'stroke-width="0.7"')
    + path(`M${-len * 0.2} ${len * 0.18} H${len * 0.2} M${-len * 0.2} ${len * 0.18} q-3 -4 -1 -6 M${len * 0.2} ${len * 0.18} q3 -4 1 -6`, 'stroke-width="2"')
    + path(`M0 ${len * 0.2} V${len / 2 - 3}`, 'stroke-width="3.2"') + path(`M-1.6 ${len * 0.27} l3.2 2 M-1.6 ${len * 0.34} l3.2 2 M-1.6 ${len * 0.41} l3.2 2`, `stroke="${PAPER}" stroke-width="0.8"`)
    + circle(0, len / 2, 3, fillOf(C.blade)), `translate(${x} ${y}) rotate(${deg})`);
const pentacle = (x: number, y: number, r: number) => {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
    return `${x + Math.cos(a) * r * 0.72} ${y + Math.sin(a) * r * 0.72}`;
  });
  let dots = "";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.31;
    dots += dot(x + Math.cos(a) * r * 0.88, y + Math.sin(a) * r * 0.88, 0.7);
  }
  return circle(x, y, r, fillOf(C.gold)) + circle(x, y, r * 0.78, 'stroke-width="0.8"') + path(`M${pts.join(" L")}Z`, 'stroke-width="1.1"') + dots;
};
const crown = (x: number, y: number, w: number) =>
  path(`M${x - w} ${y} L${x - w * 1.05} ${y - w * 0.8} L${x - w * 0.5} ${y - w * 0.35} L${x} ${y - w} L${x + w * 0.5} ${y - w * 0.35} L${x + w * 1.05} ${y - w * 0.8} L${x + w} ${y}Z`, fillOf(C.gold))
  + path(`M${x - w} ${y - w * 0.18} H${x + w}`, 'stroke-width="0.8"') + dot(x - w * 1.05, y - w * 0.86, 1.6) + dot(x, y - w * 1.08, 1.8) + dot(x + w * 1.05, y - w * 0.86, 1.6)
  + dot(x - w * 0.5, y - w * 0.08, 1) + dot(x, y - w * 0.08, 1) + dot(x + w * 0.5, y - w * 0.08, 1);
const heart = (x: number, y: number, s: number) => path(`M${x} ${y + s} C${x - s * 1.6} ${y - s * 0.1} ${x - s * 0.7} ${y - s * 1.2} ${x} ${y - s * 0.35} C${x + s * 0.7} ${y - s * 1.2} ${x + s * 1.6} ${y - s * 0.1} ${x} ${y + s}Z`, fillOf(C.heart));
const infinity = (x: number, y: number, w: number) => path(`M${x} ${y} C${x - w * 0.4} ${y - w * 0.45} ${x - w} ${y - w * 0.45} ${x - w} ${y} C${x - w} ${y + w * 0.45} ${x - w * 0.4} ${y + w * 0.45} ${x} ${y} C${x + w * 0.4} ${y - w * 0.45} ${x + w} ${y - w * 0.45} ${x + w} ${y} C${x + w} ${y + w * 0.45} ${x + w * 0.4} ${y + w * 0.45} ${x} ${y}Z`, 'stroke-width="1.8"');
const pillar = (x: number, top: number, bottom: number, letter = "") =>
  path(`M${x - 9} ${top} H${x + 9} V${bottom} H${x - 9}Z`, fillOf(C.pillar)) + path(`M${x - 12} ${top} H${x + 12} V${top - 6} H${x - 12}Z M${x - 12} ${bottom} H${x + 12} V${bottom + 5} H${x - 12}Z`, fillOf(C.pillar))
  + path(`M${x - 4} ${top + 4} V${bottom - 4} M${x + 4} ${top + 4} V${bottom - 4}`, 'stroke-width="0.6"')
  + (letter ? `<text x="${x}" y="${top + 18}" text-anchor="middle" font-family="Georgia, serif" font-size="10" font-weight="700" fill="${INK}" stroke="none">${letter}</text>` : "");
const wing = (x: number, y: number, dir: 1 | -1, s = 1) => {
  let d = `M${x} ${y} q${dir * 30 * s} -34 ${dir * 58 * s} -26 `;
  for (let i = 0; i < 4; i++) d += `q-${dir * 6 * s} 7 -${dir * (8 + i) * s} ${10 * s} `;
  d += `Q${x + dir * 14 * s} ${y + 16 * s} ${x} ${y}Z`;
  return path(d, fillOf(C.wing)) + path(`M${x + dir * 10 * s} ${y - 6 * s} q${dir * 18 * s} -14 ${dir * 40 * s} -14 M${x + dir * 10 * s} ${y} q${dir * 16 * s} -6 ${dir * 30 * s} -2`, 'stroke-width="0.7"');
};
const wheel = (x: number, y: number, r: number) => {
  let s = circle(x, y, r, fillOf(C.wheel)) + circle(x, y, r - 5) + circle(x, y, r * 0.55) + circle(x, y, r * 0.16, fillOf(C.wheel));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    s += line(x + Math.cos(a) * r * 0.16, y + Math.sin(a) * r * 0.16, x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5));
    const b = a + Math.PI / 8;
    s += dot(x + Math.cos(b) * (r - 2.5), y + Math.sin(b) * (r - 2.5), 1) + sparkle(x + Math.cos(b) * r * 0.78, y + Math.sin(b) * r * 0.78, 3);
  }
  return s;
};
const chain = (x1: number, y1: number, x2: number, y2: number, n: number) => {
  let s = "";
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
    s += ellipse(x, y, 4, 2.4, `transform="rotate(${deg + (i % 2 ? 90 : 0)} ${x} ${y})" stroke-width="1.1"`);
  }
  return s;
};
const lantern = (x: number, y: number, s: number) =>
  path(`M${x - s} ${y - s * 1.2} H${x + s} L${x + s * 0.8} ${y + s * 1.2} H${x - s * 0.8}Z`, fillOf(C.gold)) + path(`M${x - s * 1.1} ${y - s * 1.2} L${x} ${y - s * 2} L${x + s * 1.1} ${y - s * 1.2} M${x} ${y - s * 2} v-${s * 0.6}`, 'stroke-width="1.2"')
  + sparkle(x, y, s * 0.75) + path(`M${x - s * 0.7} ${y + s * 1.2} h${s * 1.4}`, 'stroke-width="2"');
const tower = () => {
  let bricks = "";
  for (let y = 120; y < 262; y += 9) bricks += `M74 ${y} H126 `;
  for (let y = 120, r = 0; y < 262; y += 9, r++) for (let x = r % 2 ? 80 : 86; x < 126; x += 12) bricks += `M${x} ${y} v9 `;
  return path("M74 262 V108 H126 V262Z", fillOf(C.stone)) + path(bricks, 'stroke-width="0.5"')
    + path("M70 108 V94 H80 V102 H90 V94 H110 V102 H120 V94 H130 V108Z", fillOf(C.stone))
    + path("M94 262 V238 Q100 230 106 238 V262Z", F) + path("M86 150 h10 v16 h-10Z M104 186 h10 v16 h-10Z", F)
    + path("M96 150 q6 -12 2 -20 q8 8 4 20 M114 186 q6 -12 2 -20 q8 8 4 20", 'stroke-width="1"')
    + g(crown(0, 0, 14), "translate(132 80) rotate(28)");
};

// ---------- Major arcana scenes (art area: x 10-190, y 40-278) ----------
const MAJOR: (() => string)[] = [
  /* 0 Fool */ () => sun(148, 74, 14, 16) + path("M10 220 H122 Q130 222 134 236 L140 278", fillOf(C.scene)) + grass(30, 220) + grass(58, 220)
    + skeleton(84, 100, 11, ["down", "up"], true) + path("M109 88 L132 58", 'stroke-width="2"') + path("M126 50 q10 -4 12 6 q-4 10 -14 6 q-6 -6 2 -12Z", fillOf(C.scene))
    + butterfly(48, 120, 6) + roses(24, 262, 1, 0.9) + stars(1, 4),
  /* 1 Magician */ () => infinity(CX, 54, 20) + skeleton(CX, 92, 10, ["down", "up"], false) + path("M126 82 L134 58", 'stroke-width="2.4"') + sparkle(135, 52, 4)
    + path("M22 196 H178 V210 H22Z", fillOf(C.scene)) + path("M30 210 V262 M170 210 V262", 'stroke-width="1.6"')
    + path(Array.from({ length: 26 }, (_, i) => `M${22 + i * 6} 210 l3 7 l3 -7`).join(" "), 'stroke-width="0.8"')
    + cup(48, 182, 9) + wand(80, 178, 34, 70) + sword(122, 180, 40, -70) + pentacle(154, 184, 11) + roses(18, 268, 1, 0.7) + roses(182, 268, -1, 0.7) + stars(2, 4),
  /* 2 High Priestess */ () => pillar(34, 60, 252, "B") + pillar(166, 60, 252, "J") + path("M46 62 Q100 80 154 62 V250 H46Z", fillOf(C.scene))
    + Array.from({ length: 12 }, (_, i) => circle(58 + (i % 4) * 28, 92 + Math.floor(i / 4) * 36, 5, 'stroke-width="0.9"') + dot(58 + (i % 4) * 28, 92 + Math.floor(i / 4) * 36, 1.2)).join("")
    + eye(CX, 120, 22) + path("M76 186 h48 v30 h-48Z", fillOf(C.scene)) + path("M100 186 v30 M80 194 h16 M80 202 h16 M104 194 h16 M104 202 h16", 'stroke-width="0.7"')
    + crescent(CX + 4, 244, 14) + waves(268, 40, 160),
  /* 3 Empress */ () => Array.from({ length: 12 }, (_, i) => { const a = Math.PI + (i / 11) * Math.PI; return sparkle(CX + Math.cos(a) * 58, 120 + Math.sin(a) * 58, 3); }).join("")
    + heart(CX, 118, 34) + circle(CX, 112, 12) + path(`M${CX} 124 V146 M90 136 H110`, 'stroke-width="1.6"')
    + Array.from({ length: 7 }, (_, i) => { const x = 28 + i * 24; return path(`M${x} 272 V204`, 'stroke-width="1"') + [0, 1, 2, 3].map((k) => ellipse(x - 3, 210 + k * 9, 2.2, 4.2, `transform="rotate(-25 ${x - 3} ${210 + k * 9})" ${fillOf(C.scene)}`) + ellipse(x + 3, 214 + k * 9, 2.2, 4.2, `transform="rotate(25 ${x + 3} ${214 + k * 9})" ${fillOf(C.scene)}`)).join(""); }).join("")
    + rose(28, 178, 9) + rose(172, 178, 9),
  /* 4 Emperor */ () => mountains(246) + path("M56 246 V120 Q100 92 144 120 V246Z", fillOf(C.scene)) + path("M66 246 V128 Q100 106 134 128 V246", 'stroke-width="0.8"')
    + path("M48 140 q-16 -14 -4 -26 q12 -6 14 6 q0 8 -8 6 M152 140 q16 -14 4 -26 q-12 -6 -14 6 q0 8 8 6", 'stroke-width="1.6"')
    + skull(CX, 160, 12) + crown(CX, 142, 18) + path("M74 196 h52 v50 h-52Z", fillOf(C.scene)) + pentacle(CX, 218, 14) + stars(4, 4),
  /* 5 Hierophant */ () => pillar(30, 60, 256) + pillar(170, 60, 256) + path("M100 54 V230 M84 82 H116 M80 104 H120 M76 126 H124", 'stroke-width="2.4"') + sparkle(CX, 50, 6)
    + g(path("M0 0 V40 M0 30 h8 M0 36 h6", 'stroke-width="2"') + circle(0, -7, 7, fillOf(C.scene)) + circle(0, -7, 3), "translate(76 230) rotate(-40)")
    + g(path("M0 0 V40 M0 30 h8 M0 36 h6", 'stroke-width="2"') + circle(0, -7, 7, fillOf(C.scene)) + circle(0, -7, 3), "translate(124 230) rotate(40)") + roses(56, 268, 1, 0.7) + roses(144, 268, -1, 0.7),
  /* 6 Lovers */ () => sun(CX, 64, 13, 14, true) + wing(CX, 96, -1, 0.9) + wing(CX, 96, 1, 0.9)
    + skeleton(62, 150, 8, ["down", "reach"], false) + skeleton(138, 150, 8, ["reach", "down"], false) + heart(CX, 176, 9)
    + roses(24, 266, 1) + roses(176, 266, -1) + path("M60 272 q40 -14 80 0", 'stroke-width="0.8"'),
  /* 7 Chariot */ () => path("M48 96 Q100 70 152 96 V108 H48Z", fillOf(C.scene)) + [62, 82, 100, 118, 138].map((x, i) => sparkle(x, 92 - (i === 2 ? 6 : i % 2 ? 2 : 0), 3)).join("")
    + path("M56 108 V200 M144 108 V200", 'stroke-width="2"') + skeleton(CX, 140, 9, ["hold", "hold"], false)
    + path("M50 200 H150 V230 H50Z", fillOf(C.scene)) + path("M60 210 H140 M60 220 H140", 'stroke-width="0.6"') + wheel(54, 238, 22) + wheel(146, 238, 22) + ground(264),
  /* 8 Strength */ () => infinity(CX, 56, 18)
    + Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; return path(`M${CX + Math.cos(a) * 30} ${150 + Math.sin(a) * 30} q${Math.cos(a + 0.5) * 18} ${Math.sin(a + 0.5) * 18} ${Math.cos(a) * 22} ${Math.sin(a) * 22}`, 'stroke-width="1.2"'); }).join("")
    + circle(CX, 150, 30, fillOf(C.scene)) + ellipse(88, 142, 4, 3, F) + ellipse(112, 142, 4, 3, F) + path("M92 156 h16 l-8 8Z", F) + path("M100 164 v6 M90 172 q10 6 20 0 M82 160 l-10 -2 M82 164 l-10 2 M118 160 l10 -2 M118 164 l10 2", 'stroke-width="1"')
    + path("M76 128 q8 -8 16 -2 M124 128 q-8 -8 -16 -2", 'stroke-width="1"') + roses(28, 264, 1) + roses(172, 264, -1) + rose(CX, 230, 9) + leaf(88, 238, 12, 160) + leaf(112, 238, 12, 20),
  /* 9 Hermit */ () => mountains(276) + path("M68 120 L56 252", 'stroke-width="3"') + robe(92, 108, 11, 250) + bone(110, 150, 130, 140, 3.4) + lantern(136, 150, 9)
    + sparkle(40, 70, 4) + sparkle(158, 66, 3) + dot(60, 92, 1.2) + dot(170, 96, 1.2),
  /* 10 Wheel */ () => wheel(CX, 150, 64) + cloud(40, 74, 20) + cloud(176, 74, 20) + cloud(40, 250, 20) + cloud(176, 250, 20) + sparkle(CX, 66, 6) + sparkle(CX, 236, 5),
  /* 11 Justice */ () => pillar(26, 70, 264) + pillar(174, 70, 264) + sword(CX, 138, 150)
    + path("M40 112 H160 M40 112 L26 162 H54Z M160 112 L146 162 H174Z", fillOf(C.scene)) + path("M26 162 Q40 172 54 162 M146 162 Q160 172 174 162", 'stroke-width="1.2"') + crown(CX, 70, 12),
  /* 12 Hanged One */ () => path("M36 56 H164 V70 H36Z", fillOf(C.scene)) + path("M48 70 V264 M152 70 V264", 'stroke-width="5"') + leaf(48, 120, 14, 200) + leaf(152, 150, 14, -20) + leaf(48, 200, 12, 160) + leaf(152, 220, 12, 20)
    + path("M100 70 V86", 'stroke-width="1.6"') + g(skeleton(0, 0, 9, ["hold", "hold"], true), "translate(100 186) rotate(180)")
    + circle(CX, 186, 20, 'stroke-dasharray="2 3"') + sparkle(CX, 240, 4) + roses(24, 268, 1, 0.8) + roses(176, 268, -1, 0.8),
  /* 13 Death */ () => sun(CX, 232, 22, 14) + path("M10 240 H190 V278 H10Z", fillOf(C.scene)) + waves(252) + waves(264) + pillar(40, 196, 240) + pillar(160, 196, 240)
    + skeleton(92, 88, 9, ["down", "up"], true) + path("M114 92 L120 40", 'stroke-width="2"') + path("M120 44 H160 L152 58 L160 72 H120Z", fillOf(C.scene)) + rose(138, 58, 7) + stars(13, 4),
  /* 14 Temperance */ () => wing(CX, 104, -1) + wing(CX, 104, 1) + robe(CX, 96, 9, 210) + path("M92 128 L100 114 L108 128Z", fillOf(C.scene)) + sun(CX, 52, 7, 10)
    + cup(60, 150, 12) + cup(140, 194, 12) + path("M70 158 Q104 166 130 186", 'stroke-dasharray="3 3" stroke-width="1.2"')
    + waves(240) + waves(252) + path("M150 244 V214 M150 220 q8 -6 10 -16 q-10 2 -10 12 M150 226 q-8 -6 -10 -14 q8 2 10 10", 'stroke-width="1"') + grass(36, 270) + grass(170, 270),
  /* 15 Devil */ () => path("M74 92 Q60 60 70 46 Q74 68 86 80 M126 92 Q140 60 130 46 Q126 68 114 80", fillOf(C.scene)) + skull(CX, 100, 22)
    + (() => { const pts = Array.from({ length: 5 }, (_, i) => { const a = Math.PI / 2 + (i * 4 * Math.PI) / 5; return `${CX + Math.cos(a) * 12} ${164 + Math.sin(a) * 12}`; }); return path(`M${pts.join(" L")}Z`, 'stroke-width="1.2"') + circle(CX, 164, 14); })()
    + path("M40 196 H160 V214 H40Z", fillOf(C.scene)) + chain(60, 214, 52, 250, 7) + chain(140, 214, 148, 250, 7) + skull(52, 256, 6) + skull(148, 256, 6),
  /* 16 Tower */ () => tower() + path("M150 46 L126 92 H142 L116 138", 'stroke-width="2.6"') + ground(266)
    + sparkle(40, 130, 4) + sparkle(160, 180, 3) + sparkle(50, 210, 3) + dot(150, 120, 1.5) + dot(44, 170, 1.5) + dot(162, 226, 1.5) + roses(20, 270, 1, 0.7),
  /* 17 Star */ () => sparkle(CX, 96, 32) + circle(CX, 96, 10, fillOf(C.scene)) + [[46, 64], [154, 64], [36, 110], [164, 110], [52, 150], [148, 150], [CX, 44]].map(([x, y]) => sparkle(x, y, 6)).join("")
    + waves(236) + waves(248) + waves(260) + g(cup(0, 0, 11), "translate(80 192) rotate(-35)") + path("M88 196 Q100 210 104 232", 'stroke-dasharray="2 3"') + roses(170, 268, -1, 0.8),
  /* 18 Moon */ () => sun(CX, 92, 30, 24) + crescent(CX + 6, 92, 22, true) + path("M30 252 V176 H52 V252 M148 252 V176 H170 V252", fillOf(C.scene)) + path("M28 176 l13 -14 l13 14 M146 176 l13 -14 l13 14", fillOf(C.scene))
    + path("M100 254 Q84 226 100 202 Q116 178 100 150", 'stroke-dasharray="3 4"') + waves(262) + [62, 82, 118, 138].map((x, i) => path(`M${x} ${136 + (i % 2) * 10} q-3 6 0 8 q3 -2 0 -8`, fillOf(C.scene))).join(""),
  /* 19 Sun */ () => sun(CX, 104, 32, 22, true) + path("M10 214 H190", 'stroke-width="1.4"') + Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => path(`M${12 + c * 30 + (r % 2 ? 15 : 0)} ${214 + r * 10} v10`, 'stroke-width="0.6"')).join("") + path(`M10 ${224 + r * 10} H190`, 'stroke-width="0.6"')).join("")
    + [36, 76, 124, 164].map((x) => path(`M${x} 214 V180`, 'stroke-width="1.4"') + leaf(x, 200, 12, -30) + sun(x, 172, 6, 12)).join("") + butterfly(158, 132, 6, 20),
  /* 20 Judgement */ () => cloud(CX, 92, 46) + path("M62 90 L132 50 L136 56 L68 96Z", fillOf(C.scene)) + path("M132 50 q14 -12 22 -2 q-6 12 -18 8", fillOf(C.scene)) + path("M96 72 v22 h18 v-22Z", fillOf(C.scene)) + path("M105 72 v22 M96 82 h18", 'stroke-width="1.2"')
    + [52, 100, 148].map((x, i) => skeleton(x, 176 + (i === 1 ? -8 : 0), 7, ["up", "up"], false) + path(`M${x - 22} 278 L${x - 18} 222 H${x + 18} L${x + 22} 278`, fillOf(C.scene))).join("") + stars(20, 4),
  /* 21 World */ () => ellipse(CX, 158, 50, 82)
    + Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; const x = CX + Math.cos(a) * 50, y = 158 + Math.sin(a) * 82; return leaf(x, y, 10, (a * 180) / Math.PI + 90 + (i % 2 ? 30 : -30)); }).join("")
    + circle(CX, 158, 28, fillOf(C.scene)) + ellipse(CX, 158, 12, 28) + ellipse(CX, 158, 24, 28, 'stroke-width="0.7"') + path("M72 158 H128 M75 144 H125 M75 172 H125", 'stroke-width="0.7"')
    + path(`M${CX} 76 l-10 -8 v16Z M${CX} 76 l10 -8 v16Z M${CX} 240 l-10 -8 v16Z M${CX} 240 l10 -8 v16Z`, fillOf(C.scene)) + cloud(30, 66, 14) + cloud(184, 66, 14) + cloud(30, 270, 14) + cloud(184, 270, 14) + sparkle(36, 160, 4) + sparkle(164, 160, 4),
];

// ---------- Minor arcana ----------
const SUIT_DRAW: Record<string, (x: number, y: number, s: number, deg?: number) => string> = {
  cups: (x, y, s) => cup(x, y, s * 0.8),
  wands: (x, y, s, deg = 0) => wand(x, y, s * 3.4, deg),
  swords: (x, y, s, deg = 0) => sword(x, y, s * 3.6, deg),
  pentacles: (x, y, s) => pentacle(x, y, s * 0.95),
};
const LAYOUT: [number, number][][] = [
  [[100, 156]],
  [[100, 106], [100, 200]],
  [[100, 90], [100, 154], [100, 218]],
  [[68, 104], [132, 104], [68, 200], [132, 200]],
  [[68, 96], [132, 96], [100, 152], [68, 208], [132, 208]],
  [[68, 88], [132, 88], [68, 152], [132, 152], [68, 216], [132, 216]],
  [[68, 84], [132, 84], [100, 118], [68, 152], [132, 152], [68, 218], [132, 218]],
  [[68, 80], [132, 80], [100, 114], [68, 148], [132, 148], [100, 184], [68, 218], [132, 218]],
  [[68, 78], [132, 78], [68, 122], [132, 122], [100, 150], [68, 178], [132, 178], [68, 222], [132, 222]],
  [[68, 74], [132, 74], [100, 98], [68, 124], [132, 124], [68, 176], [132, 176], [100, 202], [68, 226], [132, 226]],
];
const HEADGEAR: Record<number, (x: number, y: number) => string> = {
  11: (x, y) => path(`M${x - 10} ${y - 8} Q${x} ${y - 16} ${x + 10} ${y - 8}`, 'stroke-width="1.4"') + path(`M${x + 6} ${y - 12} q10 -14 4 -24 q-2 10 -8 14`, fillOf(C.hat)), // page: cap with a feather
  12: (x, y) => path(`M${x - 11} ${y - 2} Q${x - 12} ${y - 18} ${x} ${y - 19} Q${x + 12} ${y - 18} ${x + 11} ${y - 2}Z`, fillOf(C.hat)) + path(`M${x - 11} ${y - 6} H${x + 11} M${x} ${y - 19} q-4 -10 6 -16 q-2 8 2 12`, 'stroke-width="1"'), // knight: helmet and plume
  13: (x, y) => crown(x, y - 10, 9) + path(`M${x - 11} ${y - 8} Q${x - 18} ${y + 14} ${x - 15} ${y + 30} M${x + 11} ${y - 8} Q${x + 18} ${y + 14} ${x + 15} ${y + 30}`, 'stroke-width="0.9"'), // queen: crown and veil
  14: (x, y) => crown(x, y - 9, 13), // king: big crown
};

const minorArt = (suit: string, rank: number) => {
  const draw = SUIT_DRAW[suit];
  const seed = rank * 7 + suit.length;
  if (rank === 1) {
    let rays = "";
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; rays += path(`M${CX + Math.cos(a) * 40} ${150 + Math.sin(a) * 40} L${CX + Math.cos(a) * (i % 2 ? 54 : 64)} ${150 + Math.sin(a) * (i % 2 ? 54 : 64)}`, 'stroke-width="0.9"'); }
    return rays + circle(CX, 150, 38, 'stroke-dasharray="1 3"') + draw(CX, 150, 30) + cloud(54, 252, 26) + cloud(150, 256, 24) + roses(24, 266, 1, 0.8) + stars(seed, 6);
  }
  if (rank <= 10) {
    const size = rank <= 3 ? 17 : rank <= 6 ? 14 : 11.5;
    const tilt = suit === "wands" ? 24 : suit === "swords" ? 14 : 0;
    return LAYOUT[rank - 1].map(([x, y], i) => draw(x, y, size, tilt ? (i % 2 ? tilt : -tilt) : 0)).join("") + (rank <= 5 ? roses(22, 268, 1, 0.75) + roses(178, 268, -1, 0.75) : "") + stars(seed, 3);
  }
  // Court cards: a skeleton bust holding the suit symbol, dressed for its rank.
  const sx = CX, sy = 110;
  return skeleton(sx, sy, 11, ["hold", "hold"], false) + HEADGEAR[rank](sx, sy - 9) + draw(sx, sy + 46, 15) + roses(24, 266, 1) + roses(176, 266, -1) + stars(seed, 4);
};

// ---------- Card frame ----------
const TINT: Record<string, string> = { major: "#f9d3e6", wands: "#ffdcae", cups: "#cbe4ff", swords: "#e0d5ff", pentacles: "#c5efd6", back: "#f9d3e6" };
const moonTrio = (y: number, tint: string) =>
  path(`M58 ${y - 15} H142 V${y + 15} H58Z`, `fill="${tint}" stroke="none"`)
  + circle(CX, y, 13, F)
  + path(`M${CX - 28} ${y - 10} A10 10 0 0 0 ${CX - 28} ${y + 10} A13 13 0 0 1 ${CX - 28} ${y - 10}Z`, F)
  + path(`M${CX + 28} ${y - 10} A10 10 0 0 1 ${CX + 28} ${y + 10} A13 13 0 0 0 ${CX + 28} ${y - 10}Z`, F);
const frameOuter = () => `
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${INK}" stroke-width="4"/>
  <path d="M17 22 H183 A7 7 0 0 0 190 29 V291 A7 7 0 0 0 183 298 H17 A7 7 0 0 0 10 291 V29 A7 7 0 0 0 17 22Z" fill="none" stroke="${INK}" stroke-width="2"/>
  <path d="M10 40 H190 M10 278 H190" fill="none" stroke="${INK}" stroke-width="2"/>`;
const numeralSize = (label: string) => (label.length >= 5 ? 6.5 : label.length >= 4 ? 7.5 : label.length >= 3 ? 8.5 : 10);
const frame = (label: string, name: string, tint: string) => {
  const long = name.length > 16;
  return `${frameOuter()}
  <g stroke="${INK}">${moonTrio(22, tint)}</g>
  <text x="${CX}" y="${22 + numeralSize(label) * 0.36}" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="${numeralSize(label)}" fill="${PAPER}">${label}</text>
  ${sparkle(28, 288, 3.2)}${sparkle(172, 288, 3.2)}
  <text x="${CX}" y="292.5" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="${long ? 10 : 12}" letter-spacing="1.4" fill="${INK}"${long ? ` textLength="124" lengthAdjust="spacingAndGlyphs"` : ""}>${name.toUpperCase()}</text>`;
};

// Trim long decimals so the SVG stays small.
const tidy = (svg: string) => svg.replace(/(\d+\.\d{2})\d+/g, "$1");

// The art is drawn first, then a paper mask hides anything that strays outside the art area.
const mask = (tint: string) => `<path d="M14 2 H186 A12 12 0 0 1 198 14 V306 A12 12 0 0 1 186 318 H14 A12 12 0 0 1 2 306 V14 A12 12 0 0 1 14 2Z M10 40 V278 H190 V40Z" fill="${tint}" fill-rule="evenodd"/>`;

// A soft pastel sun and two squiggles behind every scene, like a printed card.
const backdrop = (n: number) => {
  const x = n % 2 ? 58 : 142, y = 60 + (n % 3) * 8, col = ["#ffe7a6", "#ffd9e8", "#dcecff", "#e4f6e7"][n % 4];
  return `<circle cx="${x}" cy="${y}" r="58" fill="${col}"/>`
    + `<path d="M${n % 2 ? 120 : 24} 236 q8 -6 16 0 t16 0 t16 0 M${n % 2 ? 132 : 36} 246 q8 -6 16 0 t16 0" fill="none" stroke="#b9dbf5" stroke-width="2.4" stroke-linecap="round"/>`;
};

export const cardSVG = (card: { id: string; label: string; name: string }) => {
  const [kind, num] = card.id.split("-");
  const n = Number(num);
  const tint = TINT[kind] || TINT.major;
  const art = kind === "major" ? branches(n % 3 === 0 ? 1 : 0.9) + MAJOR[n % 22]() : branches(0.85) + minorArt(kind, n);
  return tidy(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${card.name}">
    <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${PAPER}"/>
    ${backdrop(n + kind.length)}
    <g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${art}</g>
    ${mask(tint)}
    ${frame(card.label, card.name, tint)}
  </svg>`);
};

// The back of every card: a sun and moon medallion with moon phases above and below.
export const cardBackSVG = () => tidy(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${PAPER}"/>
    <circle cx="${CX}" cy="159" r="96" fill="#ffd9e8"/>
    <g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      ${branches(0.8)}
      ${circle(CX, 159, 74, `fill="#fff6e3" stroke-dasharray="2 4"`)}${circle(CX, 159, 66)}
      ${sun(CX, 159, 30, 24, true)}
      ${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return sparkle(CX + Math.cos(a) * 70, 159 + Math.sin(a) * 70, 3.5); }).join("")}
      ${eye(CX, 70, 14)}${eye(CX, 250, 14)}
    </g>
    ${mask(TINT.back)}
    ${frameOuter()}
    <g stroke="${INK}">${moonTrio(22, TINT.back)}${moonTrio(298, TINT.back)}</g>
  </svg>`);
