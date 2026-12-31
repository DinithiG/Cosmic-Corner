// The vision board: data, automatic layout and drawing. The same code draws the preview and every export
// size, so the download always matches what was on screen.
import { SIZES, BGS, TILE_PALETTES, AFFIRMATIONS, type SizeKey, type StyleKey, type BgKey, type MoonKey } from "../../data/vision";
import { DISPLAY, SANS, sparkle, rounded, wrap, fitFont } from "../share";

export interface Crop { x: number; y: number; zoom: number }
export interface Item {
  id: string;
  kind: "photo" | "tile";
  src?: string; // a photo id in IndexedDB, or a /vision/... library path
  lib?: boolean;
  w: number; h: number; // natural size, for the layout
  caption: string;
  text?: string; // the word on a word tile
  palette?: number;
  crop: Crop;
}
export interface Board {
  v: 1;
  items: Item[];
  style: StyleKey; bg: BgKey; size: SizeKey; seed: number;
  title: string; word: string; mantra: string;
  glyph: string; // sign symbol, or ""
  moon: MoonKey; moonAge: number;
  sparkles: boolean; captions: boolean;
  format: "png" | "jpg";
}

export const MAX_ITEMS = 20;
export const newCrop = (): Crop => ({ x: 0, y: 0, zoom: 1 });

export const blankBoard = (): Board => ({
  v: 1, items: [], style: "aesthetic", bg: "forest", size: "wallpaper", seed: 1,
  title: "2027", word: "", mantra: "", glyph: "", moon: "none", moonAge: 0,
  sparkles: true, captions: false, format: "png",
});

// Anything read back from storage is checked, so a damaged save can never break the page.
export const cleanBoard = (raw: unknown): Board => {
  const b = blankBoard();
  if (!raw || typeof raw !== "object") return b;
  const r = raw as Record<string, any>;
  const str = (v: unknown, max: number, d = "") => (typeof v === "string" ? v.slice(0, max) : d);
  const pick = <T extends string>(v: unknown, ok: readonly T[], d: T) => (ok.includes(v as T) ? (v as T) : d);
  // "mood" was a v1 style; boards saved with it open in Journal.
  b.style = pick(r.style === "mood" || r.style === "scrapbook" ? "journal" : r.style, ["aesthetic", "journal", "collage", "grid", "magazine"], b.style);
  b.bg = pick(r.bg, ["newsprint", "forest", "night", "cream", "gold", "blush", "lilac"], b.bg);
  b.size = pick(r.size, ["wallpaper", "story", "post", "square", "desktop"], b.size);
  b.moon = pick(r.moon, ["none", "today", "crescent", "half", "full"], b.moon);
  b.format = pick(r.format, ["png", "jpg"], b.format);
  b.seed = Number.isFinite(r.seed) ? r.seed : 1;
  b.moonAge = Number.isFinite(r.moonAge) ? r.moonAge : 0;
  b.title = r.title === "My 2027" ? "2027" : str(r.title, 40, b.title); // the old default
  b.word = str(r.word, 24);
  b.mantra = str(r.mantra, 90);
  b.glyph = str(r.glyph, 3);
  b.sparkles = r.sparkles !== false;
  b.captions = r.captions === true; // off unless switched on
  if (Array.isArray(r.items))
    b.items = r.items.slice(0, MAX_ITEMS).filter((i: any) => i && (i.kind === "photo" || i.kind === "tile") && typeof i.id === "string").map((i: any) => ({
      id: i.id, kind: i.kind, src: str(i.src, 200) || undefined, lib: !!i.lib,
      w: Number(i.w) > 0 ? Number(i.w) : 1, h: Number(i.h) > 0 ? Number(i.h) : 1,
      caption: str(i.caption, 40), text: str(i.text, 30) || undefined,
      palette: Number.isInteger(i.palette) ? i.palette : 0,
      crop: {
        x: Math.max(-1, Math.min(1, Number(i.crop?.x) || 0)),
        y: Math.max(-1, Math.min(1, Number(i.crop?.y) || 0)),
        zoom: Math.max(1, Math.min(3, Number(i.crop?.zoom) || 1)),
      },
    }));
  return b;
};

// ---------- Layout ----------
type Rect = { x: number; y: number; w: number; h: number };
export interface Slot {
  i: number; // index into board.items
  outer: Rect; // the frame, before rotation
  photo: Rect; // the picture inside it
  cap: Rect | null; // where the caption goes
  rot: number; z: number;
  border?: number; // a white print border (journal)
  tape?: boolean;
  capTop?: boolean; // caption above the photo rather than below
  text?: Rect; // where a word card's words go, when the card runs behind the clock
}
export interface Layout {
  W: number; H: number; u: number; pad: number;
  safeTop: number; safeBottom: number;
  slots: Slot[];
  head: { y: number; size: number; wordY: number; width: number };
  mantraY: number; mantraSize: number;
  badgeR: number; badgeY: number;
  stickers: { x: number; y: number; r: number; c: number }[];
  empty: Rect;
  // The handmade styles: a title banner or oval, and paper notes for the word and the mantra.
  paper?: {
    oval?: { cx: number; cy: number; rx: number; ry: number };
    card?: Rect; // Aesthetic: the title card in the middle
    word?: { x: number; y: number; w: number; rot: number }; // top-left corner
    scraps?: { x: number; y: number; w: number; h: number; rot: number; kind: number; text: string }[];
    mantra?: { x: number; y: number; w: number; rot: number }; // bottom-left corner
  };
}

const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const clampA = (a: number) => Math.max(0.6, Math.min(1.8, a));

// Split n items into rows so the cells come out close to the shape we want. Remix picks among the good options.
const rowsFor = (n: number, r: Rect, target: number, rand: () => number) => {
  const options: { counts: number[]; score: number }[] = [];
  for (let rows = 1; rows <= n; rows++) {
    const base = Math.floor(n / rows), extra = n % rows;
    if (!base) break;
    const order = [...Array(rows).keys()].sort(() => rand() - 0.5);
    const counts = Array.from({ length: rows }, (_, i) => base + (order.indexOf(i) < extra ? 1 : 0));
    const score = counts.reduce((s, k) => s + Math.abs(Math.log(r.w / k / (r.h / rows) / target)), 0) / rows;
    options.push({ counts, score });
  }
  options.sort((a, b) => a.score - b.score);
  const good = options.filter((o) => o.score <= options[0].score * 1.25 + 0.05);
  return good[Math.floor(rand() * good.length)].counts;
};

// Cells for the items in a rectangle: rows of equal height, widths in proportion to each photo's shape.
const cells = (items: Item[], idx: number[], r: Rect, gap: number, target: number, rand: () => number, proportional: boolean) => {
  const counts = rowsFor(idx.length, r, target, rand);
  const rowH = (r.h - gap * (counts.length - 1)) / counts.length;
  const out: Rect[] = [];
  let k = 0;
  counts.forEach((count, row) => {
    const ids = idx.slice(k, k + count);
    k += count;
    const weights = ids.map((i) => (proportional ? clampA(items[i].w / items[i].h) : 1));
    const sum = weights.reduce((a, b) => a + b, 0);
    const free = r.w - gap * (count - 1);
    let x = r.x;
    ids.forEach((_, j) => {
      const w = (free * weights[j]) / sum;
      out.push({ x, y: r.y + row * (rowH + gap), w, h: rowH });
      x += w + gap;
    });
  });
  return out;
};

const inset = (r: Rect, d: number): Rect => ({ x: r.x + d, y: r.y + d, w: r.w - d * 2, h: r.h - d * 2 });

