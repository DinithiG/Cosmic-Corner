// Birth chart reading: what each planet means in each sign, and how the whole chart fits together.
// Original text written for this site, for fun and reflection.
import { SIGNS, type Sign } from "./signs";

// How each sign colours whatever planet sits in it.
export const STYLE: Record<string, { short: string; manner: string; need: string; gift: string }> = {
  aries: { short: "boldly", manner: "boldly and directly", need: "a challenge to rise to", gift: "courage and fresh starts" },
  taurus: { short: "steadily", manner: "slowly, steadily and with all your senses", need: "comfort, beauty and security", gift: "patience and staying power" },
  gemini: { short: "quickly", manner: "quickly and curiously, with plenty of talk", need: "variety and good conversation", gift: "curiosity and quick thinking" },
  cancer: { short: "gently", manner: "gently and protectively, led by feeling", need: "closeness and a safe place to belong", gift: "care and emotional wisdom" },
  leo: { short: "warmly", manner: "warmly and generously, with a little drama", need: "appreciation and room to shine", gift: "warmth and creative confidence" },
  virgo: { short: "carefully", manner: "carefully and practically, with an eye for detail", need: "a useful job to do well", gift: "skill, care and good judgement" },
  libra: { short: "gracefully", manner: "gracefully and fairly, ideally with a partner", need: "harmony, beauty and fairness", gift: "balance and the art of getting along" },
  scorpio: { short: "intensely", manner: "intensely and privately, all the way or not at all", need: "depth, honesty and trust", gift: "emotional depth and inner strength" },
  sagittarius: { short: "freely", manner: "freely and honestly, with big-picture optimism", need: "adventure and room to explore", gift: "optimism and a love of learning" },
  capricorn: { short: "patiently", manner: "seriously and patiently, with a long-term plan", need: "a clear goal and real respect", gift: "discipline and quiet ambition" },
  aquarius: { short: "independently", manner: "independently and inventively, on your own terms", need: "freedom, friendship and new ideas", gift: "originality and a big heart for people" },
  pisces: { short: "imaginatively", manner: "softly and imaginatively, with deep empathy", need: "kindness, magic and a little escape", gift: "compassion and imagination" },
};

export interface PlanetInfo { key: string; name: string; glyph: string; area: string; generational?: boolean; text: (s: Sign) => string }

export const PLANETS: PlanetInfo[] = [
  { key: "mercury", name: "Mercury", glyph: "☿", area: "mind and words", text: (s) => `You think and speak ${STYLE[s.slug].manner}. You learn best with ${STYLE[s.slug].need}.` },
  { key: "venus", name: "Venus", glyph: "♀", area: "love and taste", text: (s) => `You love ${STYLE[s.slug].manner}. You feel most cherished with ${STYLE[s.slug].need}.` },
  { key: "mars", name: "Mars", glyph: "♂", area: "drive and courage", text: (s) => `You go after what you want ${STYLE[s.slug].manner}. Your energy switches on with ${STYLE[s.slug].need}.` },
  { key: "jupiter", name: "Jupiter", glyph: "♃", area: "luck and growth", text: (s) => `Luck finds you through ${STYLE[s.slug].gift}. Life grows when you make room for ${STYLE[s.slug].need}.` },
  { key: "saturn", name: "Saturn", glyph: "♄", area: "lessons and mastery", text: (s) => `Your big life lesson is building ${STYLE[s.slug].gift}. It comes slowly, but it becomes one of your deepest strengths.` },
  { key: "uranus", name: "Uranus", glyph: "♅", area: "change and freedom", generational: true, text: (s) => `Your generation shakes things up through ${STYLE[s.slug].gift}.` },
  { key: "neptune", name: "Neptune", glyph: "♆", area: "dreams and ideals", generational: true, text: (s) => `Your generation dreams of a world with more ${STYLE[s.slug].need}.` },
  { key: "pluto", name: "Pluto", glyph: "♇", area: "power and rebirth", generational: true, text: (s) => `Your generation transforms the world through ${STYLE[s.slug].gift}.` },
];

export const SUN_TEXT = (s: Sign) => `Your core self shines ${STYLE[s.slug].manner}. You feel most alive with ${STYLE[s.slug].need}.`;

export const ELEMENT_TEXT: Record<string, { lead: string; low: string }> = {
  Fire: { lead: "Fire leads your chart: you are warm, brave and full of spark. You learn by doing and you light other people up.", low: "There is little fire in your chart, so motivation can dip. Movement, sunshine and fun goals help you get going." },
  Earth: { lead: "Earth leads your chart: you are grounded, practical and loyal. You build things that last and people rely on you.", low: "There is little earth in your chart, so routines and practical plans may not come naturally. Small daily habits make a big difference." },
  Air: { lead: "Air leads your chart: you live in ideas, words and connections. You need people to talk to and room to think.", low: "There is little air in your chart, so you may feel more than you explain. Writing things down or talking them out helps." },
  Water: { lead: "Water leads your chart: you feel deeply and read people well. Your intuition is your superpower.", low: "There is little water in your chart, so you may keep feelings at arm's length. Make time to notice what you really feel." },
};

export const MODE_TEXT: Record<string, string> = {
  Cardinal: "Most of your planets are in cardinal signs, which makes you a starter: you see what needs to happen and get it moving.",
  Fixed: "Most of your planets are in fixed signs, which makes you a keeper: loyal and determined, you see things through.",
  Mutable: "Most of your planets are in mutable signs, which makes you an adapter: flexible and open, you change with life and help others do the same.",
};

// Same element: easy. Fire+air and earth+water support each other. Other pairs pull in different directions.
export const SUN_MOON = (sun: Sign, moon: Sign) => {
  if (sun.element === moon.element) return `Your sun and moon are both ${sun.element.toLowerCase()} signs, so what you want and what you need usually agree. People find you easy to read.`;
  const pair = [sun.element, moon.element].sort().join("+");
  if (pair === "Air+Fire" || pair === "Earth+Water") return `Your ${sun.element.toLowerCase()} sun and ${moon.element.toLowerCase()} moon support each other, so your head and heart make a good team.`;
  return `Your ${sun.element.toLowerCase()} sun and ${moon.element.toLowerCase()} moon pull in different directions at times: one part of you wants ${STYLE[sun.slug].need}, another needs ${STYLE[moon.slug].need}. Making room for both is part of your story.`;
};

export const signOf = (lon: number) => SIGNS[Math.floor((((lon % 360) + 360) % 360) / 30)];

// "and" before the last item: a, b and c.
export const andList = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

// "you think and love boldly, and act steadily": verbs that share a style are grouped.
export const howYouDo = (pairs: [string, Sign][]) => {
  const groups = new Map<string, string[]>();
  for (const [verb, s] of pairs) groups.set(STYLE[s.slug].short, [...(groups.get(STYLE[s.slug].short) || []), verb]);
  const parts = [...groups].map(([adv, verbs]) => `${andList(verbs)} ${adv}`);
  return parts.length > 2 ? `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}` : parts.join(", and ");
};
