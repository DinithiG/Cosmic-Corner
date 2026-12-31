// Shareable image cards, drawn in the browser with <canvas>. Nothing is uploaded anywhere:
// the image is either handed to the phone's share sheet or downloaded.
import { track } from "./track";

export interface ShareImage { src: string; reversed?: boolean; label?: string }
export interface ShareRow { label: string; value: string }
export interface ShareCard {
  kicker: string; // small tab at the top, e.g. "Card of the day"
  title: string; // big headline
  subtitle?: string; // pink line under the title
  body?: string; // a paragraph
  quote?: string; // big italic text (fortunes, affirmations)
  images?: ShareImage[]; // tarot cards
  rows?: ShareRow[]; // label/value pairs, or bars when value ends in %
  tint?: string; // tab colour
  name?: string; // "Dinithi's" line
  filename: string;
}

const W = 1080, H = 1350, INK = "#111111";
export const SITE = "cosmic-corner-three.vercel.app";
export const DISPLAY = '"Fraunces", Georgia, serif';
export const SANS = '"Geist", system-ui, sans-serif';

export const loadImg = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export const rounded = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

// Wrap text to a width; returns the lines.
export const wrap = (ctx: CanvasRenderingContext2D, text: string, width: number) => {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > width && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
};

export const drawText = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, lh: number, max = 99, align: CanvasTextAlign = "center") => {
  ctx.textAlign = align;
  let lines = wrap(ctx, text, width);
  if (lines.length > max) {
    lines = lines.slice(0, max);
    lines[max - 1] = lines[max - 1].replace(/\s+\S*$/, "") + "…";
  }
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  return y + lines.length * lh;
};

// Shrink a single line's font until it fits the width.
export const fitFont = (ctx: CanvasRenderingContext2D, text: string, width: number, weight: string, size: number, family: string, min = 16) => {
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > width && size > min) { size -= 1; ctx.font = `${weight} ${size}px ${family}`; }
};

export const logo = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, ink = INK) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 32, s / 32);
  ctx.lineJoin = "round";
  ctx.strokeStyle = ink;
  const moon = new Path2D("M19 7a9.5 9.5 0 1 0 6.5 14.5A7.5 7.5 0 0 1 19 7Z");
  ctx.fillStyle = "#ffd970"; ctx.fill(moon); ctx.lineWidth = 2; ctx.stroke(moon);
  const star = new Path2D("M24.2 5.6l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z");
  ctx.fillStyle = "#ff6fb1"; ctx.fill(star); ctx.lineWidth = 0.8; ctx.stroke(star);
  ctx.restore();
};

export const sparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, ink = INK) => {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.18, y - r * 0.18, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.18, y + r * 0.18, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.18, y + r * 0.18, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.18, y - r * 0.18, x, y - r);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.stroke();
};

export const loadFonts = () =>
  Promise.all([
    document.fonts.load(`700 80px ${DISPLAY}`),
    document.fonts.load(`italic 600 60px ${DISPLAY}`),
    document.fonts.load(`600 30px ${SANS}`),
    document.fonts.load(`800 30px ${SANS}`),
  ]).catch(() => {});

