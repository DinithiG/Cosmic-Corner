// Tarot page: shuffle, pick, read, save to the journal, favourite and share.
import { DECK, cardSlug, type TarotCard } from "../data/tarot";
import { cardImg, cardBackSVG } from "../lib/tarot-art";
import { store, dayKey, niceDate, pick, shuffle, getProfile, firstName, esc } from "../lib/cosmic";
import { track } from "../lib/track";
import { spreadByKey, saveReading, getReadings, updateNote, deleteReading, clearReadings, isFav, toggleFav, HEART, getDaily, type Daily, type Pull, type Reading } from "../lib/tarot-store";
import { shareCard, SHARE_ICON } from "../lib/share";

const byId = new Map(DECK.map((c) => [c.id, c]));
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const deckEl = $("deck"), fan = $("fan"), slots = $("slots"), hint = $("tarot-hint"), stage = $("tarot-stage"), readingEl = $("tarot-reading");
const shuffleBtn = $<HTMLButtonElement>("shuffle");
const questionBox = $("question-box"), questionEl = $<HTMLInputElement>("question");
const back = cardBackSVG();
let mode = "daily";
let picks: Pull[] = [];

const spread = () => spreadByKey.get(mode)!;
const isRev = () => Math.random() < 0.2;
const revTag = (p: Pull, small = "text-sm") => (p.reversed ? ` <span class="font-sans ${small} font-semibold text-mute">(reversed)</span>` : "");

const flipCard = (card: TarotCard, reversed: boolean, width = "w-full", delay = 0) => `
  <div class="flip lift ${reversed ? "reversed" : ""} ${width} mx-auto" style="--delay:${delay}ms">
    <span class="flip-inner">
      <span class="flip-face flip-front">${cardImg(card)}</span>
      <span class="flip-face flip-back tcard">${back}</span>
    </span>
  </div>`;

const favBtn = (id: string, name: string) =>
  `<button type="button" class="fav-btn" data-fav="${id}" aria-pressed="${isFav(id)}" aria-label="Favourite ${esc(name)}" title="Favourite">${HEART(isFav(id))}</button>`;

const box = (title: string, body: string, tint: string) => `
  <div class="tile ${tint}"><p class="kicker">${title}</p><p class="mt-1.5 text-sm leading-relaxed">${body}</p></div>`;

const kindText = (card: TarotCard) =>
  card.arcana === "major"
    ? "A major arcana card: a big theme for your day, not just a passing mood."
    : "A minor arcana card: everyday energy you can work with right away.";

const nameOf = () => {
  const n = firstName(getProfile());
  return n ? esc(n) + ", " : "";
};

// Notes, favourites and the share button sit under every reading.
const readingTools = (rec: Reading) => `
  <div class="mt-7 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
    <div>
      <label for="note" class="kicker block">Your notes</label>
      <textarea id="note" rows="2" class="field mt-2 w-full resize-y !rounded-xl text-sm" placeholder="What does this reading bring up for you?">${esc(rec.note || "")}</textarea>
      <p id="note-saved" class="mt-1 text-xs font-semibold text-mute">Saved to your journal, in this browser only.</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <button type="button" id="share" class="btn btn-gold inline-flex items-center gap-2">${SHARE_ICON} Share image</button>
    </div>
  </div>`;

const wireTools = (rec: Reading, share: (b: HTMLButtonElement) => void) => {
  let t = 0;
  readingEl.querySelector<HTMLTextAreaElement>("#note")?.addEventListener("input", (e) => {
    clearTimeout(t);
    const v = (e.target as HTMLTextAreaElement).value;
    t = window.setTimeout(() => {
      updateNote(rec.id, v);
      readingEl.querySelector("#note-saved")!.textContent = "Saved ✓ to your journal, in this browser only.";
      renderJournal();
    }, 400);
  });
  readingEl.querySelector("#share")?.addEventListener("click", (e) => share(e.currentTarget as HTMLButtonElement));
  wireFavs(readingEl);
};

const wireFavs = (root: ParentNode) =>
  root.querySelectorAll<HTMLButtonElement>("[data-fav]").forEach((b) =>
    b.addEventListener("click", () => {
      const on = toggleFav(b.dataset.fav!);
      root.querySelectorAll<HTMLButtonElement>(`[data-fav="${b.dataset.fav}"]`).forEach((x) => {
        x.setAttribute("aria-pressed", String(on));
        x.innerHTML = HEART(on);
      });
    }),
  );

