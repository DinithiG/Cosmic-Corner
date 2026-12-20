// Compatibility, numerology and moon phase text. Original writing, for fun and reflection.
import type { Element, Modality } from "./signs";

// ---------- Compatibility ----------
// Signs are compared by how far apart they sit on the zodiac wheel (0 to 6 steps).
export const ASPECTS: { name: string; score: number; text: string }[] = [
  { name: "Same sign", score: 78, text: "You are mirrors of each other. You understand each other instantly, and you will also see your own habits reflected back, good and bad." },
  { name: "Next-door signs", score: 63, text: "Neighbours on the wheel with very different styles. You can teach each other a lot once you stop expecting the other to think like you." },
  { name: "Easy friends (sextile)", score: 85, text: "A naturally friendly, encouraging pairing. Conversation flows, and you bring out each other's best ideas." },
  { name: "Spark and friction (square)", score: 58, text: "A pairing full of tension and attraction. You push each other to grow, but you will need patience to turn friction into fuel." },
  { name: "Natural harmony (trine)", score: 92, text: "You share the same element, so you move to the same rhythm. Things feel easy and familiar, like you have known each other for years." },
  { name: "Puzzle pieces (quincunx)", score: 55, text: "You see the world from such different angles that it can feel like a puzzle. With curiosity, the differences become the interesting part." },
  { name: "Opposites attract", score: 76, text: "Opposite signs that complete each other. Magnetic and balancing, as long as you meet in the middle instead of pulling apart." },
];

const pair = (a: Element, b: Element) => [a, b].sort().join("+");
export const ELEMENT_PAIRS: Record<string, string> = {
  [pair("Fire", "Fire")]: "Two fires make a bonfire: exciting, passionate and full of plans. Take turns leading so you do not burn out.",
  [pair("Earth", "Earth")]: "Two earth signs build something solid together. Loyal, practical and calm - just remember to add some spontaneity.",
  [pair("Air", "Air")]: "Two air signs never run out of things to talk about. Ideas fly; make sure some of them land in real life.",
  [pair("Water", "Water")]: "Two water signs understand each other without words. Deeply caring, but protect each other from drowning in moods.",
  [pair("Fire", "Air")]: "Air feeds fire. Lively, social and full of laughter, this pairing loves adventure and big ideas.",
  [pair("Earth", "Water")]: "Water nourishes earth. A gentle, caring match that builds a safe and lasting home.",
  [pair("Fire", "Earth")]: "Fire wants to go now, earth wants a plan. Together you can be bold and grounded, if you respect each other's pace.",
  [pair("Fire", "Water")]: "Steam! Passion and emotion meet. Exciting and intense, but fire must be gentle and water must speak up.",
  [pair("Earth", "Air")]: "Earth is practical, air is full of ideas. You make a great team when air dreams it and earth builds it.",
  [pair("Air", "Water")]: "Air thinks, water feels. You can learn a lot from each other if you value both the head and the heart.",
};

export const MODALITY_PAIRS: Record<string, string> = {
  same_Cardinal: "You are both natural starters who like to lead. Decide who steers what, and you will be unstoppable.",
  same_Fixed: "You are both loyal and determined - and both stubborn. Once you agree, nothing can shake you.",
  same_Mutable: "You are both flexible and easy-going. Life together is relaxed, though someone has to make the final call.",
  mixed: "Your styles differ - one starts, one sustains or one adapts - which helps you cover each other's gaps.",
};
export const modalityKey = (a: Modality, b: Modality) => (a === b ? `same_${a}` : "mixed");

// ---------- Numerology ----------
export const NUMBERS: Record<number, { title: string; text: string; gift: string; growth: string }> = {
  1: { title: "The Leader", text: "Independent, driven and original. You are here to start things and walk your own path.", gift: "Courage to go first", growth: "Letting others help" },
  2: { title: "The Peacemaker", text: "Gentle, intuitive and cooperative. You bring people together and notice what others need.", gift: "Empathy and tact", growth: "Speaking up for yourself" },
  3: { title: "The Creator", text: "Expressive, social and full of ideas. You are here to create, communicate and bring joy.", gift: "Creativity and charm", growth: "Finishing what you start" },
  4: { title: "The Builder", text: "Steady, practical and hard-working. You build strong foundations that others can rely on.", gift: "Discipline and loyalty", growth: "Bending when plans change" },
  5: { title: "The Adventurer", text: "Curious, free and adaptable. You are here to explore, experience and embrace change.", gift: "Adaptability", growth: "Staying with things" },
  6: { title: "The Nurturer", text: "Caring, responsible and loving. You look after people and make spaces feel like home.", gift: "Warmth and care", growth: "Caring for yourself too" },
  7: { title: "The Seeker", text: "Thoughtful, analytical and spiritual. You are here to ask deep questions and find real answers.", gift: "Insight and wisdom", growth: "Trusting other people" },
  8: { title: "The Achiever", text: "Ambitious, capable and confident. You are here to build success and use your power well.", gift: "Leadership and drive", growth: "Balancing work and rest" },
  9: { title: "The Humanitarian", text: "Compassionate, wise and generous. You care about the world and want to leave it better.", gift: "Compassion", growth: "Letting go of the past" },
  11: { title: "The Visionary (master number)", text: "Highly intuitive and inspiring. You carry big ideals and a sensitivity that can light the way for others.", gift: "Inspiration", growth: "Grounding big dreams" },
  22: { title: "The Master Builder (master number)", text: "Visionary and practical at once. You can turn huge dreams into real, lasting things.", gift: "Making visions real", growth: "Not carrying everything alone" },
  33: { title: "The Master Teacher (master number)", text: "Deeply compassionate and wise. You lift others through care, creativity and example.", gift: "Healing presence", growth: "Protecting your own energy" },
};

