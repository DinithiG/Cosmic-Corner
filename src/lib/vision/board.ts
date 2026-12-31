// The vision board: data, automatic layout and drawing. The same code draws the preview and every export
// size, so the download always matches what was on screen.
import { SIZES, BGS, TILE_PALETTES, type SizeKey, type StyleKey, type BgKey, type MoonKey } from "../../data/vision";
import { DISPLAY, SANS, SITE, logo, sparkle, rounded, wrap, fitFont } from "../share";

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

export const MAX_ITEMS = 12;
export const newCrop = (): Crop => ({ x: 0, y: 0, zoom: 1 });

export const blankBoard = (): Board => ({
  v: 1, items: [], style: "collage", bg: "night", size: "wallpaper", seed: 1,
  title: "My 2027", word: "", mantra: "", glyph: "", moon: "none", moonAge: 0,
  sparkles: true, captions: true, format: "png",
});

// Anything read back from storage is checked, so a damaged save can never break the page.
export const cleanBoard = (raw: unknown): Board => {
  const b = blankBoard();
  if (!raw || typeof raw !== "object") return b;
  const r = raw as Record<string, any>;
  const str = (v: unknown, max: number, d = "") => (typeof v === "string" ? v.slice(0, max) : d);
  const pick = <T extends string>(v: unknown, ok: readonly T[], d: T) => (ok.includes(v as T) ? (v as T) : d);
  b.style = pick(r.style, ["grid", "collage", "mood", "magazine"], b.style);
  b.bg = pick(r.bg, ["night", "cream", "gold", "blush", "lilac"], b.bg);
  b.size = pick(r.size, ["wallpaper", "story", "post", "square", "desktop"], b.size);
  b.moon = pick(r.moon, ["none", "today", "crescent", "half", "full"], b.moon);
  b.format = pick(r.format, ["png", "jpg"], b.format);
  b.seed = Number.isFinite(r.seed) ? r.seed : 1;
  b.moonAge = Number.isFinite(r.moonAge) ? r.moonAge : 0;
  b.title = str(r.title, 40, b.title);
  b.word = str(r.word, 24);
  b.mantra = str(r.mantra, 90);
  b.glyph = str(r.glyph, 3);
  b.sparkles = r.sparkles !== false;
  b.captions = r.captions !== false;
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

export const layout = (b: Board, sizeKey: SizeKey = b.size, items = b.items): Layout => {
  const S = SIZES[sizeKey];
  const W = S.w, H = S.h, u = Math.min(W, H) / 1080, landscape = W / H > 1.2;
  const rand = rng(b.seed * 7919 + items.length);
  const pad = (landscape ? 80 : 56) * u;
  const safeTop = H * S.safeTop, safeBottom = H * S.safeBottom;
  const top = safeTop + pad, bottom = H - safeBottom - pad;
  const mag = b.style === "magazine";

  const titleSize = b.title ? (mag ? 150 : b.style === "mood" ? 96 : 110) * u : 0;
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
    } else if (b.style === "mood") {
      const g = 52 * u;
      cells(items, idx, inset(region, 24 * u), g, 0.9, rand, true).forEach((c, j) => {
        const k = j % 3 === 1 ? 0.8 : 0.94;
        const w = c.w * k, h = (c.h - (caps ? capH + 8 * u : 0)) * k;
        const x = c.x + (c.w - w) * (n > 1 ? (j % 2 ? 0.15 : 0.85) : 0.5);
        const y = c.y + (c.h - (caps ? capH + 8 * u : 0) - h) / 2;
        const photo = { x, y, w, h };
        slots.push({ i: j, outer: photo, photo, cap: caps && items[j].caption ? { x, y: y + h + 8 * u, w: Math.max(w, c.x + c.w - x), h: capH } : null, rot: 0, z: j });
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

export interface DrawOpts { size?: SizeKey; guides?: boolean; selected?: number; items?: Item[]; drag?: { from: number; to: number } | null }

export const drawBoard = (ctx: CanvasRenderingContext2D, b: Board, pics: Map<string, Pic>, o: DrawOpts = {}) => {
  const items = o.items || b.items;
  const L = layout(b, o.size || b.size, items);
  const { W, H, u } = L;
  const bg = BGS[b.bg];
  const mag = b.style === "magazine", mood = b.style === "mood";

  // Background
  if (bg.fill2) { const g = ctx.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, bg.fill); g.addColorStop(1, bg.fill2); ctx.fillStyle = g; }
  else ctx.fillStyle = bg.fill;
  ctx.fillRect(0, 0, W, H);
  if (bg.pattern === "stars") {
    const sr = rng(11);
    ctx.fillStyle = b.bg === "night" ? "rgba(243,210,139,0.7)" : "rgba(255,255,255,0.8)";
    for (let i = 0; i < 220; i++) { ctx.beginPath(); ctx.arc(sr() * W, sr() * H, (sr() * 2.2 + 0.5) * u, 0, 7); ctx.fill(); }
  } else if (bg.pattern === "dots" && !mood) {
    ctx.fillStyle = "rgba(17,17,17,0.07)";
    const step = 38 * u;
    for (let x = step / 2; x < W; x += step) for (let y = step / 2; y < H; y += step) { ctx.beginPath(); ctx.arc(x, y, 2.2 * u, 0, 7); ctx.fill(); }
  } else if (bg.pattern === "glow") {
    const g = ctx.createRadialGradient(W * 0.85, H * 0.12, 0, W * 0.85, H * 0.12, W * 0.9);
    g.addColorStop(0, "rgba(255,226,122,0.55)"); g.addColorStop(1, "rgba(255,226,122,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // Frames, lowest first
  const shown = [...L.slots].sort((a, c) => a.z - c.z);
  for (const s of shown) {
    const it = items[s.i];
    const cx = s.outer.x + s.outer.w / 2, cy = s.outer.y + s.outer.h / 2;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(s.rot); ctx.translate(-cx, -cy);
    const radius = b.style === "grid" ? 26 * u : mood ? 8 * u : b.style === "collage" ? 4 * u : 14 * u;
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
    if (mood) { rounded(ctx, s.photo.x, s.photo.y, s.photo.w, s.photo.h, radius); ctx.lineWidth = 2 * u; ctx.strokeStyle = bg.soft; ctx.stroke(); }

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
      } else if (mood) {
        ctx.fillStyle = bg.soft; ctx.letterSpacing = `${3 * u}px`;
        // Narrow photos: wrap onto two lines rather than shrinking the text to nothing.
        const up = cap.toUpperCase();
        ctx.font = `700 ${20 * u}px ${SANS}`;
        let lines = ctx.measureText(up).width > c.w ? wrap(ctx, up, c.w) : [up];
        if (lines.length > 2) { lines = [lines[0], lines.slice(1).join(" ")]; }
        if (lines.length === 1) fitFont(ctx, up, c.w, "700", 22 * u, SANS, 12 * u);
        else fitFont(ctx, lines.reduce((a, l) => (l.length > a.length ? l : a), ""), c.w, "700", 20 * u, SANS, 12 * u);
        ctx.textAlign = "left";
        lines.forEach((l, k) => ctx.fillText(l, c.x, c.y + c.h * 0.7 + k * 26 * u));
        ctx.letterSpacing = "0px";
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
    fitFont(ctx, t, L.head.width, mood ? "italic 600" : mag ? "800" : "700", L.head.size, DISPLAY, 30 * u);
    if (mag) ctx.letterSpacing = `${-2 * u}px`;
    ctx.fillText(t, W / 2, L.head.y);
    ctx.letterSpacing = "0px";
  }
  if (b.word) {
    const label = `WORD OF THE YEAR · ${b.word.toUpperCase()}`;
    ctx.letterSpacing = `${5 * u}px`;
    fitFont(ctx, label, L.head.width, "800", 30 * u, SANS, 12 * u);
    const tw = ctx.measureText(label).width + 44 * u, th = 52 * u;
    if (mood) { ctx.fillStyle = bg.soft; ctx.fillText(label, W / 2, L.head.wordY); }
    else {
      rounded(ctx, W / 2 - tw / 2, L.head.wordY - th * 0.68, tw, th, th / 2); ctx.fillStyle = bg.accent; ctx.fill();
      ctx.fillStyle = b.bg === "night" ? "#15102e" : "#ffffff"; ctx.fillText(label, W / 2, L.head.wordY);
    }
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

  // Branding: small, bottom right, always inside the safe area.
  const bx = W - L.pad, byy = H - L.safeBottom - L.pad * 0.55;
  ctx.textAlign = "right";
  ctx.font = `600 ${17 * u}px ${SANS}`; ctx.fillStyle = bg.soft;
  ctx.fillText(SITE, bx, byy);
  ctx.font = `700 ${26 * u}px ${DISPLAY}`; ctx.fillStyle = bg.text;
  ctx.fillText("Cosmic Corner", bx, byy - 24 * u);
  const nameW = Math.max(ctx.measureText("Cosmic Corner").width, (ctx.font = `600 ${17 * u}px ${SANS}`, ctx.measureText(SITE).width));
  logo(ctx, bx - nameW - 46 * u, byy - 46 * u, 40 * u, bg.line);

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
  return L;
};

export const exportBoard = async (b: Board, pics: Map<string, Pic>, size: SizeKey, format: "png" | "jpg") => {
  const S = SIZES[size];
  const cv = document.createElement("canvas");
  cv.width = S.w; cv.height = S.h;
  drawBoard(cv.getContext("2d")!, b, pics, { size });
  const blob = await new Promise<Blob>((r, j) => cv.toBlob((x) => (x ? r(x) : j(new Error("no image"))), format === "jpg" ? "image/jpeg" : "image/png", 0.92));
  cv.width = cv.height = 0; // free the memory straight away (matters on iPhone)
  return blob;
};
