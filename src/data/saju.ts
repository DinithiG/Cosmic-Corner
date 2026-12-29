// Saju reading text: the ten day masters and the five elements. Original text written for this site.
import type { Element } from "../lib/saju";

// The day stem is "you" in a Saju chart (일간, the day master).
export const DAY_MASTER: { image: string; ko: string; text: string; love: string; watch: string }[] = [
  { image: "The tall tree", ko: "큰 나무", text: "You grow straight towards your goals, steady and principled. People lean on you like shade on a hot day, and you lead by example rather than by talking.", love: "Loyal and protective, you want a partner you can grow alongside.", watch: "A tree that never bends can snap, so let yourself be flexible sometimes." },
  { image: "The flower and vine", ko: "꽃과 덩굴", text: "Gentle, flexible and quietly determined, you find a way around any wall. You are charming, artistic and brilliant at bringing people together.", love: "You bloom with a caring, steady partner who lets you be soft.", watch: "You can worry too much about what others think of you." },
  { image: "The sun", ko: "태양", text: "Bright, generous and impossible to ignore, you warm everyone around you. You are open, optimistic and happiest when you can share what you have.", love: "Big-hearted and passionate, you give love freely and loudly.", watch: "You burn hot and then need rest, and you can promise more than fits in a day." },
  { image: "The candle", ko: "촛불", text: "A soft, steady light. You are thoughtful, warm and perceptive, lighting the way for others in quiet ways. Your mind is sharp and your heart is kind.", love: "Devoted and attentive, you notice every small detail about the person you love.", watch: "Moods can flicker, and you can overthink in the dark." },
  { image: "The mountain", ko: "큰 산", text: "Solid, calm and trustworthy, you are the person others rely on. You move at your own pace, and very little knocks you over.", love: "Steady and faithful, you show love by always being there.", watch: "Once your mind is made up, you can be very hard to move." },
  { image: "The garden soil", ko: "정원의 흙", text: "Nurturing and practical, you help people and ideas grow. You are adaptable, modest and very good at caring for the details that others forget.", love: "Caring and supportive, you make a home wherever you go.", watch: "You can give so much that you forget your own needs." },
  { image: "The sword", ko: "칼과 바위", text: "Strong, direct and fair, you cut through problems with courage. You have a powerful sense of justice and stay loyal to the people you trust.", love: "Honest and protective, you love with total loyalty.", watch: "Your words can come out sharper than you mean them." },
  { image: "The jewel", ko: "보석", text: "Refined, elegant and sensitive, you shine with your own quiet sparkle. You have high standards and a wonderful eye for beauty.", love: "You want to be treasured, and you treasure back.", watch: "Criticism can sting, and perfectionism can weigh on you." },
  { image: "The ocean", ko: "바다", text: "Big-thinking, free and full of energy, you flow towards adventure and new ideas. You are clever, sociable and hard to hold in one place.", love: "Passionate and generous, you need a partner who gives you room to roam.", watch: "You can get restless and spread yourself too wide." },
  { image: "The rain", ko: "비와 이슬", text: "Gentle, intuitive and wise, you nourish everything you touch. You understand people deeply and notice what others miss.", love: "Tender and imaginative, you love with your whole heart.", watch: "You soak up other people's moods, so protect your energy." },
];

export const ELEMENT_INFO: Record<Element, { ko: string; han: string; colour: string; bg: string; ink: string; strong: string; low: string; boost: string }> = {
  Wood: { ko: "목", han: "木", colour: "green", bg: "#bfe8c3", ink: "#111", strong: "Plenty of wood makes you growing, kind and full of plans.", low: "You have little wood, so starting things and believing in growth can take effort.", boost: "plants, green colours, mornings outdoors and learning something new" },
  Fire: { ko: "화", han: "火", colour: "red and pink", bg: "#ffb3a7", ink: "#111", strong: "Plenty of fire makes you warm, expressive and passionate.", low: "You have little fire, so joy and confidence may need a gentle push.", boost: "sunshine, red and pink, laughter and time with people you love" },
  Earth: { ko: "토", han: "土", colour: "yellow and beige", bg: "#ffe08a", ink: "#111", strong: "Plenty of earth makes you steady, reliable and caring.", low: "You have little earth, so routines and feeling settled may not come easily.", boost: "routines, yellow and beige, cooking and time in nature" },
  Metal: { ko: "금", han: "金", colour: "white and silver", bg: "#eceff3", ink: "#111", strong: "Plenty of metal makes you focused, disciplined and fair.", low: "You have little metal, so boundaries and finishing things can be harder.", boost: "tidy spaces, white and silver, clear goals and learning to say no" },
  Water: { ko: "수", han: "水", colour: "navy and black", bg: "#2f3b6b", ink: "#fff", strong: "Plenty of water makes you wise, intuitive and adaptable.", low: "You have little water, so rest and reflection may get squeezed out.", boost: "rest, navy and black, swimming or long baths and quiet thinking time" },
};

// The generating cycle: wood feeds fire, fire makes earth, earth holds metal, metal carries water, water feeds wood.
export const FEEDS: Record<Element, Element> = { Wood: "Fire", Fire: "Earth", Earth: "Metal", Metal: "Water", Water: "Wood" };
export const FED_BY: Record<Element, Element> = { Fire: "Wood", Earth: "Fire", Metal: "Earth", Water: "Metal", Wood: "Water" };