// Journal: a layout in the spirit of a hand-glued vision board.
const DEG = Math.PI / 180;
// Aesthetic: photos tile the whole page with no gaps, around a cream title card.
const aestheticLayout = (b: Board, items: Item[], W: number, H: number, u: number, landscape: boolean, safeTop: number, safeBottom: number, rand: () => number): Layout => {
  const n = items.length, idx = [...Array(n).keys()];
  const slots: Slot[] = [];
  const paper: NonNullable<Layout["paper"]> = {};
  const sr = rng(b.seed * 31 + 7);
  const sides = n <= 3 ? 0 : n < 8 ? 2 : landscape || n >= 12 ? 4 : 2;
  const cw = sides ? (landscape ? W * 0.26 : W * 0.44) : W, chh = landscape ? H * 0.4 : Math.min((H - safeTop - safeBottom) * 0.2, (sides ? cw : W * 0.44) * 1.05);
  const card: Rect = { x: (W - cw) / 2, y: landscape ? (H - chh) / 2 : safeTop + (H - safeTop - safeBottom - chh) * 0.45, w: cw, h: chh };
  const rest = n - sides, nTop = n === 1 ? 1 : Math.ceil(rest / 2), side = idx.slice(rest);
  const groups: [number[], Rect][] = n === 1 ? [[idx, { x: 0, y: safeTop, w: W, h: H - safeTop - safeBottom }]] : [
    [idx.slice(0, nTop), { x: 0, y: safeTop, w: W, h: card.y - safeTop }],
    [idx.slice(nTop, rest), { x: 0, y: card.y + chh, w: W, h: H - safeBottom - card.y - chh }],
    [side.slice(0, side.length / 2), { x: 0, y: card.y, w: card.x, h: chh }],
    [side.slice(side.length / 2), { x: card.x + cw, y: card.y, w: W - card.x - cw, h: chh }],
  ];
  for (const [ids, r] of groups) {
    if (!ids.length) continue;
    cells(items, ids, r, 0, landscape ? 1.2 : 0.8, rand, true).forEach((c, k) => {
      const i = ids[k];
      const cap = b.captions && items[i].kind === "photo" && items[i].caption ? { x: c.x + 26 * u, y: c.y + c.h - 96 * u, w: c.w - 52 * u, h: 56 * u } : null;
      // Photos lie out below the clock, then the edge rows stretch behind the clock and the swipe bar.
      const top = c.y <= safeTop + 1 ? 0 : c.y, bot = c.y + c.h >= H - safeBottom - 1 ? H : c.y + c.h;
      const r = { x: c.x, y: top, w: c.w, h: bot - top };
      slots.push({ i, outer: r, photo: r, cap, rot: 0, z: k, text: c });
    });
  }
  // With one photo the card floats over it, a little smaller.
  paper.card = n === 1 ? { x: W * 0.22, y: card.y, w: W * 0.56, h: chh } : card;
  const C = paper.card, hr = Math.min(C.w * (sides ? 0.3 : 0.18), 170 * u, chh * 0.55);
  paper.word = { x: C.x - hr * 0.55, y: C.y + C.h - hr * 1.1, w: hr * 2, rot: -6 * DEG };
  const mw = landscape ? W * 0.15 : W * 0.3;
  paper.mantra = { x: Math.max(16 * u, C.x - mw * 0.3), y: C.y + 20 * u, w: mw, rot: 0 };
  if (b.sparkles && n > 1) {
    // A few short affirmations written over photos, like stickers on a phone collage.
    const want = landscape ? 2 : 3, texts = [...AFFIRMATIONS].sort(() => sr() - 0.5);
    const scraps: NonNullable<typeof paper.scraps> = [];
    for (const s of [...slots].sort(() => sr() - 0.5)) {
      if (scraps.length >= want) break;
      const r = s.text || s.photo;
      if (items[s.i].kind !== "photo" || s.cap || r.w < 240 * u || r.h < 200 * u) continue;
      if (r.x < C.x + C.w && C.x < r.x + r.w && r.y < C.y + C.h + 40 * u && C.y - 40 * u < r.y + r.h) continue;
      scraps.push({ x: r.x + 26 * u, y: r.y + r.h - 110 * u, w: r.w - 52 * u, h: 70 * u, rot: 0, kind: 9, text: texts[scraps.length] });
    }
    paper.scraps = scraps;
  }
  return { W, H, u, pad: 40 * u, safeTop, safeBottom, slots, head: { y: 0, size: 0, wordY: 0, width: W }, mantraY: 0, mantraSize: 0, badgeR: 40 * u, badgeY: 0, stickers: [], empty: { x: 40 * u, y: safeTop + 40 * u, w: W - 80 * u, h: H - safeTop - safeBottom - 80 * u }, paper };
};

const paperLayout = (b: Board, items: Item[], W: number, H: number, u: number, landscape: boolean, safeTop: number, safeBottom: number, rand: () => number): Layout => {
  // Journal: photos packed tight and overlapping around a hand-drawn oval, notes written and stuck on top.
  const n = items.length, idx = [...Array(n).keys()];
  const slots: Slot[] = [];
  const caps = b.captions;
  const pad = (landscape ? 40 : 26) * u;
  const paper: NonNullable<Layout["paper"]> = {};
  const stickers: Layout["stickers"] = [];
  const sr = rng(b.seed * 31 + 7);
  const order = [...idx].sort(() => rand() - 0.5);
  const g = 4 * u;
  const area: Rect = { x: pad, y: safeTop + pad, w: W - pad * 2, h: H - safeTop - safeBottom - pad * 2 };
  const midH = area.h * (landscape ? 0.34 : 0.2);
  const ovalW = area.w * (landscape ? 0.3 : 0.56);
  const midY = area.y + (area.h - midH) * (n > 2 ? 0.5 : n === 2 ? 0.62 : 0.74);
  const sides = n >= 5 ? (n >= 12 || (landscape && n >= 8) ? 4 : 2) : 0;
  const rest = n - sides, nTop = Math.ceil(rest / 2);
  const side = idx.slice(rest), sideW = (area.w - ovalW) / 2 - g;
  const groups: [number[], Rect][] = [
    [idx.slice(0, nTop), { x: area.x, y: area.y, w: area.w, h: midY - g - area.y }],
    [idx.slice(nTop, rest), { x: area.x, y: midY + midH + g, w: area.w, h: area.y + area.h - midY - midH - g }],
    [side.slice(0, side.length / 2), { x: area.x, y: midY, w: sideW, h: midH }],
    [side.slice(side.length / 2), { x: area.x + area.w - sideW, y: midY, w: sideW, h: midH }],
  ];
  for (const [ids, r] of groups) {
    if (!ids.length) continue;
    cells(items, ids, r, g, 1, rand, true).forEach((c, k) => {
      const i = ids[k], it = items[i];
      const hasCap = caps && it.kind === "photo" && !!it.caption;
      const ch = Math.min(56 * u, c.h * 0.24), capTop = (i + b.seed) % 2 === 0;
      const body = hasCap ? { x: c.x, y: c.y + (capTop ? ch : 0), w: c.w, h: c.h - ch } : c;
      const k2 = 1.06 + rand() * 0.1; // bigger than the cell, so neighbours overlap
      const outer = { x: body.x + (body.w * (1 - k2)) / 2, y: body.y + (body.h * (1 - k2)) / 2, w: body.w * k2, h: body.h * k2 };
      const border = it.kind === "photo" && rand() < 0.2 ? 10 * u : 0;
      slots.push({ i, outer, photo: inset(outer, border), rot: (rand() - 0.5) * 7 * DEG, z: order.indexOf(i), border, capTop,
        cap: hasCap ? { x: c.x, y: capTop ? c.y : c.y + c.h - ch, w: c.w, h: ch } : null });
    });
  }
  paper.oval = { cx: W / 2, cy: midY + midH / 2, rx: ovalW / 2, ry: midH / 2 };
  const ww = area.w * (landscape ? 0.14 : 0.26);
  paper.word = { x: area.x + area.w - ww * 0.85, y: area.y - 10 * u, w: ww, rot: 4 * DEG };
  const mw = area.w * (landscape ? 0.26 : 0.46);
  paper.mantra = { x: area.x + 10 * u, y: area.y + area.h, w: mw, rot: -2 * DEG };
  if (b.sparkles && n) {
    slots.forEach((s) => {
      if (sr() < 0.45) { const right = sr() < 0.5, low = sr() < 0.5; stickers.push({ x: right ? s.outer.x + s.outer.w : s.outer.x, y: low ? s.outer.y + s.outer.h : s.outer.y, r: (24 + sr() * 22) * u, c: 0 }); }
    });
    // Little paper notes stuck where photos meet, kept off the oval, the word note and the mantra.
    const want = landscape ? 3 : Math.max(2, Math.min(4, Math.round((area.h / area.w) * 1.6)));
    const texts = [...AFFIRMATIONS].sort(() => sr() - 0.5), joints = [...slots].sort(() => sr() - 0.5);
    const keepOff: Rect[] = [
      { x: paper.oval.cx - paper.oval.rx - 30 * u, y: midY - 30 * u, w: ovalW + 60 * u, h: midH + 60 * u },
      { x: paper.word.x - 20 * u, y: paper.word.y, w: ww + 40 * u, h: ww * 0.7 + 20 * u },
      { x: paper.mantra.x, y: paper.mantra.y - 260 * u, w: mw + 30 * u, h: 270 * u },
    ];
    const hit = (x: number, y: number, w: number, h: number, o: Rect) => x < o.x + o.w && o.x < x + w && y < o.y + o.h && o.y < y + h;
    const scraps: NonNullable<typeof paper.scraps> = [];
    for (const s of joints) {
      if (scraps.length >= want) break;
      const kind = [0, 2, 3, 1][scraps.length % 4];
      const w = area.w * (landscape ? 0.15 : 0.3) * (0.85 + sr() * 0.25), h = w * (kind === 2 ? 0.36 : 0.5);
      const x = Math.max(area.x, Math.min(area.x + area.w - w, s.outer.x + s.outer.w - w * (0.4 + sr() * 0.3)));
      const y = Math.max(area.y, Math.min(area.y + area.h - h, s.outer.y + s.outer.h - h * (0.3 + sr() * 0.4)));
      if (keepOff.some((o) => hit(x, y, w, h, o)) || scraps.some((o) => hit(x - 10 * u, y - 10 * u, w + 20 * u, h + 20 * u, o))) continue;
      scraps.push({ x, y, w, h, rot: (sr() - 0.5) * 8 * DEG, kind, text: texts[scraps.length] });
    }
    paper.scraps = scraps;
  }
  return { W, H, u, pad, safeTop, safeBottom, slots, head: { y: 0, size: 0, wordY: 0, width: W }, mantraY: 0, mantraSize: 0, badgeR: 46 * u, badgeY: 0, stickers, empty: area, paper };
};

