// 2027 yearly forecast. Original text written for this site, for fun and reflection.
// Planet dates are tropical (Western) astrology, checked against published 2027 ephemerides.
// Eclipses and moon phases match the site's own moon maths in lib/astro.ts.
import { SIGNS, type Sign } from "./signs";

export const YEAR = 2027;

export const UNIVERSAL = {
  number: 11,
  sum: "2 + 0 + 2 + 7 = 11",
  title: "A master number year",
  text: "Eleven is the number of intuition, inspiration and awakening. Expect big ideas, a growing interest in the spiritual side of life and moments when the right person turns up at exactly the right time. It can also feel intense and a little nervy, so ground your dreams in simple daily steps.",
};

export const GOAT = {
  start: "6 February 2027",
  title: "Year of the Fire Goat",
  text: "Chinese New Year on 6 February opens the Year of the Goat, with the element Fire. The Goat is gentle, artistic and kind, and Fire adds warmth and courage. It is a year that rewards creativity, family, community and looking after each other rather than racing ahead alone.",
};

// The big, slow planets that set the tone for everyone.
export const BIG_SKY = [
  { planet: "Jupiter", glyph: "♃", tint: "bg-butter", when: "Leo until 26 July, then Virgo", text: "The planet of luck spends the first half of the year in bold, playful Leo, favouring creativity, romance and confidence. On 26 July it moves into Virgo for a year of health, useful work and getting life in order." },
  { planet: "Saturn", glyph: "♄", tint: "bg-sky", when: "Aries all year", text: "The planet of lessons is in Aries for the whole year, asking everyone to grow up a little: to be braver, more independent and more responsible for their own choices. It rests (retrograde) from 9 August to 23 December." },
  { planet: "Uranus", glyph: "♅", tint: "bg-lilac", when: "Gemini all year", text: "The planet of surprises is in Gemini, speeding up ideas, technology, travel and the way we talk to each other. Around mid-June it forms a rare, friendly link with Pluto: inventive, future-looking energy." },
  { planet: "Eclipses", glyph: "◐", tint: "bg-peach", when: "February and August", text: "Two eclipse seasons fall on the Leo and Aquarius line: me versus we, heart versus community. The total solar eclipse in Leo on 2 August is one of the longest of the century, with over six minutes of darkness near Luxor in Egypt." },
];

export const RETROGRADES = [
  { planet: "Mars", dates: "10 January - 1 April", start: "2027-01-10", end: "2027-04-01", signs: "Virgo into Leo", text: "Slow down, rework plans and avoid starting fights or big physical risks." },
  { planet: "Mercury", dates: "9 February - 3 March", start: "2027-02-09", end: "2027-03-03", signs: "Pisces into Aquarius", text: "Double-check travel, messages and contracts." },
  { planet: "Mercury", dates: "10 June - 4 July", start: "2027-06-10", end: "2027-07-04", signs: "Cancer into Gemini", text: "Old friends and old ideas come back around." },
  { planet: "Mercury", dates: "7 - 28 October", start: "2027-10-07", end: "2027-10-28", signs: "Scorpio into Libra", text: "Back up your files and give decisions more time." },
];

// Dates are the UTC day of the eclipse; in Asia and Australia the 20 February one falls on the 21st.
export const ECLIPSES = [
  { date: "6 February", iso: "2027-02-06", kind: "Annular solar eclipse", sign: "Aquarius", text: "A ring of fire, and the start of the Year of the Goat on the same day." },
  { date: "20 February", iso: "2027-02-20", kind: "Penumbral lunar eclipse", sign: "Virgo", text: "A soft release around health, habits and daily life." },
  { date: "2 August", iso: "2027-08-02", kind: "Total solar eclipse", sign: "Leo", text: "The headline event of the year: a big new beginning around confidence, love and creativity." },
  { date: "17 August", iso: "2027-08-17", kind: "Penumbral lunar eclipse", sign: "Aquarius", text: "Closes eclipse season and asks where you belong." },
];

// Every dated sky event of the year, for the countdown and the calendar file.
// end is the last day, included.
export interface SkyDate { start: string; end?: string; title: string; text: string; kind: "eclipse" | "retrograde" | "new-year" | "planet" }
const SKY_LIST: SkyDate[] = [
  ...RETROGRADES.map((r) => ({ start: r.start, end: r.end, title: `${r.planet} retrograde (${r.signs})`, text: r.text, kind: "retrograde" as const })),
  { start: "2027-08-09", end: "2027-12-23", title: "Saturn retrograde in Aries", text: "Saturn rests and reviews: a time to finish, repair and consolidate rather than push.", kind: "retrograde" },
  ...ECLIPSES.map((e) => ({ start: e.iso, title: `${e.kind} in ${e.sign}`, text: e.text, kind: "eclipse" as const })),
  { start: "2027-02-06", title: "Chinese New Year: Year of the Fire Goat", text: GOAT.text, kind: "new-year" },
  { start: "2027-07-26", title: "Jupiter enters Virgo", text: "The year's luck shifts from fun and self-expression to health, useful work and helping others.", kind: "planet" },
];
export const SKY_DATES = SKY_LIST.sort((a, b) => a.start.localeCompare(b.start));

