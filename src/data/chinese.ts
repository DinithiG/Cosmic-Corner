// Chinese zodiac: the twelve animals, the five elements and how the animals get on.
import { seasons, upcomingPhases } from "../lib/astro";

export interface Animal {
  slug: string;
  name: string;
  glyph: string; // the Chinese character
  tint: string;
  traits: string[];
  about: string;
  strengths: string;
  watch: string;
  love: string;
  work: string;
}

export const ANIMALS: Animal[] = [
  { slug: "rat", name: "Rat", glyph: "鼠", tint: "bg-sky", traits: ["clever", "quick", "resourceful"],
    about: "First in the zodiac, the Rat won the great race by riding on the Ox's back and hopping off at the finish line. Rats are sharp, charming and always spot the opportunity first.",
    strengths: "Quick thinking, adaptable, great with money and people.", watch: "Can overthink, and may be a little too clever for their own good.",
    love: "Romantic and loyal once committed, though they take time to trust.", work: "Natural strategists who thrive in fast-moving jobs." },
  { slug: "ox", name: "Ox", glyph: "牛", tint: "bg-mint", traits: ["steady", "honest", "patient"],
    about: "The Ox is the zodiac's quiet worker: dependable, strong and unhurried. They get there in the end, and when they do, it lasts.",
    strengths: "Reliable, hard-working and calm under pressure.", watch: "Stubborn, and slow to let go of a grudge.",
    love: "Shows love through actions and loyalty rather than grand words.", work: "Excellent at long projects that need patience and care." },
  { slug: "tiger", name: "Tiger", glyph: "虎", tint: "bg-peach", traits: ["brave", "bold", "passionate"],
    about: "Tigers are fearless and magnetic, born leaders with a rebellious streak. Life with a Tiger is never boring.",
    strengths: "Courageous, generous and full of energy.", watch: "Impulsive, and can act before thinking.",
    love: "Passionate and protective, with a big heart.", work: "Thrives when leading, competing or starting something new." },
  { slug: "rabbit", name: "Rabbit", glyph: "兔", tint: "bg-blush", traits: ["gentle", "elegant", "kind"],
    about: "The Rabbit is graceful, gentle and quietly lucky. They love peace, beauty and a cosy home.",
    strengths: "Kind, tactful, artistic and thoughtful.", watch: "Avoids conflict, sometimes to their own cost.",
    love: "Tender and romantic, looking for a calm, loving partnership.", work: "Great in creative, diplomatic or caring roles." },
  { slug: "dragon", name: "Dragon", glyph: "龍", tint: "bg-butter", traits: ["confident", "lucky", "ambitious"],
    about: "The only mythical animal in the zodiac and the luckiest sign of all. Dragons are bold, charismatic and dream big.",
    strengths: "Confident, inspiring and full of vision.", watch: "Can be proud and impatient with others.",
    love: "Exciting and generous, but needs admiration.", work: "Born for the spotlight and big ambitions." },
  { slug: "snake", name: "Snake", glyph: "蛇", tint: "bg-lilac", traits: ["wise", "intuitive", "graceful"],
    about: "Snakes are calm, wise and mysterious. They think deeply, move carefully and rarely get it wrong.",
    strengths: "Intuitive, elegant and very perceptive.", watch: "Private to the point of secretive, and can be jealous.",
    love: "Deeply devoted, with a quiet, intense charm.", work: "Thrives in research, strategy and anything needing insight." },
  { slug: "horse", name: "Horse", glyph: "馬", tint: "bg-peach", traits: ["free", "energetic", "warm"],
    about: "The Horse is lively, social and loves freedom. They're happiest on the move, with friends and new horizons.",
    strengths: "Cheerful, independent and hard-working.", watch: "Restless, and can lose interest quickly.",
    love: "Falls fast and needs a partner who gives them room to roam.", work: "Great in jobs with travel, variety and people." },
  { slug: "goat", name: "Goat", glyph: "羊", tint: "bg-mint", traits: ["creative", "calm", "caring"],
    about: "Also called the Sheep, the Goat is gentle, artistic and kind-hearted, with a rich inner world.",
    strengths: "Creative, empathetic and easy to be around.", watch: "Worries a lot and can be indecisive.",
    love: "Soft-hearted and devoted, looking for security.", work: "Flourishes in creative and caring work." },
  { slug: "monkey", name: "Monkey", glyph: "猴", tint: "bg-sky", traits: ["playful", "smart", "curious"],
    about: "Monkeys are witty, inventive and endlessly curious. They solve problems nobody else can, usually with a joke.",
    strengths: "Clever, funny and very adaptable.", watch: "Mischievous, and gets bored easily.",
    love: "Fun and flirty, needs a partner who keeps up.", work: "Brilliant at problem-solving, tech and anything new." },
  { slug: "rooster", name: "Rooster", glyph: "雞", tint: "bg-butter", traits: ["honest", "proud", "hard-working"],
    about: "The Rooster is observant, confident and up before everyone else. They say what they think and do what they say.",
    strengths: "Organised, honest and brave.", watch: "Can be blunt or a perfectionist.",
    love: "Loyal and practical, shows love by looking after you.", work: "Excellent with detail, planning and precision." },
  { slug: "dog", name: "Dog", glyph: "狗", tint: "bg-blush", traits: ["loyal", "fair", "protective"],
    about: "The Dog is the zodiac's best friend: loyal, honest and always on the side of what's right.",
    strengths: "Faithful, kind and dependable.", watch: "Worries, and can be pessimistic.",
    love: "Devoted and protective, in it for the long haul.", work: "Great in roles that help or protect others." },
  { slug: "pig", name: "Pig", glyph: "豬", tint: "bg-lilac", traits: ["generous", "warm", "sincere"],
    about: "Last in the race because they stopped for a snack and a nap, Pigs know how to enjoy life. They're warm, honest and generous to a fault.",
    strengths: "Kind, easy-going and big-hearted.", watch: "Can be naive or over-indulgent.",
    love: "Affectionate and sincere, a truly giving partner.", work: "Brings warmth and fairness to any team." },
];