export const PERSONAL_YEAR: Record<number, string> = {
  1: "A year of fresh starts. Plant seeds, start the project, say yes to new beginnings.",
  2: "A year of patience and partnership. Slow down, build relationships and let things grow.",
  3: "A year of creativity and fun. Express yourself, socialise and share your ideas.",
  4: "A year of hard work and foundations. Get organised and build something that lasts.",
  5: "A year of change and freedom. Travel, try new things and expect the unexpected.",
  6: "A year of home, love and responsibility. Focus on family, friends and caring for yourself.",
  7: "A year of reflection and learning. Study, rest and listen to your inner voice.",
  8: "A year of achievement and reward. Step up, take charge and watch your effort pay off.",
  9: "A year of completion. Finish things, let go of what is done and make space for what is next.",
};

export const PERSONAL_MONTH: Record<number, string> = {
  1: "Start something. A great month to begin a habit, a project or a conversation.",
  2: "Go gently. Partnerships, patience and small kindnesses matter most this month.",
  3: "Say it out loud. Create, socialise and let yourself have fun.",
  4: "Get things in order. Routines, plans and steady effort pay off.",
  5: "Mix it up. Expect changes and say yes to something new.",
  6: "Come home. Family, friends and looking after yourself are the theme.",
  7: "Turn inwards. Rest, read, think and trust your intuition.",
  8: "Step up. Good for money matters, ambition and asking for what you deserve.",
  9: "Clear the decks. Finish, forgive and let go before the next cycle starts.",
};

export const PERSONAL_DAY: Record<number, string> = {
  1: "Take the first step on something.",
  2: "Cooperate and listen more than you speak.",
  3: "Express yourself: write, chat, make something.",
  4: "Tick off the practical jobs.",
  5: "Do one thing differently.",
  6: "Show someone you care, including you.",
  7: "Find a quiet moment to think.",
  8: "Handle the important stuff with confidence.",
  9: "Let something go.",
};

// ---------- Moon phases ----------
export const PHASES: { name: string; glyph: string; text: string; ritual: string }[] = [
  { name: "New Moon", glyph: "🌑", text: "A blank page in the sky. The best time to set intentions and begin quietly.", ritual: "Write one wish for the month ahead." },
  { name: "Waxing Crescent", glyph: "🌒", text: "A thin silver line of hope. Take the first small steps toward your intention.", ritual: "Do one tiny thing that moves your wish forward." },
  { name: "First Quarter", glyph: "🌓", text: "Half light, half dark: a moment of decisions. Push through the first obstacle.", ritual: "Name what is in your way, then take it on." },
  { name: "Waxing Gibbous", glyph: "🌔", text: "Almost full. Refine, adjust and keep going - you are nearly there.", ritual: "Polish one thing until you are proud of it." },
  { name: "Full Moon", glyph: "🌕", text: "Everything is lit up. Celebrate what has grown and notice what has been revealed.", ritual: "Celebrate a win, however small." },
  { name: "Waning Gibbous", glyph: "🌖", text: "The light begins to soften. Share what you have learned and say thank you.", ritual: "Thank someone who helped you this month." },
  { name: "Last Quarter", glyph: "🌗", text: "Another turning point. Let go of what is not working.", ritual: "Clear out one habit, object or worry." },
  { name: "Waning Crescent", glyph: "🌘", text: "The quietest phase. Rest, reflect and recharge before the next new moon.", ritual: "Go to bed early and let your mind rest." },
];

// What each rising sign (ascendant) says about first impressions.
export const RISING: Record<string, string> = {
  aries: "You walk in like you already know where you're going. People read you as bold, quick and refreshingly direct.",
  taurus: "You give off calm. People see someone steady, warm and grounded, who is good company and slow to rattle.",
  gemini: "You arrive talking, curious about everything. People read you as bright, witty and easy to get to know.",
  cancer: "You come across as kind and quietly protective. People feel looked after around you before they know why.",
  leo: "You light up a room without trying. People notice your warmth, your style and your generous laugh.",
  virgo: "You seem composed and thoughtful. People trust you on sight to notice the details and get things right.",
  libra: "You meet the world with charm. People see someone gracious, stylish and genuinely pleasant to be around.",
  scorpio: "You have a magnetic, private air. People sense depth in you and want to know what you're thinking.",
  sagittarius: "You come across as open, funny and up for anything. People feel lighter after talking to you.",
  capricorn: "You look capable and a little serious at first. People assume you have it handled, and you usually do.",
  aquarius: "You seem friendly but one of a kind. People notice your original take on things straight away.",
  pisces: "You come across as gentle and dreamy. People find you easy to open up to and hard to forget.",
};
