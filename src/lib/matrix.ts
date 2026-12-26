// The destiny matrix: a birth date mapped onto the 22 major arcana, laid out as a diamond
// (personal points) over a square (family lines), with an age ring around the outside.
// Pure maths, no DOM, so it can be tested on its own.

const digitSum = (n: number) => String(n).split("").reduce((s, c) => s + Number(c), 0);
// Every value stays between 1 and 22. Anything bigger is reduced by adding its digits.
export const reduce22 = (n: number): number => {
  while (n > 22) n = digitSum(n);
  return n === 0 ? 22 : n;
};

export interface MatrixPoint { n: number; calc: string }
export interface AgePoint { n: number; at: number; label: string; edge: number; step: number }
export interface Chakra { key: string; name: string; theme: string; colour: string; physics: number; energy: number; emotions: number }

// Positions along each edge of the age ring (in years after the edge's start), and how they are labelled.
const STEPS: { at: number; label: (a: number) => string }[] = [
  { at: 0, label: (a) => `${a}` },
  { at: 1.25, label: (a) => `${a + 1}-${a + 2.5}` },
  { at: 2.5, label: (a) => `${a + 2.5}-${a + 3.5}` },
  { at: 3.75, label: (a) => `${a + 3.5}-${a + 4}` },
  { at: 5, label: (a) => `${a + 5}` },
  { at: 6.25, label: (a) => `${a + 6}-${a + 7.5}` },
  { at: 7.5, label: (a) => `${a + 7.5}-${a + 8.5}` },
  { at: 8.75, label: (a) => `${a + 8.5}-${a + 9}` },
];

export const destinyMatrix = (y: number, m: number, d: number) => {
  const p: Record<string, MatrixPoint> = {};
  const raw = (n: number) => (n > 22 ? `${n} → ${reduce22(n)}` : `${n}`);
  const set = (k: string, terms: string[], sum: number) => {
    p[k] = { n: reduce22(sum), calc: `${terms.join(" + ")} = ${raw(sum)}` };
    return p[k].n;
  };
  const v = (k: string) => p[k].n;

  // The diamond: four outer points and the centre
  set("A", [`day ${d}`], d);
  set("B", [`month ${m}`], m);
  set("C", [String(y).split("").join(" + ")], digitSum(y));
  set("D", ["A", "B", "C"], v("A") + v("B") + v("C"));
  set("E", ["A", "B", "C", "D"], v("A") + v("B") + v("C") + v("D"));

  // Lines from each outer point towards the centre
  for (const k of ["A", "B", "C", "D"]) {
    set(`${k}2`, [k, "E"], v(k) + v("E"));
    set(`${k}1`, [k, `${k}2`], v(k) + v(`${k}2`));
  }
  set("A3", ["A2", "E"], v("A2") + v("E"));
  set("B3", ["B2", "E"], v("B2") + v("E"));

  // The square: family lines in the corners, and its own centre
  set("F", ["A", "B"], v("A") + v("B"));
  set("G", ["B", "C"], v("B") + v("C"));
  set("H", ["C", "D"], v("C") + v("D"));
  set("I", ["D", "A"], v("D") + v("A"));
  set("J", ["F", "G", "H", "I"], v("F") + v("G") + v("H") + v("I"));
  set("K", ["E", "J"], v("E") + v("J"));
  for (const k of ["F", "G", "H", "I"]) {
    set(`${k}2`, [k, "J"], v(k) + v("J"));
    set(`${k}1`, [k, `${k}2`], v(k) + v(`${k}2`));
  }

  // Love and money: the line between the two lower orange points
  set("X", ["C2", "D2"], v("C2") + v("D2"));
  set("M", ["X", "C2"], v("X") + v("C2")); // money
  set("L", ["X", "D2"], v("X") + v("D2")); // love

  // The age ring: A (birth) → F (10) → B (20) → G (30) → C (40) → H (50) → D (60) → I (70) → back to A at 80
  const ring = ["A", "F", "B", "G", "C", "H", "D", "I"];
  const ages: AgePoint[] = [];
  ring.forEach((k, edge) => {
    const start = v(k), end = v(ring[(edge + 1) % 8]);
    const mid = reduce22(start + end);
    const q1 = reduce22(start + mid), q3 = reduce22(mid + end);
    const vals = [start, reduce22(start + q1), q1, reduce22(q1 + mid), mid, reduce22(mid + q3), q3, reduce22(q3 + end)];
    const a = edge * 10;
    vals.forEach((n, step) => ages.push({ n, at: a + STEPS[step].at, label: STEPS[step].label(a), edge, step }));
  });

  // Health map: physical (the horizontal line) and energy (the vertical line) for each chakra
  const C7: [string, string, string, string, string, string][] = [
    ["sahasrara", "Sahasrara · crown", "spirituality, meaning, connection", "#b48cff", "A", "B"],
    ["ajna", "Ajna · third eye", "intuition, vision, clear thinking", "#7d9bff", "A1", "B1"],
    ["vishuddha", "Vishuddha · throat", "self-expression, communication", "#6fd6ea", "A2", "B2"],
    ["anahata", "Anahata · heart", "love, relationships, self-acceptance", "#9be07a", "A3", "B3"],
    ["manipura", "Manipura · solar plexus", "confidence, willpower, status", "#ffd84d", "E", "E"],
    ["svadhisthana", "Svadhisthana · sacral", "pleasure, creativity, money flow", "#ffae5c", "C2", "D2"],
    ["muladhara", "Muladhara · root", "the body, safety, survival", "#ff7a7a", "C", "D"],
  ];
  const chakras: Chakra[] = C7.map(([key, name, theme, colour, ph, en]) => ({
    key, name, theme, colour, physics: v(ph), energy: v(en), emotions: reduce22(v(ph) + v(en)),
  }));
  const total = {
    physics: reduce22(chakras.reduce((s, c) => s + c.physics, 0)),
    energy: reduce22(chakras.reduce((s, c) => s + c.energy, 0)),
    emotions: reduce22(chakras.reduce((s, c) => s + c.emotions, 0)),
  };

  // Purposes
  const sky = reduce22(v("B") + v("D")), earth = reduce22(v("A") + v("C"));
  const personal = reduce22(sky + earth);
  const male = reduce22(v("F") + v("H")), female = reduce22(v("G") + v("I"));
  const social = reduce22(male + female);
  const spiritual = reduce22(personal + social);
  const planetary = reduce22(social + spiritual);

  return { p, ages, chakras, total, purposes: { sky, earth, personal, male, female, social, spiritual, planetary } };
};
export type DestinyMatrix = ReturnType<typeof destinyMatrix>;

// The age point that covers someone's current age (the ring restarts after 80).
export const currentAgePoint = (ages: AgePoint[], age: number) => {
  const a = ((age % 80) + 80) % 80;
  let best = ages[0];
  for (const pt of ages) if (pt.at <= a + 1e-9) best = pt;
  return best;
};