export const drawShareCard = async (c: ShareCard) => {
  await Promise.all([
    document.fonts.load(`700 80px ${DISPLAY}`),
    document.fonts.load(`italic 600 60px ${DISPLAY}`),
    document.fonts.load(`600 30px ${SANS}`),
    document.fonts.load(`800 30px ${SANS}`),
  ]).catch(() => {});
  const imgs = await Promise.all((c.images || []).map((i) => loadImg(i.src).catch(() => null)));

  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  let ctx = cv.getContext("2d")!;

  // Blush paper with a soft holographic glow and dot grid
  ctx.fillStyle = "#fdf1f7"; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createLinearGradient(0, 0, W, H);
  glow.addColorStop(0, "rgba(226,216,255,0.9)"); glow.addColorStop(0.45, "rgba(253,241,247,0)"); glow.addColorStop(1, "rgba(255,226,122,0.55)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(17,17,17,0.07)";
  for (let x = 20; x < W; x += 36) for (let y = 20; y < H; y += 36) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }

  // The card
  const cx = 70, cy = 110, cw = W - 140, ch = H - 230;
  ctx.fillStyle = INK; rounded(ctx, cx + 14, cy + 14, cw, ch, 44); ctx.fill();
  ctx.fillStyle = "#fff"; rounded(ctx, cx, cy, cw, ch, 44); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();

  // Tab
  ctx.save(); rounded(ctx, cx, cy, cw, ch, 44); ctx.clip();
  ctx.fillStyle = c.tint || "#ffe27a"; ctx.fillRect(cx, cy, cw, 86);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(cx, cy + 86); ctx.lineTo(cx + cw, cy + 86); ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = INK; ctx.textAlign = "center";
  ctx.letterSpacing = "6px";
  fitFont(ctx, c.kicker.toUpperCase(), cw - 80, "800", 28, SANS, 18);
  ctx.fillText(c.kicker.toUpperCase(), W / 2, cy + 55);
  ctx.letterSpacing = "0px";

  // Content is drawn on a separate layer first, so it can be centred in the card afterwards.
  const main = ctx;
  const layer = document.createElement("canvas");
  layer.width = W; layer.height = H;
  ctx = layer.getContext("2d")!;
  const top = cy + 120;
  let y = top + 30;
  const inner = cw - 120;

  if (c.name) {
    ctx.fillStyle = "#d0287a"; ctx.letterSpacing = "4px"; ctx.textAlign = "center";
    fitFont(ctx, c.name.toUpperCase(), inner, "800", 26, SANS, 16);
    ctx.fillText(c.name.toUpperCase(), W / 2, y); ctx.letterSpacing = "0px";
    y += c.images?.length ? 30 : 90;
  } else if (!c.images?.length) y += 50;

  // Tarot cards
  const shown = imgs.filter(Boolean) as HTMLImageElement[];
  if (shown.length) {
    const n = shown.length;
    const maxH = n === 1 ? 560 : n <= 3 ? 440 : 300;
    const perRow = n <= 5 ? n : Math.ceil(n / 2);
    const gap = 26;
    const cardW = Math.min((inner - gap * (perRow - 1)) / perRow, maxH * 0.58);
    const cardH = cardW / 0.58;
    const rows = Math.ceil(n / perRow);
    for (let r = 0; r < rows; r++) {
      const inRow = Math.min(perRow, n - r * perRow);
      const rowW = inRow * cardW + (inRow - 1) * gap;
      for (let i = 0; i < inRow; i++) {
        const idx = r * perRow + i;
        const img = shown[idx];
        const x = (W - rowW) / 2 + i * (cardW + gap);
        const yy = y + r * (cardH + gap + (c.images![idx].label ? 34 : 0));
        ctx.fillStyle = INK; rounded(ctx, x + 7, yy + 7, cardW, cardH, 14); ctx.fill();
        ctx.save(); rounded(ctx, x, yy, cardW, cardH, 14); ctx.clip();
        if (c.images![idx].reversed) {
          ctx.translate(x + cardW / 2, yy + cardH / 2); ctx.rotate(Math.PI);
          ctx.drawImage(img, -cardW / 2, -cardH / 2, cardW, cardH);
        } else ctx.drawImage(img, x, yy, cardW, cardH);
        ctx.restore();
        rounded(ctx, x, yy, cardW, cardH, 14); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
        if (c.images![idx].label) {
          ctx.fillStyle = "#5a5570"; ctx.font = `800 ${n > 5 ? 17 : 22}px ${SANS}`; ctx.textAlign = "center";
          ctx.fillText(c.images![idx].label!.toUpperCase(), x + cardW / 2, yy + cardH + 30);
        }
      }
    }
    y += rows * cardH + (rows - 1) * gap + (c.images!.some((i) => i.label) ? 40 * rows : 0) + 70;
  }

  // Title
  ctx.fillStyle = INK;
  let size = c.title.length > 22 ? 64 : 80;
  ctx.font = `700 ${size}px ${DISPLAY}`;
  while (wrap(ctx, c.title, inner).length > 2 && size > 44) { size -= 6; ctx.font = `700 ${size}px ${DISPLAY}`; }
  y = drawText(ctx, c.title, W / 2, y, inner, size * 1.08, 2);

  if (c.subtitle) {
    ctx.fillStyle = "#d0287a"; ctx.font = `700 32px ${SANS}`;
    y = drawText(ctx, c.subtitle, W / 2, y + 8, inner, 42, 2) + 10;
  }

  if (c.quote) {
    ctx.fillStyle = "#1a1530"; ctx.font = `italic 600 ${c.quote.length > 90 ? 50 : 60}px ${DISPLAY}`;
    y = drawText(ctx, `“${c.quote}”`, W / 2, y + 60, inner, c.quote.length > 90 ? 64 : 76, 6) + 10;
  }

  if (c.body) {
    ctx.fillStyle = "#333"; ctx.font = `500 30px ${SANS}`;
    const room = Math.max(2, Math.floor((cy + ch - 90 - (c.rows ? c.rows.length * 70 : 0) - y) / 44));
    y = drawText(ctx, c.body, W / 2, y + 40, inner, 44, Math.min(room, 7));
  }

  // Rows: bars for percentages, chips otherwise
  if (c.rows?.length) {
    y += 40;
    const bars = c.rows.every((r) => /%$/.test(r.value));
    if (bars) {
      for (const r of c.rows) {
        const pct = parseInt(r.value, 10);
        ctx.fillStyle = INK; ctx.font = `800 28px ${SANS}`; ctx.textAlign = "left";
        ctx.fillText(r.label, cx + 60, y);
        ctx.textAlign = "right"; ctx.fillText(r.value, cx + cw - 60, y);
        rounded(ctx, cx + 60, y + 14, inner, 24, 12); ctx.fillStyle = "#fdf1f7"; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
        rounded(ctx, cx + 60, y + 14, (inner * pct) / 100, 24, 12); ctx.fillStyle = "#ff6fb1"; ctx.fill(); ctx.stroke();
        y += 74;
      }
    } else {
      ctx.font = `700 26px ${SANS}`;
      const chips = c.rows.map((r) => `${r.label}: ${r.value}`);
      let line: string[] = [], lines: string[][] = [];
      for (const t of chips) {
        const w = [...line, t].reduce((s, x) => s + ctx.measureText(x).width + 56, 0);
        if (w > inner && line.length) { lines.push(line); line = [t]; } else line.push(t);
      }
      if (line.length) lines.push(line);
      for (const ln of lines) {
        const total = ln.reduce((s, x) => s + ctx.measureText(x).width + 40, 0) + (ln.length - 1) * 16;
        let x = (W - total) / 2;
        for (const t of ln) {
          const w = ctx.measureText(t).width + 40;
          rounded(ctx, x, y - 34, w, 50, 25); ctx.fillStyle = "#fdf1f7"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
          ctx.fillStyle = INK; ctx.textAlign = "left"; ctx.fillText(t, x + 20, y);
          x += w + 16;
        }
        y += 66;
      }
    }
  }

  // Centre the content vertically in the space below the tab. If it is too tall, shrink it to fit,
  // and clip to the inside of the card so nothing can ever spill over the border or footer.
  const used = y - top;
  const room = cy + ch - 40 - top;
  main.save();
  rounded(main, cx + 6, cy + 92, cw - 12, ch - 98, 38); main.clip();
  if (used <= room) main.drawImage(layer, 0, (room - used) / 2);
  else {
    const k = room / used;
    main.drawImage(layer, 0, top, W, used, (W - W * k) / 2, top, W * k, room);
  }
  main.restore();
  ctx = main;

  // Sparkles and footer
  sparkle(ctx, 120, 70, 26, "#ff6fb1");
  sparkle(ctx, W - 110, 64, 20, "#ffd970");
  sparkle(ctx, W - 70, H - 150, 16, "#a78bfa");
  logo(ctx, W / 2 - 250, H - 96, 56);
  ctx.fillStyle = INK; ctx.textAlign = "left"; ctx.font = `700 38px ${DISPLAY}`;
  ctx.fillText("Cosmic Corner", W / 2 - 180, H - 56);
  ctx.font = `600 24px ${SANS}`; ctx.fillStyle = "#5a5570";
  ctx.fillText(SITE, W / 2 - 180, H - 22);
  return cv;
};

