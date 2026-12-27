// Shared browser helpers: the visitor's profile, seeded randomness, moon maths, numerology and compatibility.
import { SIGNS, HOROSCOPE, sunSign, type Sign } from "../data/signs";
import { ASPECTS, ELEMENT_PAIRS, MODALITY_PAIRS, modalityKey, PHASES } from "../data/extras";
import { findCity } from "../data/cities";
import { sunLongitude, previousNewMoon, upcomingPhases } from "./astro";
import { planetLongitude, isRetrograde, PLANET_KEYS, type PlanetKey } from "./planets";

// ---------- Storage ----------
export const store = {
  get<T>(k: string): T | null {
    try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; }
  },
  set(k: string, v: unknown) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  },
  remove(k: string) {
    try { localStorage.removeItem(k); } catch {}
  },
  // Typed readers that shrug off hand-edited or corrupted values instead of crashing the page.
  list<T>(k: string, ok: (x: unknown) => boolean = () => true): T[] {
    const v = this.get<unknown>(k);
    return Array.isArray(v) ? (v.filter(ok) as T[]) : [];
  },
  record<T>(k: string): Record<string, T> {
    const v = this.get<unknown>(k);
    return isObj(v) ? (v as Record<string, T>) : {};
  },
  num(k: string): number {
    const v = this.get<unknown>(k);
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  },
};
export const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === "object" && !Array.isArray(v);

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const niceDate = (d = new Date()) => d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const vs = (g: string) => g + "\uFE0E"; // show symbols as text, not emoji

// ---------- Profile ----------
export interface Profile { name: string; birthday: string; time?: string; place?: string }
// A real calendar date from 1900 up to today, written YYYY-MM-DD.
export const validBirthday = (s: unknown): s is string => {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 1900 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d && s <= dayKey();
};
// Only a well-formed profile counts; anything else is treated as no profile rather than breaking pages.
export const getProfile = (): Profile | null => {
  const p = store.get<unknown>("cc-profile");
  if (!isObj(p) || typeof p.name !== "string" || !validBirthday(p.birthday)) return null;
  return {
    name: p.name.slice(0, 60),
    birthday: p.birthday,
    time: typeof p.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(p.time) ? p.time : undefined,
    place: typeof p.place === "string" && p.place ? p.place.slice(0, 100) : undefined,
  };
};
export const setProfile = (p: Profile) => { store.set("cc-profile", p); window.dispatchEvent(new Event("cc-profile")); };
export const clearProfile = () => { store.remove("cc-profile"); store.remove("cc-journal"); window.dispatchEvent(new Event("cc-profile")); };
export const firstName = (p: Profile | null) => (p?.name || "").trim().split(/\s+/)[0] || "";
export const birthParts = (p: Profile) => p.birthday.split("-").map(Number) as [number, number, number];
export const profileSign = (p: Profile) => { const [, m, d] = birthParts(p); return sunSign(m, d); };

