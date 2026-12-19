// The twelve zodiac signs. All text is original, written for this site, and meant for fun and reflection.

export type Element = "Fire" | "Earth" | "Air" | "Water";
export type Modality = "Cardinal" | "Fixed" | "Mutable";

export interface Sign {
  slug: string;
  name: string;
  glyph: string;
  element: Element;
  modality: Modality;
  ruler: string;
  range: string;
  start: [number, number]; // [month, day] the sign begins
  keywords: string[];
  intro: string;
  strengths: string[];
  challenges: string[];
  love: string;
  work: string;
  moon: string; // what the Moon in this sign says about feelings
  moonToday: string; // the mood when the Moon passes through this sign
  bestMatches: string[];
  colour: string;
  tint: string; // pastel card colour class
}

// In zodiac order, starting at Aries.
export const SIGNS: Sign[] = [
  {
    slug: "aries", name: "Aries", glyph: "♈", element: "Fire", modality: "Cardinal", ruler: "Mars",
    range: "Mar 21 - Apr 19", start: [3, 21], keywords: ["bold", "energetic", "first to try"],
    intro: "Aries is the spark that starts the zodiac year. Quick, brave and direct, Aries would rather try and learn than wait and wonder.",
    strengths: ["Courageous and quick to act", "Honest, with no hidden agendas", "Brings energy that lifts a whole room"],
    challenges: ["Impatient when things move slowly", "Can start more than it finishes", "Says things before thinking them through"],
    love: "Falls fast and loves the chase. Aries wants a partner who can keep up, laugh at a challenge and forgive a hot temper that cools just as fast.",
    work: "Thrives where speed and initiative are rewarded: launching projects, leading a push, solving the urgent problem nobody else will touch.",
    moon: "Feelings arrive fast and leave fast. You process emotions by doing something, and you feel best when you can act on what you feel.",
    moonToday: "Energy runs high and patience runs low. A great day to start something, a bad day to sit in long meetings.",
    bestMatches: ["Leo", "Sagittarius", "Gemini"], colour: "Cherry red", tint: "bg-blush",
  },
  {
    slug: "taurus", name: "Taurus", glyph: "♉", element: "Earth", modality: "Fixed", ruler: "Venus",
    range: "Apr 20 - May 20", start: [4, 20], keywords: ["steady", "sensual", "loyal"],
    intro: "Taurus builds slowly and builds to last. It loves comfort, beauty and good food, and it keeps its promises.",
    strengths: ["Reliable and patient", "Has a natural eye for beauty and quality", "Calm under pressure"],
    challenges: ["Stubborn once its mind is made up", "Resists change, even good change", "Can get too attached to comfort"],
    love: "Loves with quiet devotion. Taurus shows affection through time, touch and small comforts, and wants a partner who is steady and sincere.",
    work: "Shines in work that rewards patience and craft: finance, design, food, building anything that needs to last.",
    moon: "You need security to feel at ease. Familiar places, good food and steady people calm your heart more than words do.",
    moonToday: "A slow, cosy mood. Good for finishing work, enjoying a meal and making practical decisions about money.",
    bestMatches: ["Virgo", "Capricorn", "Cancer"], colour: "Moss green", tint: "bg-mint",
  },
  {
    slug: "gemini", name: "Gemini", glyph: "♊", element: "Air", modality: "Mutable", ruler: "Mercury",
    range: "May 21 - Jun 20", start: [5, 21], keywords: ["curious", "witty", "adaptable"],
    intro: "Gemini is the zodiac's conversation. Curious about everything, quick with words and happiest when learning something new.",
    strengths: ["Fast learner with a lively mind", "Funny, charming and easy to talk to", "Adapts to almost any situation"],
    challenges: ["Gets bored easily", "Can scatter its energy across too many things", "Changes its mind often"],
    love: "Falls for minds first. Gemini needs a partner who can talk, tease and surprise, and who gives it room to explore.",
    work: "Thrives in roles full of variety and communication: writing, teaching, media, sales, anything that changes day to day.",
    moon: "You understand your feelings by talking them through. A good conversation is your best comfort.",
    moonToday: "Minds are restless and chatty. Great for messages, ideas and short trips; hard for deep focus.",
    bestMatches: ["Libra", "Aquarius", "Aries"], colour: "Lemon yellow", tint: "bg-butter",
  },
  {
    slug: "cancer", name: "Cancer", glyph: "♋", element: "Water", modality: "Cardinal", ruler: "the Moon",
    range: "Jun 21 - Jul 22", start: [6, 21], keywords: ["caring", "intuitive", "protective"],
    intro: "Cancer is the zodiac's home. Sensitive and protective, it remembers every kindness and looks after the people it loves.",
    strengths: ["Deeply caring and loyal", "Strong intuition about people", "Creates warmth wherever it goes"],
    challenges: ["Takes things personally", "Hides in its shell when hurt", "Can hold on to the past"],
    love: "Loves deeply and protectively. Cancer wants emotional safety, and gives back a home in every sense of the word.",
    work: "Does its best work caring for others or building something meaningful: health, education, food, family businesses, design for homes.",
    moon: "The Moon is at home here. Your feelings run deep, your memory is long, and you need a safe nest to recharge.",
    moonToday: "Feelings are close to the surface. A good day for home, family and comfort food, and for being gentle with yourself.",
    bestMatches: ["Scorpio", "Pisces", "Taurus"], colour: "Pearl silver", tint: "bg-sky",
  },
  {
    slug: "leo", name: "Leo", glyph: "♌", element: "Fire", modality: "Fixed", ruler: "the Sun",
    range: "Jul 23 - Aug 22", start: [7, 23], keywords: ["warm", "expressive", "generous"],
    intro: "Leo is the zodiac's sunshine. Warm, playful and proud, Leo lights up a room and wants everyone in it to shine too.",
    strengths: ["Generous and big-hearted", "Confident and inspiring", "Loyal to the end"],
    challenges: ["Needs to feel appreciated", "Can be proud or dramatic", "Finds it hard to admit mistakes"],
    love: "Loves grandly and romantically. Leo wants to adore and be adored, and shows love through loyalty, gifts and attention.",
    work: "Shines on any stage: leading teams, performing, creative work, any role where its ideas and presence are seen.",
    moon: "You feel most secure when you are appreciated. Being seen and celebrated fills your heart.",
    moonToday: "A warm, expressive mood. Great for creativity, play and celebrating someone, including yourself.",
    bestMatches: ["Aries", "Sagittarius", "Libra"], colour: "Sunflower gold", tint: "bg-butter",
  },
  {
    slug: "virgo", name: "Virgo", glyph: "♍", element: "Earth", modality: "Mutable", ruler: "Mercury",
    range: "Aug 23 - Sep 22", start: [8, 23], keywords: ["precise", "helpful", "thoughtful"],
    intro: "Virgo is the zodiac's careful hands. Observant and helpful, it notices what others miss and quietly makes things better.",
    strengths: ["Detail-oriented and practical", "Genuinely helpful", "Clear, analytical thinker"],
    challenges: ["Can be overly self-critical", "Worries about getting things perfect", "May overthink simple choices"],
    love: "Shows love through acts of service. Virgo wants a partner who notices the small things and appreciates quiet care.",
    work: "Excels where accuracy matters: data, health, editing, research, engineering, organising anything that is messy.",
    moon: "You calm your feelings by bringing order. A tidy space and a clear plan make your heart feel lighter.",
    moonToday: "A practical, tidy-minded mood. Perfect for lists, cleaning up and fixing the small things that bother you.",
    bestMatches: ["Taurus", "Capricorn", "Cancer"], colour: "Sage", tint: "bg-mint",
  },
  {
    slug: "libra", name: "Libra", glyph: "♎", element: "Air", modality: "Cardinal", ruler: "Venus",
    range: "Sep 23 - Oct 22", start: [9, 23], keywords: ["harmonious", "fair", "charming"],
    intro: "Libra is the zodiac's balance. Charming and fair-minded, it brings people together and makes things beautiful.",
    strengths: ["Diplomatic and fair", "Great taste and style", "Makes people feel welcome"],
    challenges: ["Finds decisions hard", "Avoids conflict too long", "Can put others' wishes first"],
    love: "Loves partnership itself. Libra wants romance, equality and someone to share beautiful moments with.",
    work: "Thrives in roles that need tact and taste: design, law, mediation, HR, events, anything collaborative.",
    moon: "You feel at peace when things around you are in harmony. Conflict unsettles you more than most.",
    moonToday: "A sociable, gentle mood. Good for teamwork, dates and making peace; less good for tough decisions.",
    bestMatches: ["Gemini", "Aquarius", "Leo"], colour: "Rose pink", tint: "bg-blush",
  },
  {
    slug: "scorpio", name: "Scorpio", glyph: "♏", element: "Water", modality: "Fixed", ruler: "Pluto and Mars",
    range: "Oct 23 - Nov 21", start: [10, 23], keywords: ["intense", "perceptive", "magnetic"],
    intro: "Scorpio is the zodiac's depth. Intense and perceptive, it sees beneath the surface and transforms whatever it touches.",
    strengths: ["Fiercely loyal", "Brave about hard truths", "Focused and determined"],
    challenges: ["Can be secretive", "Holds grudges", "All-or-nothing in its feelings"],
    love: "Loves with total devotion. Scorpio wants depth, trust and honesty, and nothing shallow will hold its interest.",
    work: "Excels at investigation and transformation: research, psychology, finance, strategy, crisis work.",
    moon: "Your feelings are deep and private. You need trust before you open up, and you never feel things halfway.",
    moonToday: "An intense, focused mood. Great for deep work and honest talks; let small things go.",
    bestMatches: ["Cancer", "Pisces", "Virgo"], colour: "Deep plum", tint: "bg-lilac",
  },
  {
    slug: "sagittarius", name: "Sagittarius", glyph: "♐", element: "Fire", modality: "Mutable", ruler: "Jupiter",
    range: "Nov 22 - Dec 21", start: [11, 22], keywords: ["adventurous", "optimistic", "honest"],
    intro: "Sagittarius is the zodiac's explorer. Optimistic and curious, it chases big ideas, new places and the meaning of it all.",
    strengths: ["Optimistic and fun", "Open-minded and philosophical", "Honest to a fault"],
    challenges: ["Restless with routine", "Can promise more than it delivers", "Blunt without meaning to be"],
    love: "Loves freedom as much as romance. Sagittarius wants a partner who is also a travel buddy and best friend.",
    work: "Thrives with variety and purpose: travel, teaching, publishing, outdoor work, anything with room to grow.",
    moon: "You need space to feel happy. Adventure, learning and laughter lift your mood fastest.",
    moonToday: "An upbeat, restless mood. Great for planning trips, learning and big-picture thinking.",
    bestMatches: ["Aries", "Leo", "Aquarius"], colour: "Indigo", tint: "bg-lilac",
  },
  {
    slug: "capricorn", name: "Capricorn", glyph: "♑", element: "Earth", modality: "Cardinal", ruler: "Saturn",
    range: "Dec 22 - Jan 19", start: [12, 22], keywords: ["ambitious", "disciplined", "quietly funny"],
    intro: "Capricorn is the zodiac's mountain climber. Ambitious and patient, it plays the long game and usually wins it.",
    strengths: ["Disciplined and responsible", "Plans well for the future", "Dry, clever sense of humour"],
    challenges: ["Can work too hard", "Finds it hard to relax", "May hide its feelings"],
    love: "Loves steadily and for the long term. Capricorn shows love through commitment and building a future together.",
    work: "Born for leadership and long projects: management, finance, engineering, building a business step by step.",
    moon: "You handle feelings by staying in control. Achieving something solid makes you feel secure.",
    moonToday: "A serious, productive mood. Good for planning, budgets and the tasks you have been putting off.",
    bestMatches: ["Taurus", "Virgo", "Pisces"], colour: "Charcoal", tint: "bg-sky",
  },
  {
    slug: "aquarius", name: "Aquarius", glyph: "♒", element: "Air", modality: "Fixed", ruler: "Uranus and Saturn",
    range: "Jan 20 - Feb 18", start: [1, 20], keywords: ["inventive", "independent", "big-picture"],
    intro: "Aquarius is the zodiac's inventor. Original and idealistic, it imagines a better future and builds it with friends.",
    strengths: ["Original and inventive", "A loyal friend to many", "Thinks about the bigger picture"],
    challenges: ["Can seem detached", "Stubborn about its ideas", "Needs lots of independence"],
    love: "Loves through friendship first. Aquarius wants a partner who respects its freedom and shares its ideals.",
    work: "Thrives where new ideas are welcome: technology, science, social causes, design, start-ups.",
    moon: "You think about your feelings more than you show them. Friends and freedom help you feel balanced.",
    moonToday: "An inventive, social mood. Great for brainstorming, group plans and trying something unusual.",
    bestMatches: ["Gemini", "Libra", "Sagittarius"], colour: "Electric blue", tint: "bg-sky",
  },
  {
    slug: "pisces", name: "Pisces", glyph: "♓", element: "Water", modality: "Mutable", ruler: "Neptune and Jupiter",
    range: "Feb 19 - Mar 20", start: [2, 19], keywords: ["dreamy", "empathetic", "artistic"],
    intro: "Pisces is the zodiac's dreamer. Gentle and imaginative, it feels what others feel and turns it into art and kindness.",
    strengths: ["Deeply empathetic", "Creative and imaginative", "Kind and forgiving"],
    challenges: ["Absorbs other people's moods", "Can escape into daydreams", "Finds boundaries hard"],
    love: "Loves romantically and selflessly. Pisces wants a soulmate, and gives endless compassion in return.",
    work: "Shines in creative and caring work: art, music, film, healing, counselling, charity.",
    moon: "You feel everything, including other people's moods. Music, art and quiet time help you reset.",
    moonToday: "A dreamy, sensitive mood. Lovely for art, music and rest; check the details twice.",
    bestMatches: ["Cancer", "Scorpio", "Capricorn"], colour: "Sea green", tint: "bg-mint",
  },
];

