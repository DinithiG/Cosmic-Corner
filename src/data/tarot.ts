// A full 78-card tarot deck for the daily reading.
// Major arcana carry a complete reading; minor arcana combine a card-specific message with
// what their suit and rank stand for. For entertainment only.

export interface TarotCard {
  id: string;
  name: string;
  arcana: "major" | "minor";
  glyph: string;
  label: string; // shown on the card face (roman numeral or rank)
  upright: string;
  reversed: string;
  message: string; // the card's main message, upright
  shadow: string; // the card's message when reversed
  love: string;
  work: string;
  advice: string;
  question: string;
}

type Major = Omit<TarotCard, "id" | "arcana" | "label"> & { n: number };

const MAJORS: Major[] = [
  {
    n: 0, name: "The Fool", glyph: "✧",
    upright: "beginnings · leap of faith · freedom", reversed: "hesitation · recklessness · fear of the unknown",
    message: "The Fool stands at the edge of a cliff, smiling, with everything they need in one small bag. Today carries the energy of a fresh start. You do not need the whole map to take the first step; you need curiosity and a little trust. Something new, a project, a place, a way of thinking, is inviting you in.",
    shadow: "Reversed, the Fool either freezes at the edge or jumps without looking. Ask yourself which one you are doing. If fear is holding you back, take one small, safe step. If you are rushing, slow down long enough to check the ground.",
    love: "Keep things light and open. A new connection, or a new side of an old one, grows best without pressure or a script.",
    work: "A good day to start something: a side project, a course, a pitch. Beginner's mind is an advantage, so ask the obvious questions.",
    advice: "Say yes to one thing that feels slightly too big for you.",
    question: "What would I try today if I knew I could not fail?",
  },
  {
    n: 1, name: "The Magician", glyph: "∞",
    upright: "skill · focus · manifestation", reversed: "scattered energy · untapped talent · trickery",
    message: "The Magician has every tool laid out on the table: cup, sword, wand and coin. The message is simple: you already have what you need. Your skills, your ideas and your network are enough to make something real today. The magic is in focus, choosing one thing and directing all of your energy into it.",
    shadow: "Reversed, talent is leaking in too many directions, or someone (maybe you) is selling more than they can deliver. Close some tabs. Pick the one thing that matters and finish it.",
    love: "Say what you mean, clearly. Your words have extra power today, so use them to build, not to impress.",
    work: "Turn the idea into a prototype. Ship the draft, send the email, push the commit. Action beats planning today.",
    advice: "Write down the one outcome you want by tonight, and protect time for it.",
    question: "Which of my skills am I underusing right now?",
  },
  {
    n: 2, name: "The High Priestess", glyph: "☾",
    upright: "intuition · stillness · hidden knowledge", reversed: "ignoring your gut · secrets · noise",
    message: "The High Priestess sits quietly between two pillars, guarding a veil. Not everything is revealed yet, and that is the point. Today asks you to listen more than you speak, and to trust the quiet voice that already knows. Pay attention to dreams, hunches and the things people do not say.",
    shadow: "Reversed, you may be drowning out your intuition with other people's opinions, scrolling or busyness. Something hidden may come to light. Make space for silence before you decide.",
    love: "Notice what is unspoken. Patience and gentle curiosity will tell you more than a direct question right now.",
    work: "Do the deep, quiet work: research, reading, debugging. Hold back on big announcements until you know more.",
    advice: "Spend ten minutes today with no input: no music, no screen, just your own thoughts.",
    question: "What do I already know, deep down, that I keep second-guessing?",
  },
  {
    n: 3, name: "The Empress", glyph: "❀",
    upright: "abundance · nurturing · creativity", reversed: "creative block · overgiving · neglecting yourself",
    message: "The Empress rests in a garden in full bloom. This is the card of growth that comes from care: projects, relationships and ideas you have tended are ready to flourish. It is also a reminder to enjoy your senses, good food, beauty, comfort, and to make things simply because making them feels good.",
    shadow: "Reversed, you may be pouring care into everyone except yourself, or forcing creativity that needs rest. Refill your own cup first; the garden grows back.",
    love: "Warmth and affection flow easily. Show care through small, physical gestures: cook something, write a note, be present.",
    work: "Creative work thrives. Make it beautiful, not just functional, and give an idea time to grow before you judge it.",
    advice: "Do one thing today purely because it brings you joy.",
    question: "What in my life is quietly growing, and how can I nourish it?",
  },
  {
    n: 4, name: "The Emperor", glyph: "♔",
    upright: "structure · stability · leadership", reversed: "rigidity · control · lack of discipline",
    message: "The Emperor sits on a stone throne, steady and sure. Today favours structure: plans, routines, boundaries and clear decisions. Stepping into leadership, of a team or simply of your own schedule, brings stability. Good systems will carry you further than bursts of motivation.",
    shadow: "Reversed, structure has become a cage, or there is none at all. Either loosen your grip on control, or build the simple routine you have been avoiding.",
    love: "Reliability is romantic today. Keep your promises and be clear about what you need.",
    work: "Make the plan, set the deadline, own the decision. People will look to you for direction, so give it calmly.",
    advice: "Create one small system that makes tomorrow easier.",
    question: "Where do I need firmer boundaries, and where do I need to let go of control?",
  },
  {
    n: 5, name: "The Hierophant", glyph: "✠",
    upright: "tradition · learning · mentorship", reversed: "breaking the mould · questioning rules · going your own way",
    message: "The Hierophant is a teacher who passes on wisdom that has stood the test of time. Today is good for learning from those who walked the path before you: mentors, courses, documentation, best practices. Structure and shared values can be a foundation rather than a limit.",
    shadow: "Reversed, the old rules may no longer fit. It is fine to question tradition, as long as you understand it first. Your own path may look different, and that is allowed.",
    love: "Shared values matter more than sparks today. Talk about what you both believe in.",
    work: "Ask a senior colleague for advice, or study how experts do it. Learning the fundamentals properly pays off.",
    advice: "Find one person who is a few steps ahead of you and ask them a real question.",
    question: "Which traditions do I follow because they are mine, and which because I never questioned them?",
  },
  {
    n: 6, name: "The Lovers", glyph: "♡",
    upright: "connection · alignment · meaningful choice", reversed: "imbalance · mixed values · indecision",
    message: "The Lovers card is about union, but also about choice. Today something asks you to choose what truly lines up with who you are: a relationship, a job, a direction. When your actions match your values, everything feels lighter. Partnerships formed now can be deep and honest.",
    shadow: "Reversed, there is a gap between what you value and how you are acting, or between you and someone close. Name the mismatch honestly; that is the first step to fixing it.",
    love: "A beautiful card for love: closeness, honesty and real choice. Choose each other on purpose.",
    work: "Collaboration shines. Pick partners whose values match yours, and make the decision you have been circling.",
    advice: "Before deciding, ask: does this choice feel like me?",
    question: "What choice in front of me would make my life more aligned with my values?",
  },
  {
    n: 7, name: "The Chariot", glyph: "➶",
    upright: "willpower · momentum · victory", reversed: "loss of direction · pushing too hard · scattered goals",
    message: "The Chariot is driven by two sphinxes pulling in different directions, held together by sheer will. Today you can win through focus and determination. Gather your opposing feelings and point them toward one goal. Momentum is on your side if you commit to a direction.",
    shadow: "Reversed, you are either pulling in too many directions at once or forcing something that needs a softer touch. Stop, choose a destination, then go.",
    love: "Move forward together. Plan something concrete, like a trip, a date or a shared goal.",
    work: "Push the project over the line. Deadlines, competitions and job applications all favour you today.",
    advice: "Pick one finish line for this week and refuse to be distracted from it.",
    question: "Where am I being pulled in two directions, and which one do I really want?",
  },
  {
    n: 8, name: "Strength", glyph: "♌",
    upright: "courage · gentleness · inner strength", reversed: "self-doubt · burnout · raw emotion",
    message: "Strength shows a figure calmly closing a lion's mouth with bare hands. This is not strength through force but through patience, compassion and self-belief. Today you can handle something difficult by staying soft and steady. Your quiet confidence is more powerful than you realise.",
    shadow: "Reversed, self-doubt or exhaustion is getting louder. Be as kind to yourself as you would be to a friend. Rest is part of being strong.",
    love: "Gentleness wins. Meet tension with patience rather than pushback.",
    work: "Lead with calm confidence. A hard conversation or challenge goes well if you stay composed.",
    advice: "Do the brave thing today, and do it kindly.",
    question: "Where could gentleness achieve more than force?",
  },
  {
    n: 9, name: "The Hermit", glyph: "✷",
    upright: "reflection · solitude · inner guidance", reversed: "isolation · avoiding yourself · loneliness",
    message: "The Hermit walks alone up a mountain, holding a lantern that lights only the next few steps. Today asks you to step back from the noise and turn inward. Answers come through reflection, not more input. Time alone is not loneliness; it is how you find your own light.",
    shadow: "Reversed, solitude may have tipped into isolation, or you are staying busy to avoid thinking. Reach out to one person, or sit with the question you keep avoiding.",
    love: "Take space to understand what you really want before you seek it from someone else.",
    work: "Deep work and solo study go well. Turn off notifications and think.",
    advice: "Take a walk alone and let your mind wander without an agenda.",
    question: "What would I hear if the world went quiet for an hour?",
  },
  {
    n: 10, name: "Wheel of Fortune", glyph: "☸",
    upright: "cycles · luck · turning points", reversed: "resisting change · setbacks · bad timing",
    message: "The Wheel keeps turning: what is up comes down, and what is down rises again. Today brings a turning point, a lucky break, a coincidence or a change you did not plan. Stay flexible. Life moves in cycles, and the current one is shifting in your favour if you move with it.",
    shadow: "Reversed, things feel out of your hands, or you are clinging to how things used to be. Focus on what you can control; the wheel will turn again.",
    love: "Fate plays a part. A chance meeting or an unexpected message could change the story.",
    work: "Opportunities appear suddenly. Be ready to say yes when timing lines up.",
    advice: "Notice one coincidence today and follow where it leads.",
    question: "Which cycle in my life is ending, and what is ready to begin?",
  },
  {
    n: 11, name: "Justice", glyph: "⚖",
    upright: "fairness · truth · cause and effect", reversed: "imbalance · avoiding accountability · bias",
    message: "Justice holds a sword in one hand and scales in the other. Today is about honesty, balance and consequences. Decisions made with clear eyes and integrity lead to fair outcomes. What you have put in is what comes back, so this is a good day for contracts, agreements and setting things right.",
    shadow: "Reversed, something is unbalanced or unfair, possibly a truth you are avoiding. Own your part, and ask for fairness where it is missing.",
    love: "Honest conversations restore balance. Give and take in equal measure.",
    work: "Read the fine print, make fair decisions, and document everything. Good for interviews and negotiations.",
    advice: "Weigh both sides of one decision on paper before you choose.",
    question: "Where am I not being fully honest with myself?",
  },
  {
    n: 12, name: "The Hanged One", glyph: "⧗",
    upright: "pause · new perspective · surrender", reversed: "stalling · resistance · needless sacrifice",
    message: "The Hanged One hangs upside down from a tree, calm and even glowing. Sometimes the way forward is to stop pushing. Today, a pause or a change of perspective will reveal what effort alone could not. Look at the problem from a completely different angle.",
    shadow: "Reversed, you may be stuck in waiting mode, or sacrificing too much for too little. Decide whether this pause is still useful, or whether it is time to move.",
    love: "Let go of how you think it should go. A different perspective softens a stuck situation.",
    work: "If you are stuck, step away. Explain the problem to someone else, or flip your assumptions.",
    advice: "Try doing one familiar thing today in the opposite way.",
    question: "What would this situation look like if I turned it upside down?",
  },
  {
    n: 13, name: "Death", glyph: "❦",
    upright: "endings · transformation · release", reversed: "clinging · fear of change · stagnation",
    message: "Despite its name, Death almost never means literal death. It is the card of transformation: one chapter closing so the next can begin. Today invites you to let go of something you have outgrown, a habit, a belief or a role, to make room for what is coming.",
    shadow: "Reversed, you are holding on to something that has already ended. Change is happening either way; releasing it gently is easier than having it torn away.",
    love: "An old pattern can end today. Let go of what no longer serves the relationship.",
    work: "Close the project, quit the habit, archive the old plan. Clearing space creates momentum.",
    advice: "Let go of one thing today, physically or mentally.",
    question: "What am I holding on to that I have already outgrown?",
  },
  {
    n: 14, name: "Temperance", glyph: "⚱",
    upright: "balance · patience · harmony", reversed: "excess · rushing · imbalance",
    message: "Temperance pours water between two cups with perfect calm, mixing just the right amounts. Today rewards moderation, patience and blending different parts of your life. The middle path is not boring here; it is wise. Slow, steady progress leads to something lasting.",
    shadow: "Reversed, something is out of balance: too much work, too little rest, or rushing results. Adjust the mix slowly.",
    love: "Find the middle ground. Compromise feels like harmony, not loss.",
    work: "Combine skills or ideas from different areas. Steady progress beats sprinting.",
    advice: "Balance one thing today: work with rest, screen with sky, giving with receiving.",
    question: "Which part of my life needs a little less, and which needs a little more?",
  },
  {
    n: 15, name: "The Devil", glyph: "⛓",
    upright: "attachment · temptation · shadow self", reversed: "breaking free · awareness · reclaiming power",
    message: "The Devil shows two figures in chains, but the chains are loose enough to slip off. Today asks you to notice what holds you back: habits, fears, people-pleasing, the doomscroll. Awareness is the first step to freedom. It also asks you to own your desires without shame.",
    shadow: "Reversed, you are already breaking free. You have seen the pattern, and you are ready to step out of it. Keep going.",
    love: "Notice whether passion has turned into dependence. Healthy desire leaves room for both people.",
    work: "Watch for golden handcuffs and unhealthy work habits. Are you working for your goals, or someone else's?",
    advice: "Skip one habit today that you know does not serve you.",
    question: "What chain in my life is looser than I think?",
  },
  {
    n: 16, name: "The Tower", glyph: "⚡",
    upright: "sudden change · revelation · breakthrough", reversed: "avoiding disaster · delayed change · fear of upheaval",
    message: "Lightning strikes the Tower, and what was built on shaky ground falls. Change can arrive suddenly today, or a truth can be revealed that changes everything. It may feel dramatic, but the Tower clears space for something stronger. What survives the shake-up is real.",
    shadow: "Reversed, you may be trying to hold up a structure that needs to fall, or the upheaval is happening slowly inside you. Let the change happen on purpose.",
    love: "Honesty might shake things up, but it clears the air for something truer.",
    work: "A plan may fall apart, revealing a better one. Stay calm and rebuild on solid ground.",
    advice: "When something breaks today, ask what it is making room for.",
    question: "What in my life is built on shaky foundations?",
  },
  {
    n: 17, name: "The Star", glyph: "★",
    upright: "hope · renewal · inspiration", reversed: "discouragement · lost faith · disconnection",
    message: "After the storm of the Tower comes the Star: a clear night sky, calm water and a figure pouring hope back into the world. Today brings healing, inspiration and renewed faith in your path. Your dreams are valid. Keep following that quiet light; you are being guided.",
    shadow: "Reversed, you may be feeling discouraged or disconnected from what used to inspire you. Hope is still there. Reconnect with one small thing that once lit you up.",
    love: "Openness and vulnerability heal. Let someone see your hopes.",
    work: "Share your vision. Creative and purpose-driven work is especially blessed today.",
    advice: "Write down one dream, however big, and one tiny step toward it.",
    question: "What gives me hope, even on hard days?",
  },
  {
    n: 18, name: "The Moon", glyph: "☽",
    upright: "intuition · dreams · uncertainty", reversed: "clarity returning · released fear · truth emerging",
    message: "The Moon lights a winding path between two towers, with a dog and a wolf howling at the sky. Things are not entirely clear today, and that is okay. Imagination and intuition are heightened, but so are fears and illusions. Trust your instincts, and do not take every shadow at face value.",
    shadow: "Reversed, the fog is lifting. A confusing situation starts to make sense, or a fear loses its grip.",
    love: "Do not fill the gaps with worst-case stories. Ask, rather than assume.",
    work: "Verify before you act. Creative and intuitive work flows, while contracts need a second look.",
    advice: "Write down one fear today and check how real it actually is.",
    question: "Which of my worries are facts, and which are stories?",
  },
  {
    n: 19, name: "The Sun", glyph: "☀",
    upright: "joy · success · vitality", reversed: "temporary clouds · dimmed confidence · overexposure",
    message: "The Sun is one of the brightest cards in the deck: a child on a white horse under a beaming sun. Today brings warmth, clarity, success and simple joy. Things work out, people respond well, and you can shine as yourself. Enjoy it fully, without waiting for the catch.",
    shadow: "Reversed, the sun is behind a cloud, not gone. Your joy or confidence may be dimmed for a moment. Get outside, see the light, and remember what is going right.",
    love: "Playful, warm and open. A wonderful day for laughter and celebration together.",
    work: "Success and recognition. Present your work, apply for the role, and let yourself be seen.",
    advice: "Celebrate one win today, out loud.",
    question: "What makes me feel most like myself?",
  },
  {
    n: 20, name: "Judgement", glyph: "♪",
    upright: "awakening · calling · reflection", reversed: "self-criticism · ignoring the call · doubt",
    message: "Judgement shows an angel's trumpet calling people to rise. Today brings a moment of clarity: a calling, a realisation or a second chance. Look back over your journey with honesty and kindness, learn from it, then rise to answer what is calling you next.",
    shadow: "Reversed, harsh self-judgement may be drowning out the call. You are allowed to forgive your past self and still grow.",
    love: "A fresh start or a deeper understanding. Old hurts can be released.",
    work: "A good day to reflect on your career and listen to what you really want to do next.",
    advice: "Write down one lesson your past self taught you, and thank them for it.",
    question: "What is calling me, and what is stopping me from answering?",
  },
  {
    n: 21, name: "The World", glyph: "⊕",
    upright: "completion · wholeness · achievement", reversed: "loose ends · almost there · seeking closure",
    message: "The World is the final card of the major arcana: a dancer inside a wreath, complete and free. Today marks completion, accomplishment and a sense of wholeness. A chapter is closing beautifully. Celebrate how far you have come before the next adventure begins.",
    shadow: "Reversed, you are very close to finishing but something is unresolved. Tie up the loose ends; the finish line is right there.",
    love: "Fulfilment and togetherness. Celebrate what you have built.",
    work: "Finish and ship. Graduations, launches and wrap-ups are favoured, and international or remote opportunities too.",
    advice: "Finish one thing today completely, then celebrate it.",
    question: "What have I completed that I have not yet celebrated?",
  },
];