const cardSrc = (id: string) => `/cards/${id}.jpg`;
const who = () => {
  const n = firstName(getProfile());
  return n ? `${n}'s reading` : undefined;
};

// ---------- Card of the day ----------
const renderDaily = (daily: Daily) => {
  const card = byId.get(daily.main.id)!;
  const rev = daily.main.reversed;
  const clar = daily.clarifier ? byId.get(daily.clarifier.id)! : null;
  const rec = saveReading({ spread: "daily", cards: daily.clarifier ? [daily.main, daily.clarifier] : [daily.main] });
  readingEl.innerHTML = `
    <div class="panel">
      <div class="grid gap-8 md:grid-cols-[260px_1fr]">
        <div class="framed mx-auto w-full max-w-[260px]">
          <p class="tab bg-butter">Today${rev ? " · reversed" : ""}</p>
          <div class="p-3">${flipCard(card, rev)}</div>
        </div>
        <div>
          <p class="kicker">${nameOf()}your card for ${niceDate()}</p>
          <h2 class="mt-1 flex flex-wrap items-center gap-3 text-4xl"><span>${card.name}${revTag(daily.main, "text-base")}</span>${favBtn(card.id, card.name)}</h2>
          <p class="mt-1 font-semibold text-rose">${rev ? card.reversed : card.upright}</p>
          <p class="mt-1 text-xs text-mute">${kindText(card)}</p>
          <p class="mt-4 text-lg leading-relaxed">${card.message}</p>
          ${rev ? `<p class="mt-3 rounded-xl border-2 border-ink bg-blush p-3 text-sm leading-relaxed"><strong>Reversed today.</strong> ${card.shadow}</p>` : ""}
          <a href="/tarot/cards/${cardSlug(card)}" class="mt-3 inline-block text-sm font-extrabold underline">Everything about ${card.name} →</a>
        </div>
      </div>
      <div class="mt-7 grid gap-4 sm:grid-cols-3">
        ${box("Love &amp; friendship", card.love, "bg-blush")}
        ${box("Work &amp; study", card.work, "bg-sky")}
        ${box("Advice for today", card.advice, "bg-butter")}
      </div>
      <div class="tile tile-night mt-4 p-6">
        <p class="kicker !text-gold">A question to sit with</p>
        <p class="mt-1.5 font-display text-xl italic">“${card.question}”</p>
      </div>
      ${clar ? `
        <div class="tile mt-6 grid items-center gap-5 bg-lilac sm:grid-cols-[110px_1fr]">
          ${flipCard(clar, daily.clarifier!.reversed, "max-w-[110px]")}
          <div>
            <p class="kicker">Clarifier card</p>
            <p class="mt-1 flex flex-wrap items-center gap-2 font-display text-2xl font-bold"><span>${clar.name}${revTag(daily.clarifier!)}</span>${favBtn(clar.id, clar.name)}</p>
            <p class="mt-1 text-sm font-semibold text-rose">${daily.clarifier!.reversed ? clar.reversed : clar.upright}</p>
            <p class="mt-2 text-sm leading-relaxed">${daily.clarifier!.reversed ? clar.shadow : clar.message}</p>
            <p class="mt-2 text-sm"><strong>Try this:</strong> ${clar.advice}</p>
          </div>
        </div>` : ""}
      ${readingTools(rec)}
      <div class="mt-6 flex flex-wrap items-center gap-4">
        ${clar ? "" : `<button type="button" id="clarify" class="btn btn-dark">Pull a clarifier card</button>`}
        <p class="text-sm text-mute">One card a day. Come back after midnight for a new one ✦</p>
      </div>
    </div>`;
  readingEl.hidden = false;
  stage.hidden = true;
  wireTools(rec, (b) => {
    shareCard({
      kicker: "Card of the day", tint: "#ffe27a", name: who(),
      title: card.name + (rev ? " (reversed)" : ""), subtitle: rev ? card.reversed : card.upright,
      body: card.advice, images: [{ src: cardSrc(card.id), reversed: rev }], filename: `tarot-${card.id}`,
    }, b);
  });
  readingEl.querySelector("#clarify")?.addEventListener("click", () => {
    const pool = DECK.filter((c) => c.id !== daily.main.id);
    daily.clarifier = { id: pick(pool).id, reversed: isRev() };
    store.set("cc-tarot", daily);
    renderDaily(daily);
    renderJournal();
  });
};