export const layout = (b: Board, sizeKey: SizeKey = b.size, items = b.items): Layout => {
  const S = SIZES[sizeKey];
  const W = S.w, H = S.h, u = Math.min(W, H) / 1080, landscape = W / H > 1.2;
  const rand = rng(b.seed * 7919 + items.length);
  const pad = (landscape ? 80 : 56) * u;
  const safeTop = H * S.safeTop, safeBottom = H * S.safeBottom;
  const top = safeTop + pad, bottom = H - safeBottom - pad;
  const mag = b.style === "magazine";
  if (b.style === "aesthetic") return aestheticLayout(b, items, W, H, u, landscape, safeTop, safeBottom, rand);
  if (b.style === "journal") return paperLayout(b, items, W, H, u, landscape, safeTop, safeBottom, rand);

  const titleSize = b.title ? (mag ? 150 : 110) * u : 0;
  const wordH = b.word ? 58 * u : 0;
  const headH = (titleSize ? titleSize * 1.05 : 0) + wordH + (titleSize || wordH ? 34 * u : 0);
  const mantraSize = (landscape ? 40 : 46) * u;
  const mantraH = b.mantra ? mantraSize * 2.6 : 0;
  const brandH = 66 * u;
  const region: Rect = { x: pad, y: top + headH, w: W - pad * 2, h: bottom - top - headH - mantraH - brandH };
  const badgeR = 52 * u;

  const n = items.length;
  const idx = [...Array(n).keys()];
  const slots: Slot[] = [];
  const caps = b.captions;
  const capH = 40 * u;

  if (n) {
    if (b.style === "grid") {
      cells(items, idx, region, 22 * u, 1, rand, true).forEach((c, j) => {
        slots.push({ i: j, outer: c, photo: c, cap: caps && items[j].caption ? { x: c.x + 14 * u, y: c.y + c.h - 14 * u - capH, w: c.w - 28 * u, h: capH } : null, rot: 0, z: j });
      });
    } else if (b.style === "collage") {
      const order = [...idx].sort(() => rand() - 0.5);
      cells(items, idx, inset(region, 10 * u), 4 * u, 0.85, rand, false).forEach((c, j) => {
        const it = items[j];
        const a = Math.max(0.75, Math.min(1.33, it.w / it.h));
        // A polaroid: thin border, deep bottom border for the caption. Slightly bigger than its cell, so they overlap.
        const scale = n === 1 ? 0.92 : 1.08;
        let pw = c.w * scale, ph = pw / a;
        const frameH = (p: number) => p + pw * 0.06 + pw * 0.2;
        if (frameH(ph) > c.h * scale) { ph = c.h * scale - pw * 0.26; if (ph < pw * 0.5) { ph = c.h * scale / 1.3; pw = ph * a; } }
        const b0 = pw * 0.06, fw = pw + b0, fh = ph + b0 + pw * 0.2;
        // Jitter a little, but keep the tilted frame inside the board's margins.
        const m = pad * 0.45 + fw * 0.06;
        const cx = Math.max(m + fw / 2, Math.min(W - m - fw / 2, c.x + c.w / 2 + (rand() - 0.5) * c.w * 0.08));
        const cy = Math.max(top + fh / 2 - 20 * u, Math.min(bottom - fh / 2, c.y + c.h / 2 + (rand() - 0.5) * c.h * 0.08));
        const outer = { x: cx - fw / 2, y: cy - fh / 2, w: fw, h: fh };
        const photo = { x: outer.x + b0 / 2, y: outer.y + b0 / 2, w: pw, h: ph };
        slots.push({ i: j, outer, photo, cap: { x: photo.x, y: photo.y + ph, w: pw, h: pw * 0.2 + b0 / 2 }, rot: ((rand() - 0.5) * 12 * Math.PI) / 180, z: order.indexOf(j) });
      });
    } else {
      // Magazine: the first photo is the cover, the rest sit in a strip.
      const g = 16 * u;
      let hero: Rect = region, rest: Rect | null = null;
      if (n > 1) {
        if (landscape) { const hw = region.w * 0.58; hero = { ...region, w: hw }; rest = { x: region.x + hw + g, y: region.y, w: region.w - hw - g, h: region.h }; }
        else { const hh = region.h * (n > 4 ? 0.56 : 0.62); hero = { ...region, h: hh }; rest = { x: region.x, y: region.y + hh + g, w: region.w, h: region.h - hh - g }; }
      }
      const band = (c: Rect, j: number) => (caps && items[j].caption ? { x: c.x, y: c.y + c.h - capH * 1.6, w: c.w, h: capH * 1.6 } : null);
      slots.push({ i: 0, outer: hero, photo: hero, cap: band(hero, 0), rot: 0, z: 0 });
      if (rest) cells(items, idx.slice(1), rest, g, 1, rand, true).forEach((c, j) => slots.push({ i: j + 1, outer: c, photo: c, cap: band(c, j + 1), rot: 0, z: j + 1 }));
    }
  }

  // Sparkle stickers on some frame corners, plus a couple near the title.
  const stickers: Layout["stickers"] = [];
  if (b.sparkles) {
    const sr = rng(b.seed * 31 + 7);
    slots.forEach((s) => { if (sr() < 0.45) stickers.push({ x: s.outer.x + s.outer.w - 6 * u, y: s.outer.y + 6 * u, r: (20 + sr() * 18) * u, c: Math.floor(sr() * 3) }); });
    stickers.push({ x: pad + 10 * u, y: top + 6 * u, r: 26 * u, c: 0 }, { x: W - pad - 14 * u, y: region.y + region.h + 24 * u, r: 20 * u, c: 1 });
  }

  const sideRoom = (b.glyph ? 1 : 0) + (b.moon !== "none" ? 1 : 0) ? (badgeR * 2 + 24 * u) * 2 : 0;
  return {
    W, H, u, pad, safeTop, safeBottom, slots,
    head: { y: top + titleSize * 0.86, size: titleSize, wordY: top + (titleSize ? titleSize * 1.05 : 0) + 38 * u, width: W - pad * 2 - sideRoom },
    mantraY: region.y + region.h + 28 * u + mantraSize, mantraSize,
    badgeR, badgeY: top + Math.max(titleSize, 2 * badgeR) / 2,
    stickers,
    empty: region,
  };
};

// Which frame is under a point (topmost first), for taps and drags on the preview.
export const hitSlot = (L: Layout, x: number, y: number) => {
  const sorted = [...L.slots].sort((a, b) => b.z - a.z);
  for (const s of sorted) {
    const cx = s.outer.x + s.outer.w / 2, cy = s.outer.y + s.outer.h / 2;
    const c = Math.cos(-s.rot), sn = Math.sin(-s.rot);
    const px = cx + (x - cx) * c - (y - cy) * sn, py = cy + (x - cx) * sn + (y - cy) * c;
    if (px >= s.outer.x && px <= s.outer.x + s.outer.w && py >= s.outer.y && py <= s.outer.y + s.outer.h) return s;
  }
  return null;
};