const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];

// ---------- Minor arcana ----------

type SuitKey = "wands" | "cups" | "swords" | "pentacles";

export const SUITS: Record<SuitKey, { name: string; glyph: string; element: string; domain: string; love: string; work: string }> = {
  wands: {
    name: "Wands", glyph: "✦", element: "Fire",
    domain: "Wands belong to fire: passion, ambition, creativity and the spark that gets things moving.",
    love: "In love, wands bring chemistry, excitement and bold moves.",
    work: "At work, wands point to drive, new ventures and creative projects.",
  },
  cups: {
    name: "Cups", glyph: "◡", element: "Water",
    domain: "Cups belong to water: feelings, relationships, intuition and what the heart needs.",
    love: "In love, cups speak of emotional depth, tenderness and connection.",
    work: "At work, cups highlight team harmony, meaningful work and creative flow.",
  },
  swords: {
    name: "Swords", glyph: "†", element: "Air",
    domain: "Swords belong to air: thoughts, truth, communication and the decisions that cut through confusion.",
    love: "In love, swords ask for honest, clear communication.",
    work: "At work, swords favour sharp thinking, problem solving and difficult conversations.",
  },
  pentacles: {
    name: "Pentacles", glyph: "⛤", element: "Earth",
    domain: "Pentacles belong to earth: money, work, health, home and the things you build over time.",
    love: "In love, pentacles value loyalty, stability and showing up consistently.",
    work: "At work, pentacles reward patience, craftsmanship and practical steps.",
  },
};