// ---------- Spreads ----------
const summary = (key: string, cards: TarotCard[]) => {
  const [a, b, c] = cards.map((x) => `<strong>${x.name}</strong>`);
  const last = cards[cards.length - 1];
  switch (key) {
    case "ppf": return `You are moving from ${a} through ${b} toward ${c}. ${last.advice}`;
    case "love": return `You bring ${a}, they bring ${b}, and together you make ${c}. ${cards[2].love}`;
    case "career": return `Right now it's ${a}. ${b} is the hurdle, and ${c} shows the way through. ${cards[2].work}`;
    case "decision": return `The situation is ${a}. If you take the ${b} path, it points toward ${c}. ${last.advice}`;
    case "celtic": return `At the heart of it is <strong>${cards[0].name}</strong>, crossed by <strong>${cards[1].name}</strong>. Your hopes and fears sit with <strong>${cards[8].name}</strong>, and it all heads toward <strong>${cards[9].name}</strong>. ${cards[9].advice}`;
    default: return last.advice;
  }
};

const renderSpread = (rec: Reading) => {
  const sp = spreadByKey.get(rec.spread)!;
  const cards = rec.cards.map((p) => byId.get(p.id)!);
  const tints = ["bg-lilac", "bg-butter", "bg-sky"];
  const header = `
    <p class="kicker">${nameOf()}your ${sp.label.toLowerCase()}</p>
    <h2 class="mt-1 text-4xl">${sp.key === "ppf" ? "Past, present &amp; future" : sp.label}</h2>
    ${rec.question ? `<p class="mt-3 inline-block rounded-xl border-2 border-ink bg-blush px-4 py-2 font-display text-lg italic">“${esc(rec.question)}”</p>` : ""}`;

  const three = `
    <div class="mt-7 grid gap-8 md:grid-cols-3">
      ${cards.map((c, i) => `
        <div>
          <div class="framed mx-auto max-w-[240px]">
            <p class="tab ${tints[i]}">${sp.positions[i].name}</p>
            <div class="p-3">${flipCard(c, rec.cards[i].reversed, "w-full", i * 280)}</div>
          </div>
          <h3 class="mt-5 flex items-center justify-center gap-2 text-center text-2xl"><span>${c.name}${revTag(rec.cards[i])}</span>${favBtn(c.id, c.name)}</h3>
          <p class="mt-0.5 text-center text-xs font-bold text-mute uppercase">${sp.positions[i].hint}</p>
          <p class="mt-1 text-center text-sm font-semibold text-rose">${rec.cards[i].reversed ? c.reversed : c.upright}</p>
          <p class="mt-3 text-sm leading-relaxed">${rec.cards[i].reversed ? c.shadow : c.message}</p>
        </div>`).join("")}
    </div>`;

  const celtic = `
    <div class="cross mt-10">
      ${cards.map((c, i) => `
        <div class="c${i + 1}" style="${i === 1 ? "" : `grid-area:c${i + 1}`}">
          <span class="pos-n">${i + 1}</span>
          ${flipCard(c, rec.cards[i].reversed, "w-full", i * 160)}
        </div>`).join("")}
    </div>
    <ol class="mt-10 space-y-3">
      ${cards.map((c, i) => `
        <li class="tile grid items-start gap-4 sm:grid-cols-[64px_1fr]">
          <div class="hidden w-16 sm:block ${rec.cards[i].reversed ? "rotate-180" : ""}">${cardImg(c)}</div>
          <div>
            <p class="kicker">${i + 1} · ${sp.positions[i].name} <span class="font-sans normal-case tracking-normal text-mute">(${sp.positions[i].hint})</span></p>
            <p class="mt-1 flex flex-wrap items-center gap-2 font-display text-xl font-bold"><span>${c.name}${revTag(rec.cards[i])}</span>${favBtn(c.id, c.name)}</p>
            <p class="text-sm font-semibold text-rose">${rec.cards[i].reversed ? c.reversed : c.upright}</p>
            <p class="mt-1.5 text-sm leading-relaxed">${rec.cards[i].reversed ? c.shadow : c.message}</p>
          </div>
        </li>`).join("")}
    </ol>`;

  readingEl.innerHTML = `
    <div class="panel">
      ${header}
      ${sp.key === "celtic" ? celtic : three}
      <div class="tile tile-night mt-8 p-6">
        <p class="kicker !text-gold">Putting it together</p>
        <p class="mt-1.5 leading-relaxed">${summary(sp.key, cards)}</p>
      </div>
      ${readingTools(rec)}
      <div class="mt-6 flex flex-wrap gap-3">
        <button type="button" id="again" class="btn btn-dark">New reading</button>
      </div>
    </div>`;
  readingEl.hidden = false;
  stage.hidden = true;
  wireTools(rec, (b) => {
    shareCard({
      kicker: sp.label, tint: "#e2d8ff", name: who(),
      title: rec.question ? `“${rec.question}”` : sp.key === "celtic" ? cards[9].name : cards.map((c) => c.name).join(" · "),
      subtitle: sp.key === "celtic" ? `Outcome: ${cards[9].upright.split(" · ")[0]}` : undefined,
      body: sp.key === "celtic" ? cards[9].advice : cards[cards.length - 1].advice,
      images: rec.cards.map((p, i) => ({ src: cardSrc(p.id), reversed: p.reversed, label: sp.key === "celtic" ? String(i + 1) : sp.positions[i].name })),
      filename: `tarot-${sp.key}`,
    }, b);
  });
  readingEl.querySelector("#again")?.addEventListener("click", () => {
    readingEl.hidden = true;
    stage.hidden = false;
    resetStage();
    stage.scrollIntoView({ behavior: "smooth", block: "start" });
  });
};