// ---------- Seeded randomness (stable per sign per day) ----------
export const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
export const seeded = (seed: string) => {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const pick = <T,>(arr: T[], rnd: () => number = Math.random) => arr[Math.floor(rnd() * arr.length)];
export const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ---------- Daily horoscope ----------
// Lines are dealt out like a shuffled deck each day, so no two signs share the same sentence on the same day.
const dealt = <T,>(arr: T[], what: string, day: string, i: number) => {
  const r = seeded(`${what}-${day}`);
  const order = arr.map((_, k) => k);
  for (let k = order.length - 1; k > 0; k--) {
    const j = Math.floor(r() * (k + 1));
    [order[k], order[j]] = [order[j], order[k]];
  }
  return arr[order[i % arr.length]];
};
export const horoscope = (sign: Sign, date = new Date()) => {
  const day = dayKey(date);
  const i = Math.max(0, SIGNS.findIndex((s) => s.slug === sign.slug));
  const rnd = seeded(`${sign.slug}-${day}`);
  const stars = () => 2 + Math.floor(rnd() * 4); // 2 to 5
  return {
    opener: dealt(HOROSCOPE.openers, "opener", day, i),
    love: dealt(HOROSCOPE.love, "love", day, i),
    work: dealt(HOROSCOPE.work, "work", day, i),
    advice: dealt(HOROSCOPE.advice, "advice", day, i),
    mood: pick(HOROSCOPE.moods, rnd),
    colour: pick(HOROSCOPE.colours, rnd),
    number: 1 + Math.floor(rnd() * 99),
    stars: { love: stars(), work: stars(), energy: stars() },
  };
};
export const starRow = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

// ---------- Moon ----------
const SYNODIC = 29.530588853;
export const julian = (date: Date) => date.getTime() / 86400000 + 2440587.5;
const rad = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;

// Phase from the real angle between the Moon and the Sun, with true new and full moon times (see astro.ts).
export const moonPhase = (date = new Date()) => {
  const elong = norm(moonLongitude(date) - sunLongitude(date));
  const illumination = (1 - Math.cos(elong * rad)) / 2;
  const index = Math.floor(elong / 45 + 0.5) % 8;
  const age = (date.getTime() - previousNewMoon(date).getTime()) / 86400000;
  const next = upcomingPhases(date, 2);
  const nextFull = next.find((e) => e.type === "full")!.date;
  const nextNew = next.find((e) => e.type === "new")!.date;
  return { age, elong, illumination, index, phase: PHASES[index], nextFull, nextNew };
};

// Moon's ecliptic longitude (accurate to well under a degree), from the main lunar terms.
export const moonLongitude = (date: Date) => {
  const d = julian(date) - 2451545.0;
  const L = 218.316 + 13.176396 * d;
  const M = (134.963 + 13.064993 * d) * rad;
  const Ms = (357.529 + 0.98560028 * d) * rad;
  const D = (297.85 + 12.190749 * d) * rad;
  const F = (93.272 + 13.22935 * d) * rad;
  return norm(
    L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D) + 0.214 * Math.sin(2 * M)
      - 0.186 * Math.sin(Ms) - 0.114 * Math.sin(2 * F) - 0.059 * Math.sin(2 * D - 2 * M) - 0.057 * Math.sin(2 * D - Ms - M)
      + 0.053 * Math.sin(2 * D + M) + 0.046 * Math.sin(2 * D - Ms) + 0.041 * Math.sin(M - Ms),
  );
};
export const signAtLongitude = (lon: number) => SIGNS[Math.floor(norm(lon) / 30)];

// Offset (minutes) of an IANA time zone from UTC at a given moment, using the browser's own zone data.
const tzOffset = (tz: string, at: Date) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(at).map((x) => [x.type, x.value]),
  );
  const asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute);
  return (asUTC - at.getTime()) / 60000;
};

// The moment of birth. With a birthplace we use that city's clock (daylight saving included); otherwise this device's.
export const birthMoment = (p: Profile) => {
  const [y, m, d] = birthParts(p);
  const [hh, mm] = (p.time || "12:00").split(":").map(Number);
  const city = findCity(p.place);
  if (!city) return new Date(y, m - 1, d, hh, mm);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let t = guess - tzOffset(city.tz, new Date(guess)) * 60000;
  t = guess - tzOffset(city.tz, new Date(t)) * 60000; // second pass settles daylight-saving edges
  return new Date(t);
};

// The Moon sign at birth. Without a birth time we use midday and say so if it could be the next or previous sign.
export const natalMoon = (p: Profile) => {
  const lon = moonLongitude(birthMoment(p));
  const sign = signAtLongitude(lon);
  let alt: Sign | null = null;
  if (!p.time) {
    const into = lon % 30;
    if (into < 7) alt = signAtLongitude(lon - 30);
    else if (into > 23) alt = signAtLongitude(lon + 30);
  }
  return { sign, alt };
};

// The rising sign (ascendant) needs both a birth time and a birthplace.
export const risingSign = (p: Profile) => {
  const city = findCity(p.place);
  if (!city || !p.time) return null;
  const jd = julian(birthMoment(p));
  const T = (jd - 2451545.0) / 36525;
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T;
  const ramc = norm(gmst + city.lon) * rad;
  const eps = 23.4393 * rad;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(city.lat * rad) * Math.sin(eps))) / rad;
  return signAtLongitude(asc);
};