const RANKS = [
  { key: "Ace", label: "A", theme: "As an Ace, it is a seed: a pure new beginning in this area of life, full of potential." },
  { key: "Two", label: "2", theme: "As a Two, it is about balance, partnership and a choice between paths." },
  { key: "Three", label: "3", theme: "As a Three, it is about growth, collaboration and the first results showing." },
  { key: "Four", label: "4", theme: "As a Four, it is about stability, structure and a pause to consolidate." },
  { key: "Five", label: "5", theme: "As a Five, it marks a challenge or a shake-up that pushes you to adapt." },
  { key: "Six", label: "6", theme: "As a Six, it brings harmony, support and recovery after difficulty." },
  { key: "Seven", label: "7", theme: "As a Seven, it asks you to reflect, assess and hold your ground." },
  { key: "Eight", label: "8", theme: "As an Eight, it is about movement, effort and mastery through practice." },
  { key: "Nine", label: "9", theme: "As a Nine, it signals that you are nearly there: the fruits of your efforts are close." },
  { key: "Ten", label: "10", theme: "As a Ten, it marks the end of a cycle: fulfilment, or a load ready to be set down." },
  { key: "Page", label: "P", theme: "As a Page, it is a curious messenger: news, learning and a playful new start." },
  { key: "Knight", label: "Kn", theme: "As a Knight, it is energy in motion: pursuing a goal with full commitment." },
  { key: "Queen", label: "Q", theme: "As a Queen, it is mastery turned inward: nurturing, intuitive and confident." },
  { key: "King", label: "K", theme: "As a King, it is mastery turned outward: leadership, responsibility and authority." },
];

