// Instagram-size story cards (1080x1920) and square cards (1080x1080), drawn in the browser with <canvas>.
// Nothing is uploaded: the finished PNG is downloaded or handed to the phone's share sheet.
import { DISPLAY, SANS, SITE, loadImg, rounded, wrap, drawText, fitFont, logo, sparkle, loadFonts } from "./share";

export type ThemeKey = "blush" | "midnight" | "sunshine";
export type Format = "story" | "square";

interface Theme {
  label: string; swatch: string;
  bg: string; glowA: string; glowB: string; dots: string; stars: boolean;
  card: string; line: string; shadow: string; text: string; soft: string; accent: string;
  tab: string; tabText: string; chip: string; chipDone: string; heroFill: string; heroInk: string; starOn: string;
  foot: string; footSoft: string; sparkles: [string, string, string];
}

export const THEMES: Record<ThemeKey, Theme> = {
  blush: {
    label: "Blush", swatch: "#ffd3e8",
    bg: "#fdf1f7", glowA: "rgba(226,216,255,0.9)", glowB: "rgba(255,226,122,0.55)", dots: "rgba(17,17,17,0.07)", stars: false,
    card: "#ffffff", line: "#111111", shadow: "#111111", text: "#111111", soft: "#5a5570", accent: "#d0287a",
    tab: "#ffe27a", tabText: "#111111", chip: "#fdf1f7", chipDone: "#ffd3e8", heroFill: "#241b4a", heroInk: "#f3d28b", starOn: "#ff6fb1",
    foot: "#111111", footSoft: "#5a5570", sparkles: ["#ff6fb1", "#ffd970", "#a78bfa"],
  },
  midnight: {
    label: "Midnight", swatch: "#241b4a",
    bg: "#15102e", glowA: "rgba(109,63,216,0.6)", glowB: "rgba(255,111,177,0.3)", dots: "rgba(243,210,139,0.55)", stars: true,
    card: "#241b4a", line: "#f3d28b", shadow: "#ff6fb1", text: "#fdf1f7", soft: "#cfc6ef", accent: "#f3d28b",
    tab: "#ff6fb1", tabText: "#111111", chip: "#3a2c75", chipDone: "#6d3fd8", heroFill: "#15102e", heroInk: "#f3d28b", starOn: "#f3d28b",
    foot: "#fdf1f7", footSoft: "#cfc6ef", sparkles: ["#f3d28b", "#ff6fb1", "#a78bfa"],
  },
  sunshine: {
    label: "Sunshine", swatch: "#ffe27a",
    bg: "#ffe27a", glowA: "rgba(255,111,177,0.35)", glowB: "rgba(255,255,255,0.65)", dots: "rgba(17,17,17,0.09)", stars: false,
    card: "#ffffff", line: "#111111", shadow: "#111111", text: "#111111", soft: "#5a5570", accent: "#6d3fd8",
    tab: "#c9f2dc", tabText: "#111111", chip: "#fff6d6", chipDone: "#c9f2dc", heroFill: "#6d3fd8", heroInk: "#ffe27a", starOn: "#ff6fb1",
    foot: "#111111", footSoft: "#3a3550", sparkles: ["#ff6fb1", "#ffffff", "#6d3fd8"],
  },
};
export const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];

export type Block =
  | { t: "name"; text: string }
  | { t: "hero"; glyphs?: string[]; image?: string; caption?: string }
  | { t: "title"; text: string; oneLine?: boolean }
  | { t: "word"; label: string; text: string }
  | { t: "text"; text: string }
  | { t: "stars"; items: { label: string; n: number }[] }
  | { t: "facts"; items: { label: string; value: string; swatch?: string }[] }
  | { t: "quote"; label: string; text: string }
  | { t: "score"; pct: number; label: string }
  | { t: "progress"; done: number; total: number }
  | { t: "bingo"; goals: string[]; done: boolean[]; n: number };

export interface Story { kicker: string; blocks: Block[]; filename: string; alt: string }