export const ELEMENTS = [
  { name: "Wood", tint: "bg-mint", text: "growth, kindness and new ideas" },
  { name: "Fire", tint: "bg-peach", text: "passion, energy and charisma" },
  { name: "Earth", tint: "bg-butter", text: "stability, patience and good sense" },
  { name: "Metal", tint: "bg-sky", text: "determination, discipline and strength" },
  { name: "Water", tint: "bg-lilac", text: "wisdom, flexibility and intuition" },
];

// Chinese New Year: the second new moon after the December solstice, counted in China time (UTC+8).
// This traditional rule is right for almost every year; a rare leap-month year can shift it by a month.
const chinaDay = (d: Date) => new Date(d.getTime() + 8 * 3600000).toISOString().slice(0, 10);
export const chineseNewYear = (year: number) => {
  const solstice = seasons(year - 1)[3].date;
  const moons = upcomingPhases(solstice, 8).filter((e) => e.type === "new" && chinaDay(e.date) > chinaDay(solstice));
  return chinaDay(moons[1].date); // YYYY-MM-DD
};

export const chineseSign = (birthday: string) => {
  let [y] = birthday.split("-").map(Number);
  if (birthday < chineseNewYear(y)) y -= 1;
  const animal = ANIMALS[(((y - 4) % 12) + 12) % 12];
  const element = ELEMENTS[Math.floor(((((y - 4) % 10) + 10) % 10) / 2)];
  const yin = (((y - 4) % 2) + 2) % 2 === 1;
  return { year: y, animal, element, yin };
};

// Animals four apart share a trine and get on easily. Six apart clash. Secret friends are fixed pairs.
const SECRET: Record<string, string> = { rat: "ox", ox: "rat", tiger: "pig", pig: "tiger", rabbit: "dog", dog: "rabbit", dragon: "rooster", rooster: "dragon", snake: "monkey", monkey: "snake", horse: "goat", goat: "horse" };
export const animalMatch = (a: Animal, b: Animal) => {
  const i = ANIMALS.indexOf(a), j = ANIMALS.indexOf(b);
  const gap = (((j - i) % 12) + 12) % 12;
  if (SECRET[a.slug] === b.slug) return { score: 95, label: "Secret friends", text: `${a.name} and ${b.name} are 'secret friends' in Chinese astrology, a quietly perfect pair who understand and protect each other.` };
  if (gap === 4 || gap === 8) return { score: 90, label: "Natural allies", text: `${a.name} and ${b.name} belong to the same trine, so you share values and a rhythm. Things feel easy and natural.` };
  if (gap === 6) return { score: 45, label: "Opposites", text: `${a.name} and ${b.name} sit opposite each other on the zodiac wheel, which traditionally means a clash. It can work, but you'll need patience and respect for your differences.` };
  if (gap === 0) return { score: 72, label: "Same sign", text: `Two ${a.name}s understand each other instantly, though you'll share the same blind spots too.` };
  if (gap === 3 || gap === 9) return { score: 58, label: "Some friction", text: `${a.name} and ${b.name} can rub each other the wrong way at times. Talk things through and give each other space.` };
  return { score: 70, label: "Good potential", text: `${a.name} and ${b.name} are a neutral pairing: no automatic spark or clash, so it's all about what you build together.` };
};
