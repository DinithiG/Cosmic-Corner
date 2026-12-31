// Language switch: English, Sinhala and Tamil. The site is written in English; elements marked with
// data-i18n (text) or data-i18n-ph (placeholder) are swapped in the browser. Readings stay in English for now.
import { store } from "./cosmic";

export type Lang = "en" | "si" | "ta";
export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "si", label: "සිං", name: "සිංහල" },
  { code: "ta", label: "தமிழ்", name: "தமிழ்" },
];

type Dict = Record<string, { si: string; ta: string }>;
const T: Dict = {
  // Nav
  "nav.today": { si: "අද", ta: "இன்று" },
  "nav.tarot": { si: "ටැරෝ", ta: "டாரோ" },
  "nav.horoscopes": { si: "පලාපල", ta: "ராசிபலன்" },
  "nav.love": { si: "ආදර ගැළපීම", ta: "காதல் பொருத்தம்" },
  "nav.moon": { si: "සඳ", ta: "சந்திரன்" },
  "nav.numbers": { si: "අංක", ta: "எண்கள்" },
  "nav.cookie": { si: "කුකී", ta: "குக்கீ" },
  "nav.more": { si: "තවත්", ta: "மேலும்" },
  "nav.angel": { si: "දේවදූත අංක", ta: "தேவதை எண்கள்" },
  "nav.dreams": { si: "සිහින", ta: "கனவுகள்" },
  "nav.y2027": { si: "2027 අනාවැකි", ta: "2027 கணிப்புகள்" },
  "nav.saju": { si: "සාජු (කොරියානු)", ta: "சாஜு (கொரிய)" },
  "nav.chinese": { si: "චීන රාශි", ta: "சீன ராசி" },
  "nav.chart": { si: "✦ මගේ කේන්දරය", ta: "✦ என் ஜாதகம்" },
  // Profile form
  "form.name": { si: "ඔබේ මුල් නම", ta: "உங்கள் முதல் பெயர்" },
  "form.birthday": { si: "උපන් දිනය", ta: "பிறந்த தேதி" },
  "form.time": { si: "උපන් වේලාව", ta: "பிறந்த நேரம்" },
  "form.place": { si: "උපන් ස්ථානය", ta: "பிறந்த இடம்" },
  "form.optional": { si: "(අවශ්‍ය නම් පමණක්)", ta: "(விருப்பத்தேர்வு)" },
  "form.place.ph": { si: "නගරයක නම ටයිප් කරන්න", ta: "நகரத்தின் பெயரைத் தட்டச்சு செய்யுங்கள்" },
  "form.hint": {
    si: "නිවැරදි චන්ද්‍ර රාශිය සහ ඔබේ ලග්නය දැනගන්න උපන් වේලාව සහ නගරය එක් කරන්න. ලැයිස්තුවේ නැත්නම් ළඟම ඇති විශාල නගරය තෝරන්න.",
    ta: "சரியான சந்திர ராசியையும் உங்கள் லக்னத்தையும் அறிய பிறந்த நேரத்தையும் நகரத்தையும் சேர்க்கவும். பட்டியலில் இல்லையென்றால் அருகிலுள்ள பெரிய நகரத்தைத் தேர்ந்தெடுக்கவும்.",
  },
  "form.submit": { si: "මගේ කේන්දරය පෙන්වන්න ✦", ta: "என் ஜாதகத்தைக் காட்டு ✦" },
  "form.save": { si: "වෙනස්කම් සුරකින්න", ta: "மாற்றங்களைச் சேமி" },
  "form.forget": { si: "මාව අමතක කරන්න", ta: "என்னை மறந்துவிடு" },
  "form.saved": { si: "මෙම බ්‍රවුසරයේ පමණක් සුරැකේ.", ta: "இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்." },
  // Footer
  "foot.blurb": {
    si: "පලාපල, ටැරෝ, සඳේ කලා සහ අංක, මුල සිටම ලියා නිර්මාණය කළා. විනෝදයට හැදුවක් නිසා මෙය අනාවැකියක් ලෙස නොව, සිතා බැලීමට කැඩපතක් ලෙස ගන්න.",
    ta: "ராசிபலன், டாரோ, சந்திரக் கலைகள் மற்றும் எண்கள், புதிதாக எழுதி உருவாக்கப்பட்டவை. வேடிக்கைக்காக உருவாக்கியது, எனவே இதைக் கணிப்பாக அல்ல, சிந்திக்க ஒரு கண்ணாடியாகப் பாருங்கள்.",
  },
  "foot.readings": { si: "කියවීම්", ta: "வாசிப்புகள்" },
  "foot.sky": { si: "අහස සහ අංක", ta: "வானம் & எண்கள்" },
  "foot.tarot": { si: "දෛනික ටැරෝ", ta: "தினசரி டாரோ" },
  "foot.deck": { si: "සම්පූර්ණ කාඩ් කට්ටලය", ta: "முழு அட்டைத் தொகுப்பு" },
  "foot.horoscopes": { si: "පලාපල", ta: "ராசிபலன்" },
  "foot.love": { si: "ආදර ගැළපීම", ta: "காதல் பொருத்தம்" },
  "foot.moon": { si: "සඳ දින දර්ශනය", ta: "சந்திர நாட்காட்டி" },
  "foot.numbers": { si: "සංඛ්‍යා විද්‍යාව", ta: "எண் கணிதம்" },
  "foot.angel": { si: "දේවදූත අංක", ta: "தேவதை எண்கள்" },
  "foot.dreams": { si: "සිහින අර්ථ", ta: "கனவு அகராதி" },
  "foot.y2027": { si: "2027 අනාවැකි", ta: "2027 கணிப்புகள்" },
  "foot.bingo": { si: "2027 බින්ගෝ", ta: "2027 பிங்கோ" },
  "foot.vision": { si: "දැක්ම පුවරුව", ta: "கனவுப் பலகை" },
  "foot.saju": { si: "සාජු කියවීම", ta: "சாஜு வாசிப்பு" },
  "foot.chinese": { si: "චීන රාශි චක්‍රය", ta: "சீன ராசிச் சக்கரம்" },
  "foot.cookie": { si: "වාසනා කුකී", ta: "அதிர்ஷ்ட குக்கீ" },
  // Notice shown while the readings themselves are English only
  "notice.soon": {
    si: "කියවීම් දැනට ඉංග්‍රීසියෙන් පමණයි. සම්පූර්ණ සිංහල පරිවර්තනය ළඟදීම.",
    ta: "வாசிப்புகள் தற்போது ஆங்கிலத்தில் மட்டுமே. முழு தமிழ் மொழிபெயர்ப்பு விரைவில்.",
  },
};

export const getLang = (): Lang => {
  const l = store.get<Lang>("cc-lang");
  return l === "si" || l === "ta" ? l : "en";
};

// English text comes from the page itself, saved on first swap so switching back is exact.
export const t = (key: string, english: string, lang = getLang()) => (lang === "en" ? english : T[key]?.[lang] ?? english);

export const applyLang = (lang = getLang(), root: ParentNode = document) => {
  document.documentElement.lang = lang;
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    el.dataset.en ??= el.textContent ?? "";
    el.textContent = t(el.dataset.i18n!, el.dataset.en, lang);
  });
  root.querySelectorAll<HTMLInputElement>("[data-i18n-ph]").forEach((el) => {
    el.dataset.enPh ??= el.placeholder;
    el.placeholder = t(el.dataset.i18nPh!, el.dataset.enPh, lang);
  });
};

export const setLang = (lang: Lang) => {
  store.set("cc-lang", lang);
  applyLang(lang);
  window.dispatchEvent(new Event("cc-lang"));
};