// ---------- Drawing ----------
export type Pic = CanvasImageSource & { width: number; height: number };
const SYMBOLS = `"Apple Symbols", "Segoe UI Symbol", "Noto Sans Symbols 2", "Noto Sans Symbols", ${DISPLAY}`;

const drawCover = (ctx: CanvasRenderingContext2D, img: Pic, r: Rect, crop: Crop) => {
  const iw = (img as HTMLImageElement).naturalWidth || img.width, ih = (img as HTMLImageElement).naturalHeight || img.height;
  const s = Math.max(r.w / iw, r.h / ih) * crop.zoom;
  const dw = iw * s, dh = ih * s, ox = dw - r.w, oy = dh - r.h;
  ctx.drawImage(img, r.x - ox / 2 + (crop.x * ox) / 2, r.y - oy / 2 + (crop.y * oy) / 2, dw, dh);
};

// How far one pixel of drag moves the crop, so the photo follows the finger.
export const panScale = (img: { w: number; h: number }, r: Rect, crop: Crop) => {
  const s = Math.max(r.w / img.w, r.h / img.h) * crop.zoom;
  const ox = img.w * s - r.w, oy = img.h * s - r.h;
  return { kx: ox > 0.5 ? 2 / ox : 0, ky: oy > 0.5 ? 2 / oy : 0 };
};

const drawTile = (ctx: CanvasRenderingContext2D, it: Item, r: Rect, u: number) => {
  const [a, b2, ink] = TILE_PALETTES[(it.palette || 0) % TILE_PALETTES.length];
  const g = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
  g.addColorStop(0, a); g.addColorStop(1, b2);
  ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
  // A soft halo and a few stars, so a word tile looks finished on its own.
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath(); ctx.arc(r.x + r.w * 0.78, r.y + r.h * 0.22, Math.min(r.w, r.h) * 0.32, 0, 7); ctx.fill();
  ctx.fillStyle = ink;
  for (const [fx, fy, fr] of [[0.16, 0.2, 0.05], [0.84, 0.78, 0.04], [0.22, 0.84, 0.03]]) {
    const x = r.x + r.w * fx, y = r.y + r.h * fy, rr = Math.min(r.w, r.h) * fr;
    ctx.beginPath(); ctx.moveTo(x, y - rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.quadraticCurveTo(x, y, x, y + rr); ctx.quadraticCurveTo(x, y, x - rr, y); ctx.quadraticCurveTo(x, y, x, y - rr); ctx.fill();
  }
  const text = it.text || "Dream";
  let size = Math.min(r.h * 0.3, r.w * 0.24);
  ctx.font = `italic 700 ${size}px ${DISPLAY}`;
  let lines = wrap(ctx, text, r.w * 0.84);
  while ((lines.length * size * 1.1 > r.h * 0.7 || lines.some((l) => ctx.measureText(l).width > r.w * 0.86)) && size > 12 * u) {
    size -= 2 * u; ctx.font = `italic 700 ${size}px ${DISPLAY}`; lines = wrap(ctx, text, r.w * 0.84);
  }
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  lines.forEach((l, k) => ctx.fillText(l, r.x + r.w / 2, r.y + r.h / 2 + (k - (lines.length - 1) / 2) * size * 1.1));
  ctx.textBaseline = "alphabetic";
};

const drawMoon = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, age: number, line: string) => {
  const p = (((age / 29.530588853) % 1) + 1) % 1, k = Math.cos(2 * Math.PI * p), rx = Math.abs(k) * r, waxing = p < 0.5;
  ctx.save(); ctx.translate(x - r, y - r);
  ctx.beginPath(); ctx.arc(r, r, r, 0, 7); ctx.fillStyle = "#2a2155"; ctx.fill();
  const outer = waxing ? 1 : 0, term = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  ctx.fillStyle = "#f3d28b";
  ctx.fill(new Path2D(`M${r} 0 A${r} ${r} 0 0 ${outer} ${r} ${2 * r} A${rx} ${r} 0 0 ${term} ${r} 0Z`));
  ctx.beginPath(); ctx.arc(r, r, r, 0, 7); ctx.lineWidth = r * 0.08; ctx.strokeStyle = line; ctx.stroke();
  ctx.restore();
};

const drawBg = (ctx: CanvasRenderingContext2D, b: Board, W: number, H: number, u: number) => {
  const bg = BGS[b.bg];
  if (bg.fill2) { const g = ctx.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, bg.fill); g.addColorStop(1, bg.fill2); ctx.fillStyle = g; }
  else ctx.fillStyle = bg.fill;
  ctx.fillRect(0, 0, W, H);
  if (bg.pattern === "stars") {
    const sr = rng(11);
    ctx.fillStyle = b.bg === "night" ? "rgba(243,210,139,0.7)" : "rgba(255,255,255,0.8)";
    for (let i = 0; i < 220; i++) { ctx.beginPath(); ctx.arc(sr() * W, sr() * H, (sr() * 2.2 + 0.5) * u, 0, 7); ctx.fill(); }
  } else if (bg.pattern === "dots") {
    ctx.fillStyle = "rgba(17,17,17,0.07)";
    const step = 38 * u;
    for (let x = step / 2; x < W; x += step) for (let y = step / 2; y < H; y += step) { ctx.beginPath(); ctx.arc(x, y, 2.2 * u, 0, 7); ctx.fill(); }
  } else if (bg.pattern === "glow") {
    const g = ctx.createRadialGradient(W * 0.85, H * 0.12, 0, W * 0.85, H * 0.12, W * 0.9);
    g.addColorStop(0, "rgba(255,226,122,0.55)"); g.addColorStop(1, "rgba(255,226,122,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  if (bg.pattern === "news") {
    // Faint columns of "print", like a page cut from a newspaper.
    const sr = rng(5), lh = 26 * u, col = 300 * u;
    ctx.fillStyle = "rgba(40,32,20,0.09)";
    for (let x = 30 * u; x < W; x += col + 30 * u)
      for (let y = 30 * u; y < H; y += lh) {
        let cx = x;
        while (cx < x + col) { const w = (20 + sr() * 70) * u; ctx.fillRect(cx, y, Math.min(w, x + col - cx), 9 * u); cx += w + 10 * u; }
      }
  }
};

export interface DrawOpts { size?: SizeKey; guides?: boolean; selected?: number; items?: Item[]; drag?: { from: number; to: number } | null }

// ---------- Handmade style (Journal) ----------
export const HAND = `"Caveat", "Bradley Hand", "Segoe Print", cursive`;
export const TYPE = `"Special Elite", "American Typewriter", "Courier New", monospace`;
let fontsReady: Promise<void> | null = null;
// The handwriting and typewriter fonts are served from this site, and loaded only for the vision board.
export const loadPaperFonts = () =>
  (fontsReady ||= (async () => {
    try {
      const faces = [new FontFace("Caveat", "url(/fonts/caveat.woff2)", { weight: "400 700" }), new FontFace("Special Elite", "url(/fonts/special-elite.woff2)")];
      await Promise.all(faces.map(async (f) => { await f.load(); document.fonts.add(f); }));
    } catch { /* fall back to system fonts */ }
  })());

const shadow = (ctx: CanvasRenderingContext2D, u: number, blur = 18, y = 6, a = 0.35) => { ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = blur * u; ctx.shadowOffsetY = y * u; };
const noShadow = (ctx: CanvasRenderingContext2D) => { ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; };

const star5 = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, tilt = 0) => {
  ctx.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + tilt + (k * Math.PI) / 5, rr = k % 2 ? r * 0.46 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  ctx.lineJoin = "round"; ctx.lineWidth = r * 0.16; ctx.strokeStyle = fill; ctx.stroke();
};

const tape = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, rot: number, u: number) => {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = "rgba(240,232,208,0.82)";
  ctx.beginPath(); ctx.moveTo(-w / 2, -17 * u);
  for (let k = 0; k <= 4; k++) ctx.lineTo(w / 2 + (k % 2 ? 5 : 0) * u, -17 * u + (34 * u * k) / 4);
  for (let k = 4; k >= 0; k--) ctx.lineTo(-w / 2 - (k % 2 ? 5 : 0) * u, -17 * u + (34 * u * k) / 4);
  ctx.closePath(); ctx.fill(); ctx.restore();
};