// [upright keywords, reversed keywords, message, advice]
const MINOR_TEXT: Record<SuitKey, [string, string, string, string][]> = {
  wands: [
    ["inspiration · new idea · spark", "delays · lack of direction", "A bright new idea or burst of energy arrives. Grab it while it is hot.", "Write the idea down and take one action on it today."],
    ["planning · future vision · choices", "fear of the unknown · playing small", "You hold the world in your hands and are deciding where to go next. Plan boldly.", "Sketch the bigger plan, not just the next step."],
    ["expansion · foresight · momentum", "obstacles · slow progress", "Your ships are coming in. Early efforts are starting to pay off, so look further ahead.", "Think one step beyond the current goal."],
    ["celebration · home · milestones", "transition · lack of harmony", "A joyful milestone or homecoming. Celebrate what you have built with the people around you.", "Mark a recent win with someone you love."],
    ["competition · conflict · friction", "avoiding conflict · finding agreement", "Friction and competing opinions. Healthy debate sharpens ideas, so keep it playful.", "Turn one disagreement into a brainstorm."],
    ["victory · recognition · confidence", "self-doubt · ego", "Public success and recognition. You have earned this moment, so accept the applause.", "Share your achievement instead of downplaying it."],
    ["standing your ground · perseverance", "giving up · overwhelm", "Others challenge your position, but you have the higher ground. Defend what matters.", "Hold firm on one boundary today."],
    ["speed · action · news", "delays · frustration", "Things move fast: messages, travel and quick progress. Ride the momentum.", "Reply to the messages you have been putting off."],
    ["resilience · persistence · last stretch", "exhaustion · paranoia", "Tired but still standing. You are close to the end, so do not give up now.", "Rest a little, then take the final step."],
    ["burden · responsibility · hard work", "letting go · delegating", "You are carrying too much. Success is close, but the load needs sharing.", "Delegate or drop one task today."],
    ["curiosity · enthusiasm · discovery", "impatience · scattered ideas", "An exciting message or a new passion appears. Explore it with childlike enthusiasm.", "Try something new purely out of curiosity."],
    ["adventure · passion · bold action", "haste · recklessness", "Full speed ahead toward something you love. Bold, energetic action wins today.", "Move quickly, but check your direction first."],
    ["confidence · warmth · determination", "jealousy · insecurity", "Magnetic and self-assured. Lead with warmth and people will follow.", "Walk into today like you belong there, because you do."],
    ["vision · leadership · entrepreneurship", "impulsiveness · high expectations", "A visionary leader. Set the direction and inspire others to build it with you.", "Share your vision with someone who can help make it real."],
  ],
  cups: [
    ["new feelings · love · intuition", "blocked emotions · emptiness", "Your cup overflows. A new relationship, friendship or emotional opening is here.", "Let yourself feel something fully today."],
    ["partnership · mutual attraction · unity", "imbalance · broken communication", "A meeting of equals. Connection, attraction and mutual respect.", "Reach out to someone you feel a real bond with."],
    ["friendship · celebration · community", "overindulgence · gossip", "Joyful gatherings and good friends. Celebrate together.", "Make plans with friends, even small ones."],
    ["apathy · contemplation · missed offers", "new motivation · seizing chances", "You are so focused inward that you might miss a gift being offered. Look up.", "Say yes to one offer you would normally ignore."],
    ["loss · regret · grief", "acceptance · moving on", "Focusing on what was spilled. Two cups still stand behind you, so not everything is lost.", "Acknowledge the loss, then turn toward what remains."],
    ["nostalgia · childhood · kindness", "living in the past · moving forward", "Sweet memories and innocent kindness. Reconnect with something from your past.", "Message an old friend or revisit a childhood joy."],
    ["choices · fantasy · illusion", "clarity · focus", "Many tempting options, not all of them real. Separate wishful thinking from true opportunity.", "List your options and cross out the fantasies."],
    ["walking away · seeking more · detachment", "fear of change · aimless drifting", "Leaving behind something that no longer fulfils you, in search of deeper meaning.", "Let go of one thing that looks fine but feels empty."],
    ["contentment · wishes · satisfaction", "inner happiness · smugness", "The wish card. What you hoped for is close, so enjoy feeling satisfied.", "Make a wish today. Seriously."],
    ["harmony · family · happy ending", "disconnection · misaligned values", "Emotional fulfilment and harmony at home. Happiness that lasts.", "Spend real time with the people who feel like home."],
    ["creativity · intuitive messages · sensitivity", "emotional immaturity · blocks", "A gentle, dreamy message from your intuition, or a sweet surprise.", "Follow one creative whim today."],
    ["romance · charm · following the heart", "moodiness · unrealistic dreams", "An invitation, a romantic gesture or a heartfelt offer. Follow your heart.", "Make a kind gesture for someone, without expecting anything."],
    ["compassion · emotional security · intuition", "codependence · overwhelm", "Caring, intuitive and emotionally wise. Trust your feelings and hold space for others.", "Check in with yourself before you check in on everyone else."],
    ["emotional balance · diplomacy · calm", "manipulation · moodiness", "Calm in the storm. You can handle strong emotions with wisdom and grace.", "Respond, rather than react, to one tricky moment."],
  ],
  swords: [
    ["clarity · truth · breakthrough", "confusion · misinformation", "A breakthrough moment. Clear thinking cuts through the confusion.", "Write down the clearest version of what you want."],
    ["difficult decision · stalemate", "indecision · information overload", "Blindfolded and balancing two swords. Avoiding a decision does not make it go away.", "Take off the blindfold: gather one more fact, then decide."],
    ["heartbreak · sorrow · painful truth", "healing · forgiveness", "A painful truth or disappointment. Feeling it is how healing starts.", "Be gentle with yourself and let it hurt for a moment."],
    ["rest · recovery · contemplation", "restlessness · burnout", "Time to rest and recharge. Quiet recovery is productive.", "Schedule real rest today, without guilt."],
    ["conflict · winning at all costs", "reconciliation · making amends", "A conflict where winning may cost more than it is worth. Choose your battles.", "Let one argument go, even if you are right."],
    ["transition · moving on · calmer waters", "unfinished business · resistance", "Leaving troubled waters for calmer shores. Things get easier from here.", "Make one move toward a calmer situation."],
    ["strategy · sneakiness · getting away with it", "coming clean · rethinking approach", "Strategy and cleverness, but watch for shortcuts and half-truths, yours or others'.", "Double-check one plan for hidden risks."],
    ["feeling trapped · self-limiting beliefs", "release · new perspective", "Feeling trapped, though the bindings are loose. The limits are mostly in your mind.", "Name one belief that is boxing you in, and question it."],
    ["anxiety · worry · sleepless nights", "hope · reaching out", "Worries loom largest at night. Most of them are bigger in your head than in reality.", "Write your worries down so your mind can let them go."],
    ["painful ending · rock bottom", "recovery · regeneration", "The worst is over. A painful ending, but the sun is rising behind it.", "Remember you have survived every hard day so far."],
    ["curiosity · new ideas · thirst for knowledge", "all talk · scattered thinking", "A curious mind full of questions. Learn, research and ask.", "Spend an hour learning something new."],
    ["ambition · fast thinking · action", "haste · impulsiveness", "Charging ahead with sharp ideas. Speed is good, as long as you think first.", "Act decisively on one well-considered idea."],
    ["independence · clear boundaries · honesty", "coldness · bitterness", "Sharp, honest and perceptive. Speak your truth with clarity and fairness.", "Say no clearly to one thing that drains you."],
    ["intellectual power · authority · truth", "manipulation · abuse of power", "Clear thinking and fair judgement. Lead with logic and integrity.", "Make one decision based on facts, not feelings."],
  ],
  pentacles: [
    ["new opportunity · prosperity · manifestation", "missed chance · poor planning", "A new opportunity for money, work or health. A seed worth planting.", "Take one practical step toward a long-term goal."],
    ["balance · adaptability · juggling priorities", "overwhelm · disorganisation", "Juggling many things with skill. Stay flexible and keep your rhythm.", "Rebalance your schedule for the rest of the week."],
    ["teamwork · collaboration · skill", "lack of teamwork · misalignment", "Skilled people building something together. Your expertise is noticed.", "Ask for feedback from someone whose skill you respect."],
    ["security · saving · control", "greed · letting go of control", "Holding tight to what you have. Security is good; scarcity thinking is not.", "Save a little, and share a little."],
    ["hardship · insecurity · isolation", "recovery · help arriving", "Hard times, but help is closer than it looks. You do not have to do it alone.", "Ask for help with one thing you are struggling with."],
    ["generosity · giving and receiving · charity", "debt · strings attached", "Generosity flows both ways. Give where you can, and accept help gracefully.", "Do one generous thing, or accept one offer of help."],
    ["patience · long-term view · investment", "impatience · lack of reward", "The harvest is growing. Patience now leads to a bigger reward later.", "Check on a long-term goal without expecting it to be finished yet."],
    ["craftsmanship · dedication · skill building", "perfectionism · lack of focus", "Focused practice and dedication. Mastery comes one careful repetition at a time.", "Spend an hour improving a skill with deliberate practice."],
    ["independence · luxury · self-sufficiency", "overworking · financial setbacks", "Enjoying the rewards of your effort. You have built something beautiful.", "Treat yourself to something you have earned."],
    ["legacy · wealth · family", "financial loss · instability", "Long-term success, family and legacy. What you build now lasts.", "Think about what you want to build that outlasts you."],
    ["ambition · learning · new venture", "procrastination · lack of progress", "A studious beginning. A new course, job or skill is calling.", "Sign up, enrol or start the first lesson."],
    ["hard work · routine · reliability", "boredom · stagnation", "Slow and steady wins. Methodical, reliable effort gets there.", "Stick to your routine today, even if it feels dull."],
    ["nurturing · practicality · comfort", "imbalance · self-neglect", "Grounded, warm and resourceful. Create comfort for yourself and others.", "Make your space a little more comfortable."],
    ["abundance · security · leadership", "stubbornness · materialism", "Success, stability and generous leadership. You know how to build.", "Make one decision with your long-term security in mind."],
  ],
};

