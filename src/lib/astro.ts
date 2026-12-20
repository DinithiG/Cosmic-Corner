// Astronomy for the moon page, after Jean Meeus, "Astronomical Algorithms" (2nd ed.):
// true new and full moons (ch. 49, accurate to about a minute), eclipses (ch. 54),
// solstices and equinoxes (ch. 27, mean values, accurate to within an hour or so) and
// the Sun's position (ch. 25, low precision). Everything runs in the browser.

const rad = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;
const DELTA_T = 70 / 86400; // TT minus UT in days, close enough for the 2000s
export const jdToDate = (jde: number) => new Date((jde - DELTA_T - 2440587.5) * 86400000);
export const dateToJd = (d: Date) => d.getTime() / 86400000 + 2440587.5;

// ---------- New and full moons ----------
const phaseTerms = (k: number) => {
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = norm(2.5534 + 29.1053567 * k - 0.0000014 * T * T - 0.00000011 * T ** 3) * rad;
  const Mp = norm(201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 0.000000058 * T ** 4) * rad;
  const F = norm(160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 0.000000011 * T ** 4) * rad;
  const O = norm(124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3) * rad;
  const jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
  return { T, E, M, Mp, F, O, jde };
};

// k is a whole number for a new moon and a whole number plus 0.5 for a full moon.
export const truePhase = (k: number) => {
  const { E, M, Mp, F, O, jde } = phaseTerms(k);
  const full = Math.abs(k % 1) > 0.25;
  const s = Math.sin;
  const c = full
    ? -0.40614 * s(Mp) + 0.17302 * E * s(M) + 0.01614 * s(2 * Mp) + 0.01043 * s(2 * F) + 0.00734 * E * s(Mp - M)
      - 0.00515 * E * s(Mp + M) + 0.00209 * E * E * s(2 * M) - 0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F)
      + 0.00056 * E * s(2 * Mp + M) - 0.00042 * s(3 * Mp) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F)
      - 0.00024 * E * s(2 * Mp - M) - 0.00017 * s(O) - 0.00007 * s(Mp + 2 * M) + 0.00004 * s(2 * Mp - 2 * F)
      + 0.00004 * s(3 * M) + 0.00003 * s(Mp + M - 2 * F) + 0.00003 * s(2 * Mp + 2 * F) - 0.00003 * s(Mp + M + 2 * F)
      + 0.00003 * s(Mp - M + 2 * F) - 0.00002 * s(Mp - M - 2 * F) - 0.00002 * s(3 * Mp + M) + 0.00002 * s(4 * Mp)
    : -0.4072 * s(Mp) + 0.17241 * E * s(M) + 0.01608 * s(2 * Mp) + 0.01039 * s(2 * F) + 0.00739 * E * s(Mp - M)
      - 0.00514 * E * s(Mp + M) + 0.00208 * E * E * s(2 * M) - 0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F)
      + 0.00056 * E * s(2 * Mp + M) - 0.00042 * s(3 * Mp) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F)
      - 0.00024 * E * s(2 * Mp - M) - 0.00017 * s(O) - 0.00007 * s(Mp + 2 * M) + 0.00004 * s(2 * Mp - 2 * F)
      + 0.00004 * s(3 * M) + 0.00003 * s(Mp + M - 2 * F) + 0.00003 * s(2 * Mp + 2 * F) - 0.00003 * s(Mp + M + 2 * F)
      + 0.00003 * s(Mp - M + 2 * F) - 0.00002 * s(Mp - M - 2 * F) - 0.00002 * s(3 * Mp + M) + 0.00002 * s(4 * Mp);
  return jde + c;
};

const kNear = (d: Date) => Math.floor((dateToJd(d) - 2451550.09766) / 29.530588861);

export type LunarEvent = { type: "new" | "full"; date: Date; k: number; eclipse: Eclipse | null };

// All new and full moons from `from` onwards, `count` of them.
export const upcomingPhases = (from: Date, count: number): LunarEvent[] => {
  const out: LunarEvent[] = [];
  const t = dateToJd(from);
  for (let k = kNear(from) - 1; out.length < count; k += 0.5) {
    const jde = truePhase(k);
    if (jde - DELTA_T < t) continue;
    out.push({ type: k % 1 === 0 ? "new" : "full", date: jdToDate(jde), k, eclipse: eclipseAt(k) });
  }
  return out;
};

