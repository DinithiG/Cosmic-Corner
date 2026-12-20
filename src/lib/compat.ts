// Detailed sun-sign compatibility: five categories, each with a score and an explanation.
// Scores combine the signs' angle on the zodiac wheel, their elements and their modalities.
import type { Sign, Element } from "../data/signs";
import { compatibility } from "./cosmic";

type Cat = "emotional" | "communication" | "romance" | "friendship" | "longterm";

const HARMONY: Record<string, number> = {
  "Fire+Fire": 88, "Earth+Earth": 88, "Air+Air": 86, "Water+Water": 90,
  "Air+Fire": 90, "Earth+Water": 92,
  "Earth+Fire": 58, "Fire+Water": 54, "Air+Earth": 56, "Air+Water": 58,
};
const key = (a: Element, b: Element) => [a, b].sort().join("+");

// How strongly each element leans into each category (1 to 10).
const TRAIT: Record<Element, Record<Cat, number>> = {
  Fire: { emotional: 5, communication: 7, romance: 9, friendship: 9, longterm: 5 },
  Earth: { emotional: 6, communication: 5, romance: 7, friendship: 7, longterm: 10 },
  Air: { emotional: 4, communication: 10, romance: 6, friendship: 9, longterm: 5 },
  Water: { emotional: 10, communication: 6, romance: 8, friendship: 7, longterm: 8 },
};

const STYLE: Record<Cat, Record<Element, string>> = {
  emotional: {
    Fire: "shows feelings fast and openly",
    Earth: "shows care through steady actions rather than words",
    Air: "likes to talk feelings through before feeling them",
    Water: "feels everything deeply and picks up on moods instantly",
  },
  communication: {
    Fire: "is direct, enthusiastic and quick to say what they think",
    Earth: "is practical and to the point",
    Air: "is curious, chatty and loves a good debate",
    Water: "is intuitive and often reads between the lines",
  },
  romance: {
    Fire: "loves grand gestures, adventure and a bit of chase",
    Earth: "loves slow, sensual comfort and thoughtful gifts",
    Air: "loves witty banter, fun dates and new experiences",
    Water: "loves tenderness, devotion and deep intimacy",
  },
  friendship: {
    Fire: "is the hype friend who drags everyone on adventures",
    Earth: "is the reliable friend who always shows up",
    Air: "is the social connector who knows everyone",
    Water: "is the loyal confidant who remembers everything",
  },
  longterm: {
    Fire: "needs freedom and fresh goals to stay happy",
    Earth: "needs security, routine and a shared plan",
    Air: "needs space, variety and a partner who is also a friend",
    Water: "needs emotional safety and lots of reassurance",
  },
};

const VERDICT: Record<Cat, [string, string, string]> = {
  emotional: [
    "You feel understood by each other with very little effort.",
    "There's real warmth here, though you express it differently. Learn each other's way of showing care.",
    "Your emotional languages are quite different. Name feelings out loud rather than expecting the other to guess.",
  ],
  communication: [
    "Conversation flows. You could talk for hours and still have more to say.",
    "You get each other most of the time. Check in when a message lands differently than you meant.",
    "You think in different ways, so misunderstandings can happen. Slow down and ask, 'what did you mean?'",
  ],
  romance: [
    "Strong chemistry and plenty of spark. Keep the fun dates coming.",
    "The attraction is there and grows with time. Surprise each other now and then.",
    "Romance needs a little more effort here, but effort is romantic too. Learn what makes the other feel adored.",
  ],
  friendship: [
    "You'd make brilliant friends: you enjoy the same things and bring out each other's best.",
    "A good, easy friendship with room to grow through shared adventures.",
    "Different social styles, but that means you can introduce each other to new worlds.",
  ],
  longterm: [
    "You want similar things from the future, which makes building a life together feel natural.",
    "Long term can work well if you agree on the big things early and keep talking about them.",
    "You may want different things from the long run. Talk about plans openly and often.",
  ],
};

export const CATS: { key: Cat; label: string; tint: string }[] = [
  { key: "emotional", label: "Emotional connection", tint: "bg-lilac" },
  { key: "communication", label: "Communication", tint: "bg-sky" },
  { key: "romance", label: "Romance", tint: "bg-blush" },
  { key: "friendship", label: "Friendship", tint: "bg-mint" },
  { key: "longterm", label: "Long-term", tint: "bg-butter" },
];

const clamp = (n: number) => Math.max(35, Math.min(98, Math.round(n)));

export const compatDetail = (a: Sign, b: Sign) => {
  const base = compatibility(a, b);
  const harmony = HARMONY[key(a.element, b.element)];
  const sameMod = a.modality === b.modality;
  const scores = {} as Record<Cat, number>;
  for (const { key: c } of CATS) {
    const ta = TRAIT[a.element][c], tb = TRAIT[b.element][c];
    const trait = (ta + tb) * 5 - Math.abs(ta - tb) * 3; // strong and similar is best
    let s = 0.42 * base.overall + 0.33 * harmony + 0.25 * trait;
    if (c === "longterm") s += sameMod ? (a.modality === "Fixed" ? 6 : -4) : 3;
    if (c === "communication" && (a.ruler === "Mercury" || b.ruler === "Mercury")) s += 4;
    if (c === "romance" && [a.ruler, b.ruler].some((r) => r === "Venus" || r === "Mars")) s += 4;
    scores[c] = clamp(s);
  }
  const details = CATS.map(({ key: c, label, tint }) => {
    const n = scores[c];
    const band = n >= 78 ? 0 : n >= 62 ? 1 : 2;
    const style =
      a.element === b.element
        ? `Both of you are ${a.element.toLowerCase()} signs, so each of you ${STYLE[c][a.element]}.`
        : `${a.name} ${STYLE[c][a.element]}, while ${b.name} ${STYLE[c][b.element]}.`;
    return { key: c, label, tint, score: n, text: `${style} ${VERDICT[c][band]}` };
  });
  const sorted = [...details].sort((x, y) => y.score - x.score);
  return { ...base, details, best: sorted.slice(0, 2), grow: sorted.slice(-2).reverse() };
};
