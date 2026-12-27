// Where the planets were, seen from Earth, in the tropical zodiac.
// Low-precision orbital elements after Paul Schlyter, "How to compute planetary positions",
// with the main Jupiter, Saturn and Uranus perturbations. Good to a few arcminutes for the
// 1900s and 2000s, which is plenty for telling which sign a planet was in.

const rad = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;
const sin = (x: number) => Math.sin(x * rad), cos = (x: number) => Math.cos(x * rad);

// Days since 2000 Jan 0.0 UT.
const dayNumber = (d: Date) => d.getTime() / 86400000 + 2440587.5 - 2451543.5;

type El = { N: number; i: number; w: number; a: number; e: number; M: number };
const ELEMENTS: Record<string, (d: number) => El> = {
  mercury: (d) => ({ N: 48.3313 + 3.24587e-5 * d, i: 7.0047 + 5e-8 * d, w: 29.1241 + 1.01444e-5 * d, a: 0.387098, e: 0.205635 + 5.59e-10 * d, M: 168.6562 + 4.0923344368 * d }),
  venus: (d) => ({ N: 76.6799 + 2.4659e-5 * d, i: 3.3946 + 2.75e-8 * d, w: 54.891 + 1.38374e-5 * d, a: 0.72333, e: 0.006773 - 1.302e-9 * d, M: 48.0052 + 1.6021302244 * d }),
  mars: (d) => ({ N: 49.5574 + 2.11081e-5 * d, i: 1.8497 - 1.78e-8 * d, w: 286.5016 + 2.92961e-5 * d, a: 1.523688, e: 0.093405 + 2.516e-9 * d, M: 18.6021 + 0.5240207766 * d }),
  jupiter: (d) => ({ N: 100.4542 + 2.76854e-5 * d, i: 1.303 - 1.557e-7 * d, w: 273.8777 + 1.64505e-5 * d, a: 5.20256, e: 0.048498 + 4.469e-9 * d, M: 19.895 + 0.0830853001 * d }),
  saturn: (d) => ({ N: 113.6634 + 2.3898e-5 * d, i: 2.4886 - 1.081e-7 * d, w: 339.3939 + 2.97661e-5 * d, a: 9.55475, e: 0.055546 - 9.499e-9 * d, M: 316.967 + 0.0334442282 * d }),
  uranus: (d) => ({ N: 74.0005 + 1.3978e-5 * d, i: 0.7733 + 1.9e-8 * d, w: 96.6612 + 3.0565e-5 * d, a: 19.18171 - 1.55e-8 * d, e: 0.047318 + 7.45e-9 * d, M: 142.5905 + 0.011725806 * d }),
  neptune: (d) => ({ N: 131.7806 + 3.0173e-5 * d, i: 1.77 - 2.55e-7 * d, w: 272.8461 - 6.027e-6 * d, a: 30.05826 + 3.313e-8 * d, e: 0.008606 + 2.15e-9 * d, M: 260.2471 + 0.005995147 * d }),
};

const kepler = (M: number, e: number) => {
  let E = M + (e / rad) * sin(M) * (1 + e * cos(M));
  for (let k = 0; k < 8; k++) E = E - (E - (e / rad) * sin(E) - M) / (1 - e * cos(E));
  return E;
};

// Heliocentric ecliptic longitude, latitude and distance.
const helio = (el: El) => {
  const E = kepler(norm(el.M), el.e);
  const xv = el.a * (cos(E) - el.e), yv = el.a * Math.sqrt(1 - el.e * el.e) * sin(E);
  const v = Math.atan2(yv, xv) / rad, r = Math.hypot(xv, yv);
  const x = r * (cos(el.N) * cos(v + el.w) - sin(el.N) * sin(v + el.w) * cos(el.i));
  const y = r * (sin(el.N) * cos(v + el.w) + cos(el.N) * sin(v + el.w) * cos(el.i));
  const z = r * sin(v + el.w) * sin(el.i);
  return { lon: norm(Math.atan2(y, x) / rad), lat: Math.atan2(z, Math.hypot(x, y)) / rad, r };
};

const sunPos = (d: number) => {
  const w = 282.9404 + 4.70935e-5 * d, e = 0.016709 - 1.151e-9 * d, M = norm(356.047 + 0.9856002585 * d);
  const E = kepler(M, e);
  const xv = cos(E) - e, yv = Math.sqrt(1 - e * e) * sin(E);
  return { lon: norm(Math.atan2(yv, xv) / rad + w), r: Math.hypot(xv, yv) };
};