// The ten gods (십신), in five families. Each says what part of life a character speaks to.
export const TEN_GODS: Record<string, { han: string; en: string; text: string }> = {
  비견: { han: "比肩", en: "Friend", text: "Independence, self-belief and people on your level." },
  겁재: { han: "劫財", en: "Rival", text: "Competition, boldness and sharing what you have." },
  식신: { han: "食神", en: "Talent", text: "Easy creativity, good food and enjoying life." },
  상관: { han: "傷官", en: "Rebel", text: "Sharp expression, breaking rules and standing out." },
  편재: { han: "偏財", en: "Big money", text: "Windfalls, business, risk and wide social circles." },
  정재: { han: "正財", en: "Steady money", text: "Earned income, saving and careful planning." },
  편관: { han: "偏官", en: "Challenger", text: "Pressure, courage and rising to a hard task." },
  정관: { han: "正官", en: "Honour", text: "Status, responsibility and doing things properly." },
  편인: { han: "偏印", en: "Intuition", text: "Unusual ideas, spirituality and learning alone." },
  정인: { han: "正印", en: "Support", text: "Learning, mothering, qualifications and being looked after." },
};

export const GROUPS = {
  self: { ko: "비겁", en: "Self and friends", tint: "bg-sky", strong: "Lots of self energy: you are independent and determined, and you would rather do it your own way. Friends and siblings matter a lot.", low: "Little self energy: you are easy-going and generous, but remember to stand up for what you want." , luck: "a decade of independence and going your own way. Friends and peers matter, and so does guarding your money from too much sharing." },
  output: { ko: "식상", en: "Talent and expression", tint: "bg-peach", strong: "Lots of expression: you are creative, talkative and full of ideas, and you need an outlet to feel well.", low: "Little expression: you may keep ideas to yourself, so writing, art or simply speaking up helps you shine.", luck: "a decade of creativity, self-expression and showing your talents. Good for starting projects, performing and, for some, children." },
  wealth: { ko: "재성", en: "Money and results", tint: "bg-mint", strong: "Lots of wealth energy: you are practical and goal-minded, with a natural eye for money and results.", low: "Little wealth energy: money may matter less to you than meaning, so simple budgeting habits protect you.", luck: "a decade of money, work results and practical goals. Good for earning, building assets and, in a man's chart, for love." },
  power: { ko: "관성", en: "Career and status", tint: "bg-lilac", strong: "Lots of power energy: you are responsible and ambitious, and you rise well within structures and rules.", low: "Little power energy: you dislike being told what to do, so self-employment or flexible roles may suit you.", luck: "a decade of career, responsibility and recognition. Promotions and pressure both grow, and in a woman's chart it often brings partnership." },
  resource: { ko: "인성", en: "Learning and support", tint: "bg-butter", strong: "Lots of resource energy: you love learning, think deeply and attract mentors and helpers.", low: "Little resource energy: you are self-taught and practical. Asking for help is a skill worth practising.", luck: "a decade of study, qualifications, rest and support from others. Good for learning, property and looking after your health." },
} as const;

export const STAGES = [
  { ko: "장생", en: "Birth", text: "fresh beginnings and natural support" },
  { ko: "목욕", en: "Bathing", text: "charm, change and a little restlessness" },
  { ko: "관대", en: "Coming of age", text: "confidence and wanting to prove yourself" },
  { ko: "건록", en: "Prime", text: "independence and earning your own way" },
  { ko: "제왕", en: "Peak", text: "strength, leadership and strong will" },
  { ko: "쇠", en: "Decline", text: "maturity, calm and good judgement" },
  { ko: "병", en: "Illness", text: "sensitivity, compassion and imagination" },
  { ko: "사", en: "Death", text: "deep focus and quiet thinking" },
  { ko: "묘", en: "Tomb", text: "saving, collecting and keeping things safe" },
  { ko: "절", en: "Cut-off", text: "sudden change and fresh starts" },
  { ko: "태", en: "Conception", text: "new ideas and hope" },
  { ko: "양", en: "Nurture", text: "being cared for and growing gently" },
];

export const STARS = {
  peach: { ko: "도화살", han: "桃花煞", en: "Peach blossom", text: "Charm and attraction. People notice you, romance finds you and you shine in anything to do with beauty, art or the public eye." },
  horse: { ko: "역마살", han: "驛馬煞", en: "Travelling horse", text: "Movement and travel. You are restless in one place, and moving, working abroad or a job on the go can bring your luck." },
  canopy: { ko: "화개살", han: "華蓋煞", en: "Flower canopy", text: "Art, spirituality and solitude. You have a deep inner world and a gift for study, religion or creative work." },
  noble: { ko: "천을귀인", han: "天乙貴人", en: "Noble helper", text: "The luckiest star. Help arrives when you need it most, often from a kind or powerful person." },
} as const;

// Compatibility between two day masters and two day branches.
export const MATCH_STEM = {
  same: "You share the same element, so you understand each other quickly and stand side by side like friends.",
  feeds: "One of you naturally feeds the other's element, so care and support flow easily, as long as the giver is cared for too.",
  controls: "One of you controls the other's element. That brings attraction and challenge: it works when respect goes both ways.",
} as const;
export const MATCH_BRANCH = {
  harmony: { label: "Six harmony (육합)", score: 92, text: "Your day branches form a harmony pair, the classic sign of a natural, easy bond at home." },
  trine: { label: "Three harmony (삼합)", score: 85, text: "Your day branches share a trine, so you work as a team and want similar things." },
  same: { label: "Same branch", score: 75, text: "Your day branches match, so you have the same habits and needs, good and bad." },
  neutral: { label: "Neutral", score: 68, text: "Your day branches are neutral, so the bond is what you make of it." },
  clash: { label: "Clash (충)", score: 50, text: "Your day branches clash, which brings sparks and friction. Patience and space keep it healthy." },
} as const;