// Every planet's sign at birth. Without a birth time we use midday and flag a planet that
// changed sign during that day, the same way the moon sign does.
export interface ChartPlanet { key: PlanetKey; sign: Sign; deg: number; retro: boolean; alt: Sign | null }
export const birthChart = (p: Profile): ChartPlanet[] => {
  const t = birthMoment(p);
  return PLANET_KEYS.map((key) => {
    const lon = planetLongitude(key, t);
    const sign = signAtLongitude(lon);
    let alt: Sign | null = null;
    if (!p.time) {
      for (const h of [-12, 12]) {
        const other = signAtLongitude(planetLongitude(key, new Date(t.getTime() + h * 3600000)));
        if (other !== sign) alt = other;
      }
    }
    return { key, sign, deg: lon % 30, retro: isRetrograde(key, t), alt };
  });
};

// ---------- Numerology ----------
const digits = (n: number) => String(n).split("").reduce((s, c) => s + Number(c), 0);
export const reduceNum = (n: number, keepMaster = true): number => {
  while (n > 9 && !(keepMaster && (n === 11 || n === 22 || n === 33))) n = digits(n);
  return n;
};
export const lifePath = (y: number, m: number, d: number) => reduceNum(reduceNum(m) + reduceNum(d) + reduceNum(digits(y)));
export const nameNumber = (name: string) => {
  const sum = [...name.toUpperCase()].reduce((s, c) => {
    const code = c.charCodeAt(0) - 64;
    return code >= 1 && code <= 26 ? s + (((code - 1) % 9) + 1) : s;
  }, 0);
  return sum ? reduceNum(sum) : 0;
};
export const personalYear = (m: number, d: number, year = new Date().getFullYear()) => reduceNum(reduceNum(m) + reduceNum(d) + reduceNum(digits(year)), false);
export const personalMonth = (m: number, d: number, now = new Date()) => reduceNum(personalYear(m, d, now.getFullYear()) + reduceNum(now.getMonth() + 1), false);
export const personalDay = (m: number, d: number, now = new Date()) => reduceNum(personalMonth(m, d, now) + reduceNum(now.getDate()), false);

// ---------- Compatibility ----------
export const compatibility = (a: Sign, b: Sign) => {
  const i = SIGNS.indexOf(a), j = SIGNS.indexOf(b);
  const steps = Math.min(Math.abs(i - j), 12 - Math.abs(i - j));
  const aspect = ASPECTS[steps];
  const rnd = seeded([a.slug, b.slug].sort().join("+"));
  const wobble = () => Math.round((rnd() - 0.5) * 12);
  const clamp = (n: number) => Math.max(35, Math.min(99, n));
  const love = clamp(aspect.score + wobble());
  const friendship = clamp(aspect.score + 4 + wobble());
  const work = clamp(aspect.score + (a.modality === b.modality ? -4 : 3) + wobble());
  return {
    aspect,
    overall: Math.round((love + friendship + work) / 3),
    love, friendship, work,
    elements: ELEMENT_PAIRS[[a.element, b.element].sort().join("+")],
    modalities: MODALITY_PAIRS[modalityKey(a.modality, b.modality)],
  };
};

// A moon drawn for a given age in days: the lit part in gold, the rest in deep indigo.
export const SYNODIC_MONTH = SYNODIC;
export const moonSVG = (age: number, size = 80, label = "") => {
  const r = 40, c = 50;
  const p = age / SYNODIC;
  const k = Math.cos(2 * Math.PI * p); // 1 at new moon, -1 at full
  const rx = Math.abs(k) * r;
  const waxing = p < 0.5;
  const outer = waxing ? 1 : 0;
  const term = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  const lit = `M${c} ${c - r} A${r} ${r} 0 0 ${outer} ${c} ${c + r} A${rx} ${r} 0 0 ${term} ${c} ${c - r}Z`;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>
    <circle cx="${c}" cy="${c}" r="${r}" fill="#2a2155" stroke="#111" stroke-width="3"/>
    <path d="${lit}" fill="#f3d28b"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#111" stroke-width="3"/>
  </svg>`;
};

// Good morning / afternoon / evening.
export const greeting = (d = new Date()) => {
  const h = d.getHours();
  return h < 5 ? "Hello, night owl" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};
