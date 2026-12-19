// Original line-art tarot illustrations, drawn as SVG: gold lines on deep indigo, with an ornate frame.
// Each major arcana card has its own scene; minor arcana cards arrange their suit's symbol by rank.

const GOLD = "#f3d28b";
const SOFT = "#f6c9e4";
const W = 200, H = 320, CX = 100;

// ---------- Primitives (all return SVG markup) ----------
const g = (body: string, t = "") => `<g${t ? ` transform="${t}"` : ""}>${body}</g>`;
const circle = (x: number, y: number, r: number, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" ${extra}/>`;
const path = (d: string, extra = "") => `<path d="${d}" ${extra}/>`;

const sparkle = (x: number, y: number, r: number, fill = GOLD) =>
  path(`M${x} ${y - r} C${x + r * 0.12} ${y - r * 0.12} ${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} C${x + r * 0.12} ${y + r * 0.12} ${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} C${x - r * 0.12} ${y + r * 0.12} ${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} C${x - r * 0.12} ${y - r * 0.12} ${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`, `fill="${fill}" stroke="none"`);

const sun = (x: number, y: number, r: number, rays = 16, face = false) => {
  let s = circle(x, y, r);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const long = i % 2 === 0 ? 1.75 : 1.45;
    s += `<line x1="${x + Math.cos(a) * (r + 4)}" y1="${y + Math.sin(a) * (r + 4)}" x2="${x + Math.cos(a) * r * long}" y2="${y + Math.sin(a) * r * long}"/>`;
  }
  if (face) s += path(`M${x - r * 0.45} ${y - r * 0.15} q${r * 0.15} -${r * 0.18} ${r * 0.3} 0 M${x + r * 0.15} ${y - r * 0.15} q${r * 0.15} -${r * 0.18} ${r * 0.3} 0 M${x - r * 0.35} ${y + r * 0.3} q${r * 0.35} ${r * 0.3} ${r * 0.7} 0`);
  return s;
};

const crescent = (x: number, y: number, r: number, face = false) => {
  let s = path(`M${x + r * 0.2} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.2} ${y + r} A${r * 0.78} ${r * 0.78} 0 1 1 ${x + r * 0.2} ${y - r}Z`);
  if (face) s += path(`M${x - r * 0.55} ${y - r * 0.2} q${r * 0.12} ${r * 0.1} ${r * 0.24} 0 M${x - r * 0.62} ${y + r * 0.35} q${r * 0.15} ${r * 0.12} ${r * 0.3} 0`);
  return s;
};

const eye = (x: number, y: number, w: number) =>
  path(`M${x - w} ${y} Q${x} ${y - w * 0.75} ${x + w} ${y} Q${x} ${y + w * 0.75} ${x - w} ${y}Z`) + circle(x, y, w * 0.32) + circle(x, y, w * 0.1, `fill="${GOLD}"`)
  + path(`M${x - w * 0.6} ${y - w * 0.42} l-${w * 0.12} -${w * 0.22} M${x} ${y - w * 0.55} v-${w * 0.25} M${x + w * 0.6} ${y - w * 0.42} l${w * 0.12} -${w * 0.22}`);

const cup = (x: number, y: number, s: number) =>
  path(`M${x - s} ${y - s} H${x + s} Q${x + s} ${y + s * 0.4} ${x} ${y + s * 0.55} Q${x - s} ${y + s * 0.4} ${x - s} ${y - s}Z M${x} ${y + s * 0.55} V${y + s * 1.15} M${x - s * 0.55} ${y + s * 1.2} H${x + s * 0.55}`)
  + path(`M${x - s * 0.7} ${y - s * 0.55} Q${x} ${y - s * 0.3} ${x + s * 0.7} ${y - s * 0.55}`);

const wand = (x: number, y: number, len: number, deg = 0) =>
  g(path(`M0 ${-len / 2} V${len / 2} M0 ${-len * 0.2} q${len * 0.18} -${len * 0.05} ${len * 0.2} -${len * 0.2} M0 ${len * 0.1} q-${len * 0.18} -${len * 0.05} -${len * 0.2} -${len * 0.2}`) + circle(0, -len / 2 - 3, 3), `translate(${x} ${y}) rotate(${deg})`);