const W = 1080;
const SYMBOLS = `"Apple Symbols", "Segoe UI Symbol", "Noto Sans Symbols 2", "Noto Sans Symbols", "DejaVu Sans", ${DISPLAY}`;
const vs = (g: string) => g + "\uFE0E";

// A five-point star path, filled or outlined.
const star = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
};

const tick = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, colour: string) => {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.45, y);
  ctx.lineTo(x - s * 0.12, y + s * 0.32);
  ctx.lineTo(x + s * 0.5, y - s * 0.38);
  ctx.lineWidth = s * 0.16; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = colour; ctx.stroke();
  ctx.restore();
};

// Background, card, tab and footer. Returns the space inside the card for the content.
const frame = (ctx: CanvasRenderingContext2D, H: number, th: Theme, kicker: string) => {
  const tall = H > 1400;
  ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createLinearGradient(0, 0, W, H);
  glow.addColorStop(0, th.glowA); glow.addColorStop(0.5, th.bg + "00"); glow.addColorStop(1, th.glowB);
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = th.dots;
  if (th.stars) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 160; i++) { ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, rnd() * 2.4 + 0.6, 0, 7); ctx.fill(); }
  } else {
    for (let x = 20; x < W; x += 36) for (let y = 20; y < H; y += 36) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
  }

  const cx = 60, cy = tall ? 170 : 100, cw = W - 120, ch = H - cy - (tall ? 250 : 170), tab = 96;
  ctx.fillStyle = th.shadow; rounded(ctx, cx + 16, cy + 16, cw, ch, 48); ctx.fill();
  ctx.fillStyle = th.card; rounded(ctx, cx, cy, cw, ch, 48); ctx.fill();
  ctx.save(); rounded(ctx, cx, cy, cw, ch, 48); ctx.clip();
  ctx.fillStyle = th.tab; ctx.fillRect(cx, cy, cw, tab);
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = th.line;
  rounded(ctx, cx, cy, cw, ch, 48); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy + tab); ctx.lineTo(cx + cw, cy + tab); ctx.stroke();
  ctx.fillStyle = th.tabText; ctx.textAlign = "center"; ctx.letterSpacing = "6px";
  fitFont(ctx, kicker.toUpperCase(), cw - 100, "800", 30, SANS, 18);
  ctx.fillText(kicker.toUpperCase(), W / 2, cy + 60);
  ctx.letterSpacing = "0px";

  sparkle(ctx, 120, cy - 70, 30, th.sparkles[0], th.line);
  sparkle(ctx, W - 120, cy - 80, 22, th.sparkles[1], th.line);
  sparkle(ctx, W - 64, cy + ch + 40, 18, th.sparkles[2], th.line);

  // Branding: logo, name and address, centred under the card.
  const fy = cy + ch + (tall ? 130 : 95);
  ctx.font = `700 42px ${DISPLAY}`;
  const nameW = ctx.measureText("Cosmic Corner").width;
  ctx.font = `600 26px ${SANS}`;
  const siteW = ctx.measureText(SITE).width;
  const textW = Math.max(nameW, siteW), size = 64, total = size + 20 + textW, x0 = (W - total) / 2;
  logo(ctx, x0, fy - 52, size, th.line);
  ctx.textAlign = "left";
  ctx.fillStyle = th.foot; ctx.font = `700 42px ${DISPLAY}`; ctx.fillText("Cosmic Corner", x0 + size + 20, fy - 8);
  ctx.fillStyle = th.footSoft; ctx.font = `600 26px ${SANS}`; ctx.fillText(SITE, x0 + size + 20, fy + 26);

  return { x: cx, y: cy + tab, w: cw, h: ch - tab };
};

const IN = 840; // content width inside the card
const LEFT = (W - IN) / 2;