const SUIT_ORDER: SuitKey[] = ["wands", "cups", "swords", "pentacles"];

const minors: TarotCard[] = SUIT_ORDER.flatMap((suit) =>
  RANKS.map((rank, i) => {
    const [upright, reversed, message, advice] = MINOR_TEXT[suit][i];
    const s = SUITS[suit];
    const name = `${rank.key} of ${s.name}`;
    return {
      id: `${suit}-${i + 1}`,
      name,
      arcana: "minor" as const,
      glyph: s.glyph,
      label: rank.label,
      upright,
      reversed,
      message: `${message} ${s.domain} ${rank.theme}`,
      shadow: `Reversed, the ${name} points to ${reversed}. The energy is blocked or turned inward, so look at where ${upright.split(" · ")[0]} is missing or overdone.`,
      love: s.love,
      work: s.work,
      advice,
      question: `Where in my life do I need more ${s.element.toLowerCase()} energy, the ${s.name.toLowerCase()} kind, right now?`,
    };
  }),
);

// Readable page address for a card, e.g. "three-of-cups".
export const cardSlug = (c: { name: string }) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const DECK: TarotCard[] = [
  ...MAJORS.map(({ n, ...m }) => ({ ...m, id: `major-${n}`, arcana: "major" as const, label: ROMAN[n] })),
  ...minors,
];