export const MONTHS = [
  { m: "January", text: "A slow, thoughtful start. Mars turns retrograde in Virgo on 10 January, so review plans before you launch them. The new moon in Capricorn on 7 January is good for setting goals." },
  { m: "February", text: "The big month. An annular solar eclipse in Aquarius and Chinese New Year both fall on 6 February, Mercury turns retrograde on 9 February, and a lunar eclipse in Virgo arrives on 20 February." },
  { m: "March", text: "Mercury turns direct on 3 March and the March equinox opens the astrological new year. Things that stalled in February start moving again." },
  { m: "April", text: "Mars turns direct on 1 April and the new moon in Aries on 6 April gives the whole year its real green light. Start the thing." },
  { m: "May", text: "Mars returns to Virgo on 14 May for practical, steady progress. The new moon in Taurus on 6 May is lovely for money and comfort goals." },
  { m: "June", text: "Mercury is retrograde from 10 June to 4 July, so slow down on contracts. Around mid-June Uranus and Pluto link up in harmony: inventive, exciting ideas." },
  { m: "July", text: "Mercury turns direct on 4 July. Jupiter moves from Leo into Virgo on 26 July, shifting the year's luck from fun and self-expression to health, work and helping others." },
  { m: "August", text: "The headline event: a total solar eclipse in Leo on 2 August. Saturn turns retrograde on 9 August and a lunar eclipse in Aquarius on 17 August closes eclipse season." },
  { m: "September", text: "A calmer month for catching up. Uranus turns retrograde on 15 September and the September equinox brings balance. New moon in Libra on 30 September." },
  { m: "October", text: "Mercury is retrograde from 7 to 28 October, moving from Scorpio back into Libra. Back up files, re-read emails and double-check plans." },
  { m: "November", text: "Clearer skies for planning. The new moon in Sagittarius on 28 November brings optimism, travel plans and a wish to learn." },
  { m: "December", text: "Saturn turns direct on 23 December after four months of rest, and the new moon in Capricorn on 27 December sets up 2028." },
];

export interface SignYear {
  word: string;
  overview: string;
  love: string;
  career: string;
  money: string;
  wellbeing: string;
  keyMonths: { m: string; text: string }[];
  best: string[];
  slow: string[];
  stars: { love: number; career: number; money: number; health: number };
}