const pluto = (d: number) => {
  const S = 50.03 + 0.033459652 * d, P = 238.95 + 0.003968789 * d;
  const lon = 238.9508 + 0.00400703 * d - 19.799 * sin(P) + 19.848 * cos(P) + 0.897 * sin(2 * P) - 4.956 * cos(2 * P) + 0.61 * sin(3 * P) + 1.211 * cos(3 * P)
    - 0.341 * sin(4 * P) - 0.19 * cos(4 * P) + 0.128 * sin(5 * P) - 0.034 * cos(5 * P) - 0.038 * sin(6 * P) + 0.031 * cos(6 * P) + 0.02 * sin(S - P) - 0.01 * cos(S - P);
  const lat = -3.9082 - 5.453 * sin(P) - 14.975 * cos(P) + 3.527 * sin(2 * P) + 1.673 * cos(2 * P) - 1.051 * sin(3 * P) + 0.328 * cos(3 * P)
    + 0.179 * sin(4 * P) - 0.292 * cos(4 * P) + 0.019 * sin(5 * P) + 0.1 * cos(5 * P) - 0.031 * sin(6 * P) - 0.026 * cos(6 * P) + 0.011 * cos(S - P);
  const r = 40.72 + 6.68 * sin(P) + 6.9 * cos(P) - 1.18 * sin(2 * P) - 0.03 * cos(2 * P) + 0.15 * sin(3 * P) - 0.14 * cos(3 * P);
  return { lon: norm(lon + 3.82394e-5 * d), lat, r }; // the series is for J2000, so add precession to get the equinox of date
};

export const PLANET_KEYS = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"] as const;
export type PlanetKey = (typeof PLANET_KEYS)[number];

const heliocentric = (key: PlanetKey, d: number) => {
  if (key === "pluto") return pluto(d);
  const h = helio(ELEMENTS[key](d));
  if (key === "jupiter" || key === "saturn" || key === "uranus") {
    const Mj = norm(19.895 + 0.0830853001 * d), Ms = norm(316.967 + 0.0334442282 * d), Mu = norm(142.5905 + 0.011725806 * d);
    if (key === "jupiter") h.lon += -0.332 * sin(2 * Mj - 5 * Ms - 67.6) - 0.056 * sin(2 * Mj - 2 * Ms + 21) + 0.042 * sin(3 * Mj - 5 * Ms + 21)
      - 0.036 * sin(Mj - 2 * Ms) + 0.022 * cos(Mj - Ms) + 0.023 * sin(2 * Mj - 3 * Ms + 52) - 0.016 * sin(Mj - 5 * Ms - 69);
    if (key === "saturn") {
      h.lon += 0.812 * sin(2 * Mj - 5 * Ms - 67.6) - 0.229 * cos(2 * Mj - 4 * Ms - 2) + 0.119 * sin(Mj - 2 * Ms - 3) + 0.046 * sin(2 * Mj - 6 * Ms - 69) + 0.014 * sin(Mj - 3 * Ms + 32);
      h.lat += -0.02 * cos(2 * Mj - 4 * Ms - 2) + 0.018 * sin(2 * Mj - 6 * Ms - 49);
    }
    if (key === "uranus") h.lon += 0.04 * sin(Ms - 2 * Mu + 6) + 0.035 * sin(Ms - 3 * Mu + 33) - 0.015 * sin(Mj - Mu + 20);
  }
  return h;
};

// Geocentric ecliptic longitude in degrees (0 = 0° Aries).
export const planetLongitude = (key: PlanetKey, date: Date) => {
  const d = dayNumber(date);
  const h = heliocentric(key, d), s = sunPos(d);
  const x = h.r * cos(h.lat) * cos(h.lon) + s.r * cos(s.lon);
  const y = h.r * cos(h.lat) * sin(h.lon) + s.r * sin(s.lon);
  return norm(Math.atan2(y, x) / rad);
};

export const sunLongitudeAt = (date: Date) => sunPos(dayNumber(date)).lon;

// Moving backwards against the stars, as seen from Earth.
export const isRetrograde = (key: PlanetKey, date: Date) => {
  const a = planetLongitude(key, date), b = planetLongitude(key, new Date(date.getTime() + 86400000));
  return ((b - a + 540) % 360) - 180 < 0;
};
