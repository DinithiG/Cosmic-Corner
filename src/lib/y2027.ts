// Browser helpers for the 2027 pages: calendar events and the next sky event.
import { SKY_DATES, SIGN_YEAR, LUCKY, MONTHS, MONTH_NAMES, YEAR, type SkyDate } from "../data/year2027";
import type { Sign } from "../data/signs";
import type { CalEvent } from "./ics";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pad = (n: number) => String(n).padStart(2, "0");

export const skyEvents = (): CalEvent[] =>
  SKY_DATES.map((e) => ({ start: e.start, end: e.end, title: e.title, text: e.text, uid: `${e.start}-${slug(e.title)}` }));

// The first day of each of a sign's best months, with what that month holds for them.
export const bestMonthEvents = (sign: Sign): CalEvent[] => {
  const y = SIGN_YEAR[sign.slug], power = LUCKY[sign.slug].power;
  return y.best.map((m) => {
    const i = MONTH_NAMES.indexOf(m);
    const key = y.keyMonths.find((k) => k.m.includes(m));
    return {
      start: `${YEAR}-${pad(i + 1)}-01`,
      title: `${m === power ? "Power month" : "Best month"} for ${sign.name}: ${m}`,
      text: key ? key.text : MONTHS[i].text,
      uid: `${YEAR}-best-${sign.slug}-${slug(m)}`,
    };
  });
};

const at = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
export const niceDay = (iso: string) => at(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// The next event to start, and anything happening right now.
export const skyNow = (now = new Date()) => {
  const next = SKY_DATES.find((e) => at(e.start) > now) || null;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const ongoing = SKY_DATES.filter((e) => e.end && at(e.start) <= today && at(e.end) >= today);
  return { next, ongoing, at: next ? at(next.start) : null };
};

export const untilText = (ms: number) => {
  const m = Math.max(0, Math.floor(ms / 60000));
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), min = m % 60;
  return { d, h, min };
};

export type { SkyDate };