// ---------- Shuffle and pick ----------
const resetStage = () => {
  fan.hidden = true;
  fan.classList.remove("picked");
  deckEl.hidden = false;
  slots.classList.add("hidden");
  slots.classList.remove("grid");
  shuffleBtn.textContent = "Shuffle the deck";
  const n = spread().positions.length;
  hint.textContent = n > 1 ? `You will pick ${n} cards.` : "";
  $("spread-about").textContent = spread().about;
  questionBox.hidden = mode === "daily";
};

const choose = (btnEl: HTMLButtonElement, card: TarotCard) => {
  const sp = spread();
  if (mode === "daily") {
    if (fan.classList.contains("picked")) return;
    fan.classList.add("picked");
    btnEl.classList.add("chosen");
    hint.textContent = "Turning your card…";
    const daily: Daily = { date: dayKey(), main: { id: card.id, reversed: isRev() } };
    store.set("cc-tarot", daily);
    track("tarot_reading", { spread: "daily" });
    setTimeout(() => {
      renderDaily(daily);
      renderJournal();
      readingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 700);
    return;
  }
  const n = sp.positions.length;
  if (picks.length >= n || btnEl.classList.contains("taken")) return;
  btnEl.classList.add("taken");
  picks.push({ id: card.id, reversed: isRev() });
  const slot = slots.children[picks.length - 1] as HTMLElement;
  slot.classList.add("filled");
  slot.innerHTML = `<span class="tcard block w-full" style="filter:drop-shadow(2px 2px 0 #111)">${back}</span>`;
  if (picks.length < n) {
    hint.textContent = `${picks.length} of ${n}. Now pick: ${sp.positions[picks.length].name.toLowerCase()}.`;
    return;
  }
  hint.textContent = "Turning your cards…";
  const rec = saveReading({ spread: sp.key, cards: picks, question: questionEl.value.trim() || undefined });
  track("tarot_reading", { spread: sp.key });
  setTimeout(() => {
    renderSpread(rec);
    renderJournal();
    readingEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 700);
};

shuffleBtn.addEventListener("click", () => {
  const sp = spread();
  const n = sp.positions.length;
  const size = n > 3 ? 21 : 13;
  shuffleBtn.disabled = true;
  fan.hidden = true;
  fan.classList.remove("picked");
  fan.classList.toggle("fan-many", n > 3);
  deckEl.hidden = false;
  deckEl.classList.add("shuffling");
  hint.textContent = "Shuffling all 78 cards…";
  picks = [];
  slots.classList.toggle("hidden", n === 1);
  slots.classList.toggle("grid", n > 1);
  slots.classList.toggle("slots-10", n > 3);
  slots.innerHTML = sp.positions.map((p, i) => `<div class="slot ${n > 3 ? "slot-sm" : ""}">${n > 3 ? i + 1 : p.name}</div>`).join("");
  const drawn = shuffle(DECK).slice(0, size);
  setTimeout(() => {
    deckEl.classList.remove("shuffling");
    deckEl.hidden = true;
    const arc = n > 3 ? 84 : 64;
    fan.innerHTML = drawn
      .map((_, i) => {
        const rot = -arc / 2 + (arc * i) / (size - 1);
        return `<button type="button" class="fan-card tcard" style="--rot:${rot}deg;--i:${i}" aria-label="Face-down card ${i + 1} of ${size}">${back}</button>`;
      })
      .join("");
    fan.setAttribute("aria-label", n > 1 ? `Face-down cards. Pick ${n}.` : "Face-down cards. Pick one.");
    fan.hidden = false;
    fan.querySelectorAll<HTMLButtonElement>(".fan-card").forEach((b, i) => b.addEventListener("click", () => choose(b, drawn[i])));
    hint.textContent = n === 1 ? "Pick the card that calls to you." : `Pick ${n} cards. First: ${sp.positions[0].name.toLowerCase()}.`;
    shuffleBtn.textContent = "Shuffle again";
    shuffleBtn.disabled = false;
  }, 1500);
});

// ---------- Journal ----------
const fmtDate = (r: Reading) => new Date(r.time).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
const renderJournal = () => {
  const all = getReadings();
  const list = $("journal-list");
  $("journal-clear").hidden = !all.length;
  if (!all.length) {
    list.innerHTML = `<p class="rounded-2xl border-2 border-dashed border-ink/30 p-6 text-center text-sm text-mute">No readings yet. Shuffle above and your first one will appear here.</p>`;
    return;
  }
  list.innerHTML = all.map((r) => {
    const sp = spreadByKey.get(r.spread);
    const names = r.cards.map((p) => byId.get(p.id)?.name).filter(Boolean);
    return `<details class="journal-item rounded-2xl border-[2.5px] border-ink bg-white" data-id="${r.id}">
      <summary class="flex cursor-pointer list-none items-center gap-4 p-3 sm:p-4">
        <span class="flex shrink-0 -space-x-5">${r.cards.slice(0, 3).map((p) => `<span class="block w-9 ${p.reversed ? "rotate-180" : ""}">${cardImg(byId.get(p.id)!)}</span>`).join("")}</span>
        <span class="min-w-0 flex-1">
          <span class="block text-xs font-extrabold tracking-[0.08em] text-rose uppercase">${sp?.label || r.spread} · ${fmtDate(r)}</span>
          <span class="block truncate font-display text-lg font-bold">${r.question ? `“${esc(r.question)}”` : names.slice(0, 3).join(", ") + (names.length > 3 ? "…" : "")}</span>
          ${r.note ? `<span class="block truncate text-sm text-mute">${esc(r.note)}</span>` : ""}
        </span>
        <span class="text-xl font-bold" aria-hidden="true">+</span>
      </summary>
      <div class="border-t-2 border-ink/15 p-4">
        <ul class="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          ${r.cards.map((p, i) => `<li><span class="font-bold">${sp?.positions[i]?.name || ""}:</span> ${byId.get(p.id)?.name}${p.reversed ? " (reversed)" : ""}</li>`).join("")}
        </ul>
        <label class="kicker mt-4 block" for="jn-${r.id}">Notes</label>
        <textarea id="jn-${r.id}" rows="2" class="j-note field mt-2 w-full resize-y !rounded-xl text-sm" placeholder="Add a note…">${esc(r.note || "")}</textarea>
        <button type="button" class="j-del mt-3 text-xs font-bold text-mute underline hover:text-rose">Delete this reading</button>
      </div>
    </details>`;
  }).join("");
  list.querySelectorAll<HTMLElement>(".journal-item").forEach((el) => {
    const id = el.dataset.id!;
    let t = 0;
    el.querySelector<HTMLTextAreaElement>(".j-note")!.addEventListener("input", (e) => {
      clearTimeout(t);
      const v = (e.target as HTMLTextAreaElement).value;
      t = window.setTimeout(() => updateNote(id, v), 400);
    });
    el.querySelector(".j-del")!.addEventListener("click", () => {
      deleteReading(id);
      renderJournal();
    });
  });
};
$("journal-clear").addEventListener("click", () => {
  if (confirm("Delete every saved reading and note from this browser?")) {
    clearReadings();
    renderJournal();
  }
});

// ---------- Mode switch ----------
const modes = [...document.querySelectorAll<HTMLButtonElement>(".mode")];
const setMode = (m: string) => {
  mode = spreadByKey.has(m) ? m : "daily";
  modes.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.mode === mode)));
  history.replaceState(null, "", mode === "daily" ? location.pathname : `?spread=${mode}`);
  const saved = getDaily();
  if (mode === "daily" && saved && saved.date === dayKey() && byId.has(saved.main.id)) {
    renderDaily(saved);
    return;
  }
  readingEl.hidden = true;
  stage.hidden = false;
  resetStage();
};
modes.forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode!)));
const q = new URLSearchParams(location.search).get("spread");
setMode(q === "" ? "ppf" : q || "daily"); // old links used ?spread for the three-card spread
renderJournal();