// A simple overlay with the finished image, for phones that can't open the share sheet.
export const preview = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob);
  const d = document.createElement("dialog");
  d.className = "share-preview";
  d.setAttribute("aria-label", "Your image");
  d.innerHTML = `
    <img src="${url}" alt="Your Cosmic Corner image" />
    <p>Press and hold the image to save or share it.</p>
    <div class="share-preview-btns">
      <a class="btn btn-gold" href="${url}" download="${name}">Download</a>
      <button type="button" class="btn">Close</button>
    </div>`;
  const close = () => { d.close(); d.remove(); URL.revokeObjectURL(url); };
  d.querySelector("button")!.addEventListener("click", close);
  d.addEventListener("click", (e) => { if (e.target === d) close(); });
  d.addEventListener("cancel", close);
  document.body.append(d);
  d.showModal();
};

// Share on phones (share sheet with the image), download everywhere else.
export const shareCard = async (c: ShareCard, button?: HTMLButtonElement) => {
  const label = button?.innerHTML;
  if (button) { button.disabled = true; button.textContent = "Making your image…"; }
  track("share_image", { card: c.kicker.split(" · ")[0] });
  try {
    const cv = await drawShareCard(c);
    const blob: Blob = await new Promise((r) => cv.toBlob((b) => r(b!), "image/png"));
    const file = new File([blob], `${c.filename}.png`, { type: "image/png" });
    const touch = matchMedia("(pointer: coarse)").matches;
    let done = "Saved ✓";
    if (touch && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: c.title });
        done = "Shared ✓";
      } catch (err) {
        // Cancelled by the person: nothing to do. Refused by the browser (some phones only allow sharing
        // straight after a tap): show the image so it can be saved with a long press.
        if ((err as DOMException)?.name === "AbortError") done = label ? "" : "Share";
        else { preview(blob, file.name); done = "Ready ✓"; }
      }
    } else if (touch) {
      preview(blob, file.name);
      done = "Ready ✓";
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      document.body.append(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    }
    if (button && done) button.textContent = done;
  } catch {
    if (button) button.textContent = "Could not make the image";
  } finally {
    if (button) setTimeout(() => { button.disabled = false; if (label) button.innerHTML = label; else button.textContent = "Share"; }, 1800);
  }
};

export const SHARE_ICON = `<svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