export const SIGN_YEAR: Record<string, SignYear> = {
  aries: {
    word: "Grit",
    overview: "Saturn spends the whole year in your sign, so 2027 is about becoming the person you keep promising to be. It asks for patience, which is not your favourite thing, but what you build now lasts for years. Jupiter in Leo brings fun, romance and creativity until late July, then turns your attention to work and health.",
    love: "The first half of the year is your romantic peak. Jupiter in your fifth house lights up dating, flirting and joy, and the total solar eclipse on 2 August can bring a big love moment: a new relationship, baby news or a romance that suddenly turns serious. Singles should say yes to invitations through spring and summer.",
    career: "Saturn wants you to take yourself seriously, so expect more responsibility and a clearer sense of your own authority. From late July Jupiter moves into your work sector, bringing a better job, a new role or a team that finally appreciates you.",
    money: "Spend on what you love early in the year, but keep a buffer. Steady effort grows your savings in 2027, not risky bets. Side projects and freelance income improve after July.",
    wellbeing: "Saturn in your sign can leave you feeling tired or heavy at times. Sleep, strength training and regular routines are your best medicine. With Mars, your ruler, retrograde until 1 April, pace yourself rather than pushing through injuries.",
    keyMonths: [
      { m: "January - March", text: "Mars, your ruler, is retrograde from 10 January to 1 April. Rework plans rather than launching new ones." },
      { m: "April", text: "Mars turns direct on 1 April and the new moon in Aries on 6 April gives you a real fresh start." },
      { m: "August", text: "The total solar eclipse on 2 August lights up love, creativity and children." },
      { m: "December", text: "Saturn turns direct in your sign on 23 December. The pressure eases and your progress shows." },
    ],
    best: ["April", "May", "August"], slow: ["January", "February", "October"],
    stars: { love: 5, career: 4, money: 3, health: 3 },
  },
  taurus: {
    word: "Nest",
    overview: "2027 starts at home. Jupiter in Leo blesses your house, family and private life until late July, which is perfect for moving, renovating or putting down roots. Then Jupiter moves into Virgo and the second half of the year turns playful, romantic and creative. Saturn works quietly behind the scenes, asking you to rest and let go of old worries.",
    love: "Family ties grow stronger in the first half of the year, and living together or moving closer to someone you love is well supported. After 26 July Jupiter enters your fifth house of romance, making late summer and autumn your sweetest time for dating, new love and fun with your partner.",
    career: "The eclipses fall across your career and home sectors, so expect turning points at work in February and August. You may change roles, work from home more or rethink how much of your life a job should take. Choose what feels sustainable.",
    money: "Uranus in your money sector keeps income a little unpredictable, so build a safety net. Spending on your home is money well spent this year, and creative work can start to pay after July.",
    wellbeing: "Saturn in your twelfth house asks for real rest. Protect your sleep, spend time alone without guilt and let go of stress you have carried for years.",
    keyMonths: [
      { m: "February", text: "The solar eclipse on 6 February falls in your career sector: a new professional chapter opens." },
      { m: "May", text: "The new moon in Taurus on 6 May is your best moment of the year to set intentions." },
      { m: "July", text: "Jupiter moves into Virgo on 26 July: romance, fun and creativity get a big boost." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your home sector: a move, family news or a fresh start at home." },
    ],
    best: ["May", "August", "September"], slow: ["February", "June", "October"],
    stars: { love: 4, career: 4, money: 3, health: 4 },
  },
  gemini: {
    word: "Reinvent",
    overview: "Uranus is in your sign all year, so expect surprises, sudden ideas and a strong urge to change your look, your plans or your whole direction. Jupiter in Leo makes the first half of the year busy and social, full of messages, short trips and learning. From late July the focus turns to home and family.",
    love: "Your social life buzzes in the first half of the year, and someone you meet through friends, classes or messages could become important. After July love feels cosier: moving in together, meeting the family or building a home are all favoured.",
    career: "Writing, speaking, teaching, sales and anything online are lucky until late July. Saturn in your friendship sector says your network is your career ladder in 2027, so put real effort into the right people.",
    money: "Ideas turn into income when you share them. Avoid impulse decisions around the June Mercury retrograde, and after July spend on your home rather than on gadgets.",
    wellbeing: "With Uranus in your sign your nervous system can run hot. Short breaks, walks and less screen time at night help you stay steady.",
    keyMonths: [
      { m: "February", text: "Mercury, your ruler, is retrograde from 9 February to 3 March. Double-check travel plans and contracts." },
      { m: "June", text: "The new moon in Gemini on 4 June is your fresh start, just before Mercury turns retrograde on 10 June. Launch early." },
      { m: "July", text: "Jupiter enters Virgo on 26 July and home and family become your lucky area." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your communication sector: big news, a move or a breakthrough idea." },
    ],
    best: ["March", "May", "August"], slow: ["February", "June", "October"],
    stars: { love: 4, career: 4, money: 3, health: 3 },
  },
  cancer: {
    word: "Worth",
    overview: "2027 is one of your better money years. Jupiter in Leo sits in your income sector until late July, rewarding your talents and helping you feel more secure. Saturn at the top of your chart asks you to step up at work, so effort really counts. After July life speeds up with learning, short trips and new connections.",
    love: "Love feels steady rather than dramatic this year. Shared values and shared plans matter most, and the eclipses in February and August bring important talks about money, trust and commitment. From late July, flirting by message and meeting people close to home is easy.",
    career: "Saturn in your career sector makes this a year of responsibility and recognition. A promotion or bigger role is possible if you are willing to lead. Expect higher standards from the people above you, and rise to them.",
    money: "Jupiter brings raises, better rates or a new income stream until 26 July. The 2 August eclipse in your money sector can mark a financial turning point, so sort out debts and joint money in good time.",
    wellbeing: "Work pressure can land in your body, so watch tension in your shoulders and stomach. Gentle routines and home-cooked meals keep you strong.",
    keyMonths: [
      { m: "February", text: "The lunar eclipse on 20 February brings a conversation or trip that changes your thinking." },
      { m: "June", text: "Mercury turns retrograde in your sign on 10 June. Reconnect, rethink and avoid rushing." },
      { m: "July", text: "The new moon in Cancer on 4 July is your personal new year, and Mercury turns direct the same day." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your money sector: a fresh financial start." },
    ],
    best: ["April", "July", "August"], slow: ["June", "October"],
    stars: { love: 3, career: 4, money: 5, health: 3 },
  },
  leo: {
    word: "Spotlight",
    overview: "2027 is your year. Jupiter is in your sign until late July, bringing confidence, luck and opportunities that seem to find you. On 2 August a total solar eclipse lands in Leo itself, marking a personal new beginning you will remember. After July Jupiter moves into your money sector, helping you turn this glow into lasting security.",
    love: "You are magnetic this year. The 6 February eclipse in your partnership sector can start or end a key relationship, and the August eclipse in your sign opens a new chapter in how you want to be loved. Couples may get engaged or married, and singles meet people drawn to your confidence.",
    career: "Go for the big goal. Jupiter supports promotions, launches and building your personal brand in the first half of the year. Saturn in your travel and study sector rewards courses, qualifications and work abroad.",
    money: "From 26 July Jupiter enters your income sector, so the second half of the year is better for money. With Mars retrograde early in the year, avoid big purchases between January and April.",
    wellbeing: "Mars is retrograde in your sign from late February to 1 April, so you may feel slower than usual. Rest when you need to: your energy comes back strongly by summer.",
    keyMonths: [
      { m: "February", text: "The annular solar eclipse on 6 February falls in your relationship sector: a partnership turning point." },
      { m: "April", text: "Mars turns direct in Leo on 1 April and your drive comes back." },
      { m: "July", text: "Jupiter's last weeks in your sign. Make the move you have been planning before 26 July." },
      { m: "August", text: "The total solar eclipse in Leo on 2 August is the biggest new beginning of your year, right in your birthday season." },
    ],
    best: ["April", "July", "August"], slow: ["January", "February"],
    stars: { love: 5, career: 5, money: 4, health: 4 },
  },
  virgo: {
    word: "Rise",
    overview: "The first half of 2027 is quiet preparation and the second half is your time to shine. Jupiter spends until late July in your twelfth house of rest and healing, then enters Virgo on 26 July for the first time in twelve years, opening a lucky cycle of growth and new beginnings. Saturn in your eighth house asks you to sort out shared money and deep emotional ties.",
    love: "Old feelings resurface in spring, which is a chance to heal rather than repeat the past. From late July you feel more confident, attractive and ready for something real. Saturn makes trust the key word: commitment deepens, or unhealthy bonds finally end.",
    career: "Behind-the-scenes work early in the year pays off later. The eclipses in your work sector bring a change of job or daily routine. After 26 July opportunities come to you directly: a new role, a launch or recognition for your skills.",
    money: "With Saturn in your eighth house, handle debt, taxes, loans and shared accounts with care. Jupiter in your sign from July helps you feel abundant and opens the door to better income in 2028.",
    wellbeing: "The 20 February lunar eclipse in your sign is the moment to change a health habit for good. Rest more in the first half of the year, then use Jupiter's energy to build a routine you enjoy.",
    keyMonths: [
      { m: "January", text: "Mars turns retrograde in Virgo on 10 January. Slow down and fix what is not working." },
      { m: "February", text: "The lunar eclipse in Virgo on 20 February brings an emotional release and a personal turning point." },
      { m: "July", text: "Jupiter enters Virgo on 26 July and your lucky twelve-year cycle begins." },
      { m: "August - September", text: "The new moon in Virgo on 31 August opens your birthday season. Set big intentions." },
      { m: "October", text: "Mercury, your ruler, is retrograde from 7 to 28 October. Review money and messages." },
    ],
    best: ["July", "August", "September"], slow: ["January", "February", "October"],
    stars: { love: 4, career: 4, money: 3, health: 4 },
  },
  libra: {
    word: "Partners",
    overview: "Saturn sits opposite your sign all year, making relationships the main story of 2027. Some bonds grow stronger and more committed, others show you where they no longer fit. Jupiter in Leo fills the first half of the year with friends, networks and hopes coming true, then moves into your twelfth house for a quieter, more inward stretch.",
    love: "Relationships get serious. Couples may commit, marry or set clearer boundaries, and singles are drawn to mature, reliable people. The eclipses in your romance sector can bring a meeting that feels fated, or the end of something that was going nowhere.",
    career: "Teamwork is lucky until late July, so collaborate, join groups and use your network. Read contracts and business partnerships carefully, because Saturn rewards fair, clear deals.",
    money: "Friends and contacts bring opportunities in the first half of the year. Keep money matters with a partner fair and written down. Later in the year, spend less and save for a fresh start in 2028.",
    wellbeing: "After July, Jupiter in your twelfth house asks for more rest, quiet and spiritual time. Meditation, journaling and time near water all help.",
    keyMonths: [
      { m: "February", text: "The annular solar eclipse on 6 February falls in your romance sector: love, creativity or children bring news." },
      { m: "March", text: "The full moon in Libra on 22 March marks a relationship milestone." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your friendship sector: a new circle, or a big wish coming true." },
      { m: "September", text: "The new moon in Libra on 30 September is your best fresh start of the year." },
    ],
    best: ["March", "August", "September"], slow: ["October"],
    stars: { love: 4, career: 4, money: 3, health: 4 },
  },
  scorpio: {
    word: "Ambition",
    overview: "Career is your lucky zone in 2027. Jupiter in Leo sits at the top of your chart until late July, bringing promotions, public recognition and big professional chances. Saturn in your sixth house asks you to work smarter and look after your health. From late July, friends and community bring the good luck.",
    love: "Work takes a lot of your time early on, so make room for love on purpose. The eclipses across your home and career sectors may bring a move or a big family decision. After July a friend could become more, or you meet someone through a group.",
    career: "This is one of your strongest career years in a decade. Ask for the role, launch the business and step into the spotlight before 26 July. Saturn in your work sector makes daily discipline the secret behind your success.",
    money: "Career wins bring better money, especially in the first half of the year. After July, networking and team projects open new income streams.",
    wellbeing: "Saturn in your health sector says build habits you can keep. Watch for overwork, eat regularly and treat rest as part of the job.",
    keyMonths: [
      { m: "February", text: "The annular solar eclipse on 6 February falls in your home sector: family, property or a move." },
      { m: "April - May", text: "Two full moons in Scorpio, on 20 April and 20 May, bring emotional highs and clear decisions." },
      { m: "August", text: "The total solar eclipse on 2 August lands at the top of your chart: a new career chapter begins." },
      { m: "October", text: "Mercury turns retrograde in your sign on 7 October, and the new moon in Scorpio on 29 October is your personal new year." },
    ],
    best: ["May", "July", "August"], slow: ["October"],
    stars: { love: 3, career: 5, money: 4, health: 3 },
  },
  sagittarius: {
    word: "Horizons",
    overview: "Adventure is written all over 2027. Jupiter, your ruler, is in fellow fire sign Leo until late July, bringing travel, study, big ideas and lucky breaks far from home. On 26 July it moves to the top of your chart, starting a strong career cycle. Saturn in your fifth house asks you to take love and creativity seriously.",
    love: "Saturn in your romance sector favours grown-up love over casual flings. A relationship may become committed, or you finally realise what you want. Uranus in your partner sector keeps things lively, so expect surprises from the people closest to you.",
    career: "Study, teaching, publishing and international work are lucky until July. After 26 July Jupiter boosts your public reputation, so set big career goals for the second half of the year.",
    money: "Travel and education are good investments this year, and career growth brings more income after July. Avoid speculative risks while Saturn sits in your fifth house.",
    wellbeing: "Travel and fresh air recharge you. Keep a steady routine when work speeds up after July, and do not skip rest days.",
    keyMonths: [
      { m: "February", text: "The February eclipses touch your communication and travel sectors: news arrives and plans shift." },
      { m: "July", text: "Jupiter, your ruler, enters Virgo on 26 July at the top of your chart. Career luck starts." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your travel and study sector: a journey or a big decision." },
      { m: "November", text: "The new moon in Sagittarius on 28 November is your fresh start." },
      { m: "December", text: "Saturn turns direct on 23 December and love and creative projects move forward." },
    ],
    best: ["April", "July", "November"], slow: ["February", "June"],
    stars: { love: 4, career: 5, money: 4, health: 4 },
  },
  capricorn: {
    word: "Foundations",
    overview: "Saturn, your ruler, spends 2027 in your home and family sector, asking you to build strong roots. You may move, renovate or take on more family responsibility. Jupiter in Leo deepens your finances and closest bonds until late July, then moves into Virgo to open up the world through travel, study and new beliefs.",
    love: "Love becomes deeper and more honest in the first half of the year. Shared money and trust are big themes, so talk openly. After July, love from afar or a partner from a different background is likely.",
    career: "Work may feel secondary to home this year, and that is fine. Building a stable base now sets up big career moves in 2028. Courses and qualifications taken after July pay off.",
    money: "Jupiter in your eighth house is good for investments, inheritances, loans and joint money until 26 July. The eclipses in your money sectors bring a turning point in how you earn and share.",
    wellbeing: "Home is your healing place, so make it calm and comfortable. Look after your bones and joints, and stay close to family.",
    keyMonths: [
      { m: "January", text: "The new moon in Capricorn on 7 January sets the tone for your year." },
      { m: "February", text: "The annular solar eclipse on 6 February falls in your money sector: a new income chapter." },
      { m: "July", text: "Jupiter enters Virgo on 26 July and travel and study become lucky." },
      { m: "August", text: "The total solar eclipse on 2 August falls in your shared money sector: debts, investments or a merger." },
      { m: "December", text: "Saturn turns direct on 23 December and home plans move ahead, with a new moon in Capricorn on 27 December." },
    ],
    best: ["January", "July", "September"], slow: ["April", "October"],
    stars: { love: 4, career: 3, money: 4, health: 3 },
  },
  aquarius: {
    word: "Bonds",
    overview: "2027 is a big relationship year. Jupiter spends until late July in your partnership sector, bringing lucky meetings, strong collaborations and maybe a proposal. The eclipses fall right across your sign and your partner sector, so February and August mark real turning points in who you are and who you choose. Saturn in your third house asks you to learn, write and speak with care.",
    love: "This is one of your best love years in a decade. Singles can meet someone important and couples may commit. The 6 February eclipse in your sign brings a personal fresh start, and the August eclipses settle who belongs in your life.",
    career: "Partnerships and contracts are lucky until 26 July. After that, Jupiter in your eighth house helps with investors, shared resources and deep research. Saturn rewards study, writing and clear communication.",
    money: "Money through partners and joint ventures grows. From late July, loans, investments and shared accounts are favoured, but read the small print.",
    wellbeing: "Uranus in your fun sector wants you to play and try something new. Balance busy social plans with quiet time, and watch out for nervous energy.",
    keyMonths: [
      { m: "February", text: "The annular solar eclipse in Aquarius on 6 February, the same day as Chinese New Year, is a personal reset." },
      { m: "June", text: "Mercury is retrograde from 10 June to 4 July. Revisit romantic and creative plans." },
      { m: "July", text: "Jupiter enters Virgo on 26 July and shared money and deep bonds grow." },
      { m: "August", text: "The total solar eclipse on 2 August in your partner sector, then a lunar eclipse in Aquarius on 17 August: key relationship decisions." },
    ],
    best: ["February", "May", "August"], slow: ["June", "October"],
    stars: { love: 5, career: 4, money: 4, health: 3 },
  },
  pisces: {
    word: "Value",
    overview: "2027 helps you build a healthier, more stable life. Jupiter in Leo improves your work and daily routines until late July, then moves opposite your sign into Virgo, bringing lucky relationships and partnerships. Saturn in your money sector asks you to budget well and know your worth.",
    love: "The second half of the year is your love highlight. From 26 July Jupiter in your partnership sector brings new love, commitment or a strong business partner. If you are single, people seek you out.",
    career: "A better job, a promotion or a smoother routine is likely in the first half of the year. The eclipses in your work and wellbeing sectors may change what you do day to day.",
    money: "Saturn says slow and steady wins. Make a budget, raise your prices and save consistently. What you build now gives you lasting security.",
    wellbeing: "Jupiter in your health sector is perfect for a fresh fitness or food plan until July. The eclipses ask you to rest and release stress, especially in February and August.",
    keyMonths: [
      { m: "February", text: "Mercury turns retrograde in Pisces on 9 February. Reconnect with old friends and rethink plans." },
      { m: "March", text: "The new moon in Pisces on 8 March is your fresh start, now that Mercury is direct." },
      { m: "July", text: "Jupiter enters Virgo on 26 July and love and partnerships light up." },
      { m: "September", text: "The full moon in Pisces on 15 September is a personal high point." },
      { m: "December", text: "Saturn turns direct on 23 December and money plans move forward." },
    ],
    best: ["March", "July", "September"], slow: ["February", "June"],
    stars: { love: 4, career: 4, money: 3, health: 4 },
  },
};

// How each Chinese animal fares in the Year of the Fire Goat.
export const GOAT_YEAR: Record<string, string> = {
  rat: "A gentle year. Use your charm, stay out of other people's drama and let steady saving do its work.",
  ox: "The Ox sits opposite the Goat, so 2027 can feel bumpy. Stay flexible, rest well and avoid big gambles.",
  tiger: "A warm, creative year. Your courage meets the Goat's kindness, which is lucky for love and new projects.",
  rabbit: "One of your luckiest years. Rabbit and Goat are natural allies, so expect support, love and growth.",
  dragon: "A busy year with good friends around you. Share the spotlight and team projects shine.",
  snake: "A steady year for money and learning. Trust your instincts and move at your own pace.",
  horse: "The Goat is your secret friend, so 2027 brings warmth, loyal support and happy news.",
  goat: "Your own animal year. Tradition says be careful and kind to yourself: wear a little red for luck and keep plans simple.",
  monkey: "A clever, social year. New ideas and travel go well, as long as you finish what you start.",
  rooster: "A productive year if you stay organised. Small daily wins add up to something big.",
  dog: "Dog and Goat can rub each other the wrong way. Keep your temper, protect your energy and focus on home.",
  pig: "A lucky, comfortable year. Pig and Goat are natural allies, so love, family and money all feel easier.",
};

// Whole-sign houses counted from the sun sign: the simple system used for sun-sign forecasts.
const HOUSE = [
  "self, image and new beginnings", "money and self-worth", "communication, learning and short trips", "home and family",
  "romance, creativity and fun", "work, routines and health", "partnerships and marriage", "shared money and deep bonds",
  "travel, study and big ideas", "career and reputation", "friends, groups and future hopes", "rest, healing and the inner world",
];
const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const idx = (name: string) => SIGNS.findIndex((s) => s.name === name);
const house = (sign: Sign, planetSign: string) => (idx(planetSign) - SIGNS.indexOf(sign) + 12) % 12;
const h = (sign: Sign, planetSign: string) => { const n = house(sign, planetSign); return `your ${ORD[n]} house of ${HOUSE[n]}`; };

export const planetsFor = (sign: Sign) => [
  { planet: "Jupiter", glyph: "♃", role: "luck and growth", text: `In ${h(sign, "Leo")} until 26 July, then ${h(sign, "Virgo")}.` },
  { planet: "Saturn", glyph: "♄", role: "lessons and hard work", text: `All year in ${h(sign, "Aries")}. Effort here pays off for years.` },
  { planet: "Eclipses", glyph: "◐", role: "turning points", text: `Falling in ${h(sign, "Aquarius")} and ${h(sign, "Leo")}, in February and August.` },
  { planet: "Uranus", glyph: "♅", role: "surprises and change", text: `All year in ${h(sign, "Gemini")}. Expect the unexpected here.` },
];

// A short preview of a sign's year: whole sentences until there is enough to read.
export const teaser = (text: string, min = 90) => {
  let out = "";
  for (const s of text.match(/[^.]+\./g) || [text]) { out += s; if (out.length >= min) break; }
  return out.trim();
};

// 2027 extras for each sign: a one-line prediction, the power month (the strongest of the best months),
// a lucky colour (with a hex for swatches and cards), a lucky number and a mantra for the year.
export interface Lucky { line: string; power: string; colour: string; hex: string; number: number; mantra: string }
export const LUCKY: Record<string, Lucky> = {
  aries: { line: "Slow, steady effort turns you into the person you keep promising to be.", power: "August", colour: "Ember orange", hex: "#ff7a3d", number: 9, mantra: "Steady is my new superpower." },
  taurus: { line: "Home is your lucky charm: put down roots first and everything else grows.", power: "May", colour: "Terracotta", hex: "#c8643c", number: 6, mantra: "I build a home my heart can rest in." },
  gemini: { line: "Uranus in your sign makes 2027 the year you reinvent your look, plans or path.", power: "August", colour: "Electric lime", hex: "#b8e04a", number: 5, mantra: "I am allowed to change my mind and my life." },
  cancer: { line: "One of your best money years: your talents finally get paid what they are worth.", power: "July", colour: "Moonstone blue", hex: "#9fc3e6", number: 2, mantra: "I know my worth and I ask for it." },
  leo: { line: "Jupiter and a total solar eclipse in your sign: 2027 is your year to shine.", power: "August", colour: "Sun gold", hex: "#f5b82e", number: 1, mantra: "I was made for this moment." },
  virgo: { line: "A quiet first half, then Jupiter arrives in July and your lucky cycle begins.", power: "July", colour: "Sage green", hex: "#9cb98a", number: 3, mantra: "I rest first, then I rise." },
  libra: { line: "Love and partnership take centre stage: the right bonds deepen, the wrong ones fall away.", power: "September", colour: "Rose quartz", hex: "#f4b6c2", number: 7, mantra: "I choose the people who choose me." },
  scorpio: { line: "Career is your lucky zone, with recognition all spring and a new chapter in August.", power: "August", colour: "Garnet red", hex: "#9b1b30", number: 8, mantra: "I aim high and I stay the course." },
  sagittarius: { line: "Adventure, travel and big ideas, then career luck from late July.", power: "July", colour: "Turquoise", hex: "#2bb3b1", number: 11, mantra: "Every road teaches me something." },
  capricorn: { line: "You build strong roots at home and open a new income chapter in February.", power: "January", colour: "Warm taupe", hex: "#a38f7a", number: 4, mantra: "I am building something that lasts." },
  aquarius: { line: "A big relationship year: lucky meetings, strong teams and maybe a proposal.", power: "February", colour: "Ultraviolet", hex: "#6d3fd8", number: 22, mantra: "My people are my power." },
  pisces: { line: "A healthier, steadier life, and love lights up from late July.", power: "March", colour: "Seafoam", hex: "#8fdcc7", number: 12, mantra: "I treat my dreams like they matter." },
};

export const MONTH_NAMES = MONTHS.map((m) => m.m);
const byMonth = (a: string, b: string) => MONTH_NAMES.indexOf(a) - MONTH_NAMES.indexOf(b);

// The tarot card for the year: birth month + birth day + the year, digits added until 22 or less (22 is the Fool).
const digitSum = (n: number) => String(n).split("").reduce((s, c) => s + Number(c), 0);
export const yearCardNumber = (m: number, d: number, year = YEAR) => {
  let n = digitSum(m + d + year);
  while (n > 22) n = digitSum(n);
  return n === 22 ? 0 : n;
};
export const YEAR_CARD: Record<number, string> = {
  0: "A year of fresh starts and brave leaps. Say yes to the new thing.",
  1: "A year to make things happen. You have every tool you need.",
  2: "A year to trust your intuition and the quiet voice inside.",
  3: "A year of growth, comfort and creating something beautiful.",
  4: "A year to take charge, set structure and lead.",
  5: "A year of learning, mentors and finding your people.",
  6: "A year of love, big choices and following your heart.",
  7: "A year of drive and momentum. Pick a direction and go.",
  8: "A year of quiet courage and gentle strength.",
  9: "A year to slow down, reflect and find your own answers.",
  10: "A year of lucky turns and big cycles changing in your favour.",
  11: "A year of fair choices, balance and cause and effect.",
  12: "A year to pause, see things differently and let go of control.",
  13: "A year of endings that make room for a beautiful new chapter.",
  14: "A year of balance, healing and patient progress.",
  15: "A year to break old habits and take your power back.",
  16: "A year of sudden change that clears the way for something truer.",
  17: "A year of hope, healing and wishes coming true.",
  18: "A year of dreams, intuition and finding your way through the fog.",
  19: "A year of joy, success and feeling like yourself again.",
  20: "A year of awakening, second chances and answering your calling.",
  21: "A year of completion, celebration and a well-earned win.",
};

// Two people's 2027 side by side: the month that suits you both, the one to handle gently,
// and a shared forecast by element pair.
export const DUO_2027: Record<string, string> = {
  "Fire+Fire": "Two fires in a Leo-lit year: expect big plans, bigger laughs and at least one spontaneous trip. Take turns in the spotlight and the August eclipse can start something you build together for years.",
  "Earth+Fire": "One of you dreams it, the other makes it real. Jupiter in Leo brings the fun in the first half of the year, and Jupiter in Virgo from late July rewards the practical one. Plan together after July and it sticks.",
  "Air+Fire": "A bright, social, talkative year for you two. Uranus in Gemini keeps ideas flowing and the Leo eclipse in August lights up your shared adventures. Say yes to invitations together.",
  "Fire+Water": "Steam: passionate, sometimes intense, never boring. The eclipses on the Leo and Aquarius line ask you to balance heart and space. Talk about feelings before they boil over and you grow much closer.",
  "Earth+Earth": "A steady, building year. Saturn rewards patience and Jupiter in Virgo from late July makes home, money and health plans work for you both. A move, a shared goal or savings milestone fits 2027 well.",
  "Air+Earth": "Ideas meet follow-through. Uranus in Gemini brings the spark and Saturn asks for commitment. Agree on one shared project for 2027 and give it a real deadline.",
  "Earth+Water": "A nurturing, nesting year. You make each other feel safe, and Jupiter in Virgo from late July is lovely for home, family and deeper commitment.",
  "Air+Air": "You never run out of things to talk about, and Uranus in Gemini makes 2027 even chattier. Travel, learn something together and make sure plans turn into dates on the calendar.",
  "Air+Water": "Head and heart learn each other's language this year. The August eclipses on the Leo and Aquarius line ask how much closeness and how much freedom you each need. Honest talks pay off.",
  "Water+Water": "Deep, intuitive and very close. The eclipses bring emotional honesty and Jupiter in Virgo from late July grounds your plans. Look after each other, and protect time for just the two of you.",
};

export const duo2027 = (a: Sign, b: Sign) => {
  const ya = SIGN_YEAR[a.slug], yb = SIGN_YEAR[b.slug];
  const both = ya.best.filter((m) => yb.best.includes(m)).sort(byMonth);
  const easy = [...ya.best, ...yb.best].filter((m) => !ya.slow.includes(m) && !yb.slow.includes(m)).sort(byMonth);
  const hard = ya.slow.filter((m) => yb.slow.includes(m)).sort(byMonth);
  const tricky = [...ya.slow, ...yb.slow].filter((m) => !ya.best.includes(m) && !yb.best.includes(m)).sort(byMonth);
  return {
    best: both[0] || easy[0] || ya.best[0],
    bestShared: both.length > 0,
    challenge: hard[0] || tricky[0] || ya.slow[0],
    challengeShared: hard.length > 0,
    text: DUO_2027[[a.element, b.element].sort().join("+")],
  };
};