export const bySlug = new Map(SIGNS.map((s) => [s.slug, s]));
export const byName = new Map(SIGNS.map((s) => [s.name, s]));

// Sun sign from a calendar date.
export const sunSign = (month: number, day: number): Sign => {
  // The sign is the latest one that starts on or before the date.
  const order = [...SIGNS].sort((a, b) => a.start[0] - b.start[0] || a.start[1] - b.start[1]);
  let sign = bySlug.get("capricorn")!; // covers the start of January
  for (const s of order) {
    const [m, d] = s.start;
    if (month > m || (month === m && day >= d)) sign = s;
  }
  return sign;
};

// Horoscope building blocks. Each sign gets a stable reading per day.
export const HOROSCOPE = {
  openers: [
    "The stars nudge you toward something new today.",
    "A quiet shift in the sky brings a clearer head.",
    "Energy is on your side - use it before noon.",
    "Today rewards patience more than speed.",
    "A small detail turns out to matter a lot.",
    "The Moon softens a tension you have been carrying.",
    "Expect a pleasant surprise from an unlikely direction.",
    "Your curiosity opens a door that looked locked.",
    "Something you planted weeks ago starts to show green shoots.",
    "The day starts slow and finishes strong.",
    "You see an old situation with fresh eyes.",
    "A helpful person appears just when you need them.",
    "Your instincts are sharp today - trust the first feeling.",
    "A lighter mood makes a heavy task feel easier.",
    "Someone notices the effort you thought went unseen.",
    "Today has more room in it than you expect.",
  ],
  love: [
    "In love, honesty lands better than perfect words.",
    "A simple message means more to someone than you think.",
    "Make space for laughter with the people close to you.",
    "If you are single, a conversation could turn into a spark.",
    "Listen for what is not being said - it matters today.",
    "A small, thoughtful gesture strengthens a bond.",
    "Old friends are on your mind for a good reason.",
    "Let someone take care of you for a change.",
    "Clear the air on a little misunderstanding before it grows.",
    "Romance hides in ordinary moments today.",
    "Share a plan you have been keeping to yourself.",
    "Kindness you give comes back sooner than expected.",
  ],
  work: [
    "At work, a problem you have been circling finally makes sense.",
    "One focused hour beats a scattered day.",
    "An old idea deserves a second look.",
    "A careful money choice now pays off later.",
    "Ask the question in the meeting - others are wondering too.",
    "Finish the small tasks first and the big one gets lighter.",
    "A collaborator brings exactly the piece you were missing.",
    "Write down the idea before it floats away.",
    "Today is good for learning, not just doing.",
    "Your attention to detail saves the day.",
    "Say yes to the challenge that makes you a little nervous.",
    "Progress is quieter than it feels - keep going.",
  ],
  advice: [
    "Drink some water and take the long way round.",
    "Protect your evening - rest is productive too.",
    "Trust the plan, but leave room for magic.",
    "Celebrate a small win out loud.",
    "Step outside for ten minutes of daylight.",
    "Tidy one corner and your mind follows.",
    "Put your phone down during one meal.",
    "Say no to one thing so you can say yes to yourself.",
    "Write three things you are grateful for before bed.",
    "Move your body in a way that feels like play.",
    "Ask for help early instead of late.",
    "Do one kind thing nobody will know about.",
  ],
  moods: ["Inspired", "Grounded", "Playful", "Focused", "Dreamy", "Confident", "Calm", "Curious", "Bold", "Tender"],
  colours: ["Lavender", "Rose pink", "Sky blue", "Gold", "Mint", "Peach", "Silver", "Midnight blue", "Coral", "Sage"],
};
