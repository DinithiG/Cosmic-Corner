// Angel numbers: repeating number patterns and their traditional numerology meanings.

export interface Angel {
  n: string;
  title: string;
  tint: string;
  meaning: string;
  love: string;
  work: string;
  try: string;
}

export const ANGELS: Angel[] = [
  {
    n: "000", title: "A fresh start", tint: "bg-white",
    meaning: "Zero is the circle with no beginning or end. Seeing 000 is read as a blank page: something is resetting, and you get to choose what comes next.",
    love: "Let old patterns go before writing the next chapter.",
    work: "A clean slate. Good moment to rethink a plan from the ground up.",
    try: "Clear one small space today, a drawer, an inbox, a corner.",
  },
  {
    n: "111", title: "New beginnings", tint: "bg-butter",
    meaning: "The most famous angel number. One is the number of starts and self, so 111 is read as a sign that your thoughts are shaping what happens next. Keep them pointed at what you want.",
    love: "Say what you actually want. Clarity attracts the right person.",
    work: "Start the project you keep postponing. Momentum is on your side.",
    try: "Write down one intention and read it again tonight.",
  },
  {
    n: "222", title: "Balance and trust", tint: "bg-blush",
    meaning: "Two is the number of partnership and harmony. 222 is read as a reminder to be patient: things are lining up in the background, even if you can't see it yet.",
    love: "Meet people halfway. Small gestures matter more than grand ones.",
    work: "Collaborate rather than push alone.",
    try: "Thank someone who quietly helps you.",
  },
  {
    n: "333", title: "Growth and creativity", tint: "bg-peach",
    meaning: "Three is the number of expression and joy. 333 is read as encouragement to speak up, make things and let yourself be seen.",
    love: "Playfulness brings you closer. Don't take everything so seriously.",
    work: "Share the idea. Creative risks pay off now.",
    try: "Make something with your hands, however silly.",
  },
  {
    n: "444", title: "You are supported", tint: "bg-mint",
    meaning: "Four is the number of foundations and stability. 444 is read as reassurance: you are on solid ground, and the work you are putting in is building something that lasts.",
    love: "Steady, reliable love is worth more than sparks.",
    work: "Keep going. The boring, consistent work is what's paying off.",
    try: "Tidy up one routine so tomorrow is easier.",
  },
  {
    n: "555", title: "Change is coming", tint: "bg-sky",
    meaning: "Five is the number of freedom and movement. 555 is read as a heads-up that change is on its way, and that it is likely the kind you need even if it feels unsettling.",
    love: "Let a relationship evolve rather than holding it in place.",
    work: "Be open to a new direction, role or way of working.",
    try: "Do one thing differently from your usual routine.",
  },
  {
    n: "666", title: "Come back to balance", tint: "bg-lilac",
    meaning: "Despite its reputation, 666 in numerology is about six, the number of care and home. It is read as a nudge to rebalance: you may be giving too much to worry, work or other people.",
    love: "Care for yourself as well as you care for them.",
    work: "Step back from overthinking. Not everything needs fixing today.",
    try: "Spend ten minutes on something purely for you.",
  },
  {
    n: "777", title: "Luck and inner wisdom", tint: "bg-butter",
    meaning: "Seven is the number of spirit, study and intuition. 777 is read as a very lucky sign: you're on the right path, and your gut is worth listening to.",
    love: "Trust what you feel, not just what you're told.",
    work: "Research, learn, go deeper. Insight is close.",
    try: "Spend some quiet time without your phone.",
  },
  {
    n: "888", title: "Abundance", tint: "bg-peach",
    meaning: "Eight is the number of power and reward, and turned sideways it is the infinity sign. 888 is read as a sign that effort is turning into results, often money or recognition.",
    love: "Generosity flows both ways. Let yourself receive.",
    work: "Ask for what you're worth. Good time for money matters.",
    try: "Note one thing you've earned and celebrate it.",
  },
  {
    n: "999", title: "An ending, and a release", tint: "bg-blush",
    meaning: "Nine is the last single digit, the number of completion. 999 is read as a sign that a chapter is closing, so you can let go and make room for what's next.",
    love: "Forgive, release, or say goodbye to what is finished.",
    work: "Wrap things up before starting something new.",
    try: "Give away or recycle something you no longer use.",
  },
  {
    n: "1010", title: "Level up", tint: "bg-mint",
    meaning: "One and zero together: a fresh start backed by possibility. 1010 is read as encouragement to grow into a bigger version of yourself.",
    love: "Let people see the person you're becoming.",
    work: "Take the course, apply for the role, raise your hand.",
    try: "Learn one new thing today, however small.",
  },
  {
    n: "1111", title: "Make a wish", tint: "bg-butter",
    meaning: "The best-known 'wish time'. 1111 is read as a moment when your thoughts and the universe are lined up, so it's traditional to make a wish or set an intention when you see it.",
    love: "Picture the love you want, clearly and kindly.",
    work: "A doorway is open. Name the goal out loud.",
    try: "Make a wish. Seriously, just do it.",
  },
  {
    n: "1212", title: "Stay positive", tint: "bg-sky",
    meaning: "1212 combines new beginnings (1) with balance and partnership (2). It is read as a reminder to keep your outlook bright, especially about something you've just started.",
    love: "Optimism is attractive. Lead with warmth.",
    work: "Keep faith in the new plan even if progress is slow.",
    try: "Swap one complaint today for something you appreciate.",
  },
  {
    n: "1221", title: "Trust the process", tint: "bg-lilac",
    meaning: "A mirrored number, read as a sign that things are reflecting back what you put in. Stay consistent and kind, and it will return to you.",
    love: "How you treat people is how you'll be treated.",
    work: "Consistency beats intensity right now.",
    try: "Do one kind thing without telling anyone.",
  },
  {
    n: "1234", title: "One step at a time", tint: "bg-peach",
    meaning: "A sequence, read as a reminder that progress happens in order. You don't have to skip ahead. Simplify, and take the next step.",
    love: "Let things unfold at a natural pace.",
    work: "Break the big task into small, numbered steps.",
    try: "Write a to-do list with only three items.",
  },
  {
    n: "2222", title: "Everything is aligning", tint: "bg-blush",
    meaning: "A stronger 222. Read as a sign that the relationships and plans you're nurturing are coming together. Keep the faith a little longer.",
    love: "A connection is deepening. Be patient with it.",
    work: "Partnerships and teamwork bring the breakthrough.",
    try: "Reach out to someone you've been meaning to message.",
  },
];

// For numbers not in the list: reduce the digits to a single number and use that digit's triple.
export const reduceDigits = (s: string) => {
  let n = s.split("").reduce((a, c) => a + Number(c), 0);
  while (n > 9) n = String(n).split("").reduce((a, c) => a + Number(c), 0);
  return n;
};