// A rectangle with ragged edges, like paper torn from a notebook.
const torn = (ctx: CanvasRenderingContext2D, r: Rect, u: number, seed: number) => {
  const sr = rng(seed), st = 16 * u, j = (d: number) => (sr() - 0.5) * d * u;
  ctx.beginPath(); ctx.moveTo(r.x, r.y);
  for (let x = r.x + st; x < r.x + r.w; x += st) ctx.lineTo(x, r.y + j(9));
  ctx.lineTo(r.x + r.w, r.y);
  for (let y = r.y + st; y < r.y + r.h; y += st) ctx.lineTo(r.x + r.w + j(5), y);
  ctx.lineTo(r.x + r.w, r.y + r.h);
  for (let x = r.x + r.w - st; x > r.x; x -= st) ctx.lineTo(x, r.y + r.h + j(11));
  ctx.lineTo(r.x, r.y + r.h);
  for (let y = r.y + r.h - st; y > r.y; y -= st) ctx.lineTo(r.x + j(5), y);
  ctx.closePath();
};

// Words that fit a box: shrink until they wrap onto at most maxLines lines that all fit.
const fitLines = (ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, maxW: number, maxH: number, size: number, lh: number, maxLines = 4, min = 14) => {
  let px = size, lines: string[] = [];
  for (;;) {
    ctx.font = font(px); lines = wrap(ctx, text, maxW);
    if ((lines.length <= maxLines && lines.length * px * lh <= maxH && lines.every((l) => ctx.measureText(l).width <= maxW)) || px <= min) break;
    px -= 2;
  }
  return { lines: lines.slice(0, maxLines), px };
};
const linesAt = (ctx: CanvasRenderingContext2D, lines: string[], x: number, cy: number, px: number, lh: number) =>
  lines.forEach((l, k) => ctx.fillText(l, x, cy + (k - (lines.length - 1) / 2) * px * lh));

// A word tile in the handmade styles: one of four kinds of paper, picked by the tile's colour.
const drawNote = (ctx: CanvasRenderingContext2D, text: string, r: Rect, kind: number, u: number) => {
  const m = Math.min(r.w, r.h);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  if (kind === 1) {
    const g = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
    g.addColorStop(0, "#7ea2c4"); g.addColorStop(0.55, "#b9cde0"); g.addColorStop(1, "#e3ecf3");
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
    for (const [fx, fy, fr] of [[0.14, 0.18, 0.07], [0.86, 0.16, 0.05], [0.8, 0.84, 0.07], [0.18, 0.82, 0.045], [0.5, 0.1, 0.035]])
      sparkle(ctx, r.x + r.w * fx, r.y + r.h * fy, m * fr, "rgba(255,255,255,0.9)", "rgba(0,0,0,0)");
    ctx.fillStyle = "#14263a";
    const t = fitLines(ctx, text, (px) => `italic 600 ${px}px ${DISPLAY}`, r.w * 0.8, r.h * 0.62, m * 0.24, 1.15);
    linesAt(ctx, t.lines, r.x + r.w / 2, r.y + r.h / 2, t.px, 1.15);
  } else if (kind === 2) {
    ctx.fillStyle = "#fbfaf6"; ctx.fillRect(r.x, r.y, r.w, r.h);
    const stub = Math.min(r.w * 0.16, 70 * u);
    ctx.setLineDash([6 * u, 6 * u]); ctx.strokeStyle = "#777"; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(r.x + stub, r.y + 10 * u); ctx.lineTo(r.x + stub, r.y + r.h - 10 * u); ctx.stroke(); ctx.setLineDash([]);
    ctx.save(); ctx.translate(r.x + stub / 2, r.y + r.h / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#333"; ctx.font = `${Math.min(stub * 0.5, r.h * 0.12)}px ${TYPE}`; ctx.fillText("2027", 0, 0); ctx.restore();
    ctx.fillStyle = "#1e1e1e";
    const t = fitLines(ctx, text, (px) => `${px}px ${TYPE}`, r.w - stub - 36 * u, r.h * 0.7, m * 0.18, 1.3);
    linesAt(ctx, t.lines, r.x + stub + (r.w - stub) / 2, r.y + r.h / 2, t.px, 1.3);
  } else {
    ctx.fillStyle = kind === 3 ? "#f1dc63" : "#fbf7ee"; ctx.fillRect(r.x, r.y, r.w, r.h);
    if (kind === 0) { ctx.strokeStyle = "rgba(90,120,170,0.18)"; ctx.lineWidth = 2 * u; for (let y = r.y + 46 * u; y < r.y + r.h; y += 46 * u) { ctx.beginPath(); ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); ctx.stroke(); } }
    ctx.fillStyle = "#151515";
    const t = fitLines(ctx, text, (px) => `700 ${px}px ${HAND}`, r.w * 0.84, r.h * 0.74, m * 0.3, 1.0);
    linesAt(ctx, t.lines, r.x + r.w / 2, r.y + r.h / 2, t.px, 1.0);
  }
  ctx.textBaseline = "alphabetic";
};

// A wobbly hand-drawn oval.
const ovalPath = (ctx: CanvasRenderingContext2D, o: { cx: number; cy: number; rx: number; ry: number }, seed: number) => {
  const sr = rng(seed), pts = 48, wob = Array.from({ length: 6 }, () => sr() * Math.PI * 2);
  ctx.beginPath();
  for (let k = 0; k <= pts; k++) {
    const a = (k / pts) * Math.PI * 2, f = 1 + 0.018 * Math.sin(a * 3 + wob[0]) + 0.012 * Math.sin(a * 5 + wob[1]);
    ctx.lineTo(o.cx + Math.cos(a) * o.rx * f, o.cy + Math.sin(a) * o.ry * f);
  }
  ctx.closePath();
};