const drawBlocks = async (ctx: CanvasRenderingContext2D, blocks: Block[], th: Theme) => {
  let y = 0;
  const gap = 34;
  for (const b of blocks) {
    if (y > 0) y += gap;
    ctx.textAlign = "center";
    switch (b.t) {
      case "name": {
        ctx.fillStyle = th.accent; ctx.letterSpacing = "5px";
        fitFont(ctx, b.text.toUpperCase(), IN, "800", 32, SANS, 18);
        ctx.fillText(b.text.toUpperCase(), W / 2, y + 30);
        ctx.letterSpacing = "0px";
        y += 34;
        break;
      }
      case "hero": {
        if (b.image) {
          const img = await loadImg(b.image).catch(() => null);
          const h = 400, w = h * 0.58, x = (W - w) / 2;
          if (img) {
            ctx.fillStyle = th.shadow; rounded(ctx, x + 10, y + 10, w, h, 16); ctx.fill();
            ctx.save(); rounded(ctx, x, y, w, h, 16); ctx.clip(); ctx.drawImage(img, x, y, w, h); ctx.restore();
            rounded(ctx, x, y, w, h, 16); ctx.lineWidth = 5; ctx.strokeStyle = th.line; ctx.stroke();
            y += h + 14;
          }
          if (b.caption) { ctx.fillStyle = th.soft; ctx.font = `800 26px ${SANS}`; ctx.fillText(b.caption.toUpperCase(), W / 2, y + 30); y += 40; }
        } else {
          const g = b.glyphs || [];
          y += 6;
          const r = g.length > 1 ? 100 : 92, step = g.length > 1 ? 170 : 0;
          g.forEach((gl, i) => {
            const x = W / 2 + (i - (g.length - 1) / 2) * step;
            ctx.beginPath(); ctx.arc(x + 9, y + r + 9, r, 0, 7); ctx.fillStyle = th.starOn; ctx.fill();
            ctx.beginPath(); ctx.arc(x, y + r, r, 0, 7); ctx.fillStyle = th.heroFill; ctx.fill();
            ctx.lineWidth = 6; ctx.strokeStyle = th.line; ctx.stroke();
            ctx.fillStyle = th.heroInk; ctx.font = `${Math.round(r * 1.15)}px ${SYMBOLS}`; ctx.textBaseline = "middle";
            ctx.fillText(vs(gl), x, y + r + 6);
            ctx.textBaseline = "alphabetic";
          });
          if (g.length > 1) {
            ctx.beginPath(); ctx.arc(W / 2, y + r, 34, 0, 7); ctx.fillStyle = th.tab; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = th.line; ctx.stroke();
            ctx.fillStyle = th.tabText; ctx.font = `800 44px ${SANS}`; ctx.fillText("+", W / 2, y + r + 15);
          }
          y += r * 2 + 10;
        }
        break;
      }
      case "title": {
        ctx.fillStyle = th.text;
        if (b.oneLine) {
          fitFont(ctx, b.text, IN, "700", 96, DISPLAY, 50);
          ctx.fillText(b.text, W / 2, y + 80);
          y += 100;
          break;
        }
        let size = 104;
        ctx.font = `700 ${size}px ${DISPLAY}`;
        while (wrap(ctx, b.text, IN).length > 2 && size > 56) { size -= 6; ctx.font = `700 ${size}px ${DISPLAY}`; }
        y = drawText(ctx, b.text, W / 2, y + size * 0.85, IN, size * 1.05, 2) - size * 1.05 + size * 0.28;
        break;
      }
      case "word": {
        ctx.fillStyle = th.soft; ctx.font = `800 26px ${SANS}`; ctx.letterSpacing = "5px";
        ctx.fillText(b.label.toUpperCase(), W / 2, y + 26); ctx.letterSpacing = "0px";
        ctx.fillStyle = th.accent;
        fitFont(ctx, b.text, IN, "italic 700", 128, DISPLAY, 60);
        ctx.fillText(b.text, W / 2, y + 26 + 122);
        y += 26 + 140;
        break;
      }
      case "text": {
        ctx.fillStyle = th.text; ctx.font = `500 40px ${SANS}`;
        y = drawText(ctx, b.text, W / 2, y + 40, IN, 54, 4) - 54 + 14;
        break;
      }
      case "stars": {
        // One row of up to four boxes.
        const per = Math.min(4, b.items.length), g = 16, colW = (IN - g * (per - 1)) / per, boxH = 104;
        b.items.forEach((it, i) => {
          const x = LEFT + (i % per) * (colW + g), yy = y + Math.floor(i / per) * (boxH + g);
          rounded(ctx, x, yy, colW, boxH, 22); ctx.fillStyle = th.chip; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
          ctx.fillStyle = th.soft; ctx.letterSpacing = "3px";
          fitFont(ctx, it.label.toUpperCase(), colW - 20, "800", 21, SANS, 14);
          ctx.fillText(it.label.toUpperCase(), x + colW / 2, yy + 40); ctx.letterSpacing = "0px";
          const sr = Math.min(17, (colW - 24) / 11), step = sr * 2.15;
          for (let s = 0; s < 5; s++) {
            star(ctx, x + colW / 2 + (s - 2) * step, yy + 72, sr);
            ctx.fillStyle = s < it.n ? th.starOn : "rgba(0,0,0,0)"; ctx.fill();
            ctx.lineWidth = 2.5; ctx.strokeStyle = th.line; ctx.stroke();
          }
        });
        y += Math.ceil(b.items.length / per) * (boxH + g) - g;
        break;
      }
      case "facts": {
        const colW = (IN - 24) / 2;
        for (let i = 0; i < b.items.length; i += 2) {
          const row = b.items.slice(i, i + 2);
          const full = row.length === 1;
          // Measure first so both boxes in a row share a height.
          ctx.font = `700 36px ${SANS}`;
          const lines = row.map((it) => wrap(ctx, it.value, (full ? IN : colW) - 48 - (it.swatch ? 52 : 0)).slice(0, 2));
          const boxH = 70 + Math.max(...lines.map((l) => l.length)) * 44;
          row.forEach((it, j) => {
            const w = full ? IN : colW, x = LEFT + j * (colW + 24);
            rounded(ctx, x, y, w, boxH, 24); ctx.fillStyle = th.chip; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
            ctx.fillStyle = th.soft; ctx.letterSpacing = "4px";
            fitFont(ctx, it.label.toUpperCase(), w - 36, "800", 22, SANS, 14);
            ctx.fillText(it.label.toUpperCase(), x + w / 2, y + 40); ctx.letterSpacing = "0px";
            ctx.fillStyle = th.text; ctx.font = `700 36px ${SANS}`;
            const sw = it.swatch ? 52 : 0;
            lines[j].forEach((l, k) => {
              const lw = ctx.measureText(l).width;
              const tx = x + w / 2 + sw / 2;
              ctx.fillText(l, tx, y + 88 + k * 44);
              if (sw && k === 0) {
                ctx.beginPath(); ctx.arc(tx - lw / 2 - 30, y + 76, 17, 0, 7); ctx.fillStyle = it.swatch!; ctx.fill();
                ctx.lineWidth = 3; ctx.strokeStyle = th.line; ctx.stroke(); ctx.fillStyle = th.text;
              }
            });
          });
          y += boxH + 20;
        }
        y -= 20;
        break;
      }
      case "quote": {
        ctx.font = `italic 600 48px ${DISPLAY}`;
        const lines = wrap(ctx, `“${b.text}”`, IN - 90).slice(0, 3);
        const boxH = 84 + lines.length * 60;
        rounded(ctx, LEFT, y, IN, boxH, 30); ctx.fillStyle = th.tab; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
        ctx.fillStyle = th.tabText; ctx.font = `800 22px ${SANS}`; ctx.letterSpacing = "4px";
        ctx.fillText(b.label.toUpperCase(), W / 2, y + 42); ctx.letterSpacing = "0px";
        ctx.font = `italic 600 48px ${DISPLAY}`;
        lines.forEach((l, k) => ctx.fillText(l, W / 2, y + 100 + k * 60));
        y += boxH;
        break;
      }
      case "score": {
        ctx.fillStyle = th.accent; ctx.font = `800 150px ${SANS}`;
        ctx.fillText(`${b.pct}%`, W / 2, y + 130);
        ctx.fillStyle = th.text; ctx.font = `700 40px ${SANS}`;
        ctx.fillText(b.label, W / 2, y + 190);
        y += 200;
        break;
      }
      case "progress": {
        const pct = b.total ? Math.round((b.done / b.total) * 100) : 0;
        ctx.fillStyle = th.text; ctx.font = `800 34px ${SANS}`;
        ctx.fillText(`${b.done} of ${b.total} done · ${pct}%`, W / 2, y + 34);
        rounded(ctx, LEFT, y + 56, IN, 32, 16); ctx.fillStyle = th.chip; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
        if (pct) { rounded(ctx, LEFT, y + 56, Math.max(32, (IN * pct) / 100), 32, 16); ctx.fillStyle = th.starOn; ctx.fill(); ctx.stroke(); }
        y += 88;
        break;
      }
      case "bingo": {
        const g = 16, cell = (IN - g * (b.n - 1)) / b.n;
        const fs = b.n === 3 ? 38 : 30;
        for (let i = 0; i < b.n * b.n; i++) {
          const x = LEFT + (i % b.n) * (cell + g), yy = y + Math.floor(i / b.n) * (cell + g);
          const goal = b.goals[i] || "", done = !!b.done[i];
          rounded(ctx, x, yy, cell, cell, 22); ctx.fillStyle = done ? th.chipDone : th.chip; ctx.fill();
          ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
          ctx.fillStyle = goal ? th.text : th.soft;
          ctx.font = `${goal ? "700" : "italic 600"} ${fs}px ${goal ? SANS : DISPLAY}`;
          let lines = wrap(ctx, goal || "Free space ✦", cell - 30);
          let size = fs;
          while (lines.length > 4 && size > 18) { size -= 2; ctx.font = `700 ${size}px ${SANS}`; lines = wrap(ctx, goal, cell - 30); }
          lines = lines.slice(0, 4);
          const l2 = size * 1.2, top = yy + cell / 2 - ((lines.length - 1) * l2) / 2 + size * 0.35;
          lines.forEach((l, k) => ctx.fillText(l, x + cell / 2, top + k * l2));
          if (done) {
            const r = cell * 0.13, sx = x + cell - r * 0.55, sy = yy + r * 0.55;
            ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fillStyle = th.starOn; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = th.line; ctx.stroke();
            tick(ctx, sx, sy, r * 1.1, "#111111");
          }
        }
        y += b.n * cell + (b.n - 1) * g;
        break;
      }
    }
  }
  return y;
};

