// Tarot favourites and reading history, kept in this browser only.
import { store, dayKey, isObj } from "./cosmic";
import { DECK } from "../data/tarot";

export type Pull = { id: string; reversed: boolean };
export interface Reading {
  id: string; // unique per reading
  date: string; // YYYY-MM-DD
  time: number; // ms timestamp
  spread: string; // spread key
  question?: string;
  cards: Pull[];
  note?: string;
}

export interface SpreadDef { key: string; label: string; short: string; about: string; positions: { name: string; hint: string }[] }

export const SPREADS: SpreadDef[] = [
  { key: "daily", label: "Card of the day", short: "Today", about: "One card for the day ahead.", positions: [{ name: "Today", hint: "the energy of your day" }] },
  {
    key: "ppf", label: "Past · Present · Future", short: "3 cards", about: "A simple story of where you have been, where you are and where things are heading.",
    positions: [{ name: "Past", hint: "what brought you here" }, { name: "Present", hint: "where you stand now" }, { name: "Future", hint: "where things are heading" }],
  },
  {
    key: "love", label: "Love reading", short: "3 cards", about: "For a crush, a partner or love in general.",
    positions: [{ name: "You", hint: "what you bring" }, { name: "Them", hint: "what they bring, or what love is sending you" }, { name: "The connection", hint: "what grows between you" }],
  },
  {
    key: "career", label: "Career reading", short: "3 cards", about: "For work, study or a big goal.",
    positions: [{ name: "Where you are", hint: "your situation right now" }, { name: "What's in the way", hint: "the obstacle or lesson" }, { name: "Next step", hint: "what to do about it" }],
  },
  {
    key: "decision", label: "Decision", short: "3 cards", about: "When you're weighing up a choice.",
    positions: [{ name: "Situation", hint: "what's really going on" }, { name: "Action", hint: "the move to consider" }, { name: "Outcome", hint: "where that move could lead" }],
  },
  {
    key: "celtic", label: "Celtic Cross", short: "10 cards", about: "The classic in-depth reading. Best with a question in mind.",
    positions: [
      { name: "The heart of it", hint: "your present situation" },
      { name: "The challenge", hint: "what crosses you" },
      { name: "The root", hint: "the foundation underneath" },
      { name: "Recent past", hint: "what is passing away" },
      { name: "Best outcome", hint: "what you're aiming for" },
      { name: "Near future", hint: "what's coming next" },
      { name: "You", hint: "your attitude and part in this" },
      { name: "Surroundings", hint: "people and influences around you" },
      { name: "Hopes and fears", hint: "what you secretly expect" },
      { name: "Outcome", hint: "where it's all heading" },
    ],
  },
];
export const spreadByKey = new Map(SPREADS.map((s) => [s.key, s]));

// ---------- Favourites ----------
export const getFavs = () => new Set(store.list<string>("cc-favs", (x) => typeof x === "string"));
export const isFav = (id: string) => getFavs().has(id);
export const toggleFav = (id: string) => {
  const f = getFavs();
  f.has(id) ? f.delete(id) : f.add(id);
  store.set("cc-favs", [...f]);
  window.dispatchEvent(new Event("cc-favs"));
  return f.has(id);
};
export const HEART = (on: boolean) =>
  `<svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" fill="${on ? "#ff6fb1" : "#fff"}" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>`;

// ---------- Reading history ----------
const MAX = 120;
const CARD_IDS = new Set(DECK.map((c) => c.id));
const isPull = (x: unknown) => isObj(x) && typeof x.id === "string" && CARD_IDS.has(x.id);
const isReading = (x: unknown) =>
  isObj(x) && typeof x.id === "string" && typeof x.date === "string" && typeof x.spread === "string" && Array.isArray(x.cards) && x.cards.every(isPull);
export const getReadings = () => store.list<Reading>("cc-readings", isReading);

// Today's card of the day, if one was pulled and saved properly.
export type Daily = { date: string; main: Pull; clarifier?: Pull };
export const getDaily = (): Daily | null => {
  const v = store.get<unknown>("cc-tarot");
  return isObj(v) && typeof v.date === "string" && isPull(v.main) && (v.clarifier === undefined || isPull(v.clarifier)) ? (v as Daily) : null;
};
const putReadings = (r: Reading[]) => store.set("cc-readings", r.slice(0, MAX));

export const saveReading = (r: Omit<Reading, "id" | "date" | "time"> & { id?: string }) => {
  const all = getReadings();
  // The card of the day is one reading per day, so update it rather than adding another.
  const existing = r.id ? all.find((x) => x.id === r.id) : r.spread === "daily" ? all.find((x) => x.spread === "daily" && x.date === dayKey()) : undefined;
  if (existing) {
    Object.assign(existing, r, { id: existing.id });
    putReadings(all);
    return existing;
  }
  const rec: Reading = { ...r, id: r.id || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, date: dayKey(), time: Date.now() };
  putReadings([rec, ...all]);
  return rec;
};
export const updateNote = (id: string, note: string) => {
  const all = getReadings();
  const r = all.find((x) => x.id === id);
  if (r) { r.note = note; putReadings(all); }
};
export const deleteReading = (id: string) => putReadings(getReadings().filter((x) => x.id !== id));
export const clearReadings = () => store.remove("cc-readings");
