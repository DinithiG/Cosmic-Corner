// Saju (사주), the Four Pillars of Destiny: year, month, day and hour, each a heavenly stem
// over an earthly branch. The year and month follow the solar calendar: the year turns at
// Ipchun (입춘, the sun at 315°, around 4 February) and each month starts at a solar term
// (the sun at 315°, 345°, 15° and so on). Days count on from the sixty-day cycle, and the
// hour pillar needs a birth time. Everything runs in the browser.
import { sunLongitude } from "./astro";

export type Element = "Wood" | "Fire" | "Earth" | "Metal" | "Water";

export const STEMS = [
  { han: "甲", ko: "갑", el: "Wood", yang: true }, { han: "乙", ko: "을", el: "Wood", yang: false },
  { han: "丙", ko: "병", el: "Fire", yang: true }, { han: "丁", ko: "정", el: "Fire", yang: false },
  { han: "戊", ko: "무", el: "Earth", yang: true }, { han: "己", ko: "기", el: "Earth", yang: false },
  { han: "庚", ko: "경", el: "Metal", yang: true }, { han: "辛", ko: "신", el: "Metal", yang: false },
  { han: "壬", ko: "임", el: "Water", yang: true }, { han: "癸", ko: "계", el: "Water", yang: false },
] as const;

export const BRANCHES = [
  { han: "子", ko: "자", animal: "Rat", el: "Water" }, { han: "丑", ko: "축", animal: "Ox", el: "Earth" },
  { han: "寅", ko: "인", animal: "Tiger", el: "Wood" }, { han: "卯", ko: "묘", animal: "Rabbit", el: "Wood" },
  { han: "辰", ko: "진", animal: "Dragon", el: "Earth" }, { han: "巳", ko: "사", animal: "Snake", el: "Fire" },
  { han: "午", ko: "오", animal: "Horse", el: "Fire" }, { han: "未", ko: "미", animal: "Goat", el: "Earth" },
  { han: "申", ko: "신", animal: "Monkey", el: "Metal" }, { han: "酉", ko: "유", animal: "Rooster", el: "Metal" },
  { han: "戌", ko: "술", animal: "Dog", el: "Earth" }, { han: "亥", ko: "해", animal: "Pig", el: "Water" },
] as const;

export interface Pillar { stem: number; branch: number }
export interface Saju { year: Pillar; month: Pillar; day: Pillar; hour: Pillar | null }

const mod = (n: number, m: number) => ((n % m) + m) % m;
const fromCycle = (i: number): Pillar => ({ stem: mod(i, 10), branch: mod(i, 12) });

// birthday is the local calendar date (YYYY-MM-DD), time the local clock time (HH:MM) if known,
// and moment the real instant of birth, used for the sun's position.
export const saju = (birthday: string, time: string | undefined, moment: Date): Saju => {
  const [y, m, d] = birthday.split("-").map(Number);
  const sun = sunLongitude(moment);

  // Before Ipchun you still belong to the previous solar year.
  const beforeIpchun = m < 3 && !(sun >= 315 && sun < 360);
  const sy = beforeIpchun ? y - 1 : y;
  const year = fromCycle(sy - 4); // 1984 was 甲子

  // Solar month: 0 = 寅 (Tiger month, from Ipchun), 1 = 卯, ...
  const mi = Math.floor(mod(sun - 315, 360) / 30);
  const firstStem = mod(year.stem * 2 + 2, 10); // 甲/己 years start with 丙寅, 乙/庚 with 戊寅, ...
  const month = { stem: mod(firstStem + mi, 10), branch: mod(2 + mi, 12) };

  // Day: Julian day number + 49, mod 60, gives the cycle position (1 October 1949 was 甲子).
  const jdn = Math.round(Date.UTC(y, m - 1, d) / 86400000 + 2440588);
  const day = fromCycle(jdn + 49);

  let hour: Pillar | null = null;
  if (time) {
    const [hh, mm] = time.split(":").map(Number);
    const branch = Math.floor(mod(hh * 60 + mm + 60, 1440) / 120); // 子 hour is 23:00-00:59
    hour = { stem: mod(day.stem * 2 + branch, 10), branch };
  }
  return { year, month, day, hour };
};

// Count the five elements across all the stems and branches.
export const elementCount = (s: Saju) => {
  const count: Record<Element, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  for (const p of [s.year, s.month, s.day, s.hour]) {
    if (!p) continue;
    count[STEMS[p.stem].el]++;
    count[BRANCHES[p.branch].el]++;
  }
  return count;
};

export const pillarName = (p: Pillar) => `${STEMS[p.stem].han}${BRANCHES[p.branch].han}`;
export const pillarKo = (p: Pillar) => `${STEMS[p.stem].ko}${BRANCHES[p.branch].ko}`;

// ---------- Deeper Saju: ten gods, hidden stems, life stages, special stars, luck cycles ----------

// Position in the sixty-pair cycle for a stem and branch (they share parity).
export const cycleIndex = (p: Pillar) => mod(6 * p.stem - 5 * p.branch, 60);
export const pillarAt = (i: number): Pillar => fromCycle(i);