export const drawStory = async (s: Story, theme: ThemeKey = "blush", format: Format = "story") => {
  await loadFonts();
  await document.fonts.load(`italic 700 120px ${DISPLAY}`).catch(() => {});
  const th = THEMES[theme] || THEMES.blush;
  const H = format === "story" ? 1920 : 1080;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d")!;
  const box = frame(ctx, H, th, s.kicker);

  // Draw the content on its own layer, then centre it in the card, shrinking it if it is too tall.
  const layer = document.createElement("canvas");
  layer.width = W; layer.height = 3200;
  const lctx = layer.getContext("2d")!;
  const used = await drawBlocks(lctx, s.blocks, th);
  const pad = format === "story" ? 50 : 34;
  const room = box.h - pad * 2;
  const k = Math.min(1, room / used);
  const dw = W * k, dh = used * k;
  ctx.save();
  rounded(ctx, box.x + 6, box.y + 4, box.w - 12, box.h - 10, 40); ctx.clip();
  ctx.drawImage(layer, 0, 0, W, used, (W - dw) / 2, box.y + pad + (room - dh) / 2, dw, dh);
  ctx.restore();
  return cv;
};

export const toBlob = (cv: HTMLCanvasElement) => new Promise<Blob>((r, j) => cv.toBlob((b) => (b ? r(b) : j(new Error("no image"))), "image/png"));
