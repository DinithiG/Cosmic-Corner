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