const sword = (x: number, y: number, len: number, deg = 0) =>
  g(path(`M0 ${-len / 2} L${len * 0.05} ${-len / 2 + len * 0.12} V${len * 0.2} H-${len * 0.05} V${-len / 2 + len * 0.12}Z M-${len * 0.16} ${len * 0.2} H${len * 0.16} M0 ${len * 0.2} V${len / 2 - 3}`) + circle(0, len / 2, 3), `translate(${x} ${y}) rotate(${deg})`);

const pentacle = (x: number, y: number, r: number) => {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
    return `${x + Math.cos(a) * r * 0.78} ${y + Math.sin(a) * r * 0.78}`;
  });
  return circle(x, y, r) + path(`M${pts.join(" L")}Z`);
};

const mountains = (y: number) => path(`M18 ${y} L52 ${y - 34} L72 ${y - 14} L100 ${y - 46} L130 ${y - 12} L150 ${y - 30} L182 ${y}`);
const waves = (y: number, n = 6) => path(Array.from({ length: n }, (_, i) => `M${20 + i * 27} ${y} q7 -6 13.5 0 t13.5 0`).join(" "));
const rose = (x: number, y: number, r: number) =>
  circle(x, y, r * 0.35) + Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return circle(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.42);
  }).join("");
const heart = (x: number, y: number, s: number) => path(`M${x} ${y + s} C${x - s * 1.6} ${y - s * 0.1} ${x - s * 0.7} ${y - s * 1.2} ${x} ${y - s * 0.35} C${x + s * 0.7} ${y - s * 1.2} ${x + s * 1.6} ${y - s * 0.1} ${x} ${y + s}Z`);
const crown = (x: number, y: number, w: number) => path(`M${x - w} ${y} L${x - w} ${y - w * 0.8} L${x - w * 0.5} ${y - w * 0.35} L${x} ${y - w} L${x + w * 0.5} ${y - w * 0.35} L${x + w} ${y - w * 0.8} L${x + w} ${y}Z`) + circle(x, y - w - 4, 3);
const infinity = (x: number, y: number, w: number) => path(`M${x} ${y} C${x - w * 0.4} ${y - w * 0.45} ${x - w} ${y - w * 0.45} ${x - w} ${y} C${x - w} ${y + w * 0.45} ${x - w * 0.4} ${y + w * 0.45} ${x} ${y} C${x + w * 0.4} ${y - w * 0.45} ${x + w} ${y - w * 0.45} ${x + w} ${y} C${x + w} ${y + w * 0.45} ${x + w * 0.4} ${y + w * 0.45} ${x} ${y}Z`);
const pillar = (x: number, top: number, bottom: number) => path(`M${x - 8} ${top} H${x + 8} M${x - 6} ${top} V${bottom} M${x + 6} ${top} V${bottom} M${x - 9} ${bottom} H${x + 9} M${x - 10} ${top - 5} H${x + 10}`);
const wing = (x: number, y: number, dir: 1 | -1) => path(`M${x} ${y} q${dir * 30} -30 ${dir * 52} -22 q-${dir * 10} 8 -${dir * 6} 14 q-${dir * 10} 6 -${dir * 8} 12 q-${dir * 12} 6 -${dir * 10} 12 Q${x + dir * 18} ${y + 14} ${x} ${y}Z`);
const wheel = (x: number, y: number, r: number) => {
  let s = circle(x, y, r) + circle(x, y, r * 0.62) + circle(x, y, r * 0.18);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    s += `<line x1="${x + Math.cos(a) * r * 0.18}" y1="${y + Math.sin(a) * r * 0.18}" x2="${x + Math.cos(a) * r}" y2="${y + Math.sin(a) * r}"/>`;
  }
  return s;
};
// A simple robed figure: head at (x, y), feet at y + 2.6s. Arms: "down", "up" (right arm raised) or "both".
const figure = (x: number, y: number, sz: number, arms: "down" | "up" | "both" = "down") => {
  const neck = y + sz * 0.45, foot = y + sz * 2.6, sh = y + sz * 0.85;
  const left = arms === "both" ? `M${x - sz * 0.35} ${sh} L${x - sz * 1.1} ${y - sz * 0.2}` : `M${x - sz * 0.35} ${sh} L${x - sz * 0.75} ${y + sz * 1.6}`;
  const right = arms === "down" ? `M${x + sz * 0.35} ${sh} L${x + sz * 0.75} ${y + sz * 1.6}` : `M${x + sz * 0.35} ${sh} L${x + sz * 1.1} ${y - sz * 0.2}`;
  return circle(x, y, sz * 0.4) + path(`M${x} ${neck} L${x - sz * 0.8} ${foot} H${x + sz * 0.8}Z ${left} ${right} M${x - sz * 0.3} ${foot - sz * 0.9} H${x + sz * 0.3}`);
};