const EL_ORDER: Element[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
const elIdx = (e: string) => EL_ORDER.indexOf(e as Element);

// The ten gods (십신): how any stem relates to the day master.
export type TenGod = "비견" | "겁재" | "식신" | "상관" | "편재" | "정재" | "편관" | "정관" | "편인" | "정인";
export const tenGod = (dayStem: number, stem: number): TenGod => {
  const a = STEMS[dayStem], b = STEMS[stem];
  const rel = mod(elIdx(b.el) - elIdx(a.el), 5); // 0 same, 1 I produce, 2 I control, 3 controls me, 4 produces me
  const pairs = [["비견", "겁재"], ["식신", "상관"], ["편재", "정재"], ["편관", "정관"], ["편인", "정인"]] as const;
  return pairs[rel][a.yang === b.yang ? 0 : 1]; // same polarity first, opposite second
};
export const GOD_GROUP: Record<TenGod, "self" | "output" | "wealth" | "power" | "resource"> = {
  비견: "self", 겁재: "self", 식신: "output", 상관: "output", 편재: "wealth", 정재: "wealth", 편관: "power", 정관: "power", 편인: "resource", 정인: "resource",
};

// Hidden stems (지장간), main energy last. The main one stands for the branch in ten-god counts.
export const HIDDEN: number[][] = [
  [8, 9], [9, 7, 5], [4, 2, 0], [0, 1], [1, 9, 4], [4, 6, 2], [2, 5, 3], [3, 1, 5], [4, 8, 6], [6, 7], [7, 3, 4], [4, 0, 8],
];
export const mainStem = (branch: number) => HIDDEN[branch][HIDDEN[branch].length - 1];

// The twelve life stages (12운성) of the day master in each branch.
const BIRTH_AT = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // where each stem's "birth" stage falls
export const lifeStage = (dayStem: number, branch: number) =>
  STEMS[dayStem].yang ? mod(branch - BIRTH_AT[dayStem], 12) : mod(BIRTH_AT[dayStem] - branch, 12);

// Ten-god tally over the seven characters that are not the day master itself.
export const godCount = (s: Saju) => {
  const count = { self: 0, output: 0, wealth: 0, power: 0, resource: 0 };
  const ds = s.day.stem;
  for (const p of [s.year, s.month, s.hour]) if (p) count[GOD_GROUP[tenGod(ds, p.stem)]]++;
  for (const p of [s.year, s.month, s.day, s.hour]) if (p) count[GOD_GROUP[tenGod(ds, mainStem(p.branch))]]++;
  return count;
};

// Special stars (신살), the classic ones most sites show.
const TRINE = (b: number) => [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]].findIndex((g) => g.includes(b));
const PEACH = [9, 3, 6, 0], HORSE = [2, 8, 11, 5], CANOPY = [4, 10, 1, 7];
const NOBLE: number[][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [2, 6], [3, 5], [3, 5]];
export type StarKey = "peach" | "horse" | "canopy" | "noble";
export const specialStars = (s: Saju) => {
  const pillars = [s.year, s.month, s.day, s.hour].filter(Boolean) as Pillar[];
  const branches = pillars.map((p) => p.branch);
  const found: Record<StarKey, number[]> = { peach: [], horse: [], canopy: [], noble: [] };
  for (const base of [s.year.branch, s.day.branch]) {
    const g = TRINE(base);
    for (const [key, table] of [["peach", PEACH], ["horse", HORSE], ["canopy", CANOPY]] as const)
      if (branches.includes(table[g]) && !found[key].includes(table[g])) found[key].push(table[g]);
  }
  for (const b of NOBLE[s.day.stem]) if (branches.includes(b)) found.noble.push(b);
  return found;
};

// Solar terms (절기) that start each Saju month: the sun at 15°, 45°, ... 315°, 345°.
const findSunAt = (target: number, guess: Date) => {
  let t = guess.getTime();
  for (let k = 0; k < 8; k++) {
    const diff = ((target - sunLongitude(new Date(t)) + 540) % 360) - 180;
    t += (diff / 0.98565) * 86400000;
  }
  return new Date(t);
};
export const termsAround = (moment: Date) => {
  const lon = sunLongitude(moment);
  const prevLon = mod(Math.floor((lon - 15) / 30) * 30 + 15, 360);
  const nextLon = mod(prevLon + 30, 360);
  const back = mod(lon - prevLon, 360), ahead = mod(nextLon - lon, 360);
  return {
    prev: findSunAt(prevLon, new Date(moment.getTime() - (back / 0.98565) * 86400000)),
    next: findSunAt(nextLon, new Date(moment.getTime() + (ahead / 0.98565) * 86400000)),
  };
};

// Ten-year luck pillars (대운). Forward for a yang year and a man or a yin year and a woman,
// backward otherwise. The starting age is the days to the nearest solar term, divided by three.
export interface LuckPillar { pillar: Pillar; from: number; to: number }
export const luckPillars = (s: Saju, moment: Date, gender: "female" | "male", count = 9) => {
  const forward = STEMS[s.year.stem].yang === (gender === "male");
  const { prev, next } = termsAround(moment);
  const days = Math.abs(((forward ? next : prev).getTime() - moment.getTime()) / 86400000);
  const start = Math.max(1, Math.round(days / 3));
  const base = cycleIndex(s.month);
  const list: LuckPillar[] = Array.from({ length: count }, (_, k) => ({
    pillar: pillarAt(base + (forward ? k + 1 : -(k + 1))),
    from: start + 10 * k,
    to: start + 10 * k + 9,
  }));
  return { forward, start, list };
};

// The pillar of a calendar year (세운) and of a day (일진).
export const yearPillar = (year: number) => fromCycle(year - 4);
export const dayPillarOf = (y: number, m: number, d: number) => fromCycle(Math.round(Date.UTC(y, m - 1, d) / 86400000 + 2440588) + 49);

// Branch relationships used for compatibility (궁합).
const HARMONY = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
export const branchRelation = (a: number, b: number) => {
  if (a === b) return "same" as const;
  if (HARMONY.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return "harmony" as const;
  if (mod(a - b, 12) === 6) return "clash" as const;
  if (TRINE(a) === TRINE(b)) return "trine" as const;
  return "neutral" as const;
};