const badge = (ctx: CanvasRenderingContext2D, b: Board, x: number, y: number, r: number, u: number, kind: "glyph" | "moon") => {
  ctx.save(); shadow(ctx, u, 10, 3, 0.3);
  if (kind === "glyph") {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#241b4a"; ctx.fill(); noShadow(ctx);
    ctx.lineWidth = 4 * u; ctx.strokeStyle = "#fffdf7"; ctx.stroke();
    ctx.fillStyle = "#f3d28b"; ctx.font = `${r * 1.15}px ${SYMBOLS}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    ctx.fillText(b.glyph + "\uFE0E", x, y + r * 0.06);
  } else {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#2a2155"; ctx.fill(); noShadow(ctx);
    const age = b.moon === "today" ? b.moonAge : b.moon === "full" ? 14.77 : b.moon === "half" ? 7.4 : 4.2;
    drawMoon(ctx, x, y, r, age, "#fffdf7");
  }
  ctx.restore(); ctx.textBaseline = "alphabetic";
};

// Aesthetic word tiles: typographic cards in quiet colours.
const drawTypeCard = (ctx: CanvasRenderingContext2D, text: string, r: Rect, kind: number, u: number, area: Rect = r) => {
  const looks: [string, string, (px: number) => string, boolean, number][] = [
    ["#f3eee6", "#151515", (px) => `500 ${px}px ${SANS}`, true, 1.02],
    ["#ecd9d2", "#4a3a35", (px) => `400 ${px}px ${DISPLAY}`, false, 1.2],
    ["#3d4a33", "#f3eee6", (px) => `italic 500 ${px}px ${DISPLAY}`, false, 1.15],
    ["#8e1b2c", "#f6efe4", (px) => `italic 500 ${px}px ${DISPLAY}`, false, 1.15],
  ];
  const [fill, ink, font, caps, lh] = looks[kind % 4];
  ctx.fillStyle = fill; ctx.fillRect(r.x, r.y, r.w, r.h);
  r = area;
  const t = fitLines(ctx, caps ? text.toUpperCase() : text, font, r.w * 0.8, r.h * 0.7, Math.min(r.w, r.h) * (caps ? 0.2 : 0.16), lh, 4, 14 * u);
  ctx.fillStyle = ink; ctx.textAlign = caps ? "left" : "center"; ctx.textBaseline = "middle";
  linesAt(ctx, t.lines, caps ? r.x + r.w * 0.1 : r.x + r.w / 2, r.y + r.h / 2, t.px, lh);
  ctx.textBaseline = "alphabetic";
};

const heartPath = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number) => {
  const h = w * 0.9;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h);
  ctx.bezierCurveTo(x - w * 0.1, y + h * 0.55, x - w * 0.02, y - h * 0.02, x + w * 0.27, y + h * 0.02);
  ctx.bezierCurveTo(x + w * 0.42, y + h * 0.04, x + w / 2, y + h * 0.16, x + w / 2, y + h * 0.22);
  ctx.bezierCurveTo(x + w / 2, y + h * 0.16, x + w * 0.58, y + h * 0.04, x + w * 0.73, y + h * 0.02);
  ctx.bezierCurveTo(x + w * 1.02, y - h * 0.02, x + w * 1.1, y + h * 0.55, x + w / 2, y + h);
  ctx.closePath();
};

const drawAesthetic = (ctx: CanvasRenderingContext2D, b: Board, L: Layout, items: Item[], pics: Map<string, Pic>, o: DrawOpts) => {
  const { W, H, u } = L, P = L.paper!;
  ctx.fillStyle = "#f3eee6"; ctx.fillRect(0, 0, W, H);
  for (const s of L.slots) {
    const it = items[s.i], r = s.photo;
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
    const pic = it.src ? pics.get(it.src) : undefined;
    if (it.kind === "tile") drawTypeCard(ctx, it.text || "Dream", r, it.palette || 0, u, s.text);
    else if (pic) drawCover(ctx, pic, r, it.crop);
    ctx.restore();
    if (o.selected === s.i || o.drag?.to === s.i) {
      ctx.strokeStyle = o.drag?.to === s.i ? "#6d3fd8" : "#ff6fb1"; ctx.lineWidth = 10 * u; ctx.setLineDash(o.drag?.to === s.i ? [18 * u, 12 * u] : []);
      ctx.strokeRect(r.x + 5 * u, r.y + 5 * u, r.w - 10 * u, r.h - 10 * u); ctx.setLineDash([]);
    }
  }
  // White words over photos: captions and the little affirmations.
  const overlay = (text: string, r: Rect) => {
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.55)"; ctx.shadowBlur = 12 * u; ctx.fillStyle = "#ffffff"; ctx.textAlign = "left";
    const t = fitLines(ctx, text, (px) => `700 ${px}px ${SANS}`, r.w, r.h * 1.6, 40 * u, 1.1, 2, 18 * u);
    t.lines.forEach((l, k) => ctx.fillText(l, r.x, r.y + r.h - (t.lines.length - 1 - k) * t.px * 1.1));
    ctx.restore();
  };
  for (const s of L.slots) if (s.cap && items[s.i].caption) overlay(items[s.i].caption, s.cap);
  for (const sc of P.scraps || []) overlay(sc.text, sc);

  // The title card
  const C = P.card!;
  ctx.save(); if (L.slots.length === 1) { ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 30 * u; }
  ctx.fillStyle = "#f6f1e8"; ctx.fillRect(C.x, C.y, C.w, C.h); ctx.restore();
  const g = ctx.createRadialGradient(C.x + C.w / 2, C.y + C.h / 2, 0, C.x + C.w / 2, C.y + C.h / 2, Math.max(C.w, C.h) * 0.7);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(160,130,100,0.16)");
  ctx.fillStyle = g; ctx.fillRect(C.x, C.y, C.w, C.h);
  ctx.fillStyle = "#8e1b2c"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const t = fitLines(ctx, b.title || "2027", (px) => `italic 500 ${px}px ${DISPLAY}`, Math.min(C.w, W * 0.6) * 0.84, C.h * 0.7, C.h * 0.42, 1.0, 2);
  linesAt(ctx, t.lines, C.x + C.w / 2, C.y + C.h / 2, t.px, 1.0);
  ctx.textBaseline = "alphabetic";
  if (b.glyph) badge(ctx, b, C.x + C.w - L.badgeR - 18 * u, C.y + L.badgeR + 18 * u, L.badgeR, u, "glyph");
  if (b.moon !== "none") badge(ctx, b, C.x + C.w - L.badgeR - 18 * u, C.y + C.h - L.badgeR - 18 * u, L.badgeR, u, "moon");

  // Word of the year on a red heart sticker
  if (b.word && P.word) {
    const w = P.word, hx = w.x + w.w / 2, hy = w.y + w.w * 0.45;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(w.rot); ctx.translate(-hx, -hy);
    const hg = ctx.createRadialGradient(hx - w.w * 0.15, hy - w.w * 0.2, w.w * 0.05, hx, hy, w.w * 0.6);
    hg.addColorStop(0, "#ef7a86"); hg.addColorStop(1, "#b3122e");
    ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 16 * u; ctx.shadowOffsetY = 5 * u;
    heartPath(ctx, w.x, w.y, w.w); ctx.fillStyle = hg; ctx.fill(); noShadow(ctx);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center";
    fitFont(ctx, "my word for 2027", w.w * 0.52, "500", w.w * 0.075, SANS, 10 * u); ctx.fillText("my word for 2027", hx, w.y + w.w * 0.36);
    fitFont(ctx, b.word, w.w * 0.56, "700", w.w * 0.15, SANS, 12 * u); ctx.fillText(b.word, hx, w.y + w.w * 0.52);
    ctx.restore();
  }

  // Mantra on a small cream label in red type
  if (b.mantra && P.mantra) {
    const m = P.mantra;
    const t = fitLines(ctx, b.mantra, (px) => `700 ${px}px ${SANS}`, m.w - 36 * u, 9999, 30 * u, 1.1, 5, 14 * u);
    const h = t.lines.length * t.px * 1.1 + 34 * u;
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.25)"; ctx.shadowBlur = 12 * u; ctx.shadowOffsetY = 4 * u;
    ctx.fillStyle = "#f7efe0"; ctx.fillRect(m.x, m.y, m.w, h); ctx.restore();
    ctx.fillStyle = "#b3122e"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    linesAt(ctx, t.lines, m.x + 18 * u, m.y + h / 2, t.px, 1.1); ctx.textBaseline = "alphabetic";
  }
  finish(ctx, b, L, items, o);
};

const drawPaper = (ctx: CanvasRenderingContext2D, b: Board, L: Layout, items: Item[], pics: Map<string, Pic>, o: DrawOpts) => {
  const { W, H, u } = L, P = L.paper!, bg = BGS[b.bg];
  const rand = rng(b.seed * 131 + 3);
  drawBg(ctx, b, W, H, u);

  // Captions are drawn after every photo, so a neighbouring photo never covers one.
  const later: (() => void)[] = [];
  for (const s of [...L.slots].sort((a, c) => a.z - c.z)) {
    const it = items[s.i];
    const cx = s.outer.x + s.outer.w / 2, cy = s.outer.y + s.outer.h / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(s.rot); ctx.translate(-cx, -cy);
    shadow(ctx, u, 14, 5, 0.32);
    ctx.fillStyle = s.border ? "#fffdf7" : "#d9d3c7"; ctx.fillRect(s.outer.x, s.outer.y, s.outer.w, s.outer.h);
    noShadow(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(s.photo.x, s.photo.y, s.photo.w, s.photo.h); ctx.clip();
    const pic = it.src ? pics.get(it.src) : undefined;
    if (it.kind === "tile") drawNote(ctx, it.text || "Dream", s.photo, (it.palette || 0) % 4, u);
    else if (pic) drawCover(ctx, pic, s.photo, it.crop);
    ctx.restore();
    if (s.tape) tape(ctx, cx + (rand() - 0.5) * s.outer.w * 0.3, s.outer.y + 4 * u, Math.min(170 * u, s.outer.w * 0.4), (rand() - 0.5) * 0.35, u);

    const cap = it.kind === "photo" && b.captions ? it.caption : "";
    if (cap && s.cap) later.push(() => {
      const c = s.cap!;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(s.rot); ctx.translate(-cx, -cy);
      {
        // Written straight on the page, with a little arrow pointing at the photo.
        const maxW = Math.max(c.w * 0.78, 230 * u);
        const t = fitLines(ctx, cap, (px) => `700 ${px}px ${HAND}`, maxW, c.h * 1.5, Math.min(c.h * 0.95, 52 * u), 0.92, 2, 24 * u);
        const tw = Math.max(...t.lines.map((l) => ctx.measureText(l).width)), left = (s.i + b.seed) % 3 !== 1;
        const tx = Math.max(L.pad * 0.35, Math.min(W - L.pad * 0.35 - tw - 50 * u, left ? c.x + 6 * u : c.x + c.w - tw - 60 * u));
        const ty = c.y + c.h * 0.72 + (s.capTop ? 0 : (t.lines.length - 1) * t.px * 0.92);
        ctx.fillStyle = bg.hand; ctx.textAlign = "left";
        t.lines.forEach((l, k) => ctx.fillText(l, tx, ty - (t.lines.length - 1 - k) * t.px * 0.92));
        const lastW = ctx.measureText(t.lines[t.lines.length - 1]).width;
        const ax = tx + lastW + 14 * u, ay = ty - t.px * 0.3, ey = s.capTop ? c.y + c.h + 14 * u : c.y - 14 * u;
        ctx.strokeStyle = bg.hand; ctx.lineWidth = 3.5 * u; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 34 * u, ay, ax + 30 * u, ey); ctx.stroke();
        const d = s.capTop ? -1 : 1;
        ctx.beginPath(); ctx.moveTo(ax + 18 * u, ey + d * 14 * u); ctx.lineTo(ax + 30 * u, ey); ctx.lineTo(ax + 42 * u, ey + d * 12 * u); ctx.stroke();
        ctx.lineCap = "butt";
      }
      ctx.restore();
    });
    if (o.selected === s.i || o.drag?.to === s.i) {
      ctx.strokeStyle = o.drag?.to === s.i ? "#6d3fd8" : "#ff6fb1"; ctx.lineWidth = 10 * u; ctx.setLineDash(o.drag?.to === s.i ? [18 * u, 12 * u] : []);
      ctx.strokeRect(s.outer.x + 5 * u, s.outer.y + 5 * u, s.outer.w - 10 * u, s.outer.h - 10 * u); ctx.setLineDash([]);
    }
    ctx.restore();
  }
  later.forEach((f) => f());

  for (const st of L.stickers) {
    star5(ctx, st.x, st.y, st.r, bg.accent, (st.x % 7) * 0.05);
  }

  for (const sc of P.scraps || []) {
    const r = { x: sc.x, y: sc.y, w: sc.w, h: sc.h }, mx = r.x + r.w / 2, my = r.y + r.h / 2;
    ctx.save(); ctx.translate(mx, my); ctx.rotate(sc.rot); ctx.translate(-mx, -my);
    shadow(ctx, u, 14, 4, 0.35); ctx.fillStyle = "#fbfaf6"; ctx.fillRect(r.x, r.y, r.w, r.h); noShadow(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); drawNote(ctx, sc.text, r, sc.kind, u); ctx.restore();
    if (sc.kind !== 2) tape(ctx, mx, r.y + 2 * u, Math.min(120 * u, r.w * 0.4), (sc.x % 5 - 2) * 0.06, u);
    ctx.restore();
  }

  // The centre piece: a hand-drawn oval with the title.
  const title = b.title || "2027";
  if (P.oval) {
    const ov = P.oval;
    ctx.save(); shadow(ctx, u, 14, 4, 0.3); ovalPath(ctx, ov, b.seed + 9); ctx.fillStyle = bg.accent; ctx.fill(); noShadow(ctx);
    ctx.fillStyle = bg.onAccent; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const t = fitLines(ctx, title.toUpperCase(), (px) => `700 ${px}px ${HAND}`, ov.rx * 1.45, ov.ry * 1.0, ov.ry * 0.62, 0.95, 2);
    const sub = Math.min(t.px * 0.62, ov.ry * 0.36), total = t.lines.length * t.px * 0.95 + sub;
    linesAt(ctx, t.lines, ov.cx, ov.cy - total / 2 + (t.lines.length * t.px * 0.95) / 2, t.px, 0.95);
    fitFont(ctx, "VISION BOARD", ov.rx * 1.3, "700", sub, HAND, 14 * u);
    ctx.fillText("VISION BOARD", ov.cx, ov.cy + total / 2 - sub / 2 + 4 * u);
    ctx.textBaseline = "alphabetic"; ctx.restore();
    if (b.sparkles) for (const [fx, fy, fr] of [[-0.62, -0.5, 0.11], [0.6, 0.52, 0.09], [0.7, -0.45, 0.07]]) star5(ctx, ov.cx + ov.rx * fx, ov.cy + ov.ry * fy, ov.ry * fr, bg.onAccent);
    if (b.glyph) badge(ctx, b, ov.cx + ov.rx * 0.9, ov.cy - ov.ry * 0.62, L.badgeR, u, "glyph");
    if (b.moon !== "none") badge(ctx, b, ov.cx - ov.rx * 0.9, ov.cy + ov.ry * 0.62, L.badgeR, u, "moon");
  }

  // Word of the year on a paper label
  if (b.word && P.word) {
    const w = P.word, h = w.w * 0.62;
    const r = { x: w.x, y: w.y, w: w.w, h };
    ctx.save(); ctx.translate(r.x + r.w / 2, r.y + h / 2); ctx.rotate(w.rot); ctx.translate(-(r.x + r.w / 2), -(r.y + h / 2));
    shadow(ctx, u, 16, 5, 0.35);
    {
      torn(ctx, r, u, b.seed + 41); ctx.fillStyle = "#f1dc63"; ctx.fill(); noShadow(ctx);
      ctx.fillStyle = "#151515"; ctx.textAlign = "left";
      fitFont(ctx, "my 2027 word:", r.w * 0.8, "700", h * 0.2, HAND, 14 * u); ctx.fillText("my 2027 word:", r.x + r.w * 0.1, r.y + h * 0.3);
      const t = fitLines(ctx, b.word, (px) => `700 ${px}px ${HAND}`, r.w * 0.82, h * 0.6, h * 0.42, 0.95, 2);
      ctx.textBaseline = "middle"; linesAt(ctx, t.lines.map((l) => l), r.x + r.w * 0.1 + 0, r.y + h * 0.64, t.px, 0.95); ctx.textBaseline = "alphabetic";
    }
    ctx.restore();
  }

  // Mantra: a handwritten card
  if (b.mantra && P.mantra) {
    const m = P.mantra, padX = 26 * u;
    const lh = 1.05;
    const t = fitLines(ctx, b.mantra, (px) => `600 ${px}px ${HAND}`, m.w - padX * 2, 9999, 50 * u, lh, 4, 16 * u);
    const h = t.lines.length * t.px * lh + 48 * u, r = { x: m.x, y: m.y - h, w: m.w, h };
    ctx.save(); ctx.translate(r.x + r.w / 2, r.y + h / 2); ctx.rotate(m.rot); ctx.translate(-(r.x + r.w / 2), -(r.y + h / 2));
    shadow(ctx, u, 16, 5, 0.35); ctx.fillStyle = "#fbfaf6"; ctx.fillRect(r.x, r.y, r.w, h); noShadow(ctx);
    tape(ctx, r.x + r.w / 2, r.y + 2 * u, 110 * u, 0.08, u);
    ctx.fillStyle = "#c0392b"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    linesAt(ctx, t.lines, r.x + padX, r.y + h / 2, t.px, lh);
    ctx.textBaseline = "alphabetic"; ctx.restore();
  }

  finish(ctx, b, L, items, o);
};

const finish = (ctx: CanvasRenderingContext2D, b: Board, L: Layout, items: Item[], o: DrawOpts) => {
  const { W, H, u } = L;
  const bg = BGS[b.bg];
  // Empty board
  if (!items.length) {
    const r = L.empty;
    ctx.setLineDash([20 * u, 14 * u]); rounded(ctx, r.x, r.y, r.w, r.h, 30 * u); ctx.lineWidth = 4 * u; ctx.strokeStyle = bg.soft; ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = bg.soft; ctx.textAlign = "center"; ctx.font = `italic 600 ${48 * u}px ${DISPLAY}`;
    ctx.fillText("Add photos to begin", W / 2, r.y + r.h / 2);
  }

  // Lock-screen guides (preview only, never in the download)
  if (o.guides && SIZES[o.size || b.size].guides) {
    ctx.fillStyle = "rgba(17,17,17,0.35)"; ctx.fillRect(0, 0, W, L.safeTop);
    ctx.fillStyle = "#fff"; ctx.textAlign = "center";
    ctx.font = `600 ${30 * u}px ${SANS}`; ctx.fillText("Friday 1 January", W / 2, L.safeTop * 0.3);
    ctx.font = `700 ${190 * u}px ${SANS}`; ctx.fillText("9:41", W / 2, L.safeTop * 0.86);
    ctx.setLineDash([16 * u, 12 * u]); ctx.lineWidth = 3 * u; ctx.strokeStyle = "#fff";
    ctx.beginPath(); ctx.moveTo(0, L.safeTop); ctx.lineTo(W, L.safeTop); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, H - L.safeBottom); ctx.lineTo(W, H - L.safeBottom); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(17,17,17,0.35)"; ctx.fillRect(0, H - L.safeBottom, W, L.safeBottom);
    rounded(ctx, W / 2 - 150 * u, H - L.safeBottom / 2 - 6 * u, 300 * u, 12 * u, 6 * u); ctx.fillStyle = "#fff"; ctx.fill();
  }
};

export const drawBoard = (ctx: CanvasRenderingContext2D, b: Board, pics: Map<string, Pic>, o: DrawOpts = {}) => {
  const items = o.items || b.items;
  const L = layout(b, o.size || b.size, items);
  const { W, H, u } = L;
  const bg = BGS[b.bg];
  const mag = b.style === "magazine";
  if (L.paper?.card) { drawAesthetic(ctx, b, L, items, pics, o); return L; }
  if (L.paper) { drawPaper(ctx, b, L, items, pics, o); return L; }

  drawBg(ctx, b, W, H, u);

  // Frames, lowest first
  const shown = [...L.slots].sort((a, c) => a.z - c.z);
  for (const s of shown) {
    const it = items[s.i];
    const cx = s.outer.x + s.outer.w / 2, cy = s.outer.y + s.outer.h / 2;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(s.rot); ctx.translate(-cx, -cy);
    const radius = b.style === "grid" ? 26 * u : b.style === "collage" ? 4 * u : 14 * u;
    if (b.style === "collage") {
      ctx.shadowColor = bg.shadow; ctx.shadowBlur = 30 * u; ctx.shadowOffsetY = 12 * u;
      ctx.fillStyle = bg.paper; rounded(ctx, s.outer.x, s.outer.y, s.outer.w, s.outer.h, radius); ctx.fill();
      ctx.shadowColor = "transparent";
    } else if (b.style === "grid") {
      ctx.fillStyle = bg.line; rounded(ctx, s.outer.x + 9 * u, s.outer.y + 9 * u, s.outer.w, s.outer.h, radius); ctx.fill();
    }
    ctx.save();
    rounded(ctx, s.photo.x, s.photo.y, s.photo.w, s.photo.h, b.style === "collage" ? 2 * u : radius); ctx.clip();
    const pic = it.src ? pics.get(it.src) : undefined;
    if (it.kind === "tile") drawTile(ctx, it, s.photo, u);
    else if (pic) drawCover(ctx, pic, s.photo, it.crop);
    else { ctx.fillStyle = "rgba(127,127,127,0.25)"; ctx.fillRect(s.photo.x, s.photo.y, s.photo.w, s.photo.h); }
    ctx.restore();
    if (b.style === "grid" || mag) { rounded(ctx, s.photo.x, s.photo.y, s.photo.w, s.photo.h, radius); ctx.lineWidth = 5 * u; ctx.strokeStyle = bg.line; ctx.stroke(); }

    // Captions
    const cap = it.kind === "photo" ? it.caption : "";
    if (cap && s.cap && b.captions) {
      const c = s.cap;
      if (b.style === "collage") {
        ctx.fillStyle = "#2a2440";
        fitFont(ctx, cap, c.w * 0.9, "italic 600", Math.min(c.h * 0.5, 40 * u), DISPLAY, 10 * u);
        ctx.textAlign = "center"; ctx.fillText(cap, c.x + c.w / 2, c.y + c.h * 0.62);
      } else if (b.style === "grid") {
        fitFont(ctx, cap, c.w - 36 * u, "800", 24 * u, SANS, 11 * u);
        const tw = Math.min(c.w, ctx.measureText(cap).width + 36 * u);
        rounded(ctx, c.x, c.y, tw, c.h, c.h / 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.lineWidth = 3 * u; ctx.strokeStyle = "#111"; ctx.stroke();
        ctx.fillStyle = "#111"; ctx.textAlign = "left"; ctx.fillText(cap, c.x + 18 * u, c.y + c.h * 0.68);
      } else {
        const g = ctx.createLinearGradient(0, c.y, 0, c.y + c.h);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.72)");
        ctx.save(); rounded(ctx, s.photo.x, s.photo.y, s.photo.w, s.photo.h, radius); ctx.clip();
        ctx.fillStyle = g; ctx.fillRect(c.x, c.y, c.w, c.h); ctx.restore();
        ctx.fillStyle = "#fff";
        fitFont(ctx, cap.toUpperCase(), c.w - 40 * u, "800", 30 * u, SANS, 11 * u);
        ctx.textAlign = "left"; ctx.fillText(cap.toUpperCase(), c.x + 20 * u, c.y + c.h - 18 * u);
      }
    }
    if (o.selected === s.i || o.drag?.to === s.i) {
      rounded(ctx, s.outer.x - 8 * u, s.outer.y - 8 * u, s.outer.w + 16 * u, s.outer.h + 16 * u, radius + 8 * u);
      ctx.lineWidth = 8 * u; ctx.strokeStyle = o.drag?.to === s.i ? "#6d3fd8" : "#ff6fb1"; ctx.setLineDash(o.drag?.to === s.i ? [18 * u, 12 * u] : []); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
  }

  const sparkColours = ["#ff6fb1", "#f3d28b", "#a78bfa"];
  for (const st of L.stickers) sparkle(ctx, st.x, st.y, st.r, sparkColours[st.c], bg.line);

  // Title and word of the year
  ctx.textAlign = "center";
  if (b.title) {
    ctx.fillStyle = bg.text;
    const t = mag ? b.title.toUpperCase() : b.title;
    fitFont(ctx, t, L.head.width, mag ? "800" : "700", L.head.size, DISPLAY, 30 * u);
    if (mag) ctx.letterSpacing = `${-2 * u}px`;
    ctx.fillText(t, W / 2, L.head.y);
    ctx.letterSpacing = "0px";
  }
  if (b.word) {
    const label = `WORD OF THE YEAR · ${b.word.toUpperCase()}`;
    ctx.letterSpacing = `${5 * u}px`;
    fitFont(ctx, label, L.head.width, "800", 30 * u, SANS, 12 * u);
    const tw = ctx.measureText(label).width + 44 * u, th = 52 * u;
    rounded(ctx, W / 2 - tw / 2, L.head.wordY - th * 0.68, tw, th, th / 2); ctx.fillStyle = bg.accent; ctx.fill();
    ctx.fillStyle = bg.onAccent; ctx.fillText(label, W / 2, L.head.wordY);
    ctx.letterSpacing = "0px";
  }
  // Sign symbol and moon, either side of the title
  const by = L.badgeY;
  if (b.glyph) {
    const x = W - L.pad - L.badgeR;
    ctx.beginPath(); ctx.arc(x, by, L.badgeR, 0, 7); ctx.fillStyle = "#241b4a"; ctx.fill(); ctx.lineWidth = 4 * u; ctx.strokeStyle = bg.line; ctx.stroke();
    ctx.fillStyle = "#f3d28b"; ctx.font = `${L.badgeR * 1.15}px ${SYMBOLS}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    ctx.fillText(b.glyph + "\uFE0E", x, by + L.badgeR * 0.06); ctx.textBaseline = "alphabetic";
  }
  if (b.moon !== "none") {
    const age = b.moon === "today" ? b.moonAge : b.moon === "full" ? 14.77 : b.moon === "half" ? 7.4 : 4.2;
    drawMoon(ctx, L.pad + L.badgeR, by, L.badgeR, age, bg.line);
  }

  // Mantra
  if (b.mantra) {
    ctx.fillStyle = bg.text; ctx.font = `italic 600 ${L.mantraSize}px ${DISPLAY}`; ctx.textAlign = "center";
    const lines = wrap(ctx, `“${b.mantra}”`, W - L.pad * 2.4).slice(0, 2);
    lines.forEach((l, k) => ctx.fillText(l, W / 2, L.mantraY + k * L.mantraSize * 1.2));
  }

  finish(ctx, b, L, items, o);
  return L;
};

export const exportBoard = async (b: Board, pics: Map<string, Pic>, size: SizeKey, format: "png" | "jpg") => {
  await loadPaperFonts();
  const S = SIZES[size];
  const cv = document.createElement("canvas");
  cv.width = S.w; cv.height = S.h;
  drawBoard(cv.getContext("2d")!, b, pics, { size });
  const blob = await new Promise<Blob>((r, j) => cv.toBlob((x) => (x ? r(x) : j(new Error("no image"))), format === "jpg" ? "image/jpeg" : "image/png", 0.92));
  cv.width = cv.height = 0; // free the memory straight away (matters on iPhone)
  return blob;
};