const scatter = (seed: number, n = 7) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = 28 + ((seed * 37 + i * 53) % 144);
    const y = 56 + ((seed * 61 + i * 41) % 170);
    s += sparkle(x, y, 2 + (i % 3), i % 2 ? SOFT : GOLD);
  }
  return s;
};

// ---------- Major arcana scenes (art area is roughly x 20-180, y 46-252) ----------
const MAJOR: ((n: number) => string)[] = [
  /* 0 Fool */ () => sun(140, 82, 14) + path("M20 236 L120 236 Q128 236 132 246 L140 252") + figure(82, 170, 18, "up") + path("M102 166 L118 140") + circle(121, 135, 7) + rose(46, 222, 8) + path("M58 236 q6 -12 12 -8 q4 -8 10 -2 M60 236 l-4 8 M74 236 l3 8") + sparkle(160, 150, 6) + sparkle(42, 120, 4) + path("M150 236 q10 -12 20 0"),
  /* 1 Magician */ () => infinity(CX, 74, 26) + path("M28 210 H172 M40 210 V246 M160 210 V246") + cup(50, 194, 9) + wand(80, 188, 34) + sword(118, 186, 40) + pentacle(150, 194, 11) + figure(CX, 116, 17, "up") + path("M119 113 L128 92") + sparkle(130, 88, 5),
  /* 2 High Priestess */ () => pillar(42, 70, 246) + pillar(158, 70, 246) + crescent(CX, 228, 16) + eye(CX, 120, 22) + path("M70 160 Q100 176 130 160 M74 176 Q100 192 126 176") + sparkle(CX, 76, 8),
  /* 3 Empress */ () => path(`M${CX} 92 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M${CX} 116 V160 M82 140 H118`) + Array.from({ length: 5 }, (_, i) => path(`M${44 + i * 28} 248 V196 M${44 + i * 28} 204 l-7 -8 M${44 + i * 28} 214 l7 -8 M${44 + i * 28} 224 l-7 -8`)).join("") + sparkle(42, 70, 5) + sparkle(160, 70, 5),
  /* 4 Emperor */ () => crown(CX, 104, 34) + mountains(248) + path("M60 168 H140 V214 H60Z M72 168 V146 M128 168 V146") + path("M56 140 q-14 -18 4 -26 M144 140 q14 -18 -4 -26"),
  /* 5 Hierophant */ () => pillar(40, 70, 246) + pillar(160, 70, 246) + path("M100 66 V216 M84 92 H116 M80 112 H120 M76 132 H124") + path("M70 236 L96 204 M130 236 L104 204") + circle(68, 239, 5) + circle(132, 239, 5),
  /* 6 Lovers */ () => sun(CX, 82, 16, 12) + heart(80, 182, 22) + heart(120, 182, 22) + wing(CX, 130, -1) + wing(CX, 130, 1) + path("M40 248 Q100 226 160 248"),
  /* 7 Chariot */ () => sparkle(CX, 70, 10) + path("M58 112 Q100 88 142 112 M60 112 V188 H140 V112") + wheel(64, 214, 22) + wheel(136, 214, 22) + path("M80 140 H120 M100 128 V156"),
  /* 8 Strength */ () => infinity(CX, 70, 24) + rose(CX, 150, 26) + path("M50 240 Q100 200 150 240 M64 240 q36 -26 72 0"),
  /* 9 Hermit */ () => mountains(248) + path("M100 80 V214 M86 214 H114") + path("M80 104 H120 L114 150 H86Z M86 104 L100 90 L114 104") + sparkle(CX, 128, 11) + circle(CX, 128, 20, `stroke-dasharray="2 4"`),
  /* 10 Wheel */ () => wheel(CX, 150, 66) + sparkle(CX, 64, 8) + sparkle(36, 230, 5) + sparkle(164, 230, 5) + sparkle(36, 70, 4) + sparkle(164, 70, 4),
  /* 11 Justice */ () => sword(CX, 136, 150) + path("M44 120 H156 M44 120 L28 172 H60Z M156 120 L140 172 H172Z") + pillar(30, 210, 248) + pillar(170, 210, 248),
  /* 12 Hanged One */ () => path("M40 66 H160 M60 66 V246 M140 66 V246") + circle(CX, 172, 36, `stroke-dasharray="3 5"`) + sparkle(CX, 172, 14) + path("M100 66 V132"),
  /* 13 Death */ () => sun(CX, 214, 26, 14) + path("M20 214 H180") + pillar(40, 150, 214) + pillar(160, 150, 214) + rose(CX, 104, 24),
  /* 14 Temperance */ () => cup(64, 104, 16) + cup(136, 170, 16) + path("M72 120 Q100 140 128 156", `stroke-dasharray="3 4"`) + path("M100 210 L80 246 H120Z") + wing(CX, 220, -1) + wing(CX, 220, 1) + sparkle(CX, 70, 7),
  /* 15 Devil */ () => crescent(CX, 84, 22) + Array.from({ length: 5 }, (_, i) => `<ellipse cx="${62 + i * 19}" cy="${180 + (i % 2) * 6}" rx="11" ry="7"/>`).join("") + path("M52 246 V180 M148 246 V180") + path("M100 128 L90 150 H110Z"),
  /* 16 Tower */ () => path("M74 246 V110 H126 V246 M70 110 V96 H80 V104 H90 V96 H110 V104 H120 V96 H130 V110") + path("M96 246 V222 Q100 214 104 222 V246 M88 140 h10 v14 h-10z M104 170 h10 v14 h-10z") + path("M150 52 L128 90 H142 L120 128", `stroke-width="2.4"`) + sparkle(44, 150, 5) + sparkle(160, 180, 4) + sparkle(50, 210, 3),
  /* 17 Star */ () => sparkle(CX, 108, 34) + sparkle(46, 70, 8) + sparkle(154, 70, 8) + sparkle(40, 150, 6) + sparkle(160, 150, 6) + waves(240) + cup(CX, 206, 12),
  /* 18 Moon */ () => circle(CX, 96, 32) + crescent(CX + 6, 96, 22, true) + path("M40 246 V180 H60 V246 M140 246 V180 H160 V246") + path("M100 246 Q86 220 100 196 Q114 172 100 150", `stroke-dasharray="3 4"`) + waves(250, 6),
  /* 19 Sun */ () => sun(CX, 110, 34, 20, true) + Array.from({ length: 4 }, (_, i) => rose(40 + i * 40, 232, 9)).join(""),
  /* 20 Judgement */ () => path("M60 134 L128 84 L134 92 L68 142Z M128 84 q14 -12 22 -2 q-6 12 -16 10") + wing(62, 150, -1) + wing(62, 150, 1) + Array.from({ length: 7 }, (_, i) => `<line x1="${150}" y1="${70}" x2="${150 + Math.cos(-1.2 + i * 0.4) * 22}" y2="${70 + Math.sin(-1.2 + i * 0.4) * 22}"/>`).join("") + path("M30 246 H170 M60 246 V218 H90 V246 M110 246 V218 H140 V246"),
  /* 21 World */ () => `<ellipse cx="${CX}" cy="150" rx="46" ry="74"/>` + Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return `<ellipse cx="${CX + Math.cos(a) * 46}" cy="${150 + Math.sin(a) * 74}" rx="4" ry="8" transform="rotate(${(a * 180) / Math.PI} ${CX + Math.cos(a) * 46} ${150 + Math.sin(a) * 74})"/>`;
    }).join("") + sparkle(CX, 150, 18) + sparkle(36, 66, 5) + sparkle(164, 66, 5) + sparkle(36, 236, 5) + sparkle(164, 236, 5),
];