// The most recent true new moon on or before `d`.
export const previousNewMoon = (d: Date) => {
  const t = dateToJd(d);
  let k = kNear(d) + 1;
  while (truePhase(k) - DELTA_T > t) k--;
  return jdToDate(truePhase(k));
};

// ---------- Eclipses ----------
export type Eclipse = { kind: "solar" | "lunar"; type: string };
export const eclipseAt = (k: number): Eclipse | null => {
  const { E, M, Mp, F, O } = phaseTerms(k);
  const full = Math.abs(k % 1) > 0.25;
  if (Math.abs(Math.sin(F)) > 0.36) return null; // the Moon is too far from a node
  const F1 = F - 0.02665 * Math.sin(O) * rad;
  const s = Math.sin, c = Math.cos;
  const P = 0.207 * E * s(M) + 0.0024 * E * s(2 * M) - 0.0392 * s(Mp) + 0.0116 * s(2 * Mp) - 0.0073 * E * s(Mp + M) + 0.0067 * E * s(Mp - M) + 0.0118 * s(2 * F1);
  const Q = 5.2207 - 0.0048 * E * c(M) + 0.002 * E * c(2 * M) - 0.3299 * c(Mp) - 0.006 * E * c(Mp + M) + 0.0041 * E * c(Mp - M);
  const W = Math.abs(c(F1));
  const gamma = (P * c(F1) + Q * s(F1)) * (1 - 0.0048 * W);
  const u = 0.0059 + 0.0046 * E * c(M) - 0.0182 * c(Mp) + 0.0004 * c(2 * Mp) - 0.0005 * c(M + Mp);
  const g = Math.abs(gamma);
  if (!full) {
    if (g > 1.5433 + u) return null;
    if (g < 0.9972) return { kind: "solar", type: u < 0 ? "Total solar eclipse" : u > 0.0047 ? "Annular solar eclipse" : "Hybrid solar eclipse" };
    return { kind: "solar", type: "Partial solar eclipse" };
  }
  const penumbral = (1.5573 + u - g) / 0.545;
  const umbral = (1.0128 - u - g) / 0.545;
  if (penumbral <= 0) return null;
  return { kind: "lunar", type: umbral >= 1 ? "Total lunar eclipse" : umbral > 0 ? "Partial lunar eclipse" : "Penumbral lunar eclipse" };
};

// ---------- Seasons ----------
export const SEASON_NAMES = ["March equinox", "June solstice", "September equinox", "December solstice"];
export const seasons = (year: number) => {
  const Y = (year - 2000) / 1000;
  const mean = [
    2451623.80984 + 365242.37404 * Y + 0.05169 * Y * Y - 0.00411 * Y ** 3 - 0.00057 * Y ** 4,
    2451716.56767 + 365241.62603 * Y + 0.00325 * Y * Y + 0.00888 * Y ** 3 - 0.0003 * Y ** 4,
    2451810.21715 + 365242.01767 * Y - 0.11575 * Y * Y + 0.00337 * Y ** 3 + 0.00078 * Y ** 4,
    2451900.05952 + 365242.74049 * Y - 0.06223 * Y * Y - 0.00823 * Y ** 3 + 0.00032 * Y ** 4,
  ];
  return mean.map((jde, i) => ({ name: SEASON_NAMES[i], date: jdToDate(jde) }));
};

// ---------- The Sun ----------
export const sunLongitude = (d: Date) => {
  const T = (dateToJd(d) - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T;
  const M = (357.52911 + 35999.05029 * T) * rad;
  const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  return norm(L0 + C);
};

// Supermoon: a full moon close to perigee. Uses the Moon's distance from its mean anomaly.
export const moonDistanceKm = (d: Date) => {
  const D0 = dateToJd(d) - 2451545;
  const Mp = (134.963 + 13.064993 * D0) * rad;
  const Dm = (297.85 + 12.190749 * D0) * rad;
  const M = (357.529 + 0.98560028 * D0) * rad;
  return 385001 - 20905 * Math.cos(Mp) - 3699 * Math.cos(2 * Dm - Mp) - 2956 * Math.cos(2 * Dm) - 570 * Math.cos(2 * Mp) + 246 * Math.cos(2 * Mp - 2 * Dm) - 205 * Math.cos(M - 2 * Dm);
};
