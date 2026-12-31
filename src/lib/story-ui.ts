// The "Make my story card" panel: a live preview, three colour themes, and Download / Share / WhatsApp / Copy link.
// The image is made in the browser and never uploaded.
import { drawStory, toBlob, THEMES, THEME_KEYS, type Story, type ThemeKey, type Format } from "./story";
import { preview } from "./share";
import { store } from "./cosmic";
import { track } from "./track";

export interface StoryOpts {
  build: (format: Format) => Story; // called again whenever the theme, size or content changes
  url: string; // the page link to share with the image
  text: string; // message for WhatsApp and the share sheet
  formats?: Format[];
  card: string; // short, non-personal label for analytics, e.g. "sign-2027"
  label?: string; // the button text
}

const DL = `<svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SH = `<svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const WA = `<svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 2.8 6.3 6.3 6.3l1-1.6-2-1-1 .9c-1-.5-2-1.5-2.5-2.5l.9-1-1-2z" fill="currentColor"/></svg>`;
const LINK = `<svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

export const copyText = async (text: string) => {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
};

export const whatsappHref = (text: string, url: string) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

let uid = 0;
const prefTheme = (): ThemeKey => {
  const t = store.get<{ theme?: string }>("cc-story")?.theme;
  return THEME_KEYS.includes(t as ThemeKey) ? (t as ThemeKey) : "blush";
};

// Adds a "Make my story card" button to host; the panel opens below it on the first click.
export const storyCard = (host: HTMLElement, opts: StoryOpts) => {
  const id = `story-${++uid}`;
  const formats = opts.formats || ["story"];
  let theme = prefTheme();
  let format: Format = formats[0];
  let file: File | null = null;
  let url = "";
  let busy: Promise<void> | null = null;

  host.innerHTML = `
    <button type="button" class="story-open btn btn-gold inline-flex items-center gap-2" aria-expanded="false" aria-controls="${id}">✦ ${opts.label || "Make my story card"}</button>
    <div id="${id}" class="story-panel mt-5" hidden>
      <div class="grid items-start gap-6 sm:grid-cols-[minmax(0,230px)_1fr]">
        <figure class="story-fig mx-auto w-full max-w-[230px]">
          <div class="story-frame"><img class="story-img" alt="" /><span class="story-wait">Making your card…</span></div>
        </figure>
        <div class="min-w-0">
          <p class="kicker">Card colour</p>
          <div class="mt-2 flex flex-wrap gap-2" role="group" aria-label="Card colour">
            ${THEME_KEYS.map((k) => `<button type="button" class="story-theme" data-theme="${k}" aria-pressed="${k === theme}"><span style="background:${THEMES[k].swatch}"></span>${THEMES[k].label}</button>`).join("")}
          </div>
          ${formats.length > 1 ? `
          <p class="kicker mt-4">Size</p>
          <div class="mt-2 flex flex-wrap gap-2" role="group" aria-label="Card size">
            ${formats.map((f) => `<button type="button" class="story-format story-theme" data-format="${f}" aria-pressed="${f === format}">${f === "story" ? "Story 9:16" : "Square 1:1"}</button>`).join("")}
          </div>` : ""}
          <div class="mt-5 flex flex-wrap gap-2">
            <button type="button" class="story-dl btn btn-dark inline-flex items-center gap-2">${DL} Download PNG</button>
            <button type="button" class="story-share btn btn-gold inline-flex items-center gap-2">${SH} Share</button>
            <a class="story-wa btn inline-flex items-center gap-2" target="_blank" rel="noopener" href="${whatsappHref(opts.text, opts.url)}">${WA} WhatsApp</a>
            <button type="button" class="story-copy btn inline-flex items-center gap-2">${LINK} Copy link</button>
          </div>
          <p class="story-status mt-3 min-h-[1.25rem] text-sm font-bold" role="status" aria-live="polite"></p>
          <p class="mt-1 text-xs text-mute">For Instagram: tap Share, then Save Image (iPhone) or choose Instagram, and add it to your story. The image is made on your device and never uploaded.</p>
        </div>
      </div>
    </div>`;

  const $ = <T extends HTMLElement>(s: string) => host.querySelector<T>(s)!;
  const open = $<HTMLButtonElement>(".story-open"), panel = $(`#${id}`), img = $<HTMLImageElement>(".story-img");
  const status = $(".story-status");
  const say = (t: string) => { status.textContent = t; if (t) setTimeout(() => { if (status.textContent === t) status.textContent = ""; }, 3500); };

  const render = () => {
    const run = async () => {
      host.classList.add("is-busy");
      const s = opts.build(format);
      const cv = await drawStory(s, theme, format);
      const blob = await toBlob(cv);
      file = new File([blob], `${s.filename}${format === "square" ? "-square" : ""}.png`, { type: "image/png" });
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      img.src = url;
      img.alt = s.alt;
      img.closest(".story-frame")!.classList.toggle("is-square", format === "square");
      host.classList.remove("is-busy");
    };
    busy = run().catch(() => { host.classList.remove("is-busy"); say("Sorry, the card could not be made on this browser."); });
    return busy;
  };

  open.addEventListener("click", () => {
    const show = panel.hidden;
    panel.hidden = !show;
    open.setAttribute("aria-expanded", String(show));
    if (show) { render(); track("story_open", { card: opts.card }); }
  });
  host.querySelectorAll<HTMLButtonElement>(".story-theme[data-theme]").forEach((b) =>
    b.addEventListener("click", () => {
      theme = b.dataset.theme as ThemeKey;
      store.set("cc-story", { theme });
      host.querySelectorAll(".story-theme[data-theme]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    }),
  );
  host.querySelectorAll<HTMLButtonElement>(".story-format").forEach((b) =>
    b.addEventListener("click", () => {
      format = b.dataset.format as Format;
      host.querySelectorAll(".story-format").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    }),
  );

  const download = () => {
    if (!file) return;
    const a = document.createElement("a");
    a.href = url; a.download = file.name;
    document.body.append(a); a.click(); a.remove();
    say("Saved ✓");
  };
  $(".story-dl").addEventListener("click", async () => {
    await busy;
    download();
    track("story_card", { card: opts.card, action: "download", theme, format });
  });
  // The image is ready before the tap, so the share sheet opens straight away (Safari needs that).
  $(".story-share").addEventListener("click", async () => {
    if (!file) await busy;
    if (!file) return;
    track("story_card", { card: opts.card, action: "share", theme, format });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); say("Shared ✓"); }
      catch (err) {
        if ((err as DOMException)?.name !== "AbortError") preview(file, file.name);
      }
    } else if (matchMedia("(pointer: coarse)").matches) preview(file, file.name);
    else download();
  });
  $(".story-wa").addEventListener("click", () => track("story_card", { card: opts.card, action: "whatsapp" }));
  $(".story-copy").addEventListener("click", async () => {
    say((await copyText(opts.url)) ? "Link copied ✓" : "Could not copy the link");
    track("story_card", { card: opts.card, action: "copy" });
  });

  return {
    // Redraw after the content changes (for example a name was hidden).
    refresh: () => { if (!panel.hidden) render(); },
    setLink: (u: string, text = opts.text) => {
      opts.url = u; opts.text = text;
      $<HTMLAnchorElement>(".story-wa").href = whatsappHref(text, u);
    },
  };
};