// ---------- Minor arcana ----------
const SUIT_DRAW: Record<string, (x: number, y: number, s: number) => string> = {
  cups: (x, y, s) => cup(x, y, s * 0.8),
  wands: (x, y, s) => wand(x, y, s * 3.2),
  swords: (x, y, s) => sword(x, y, s * 3.4),
  pentacles: (x, y, s) => pentacle(x, y, s),
};
// Pip layouts for 1 to 10, as [x, y] points in the art area.
const LAYOUT: [number, number][][] = [
  [[100, 150]],
  [[100, 100], [100, 200]],
  [[100, 86], [100, 150], [100, 214]],
  [[66, 100], [134, 100], [66, 200], [134, 200]],
  [[66, 92], [134, 92], [100, 150], [66, 208], [134, 208]],
  [[66, 86], [134, 86], [66, 150], [134, 150], [66, 214], [134, 214]],
  [[66, 82], [134, 82], [100, 116], [66, 150], [134, 150], [66, 216], [134, 216]],
  [[66, 78], [134, 78], [100, 112], [66, 146], [134, 146], [100, 182], [66, 216], [134, 216]],
  [[66, 76], [134, 76], [66, 122], [134, 122], [100, 150], [66, 178], [134, 178], [66, 224], [134, 224]],
  [[66, 72], [134, 72], [100, 98], [66, 126], [134, 126], [66, 174], [134, 174], [100, 202], [66, 228], [134, 228]],
];

const minorArt = (suit: string, rank: number) => {
  const draw = SUIT_DRAW[suit];
  if (rank === 1) return sun(CX, 150, 40, 24) + draw(CX, 150, 26) + scatter(rank * 7 + suit.length, 6);
  if (rank <= 10) {
    const size = rank <= 3 ? 18 : rank <= 6 ? 15 : 12;
    const tilt = suit === "wands" ? 22 : suit === "swords" ? 14 : 0;
    return LAYOUT[rank - 1].map(([x, y], i) => (tilt ? g(draw(0, 0, size * 0.92), `translate(${x} ${y}) rotate(${i % 2 ? tilt : -tilt})`) : draw(x, y, size))).join("");
  }
  // Court cards: the suit symbol under an emblem.
  const emblem = rank === 11 ? sparkle(CX, 84, 14) : rank === 12 ? path("M76 96 L100 66 L124 96 M84 100 L100 80 L116 100") : crown(CX, 100, rank === 13 ? 22 : 30) + (rank === 13 ? circle(CX, 74, 6) : "");
  return emblem + draw(CX, 170, 28) + path("M40 246 Q100 226 160 246") + scatter(rank + suit.length, 4);
};

// ---------- Card frame ----------
const frame = (label: string, name: string) => `
  <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="14" fill="#211947" stroke="#111" stroke-width="3"/>
  <ellipse cx="${CX}" cy="140" rx="84" ry="118" fill="#3b2d78" opacity="0.55"/>
  <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="8" fill="none" stroke="${GOLD}" stroke-width="1.4"/>
  <rect x="15" y="15" width="${W - 30}" height="${H - 30}" rx="5" fill="none" stroke="${GOLD}" stroke-width="0.7" stroke-dasharray="1 3"/>
  ${sparkle(15, 15, 6)}${sparkle(W - 15, 15, 6)}${sparkle(15, H - 15, 6)}${sparkle(W - 15, H - 15, 6)}
  <text x="${CX}" y="36" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="2" fill="${GOLD}">${label}</text>
  <path d="M28 266 H172 L164 280 L172 294 H28 L36 280Z" fill="#1c1540" stroke="${GOLD}" stroke-width="1.2"/>
  <text x="${CX}" y="284.5" text-anchor="middle" font-family="Georgia, serif" font-size="${name.length > 15 ? 9.5 : 11.5}" fill="${GOLD}" letter-spacing="0.6"${name.length > 15 ? ` textLength="118" lengthAdjust="spacingAndGlyphs"` : ""}>${name.toUpperCase()}</text>`;

export const cardSVG = (card: { id: string; label: string; name: string }) => {
  const [kind, num] = card.id.split("-");
  const n = Number(num);
  const art = kind === "major" ? MAJOR[n % 22](n) : minorArt(kind, n);
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${card.name}">
    ${frame(card.label, card.name)}
    <g fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${art}</g>
  </svg>`;
};

// The back of every card: a sun and moon medallion.
export const cardBackSVG = () => {
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="14" fill="#211947" stroke="#111" stroke-width="3"/>
    <ellipse cx="${CX}" cy="160" rx="84" ry="130" fill="#3b2d78" opacity="0.55"/>
    <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="8" fill="none" stroke="${GOLD}" stroke-width="1.4"/>
    <g fill="none" stroke="${GOLD}" stroke-width="1.5" stroke-linecap="round">
      ${sun(CX, 160, 30, 16)}${crescent(CX + 4, 160, 18)}
      ${circle(CX, 160, 72, 'stroke-dasharray="2 5"')}
      ${sparkle(CX, 46, 8)}${sparkle(CX, 274, 8)}${sparkle(30, 160, 5)}${sparkle(170, 160, 5)}
      ${eye(CX, 92, 14)}${eye(CX, 228, 14)}
    </g>
  </svg>`;
};
