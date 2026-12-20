// Dream dictionary: common dream symbols, their traditional meanings and a question to reflect on.
// Dreams are personal, so each entry offers a few possible readings rather than one answer.

export interface Dream {
  slug: string;
  name: string;
  group: "Animals" | "Nature" | "People" | "Situations" | "Things" | "Places" | "Body";
  also: string[];
  meaning: string;
  readings: string[];
  feelings: string[];
  ask: string;
}

export const DREAMS: Dream[] = [
  // ---------- Situations ----------
  {
    slug: "falling", name: "Falling", group: "Situations", also: ["drop", "slip", "trip"],
    meaning: "One of the most common dreams of all. Falling is traditionally linked to losing control or footing in waking life.",
    readings: ["Something feels unstable: a job, a relationship or a plan.", "You may be letting go of something, and it feels scary even if it's right."],
    feelings: ["anxiety", "insecurity", "release"],
    ask: "Where in your life do you feel you've lost your grip lately?",
  },
  {
    slug: "flying", name: "Flying", group: "Situations", also: ["float", "levitate", "fly"],
    meaning: "Flying dreams are usually joyful and are read as freedom, perspective and rising above a problem.",
    readings: ["You've broken free of something that held you back.", "You want a bird's-eye view of a situation that feels tangled."],
    feelings: ["freedom", "confidence", "escape"],
    ask: "What would you do if nothing was holding you down?",
  },
  {
    slug: "being-chased", name: "Being chased", group: "Situations", also: ["chase", "chased", "run away", "hunted"],
    meaning: "Running from someone or something is read as avoiding a feeling, task or conversation in waking life.",
    readings: ["There's something you're putting off facing.", "Pressure from others, or from yourself, feels like it's catching up."],
    feelings: ["fear", "avoidance", "stress"],
    ask: "What would happen if you turned around and faced it?",
  },
  {
    slug: "being-late", name: "Being late", group: "Situations", also: ["late", "miss", "missing the bus", "missed flight"],
    meaning: "Rushing and still missing the bus, flight or exam is read as worry about missing out or not measuring up.",
    readings: ["You feel behind compared with others.", "Too many commitments are crowding your schedule."],
    feelings: ["pressure", "worry", "regret"],
    ask: "Whose timeline are you measuring yourself against?",
  },
  {
    slug: "exam", name: "Exams and tests", group: "Situations", also: ["test", "exam", "unprepared", "school test"],
    meaning: "Sitting an exam you haven't studied for is read as feeling judged or unprepared, even years after school.",
    readings: ["You feel tested at work or in a relationship.", "You're harder on yourself than anyone else is."],
    feelings: ["self-doubt", "performance", "pressure"],
    ask: "What are you afraid of being 'graded' on right now?",
  },
  {
    slug: "naked", name: "Being naked in public", group: "Situations", also: ["nude", "undressed", "exposed"],
    meaning: "Read as vulnerability: fear of being seen, found out or judged as you really are.",
    readings: ["You've shared something personal and feel exposed.", "You're tired of pretending and want to be more authentic."],
    feelings: ["vulnerability", "embarrassment", "honesty"],
    ask: "What part of yourself do you keep hidden?",
  },
  {
    slug: "lost", name: "Being lost", group: "Situations", also: ["lost", "can't find my way", "maze"],
    meaning: "Wandering without finding the way is read as uncertainty about direction or a decision.",
    readings: ["You're at a crossroads and unsure which way to go.", "Your old map no longer fits who you are."],
    feelings: ["confusion", "searching", "uncertainty"],
    ask: "If you could only choose with your heart, which way would you go?",
  },
  {
    slug: "losing-something", name: "Losing something", group: "Situations", also: ["lose", "lost phone", "lost bag", "can't find"],
    meaning: "Losing a phone, bag or keys is read as fear of losing something important: a connection, time or part of yourself.",
    readings: ["Something valuable feels like it's slipping away.", "You're overloaded and things are falling through the cracks."],
    feelings: ["worry", "carelessness", "loss"],
    ask: "What are you afraid you've misplaced in your life?",
  },
  {
    slug: "death", name: "Death", group: "Situations", also: ["dying", "die", "dead", "funeral"],
    meaning: "Dreams of death rarely mean literal death. Traditionally they mark an ending and a transformation, like the Death card in tarot.",
    readings: ["A chapter of your life is closing.", "You're changing, and the old you is making way for the new."],
    feelings: ["change", "grief", "renewal"],
    ask: "What in your life is ready to end?",
  },
  {
    slug: "wedding", name: "A wedding", group: "Situations", also: ["marriage", "married", "bride", "groom"],
    meaning: "Weddings are read as commitment and union, not always romantic. It can be a commitment to a job, a goal or yourself.",
    readings: ["You're about to make a big commitment.", "Two sides of your life or personality are coming together."],
    feelings: ["commitment", "joy", "nerves"],
    ask: "What are you ready to fully commit to?",
  },
  {
    slug: "pregnancy", name: "Pregnancy", group: "Situations", also: ["pregnant", "expecting"],
    meaning: "Read as something growing inside you: an idea, a project or a new stage of life that's still developing.",
    readings: ["A creative project is taking shape.", "You're preparing for a big change."],
    feelings: ["anticipation", "creation", "responsibility"],
    ask: "What idea have you been quietly nurturing?",
  },
  {
    slug: "kiss", name: "A kiss", group: "Situations", also: ["kissing", "kissed"],
    meaning: "Read as affection, acceptance or wanting closeness, and not always with the person in the dream.",
    readings: ["You crave more warmth or connection.", "You admire a quality the person in the dream has."],
    feelings: ["desire", "affection", "acceptance"],
    ask: "Where do you want more closeness in your life?",
  },
  {
    slug: "crying", name: "Crying", group: "Situations", also: ["tears", "sobbing", "cry"],
    meaning: "Crying in a dream is often read as emotional release, letting out what you hold back when awake.",
    readings: ["You've been bottling up feelings.", "Healing is happening, and the tears are part of it."],
    feelings: ["release", "sadness", "relief"],
    ask: "What feeling have you not let yourself feel yet?",
  },

  // ---------- Body ----------
  {
    slug: "teeth-falling-out", name: "Teeth falling out", group: "Body", also: ["teeth", "tooth", "losing teeth", "broken teeth"],
    meaning: "A famous and unsettling dream, read as worry about appearance, ageing, or losing power and confidence.",
    readings: ["You're anxious about how others see you.", "You feel unable to say what you mean."],
    feelings: ["insecurity", "powerlessness", "self-image"],
    ask: "Where do you feel you can't 'bite' into things the way you'd like?",
  },
  {
    slug: "hair", name: "Hair", group: "Body", also: ["haircut", "hair falling", "cutting hair", "bald"],
    meaning: "Hair is read as identity and strength. Cutting it often means a fresh start, and losing it means worry about losing power.",
    readings: ["You want a change in how you present yourself.", "You're worried about getting older or less attractive."],
    feelings: ["identity", "renewal", "vanity"],
    ask: "How do you want to show up differently?",
  },
  {
    slug: "blood", name: "Blood", group: "Body", also: ["bleeding", "wound", "cut"],
    meaning: "Blood is read as life force and passion. Losing it can mean feeling drained, by people, work or worry.",
    readings: ["Something is draining your energy.", "Strong feelings, love or anger, are close to the surface."],
    feelings: ["exhaustion", "passion", "hurt"],
    ask: "What is taking more energy than it gives back?",
  },

  // ---------- People ----------
  {
    slug: "ex", name: "An ex", group: "People", also: ["ex boyfriend", "ex girlfriend", "former partner", "old love"],
    meaning: "Dreaming of an ex usually isn't about them. It's read as revisiting a lesson, a feeling or a version of yourself from that time.",
    readings: ["A current situation echoes something from the past.", "You're finally processing how that relationship ended."],
    feelings: ["nostalgia", "unfinished business", "growth"],
    ask: "What did that relationship teach you that you need now?",
  },
  {
    slug: "baby", name: "A baby", group: "People", also: ["infant", "newborn", "child"],
    meaning: "Babies are read as new beginnings, innocence and something that needs your care.",
    readings: ["A new project or chapter needs nurturing.", "Your inner child wants attention and play."],
    feelings: ["tenderness", "responsibility", "hope"],
    ask: "What new thing in your life needs gentle care?",
  },
  {
    slug: "stranger", name: "A stranger", group: "People", also: ["unknown person", "someone I don't know"],
    meaning: "Strangers are often read as unknown parts of yourself, qualities you haven't explored yet.",
    readings: ["A hidden talent or feeling is surfacing.", "You're about to meet someone who matters."],
    feelings: ["curiosity", "mystery", "discovery"],
    ask: "What quality did the stranger have that you'd like more of?",
  },
  {
    slug: "celebrity", name: "A celebrity", group: "People", also: ["famous", "star", "idol"],
    meaning: "Read as wanting recognition, or admiring a quality the famous person represents.",
    readings: ["You want your efforts to be seen.", "You're drawn to that person's confidence, talent or style."],
    feelings: ["admiration", "ambition", "longing"],
    ask: "What do you admire in them that already lives in you?",
  },
  {
    slug: "ghost", name: "A ghost", group: "People", also: ["spirit", "haunted", "haunting"],
    meaning: "Ghosts are read as the past lingering: memories, guilt or grief that hasn't fully settled.",
    readings: ["Something unresolved keeps coming back.", "You miss someone or a time that's gone."],
    feelings: ["grief", "guilt", "memory"],
    ask: "What from your past still visits you?",
  },

  // ---------- Animals ----------
  {
    slug: "snake", name: "Snakes", group: "Animals", also: ["snake", "serpent", "cobra", "python"],
    meaning: "Snakes shed their skin, so they're traditionally read as transformation and healing, but also as hidden fears or someone you don't trust.",
    readings: ["You're going through a big personal change.", "Someone around you may not be what they seem."],
    feelings: ["fear", "transformation", "caution"],
    ask: "What are you ready to shed, like an old skin?",
  },
  {
    slug: "spider", name: "Spiders", group: "Animals", also: ["spider", "web", "cobweb"],
    meaning: "Spiders weave, so they're read as creativity and patience, or as feeling trapped in a web.",
    readings: ["You're building something carefully, thread by thread.", "A situation feels sticky and hard to escape."],
    feelings: ["creativity", "entrapment", "patience"],
    ask: "Are you the weaver or caught in the web?",
  },
  {
    slug: "cat", name: "Cats", group: "Animals", also: ["cat", "kitten"],
    meaning: "Cats are read as independence, intuition and feminine energy.",
    readings: ["Trust your instincts about something.", "You need more independence or alone time."],
    feelings: ["intuition", "independence", "mystery"],
    ask: "What is your intuition quietly telling you?",
  },
  {
    slug: "dog", name: "Dogs", group: "Animals", also: ["dog", "puppy"],
    meaning: "Dogs are read as loyalty, friendship and protection.",
    readings: ["A friend is more loyal than you realise.", "You want to protect someone, or be protected."],
    feelings: ["loyalty", "comfort", "trust"],
    ask: "Who has always had your back?",
  },
  {
    slug: "bird", name: "Birds", group: "Animals", also: ["bird", "birds", "feathers"],
    meaning: "Birds are read as freedom, messages and hopes taking flight.",
    readings: ["Good news is on its way.", "You long for more freedom."],
    feelings: ["hope", "freedom", "lightness"],
    ask: "What message would you like to receive?",
  },
  {
    slug: "fish", name: "Fish", group: "Animals", also: ["fish", "fishing"],
    meaning: "Fish live in water, the realm of feelings, so they're read as emotions, intuition and in many cultures abundance and fertility.",
    readings: ["Something deep is surfacing emotionally.", "Abundance or good luck is coming."],
    feelings: ["intuition", "abundance", "depth"],
    ask: "What feeling is swimming just below the surface?",
  },
  {
    slug: "elephant", name: "Elephants", group: "Animals", also: ["elephant"],
    meaning: "Elephants are read as strength, memory, wisdom and good fortune. In South Asian tradition they're especially lucky.",
    readings: ["You have more strength than you're using.", "An old memory holds a useful lesson."],
    feelings: ["strength", "wisdom", "luck"],
    ask: "What would you do if you felt as strong as an elephant?",
  },
  {
    slug: "horse", name: "Horses", group: "Animals", also: ["horse", "riding"],
    meaning: "Horses are read as power, drive and freedom of movement.",
    readings: ["You're full of energy and ready to move forward.", "You want to take the reins of your life."],
    feelings: ["drive", "freedom", "power"],
    ask: "Where do you want to take the reins?",
  },

  // ---------- Nature ----------
  {
    slug: "water", name: "Water and the ocean", group: "Nature", also: ["ocean", "sea", "river", "lake", "swimming", "waves"],
    meaning: "Water is the classic symbol of emotions. Calm water is read as peace, and rough water as turmoil.",
    readings: ["Notice the water's mood, as it mirrors yours.", "You're diving deep into your feelings."],
    feelings: ["emotion", "calm", "overwhelm"],
    ask: "Was the water calm or stormy? How does that match your heart?",
  },
  {
    slug: "flood", name: "A flood", group: "Nature", also: ["flooding", "tsunami", "drowning"],
    meaning: "Floods are read as being overwhelmed, with too many feelings or responsibilities at once.",
    readings: ["You're carrying more than you can manage.", "Emotions you held back are spilling over."],
    feelings: ["overwhelm", "panic", "release"],
    ask: "What could you put down to lighten the load?",
  },
  {
    slug: "fire", name: "Fire", group: "Nature", also: ["burning", "flames", "fire"],
    meaning: "Fire is read as passion, anger or transformation. It destroys, but it also clears the way for new growth.",
    readings: ["A strong passion or anger needs an outlet.", "Something is burning away so you can start fresh."],
    feelings: ["passion", "anger", "renewal"],
    ask: "What are you burning for, or burning out from?",
  },
  {
    slug: "rain", name: "Rain", group: "Nature", also: ["raining", "storm", "thunder"],
    meaning: "Rain is read as cleansing and renewal, though storms can mean conflict or tension.",
    readings: ["You're washing away an old sadness.", "Tension is building and needs to break."],
    feelings: ["cleansing", "sadness", "renewal"],
    ask: "What would you like to wash away?",
  },
  {
    slug: "moon", name: "The moon", group: "Nature", also: ["full moon", "moonlight", "crescent"],
    meaning: "The moon is read as intuition, cycles and the hidden side of things.",
    readings: ["Trust your intuition over logic right now.", "You're in a phase, and phases pass."],
    feelings: ["intuition", "mystery", "cycles"],
    ask: "Which phase of the moon matches your life right now?",
  },
  {
    slug: "sun", name: "The sun", group: "Nature", also: ["sunshine", "sunrise", "sunset"],
    meaning: "The sun is read as joy, success and clarity, like the Sun card in tarot.",
    readings: ["Happiness and success are close.", "Something that was confusing is becoming clear."],
    feelings: ["joy", "clarity", "warmth"],
    ask: "What is making your life brighter lately?",
  },
  {
    slug: "flowers", name: "Flowers", group: "Nature", also: ["flower", "roses", "lotus", "garden", "bloom"],
    meaning: "Flowers are read as beauty, love and growth. A lotus especially means rising above difficulty.",
    readings: ["Something you planted is starting to bloom.", "Love or appreciation is coming your way."],
    feelings: ["love", "growth", "beauty"],
    ask: "What is blooming in your life right now?",
  },
  {
    slug: "mountain", name: "A mountain", group: "Nature", also: ["climbing", "hill", "peak"],
    meaning: "Mountains are read as challenges and goals. Climbing means effort, and reaching the top means achievement.",
    readings: ["You're working towards something big.", "An obstacle feels huge, but it can be climbed."],
    feelings: ["ambition", "effort", "achievement"],
    ask: "What's your mountain, and what's the next step up?",
  },

  // ---------- Places ----------
  {
    slug: "house", name: "A house", group: "Places", also: ["home", "rooms", "new room", "hidden room"],
    meaning: "Houses are read as the self. Different rooms are different parts of you, and finding a new room means discovering a new side of yourself.",
    readings: ["You're exploring parts of yourself you didn't know.", "You want more security or a sense of home."],
    feelings: ["self", "security", "discovery"],
    ask: "Which room in the dream felt most like you?",
  },
  {
    slug: "school", name: "School", group: "Places", also: ["classroom", "teacher", "university"],
    meaning: "Being back at school is read as learning a life lesson, or old insecurities resurfacing.",
    readings: ["Life is teaching you something right now.", "An old feeling of not being good enough is back."],
    feelings: ["learning", "nostalgia", "judgement"],
    ask: "What lesson keeps repeating in your life?",
  },
  {
    slug: "bridge", name: "A bridge", group: "Places", also: ["crossing", "bridge"],
    meaning: "Bridges are read as transition, crossing from one stage of life to the next.",
    readings: ["You're between two chapters.", "A connection or compromise is possible."],
    feelings: ["transition", "connection", "hope"],
    ask: "What are you crossing towards?",
  },
  {
    slug: "forest", name: "A forest", group: "Places", also: ["woods", "jungle", "trees"],
    meaning: "Forests are read as the unknown and the unconscious, a place to get lost and find yourself again.",
    readings: ["You're exploring something new and uncertain.", "You need time in nature or away from noise."],
    feelings: ["mystery", "growth", "uncertainty"],
    ask: "What are you searching for among the trees?",
  },

  // ---------- Things ----------
  {
    slug: "car", name: "A car", group: "Things", also: ["driving", "car crash", "brakes"],
    meaning: "Cars are read as how you're steering your life. Who's driving matters.",
    readings: ["If someone else drove, you may feel out of control.", "Brakes failing can mean you can't slow down."],
    feelings: ["control", "direction", "speed"],
    ask: "Who's in the driver's seat of your life right now?",
  },
  {
    slug: "money", name: "Money", group: "Things", also: ["cash", "gold", "coins", "rich", "lottery"],
    meaning: "Money is read as self-worth and value, not just finances.",
    readings: ["You're recognising your own worth.", "You're anxious about security or about being valued."],
    feelings: ["worth", "security", "abundance"],
    ask: "Where do you feel under-valued, or over-valued?",
  },
  {
    slug: "phone", name: "A phone", group: "Things", also: ["phone", "call", "can't dial", "message"],
    meaning: "Phones are read as communication. A call that won't connect means something unsaid.",
    readings: ["There's a conversation you need to have.", "You feel unheard or out of touch."],
    feelings: ["communication", "frustration", "connection"],
    ask: "Who do you need to talk to?",
  },
  {
    slug: "key", name: "A key", group: "Things", also: ["keys", "lock", "unlock"],
    meaning: "Keys are read as answers, opportunities and access to something new.",
    readings: ["You've found the solution to a problem.", "An opportunity is opening up."],
    feelings: ["opportunity", "discovery", "control"],
    ask: "What door would you most like to unlock?",
  },
  {
    slug: "door", name: "A door", group: "Things", also: ["doors", "doorway", "locked door"],
    meaning: "Doors are read as opportunities and transitions. Open doors are invitations, and locked ones are obstacles.",
    readings: ["A new opportunity is in front of you.", "Something feels shut off from you right now."],
    feelings: ["opportunity", "choice", "change"],
    ask: "Was the door open or locked, and did you go through?",
  },
  {
    slug: "mirror", name: "A mirror", group: "Things", also: ["reflection", "mirror"],
    meaning: "Mirrors are read as self-reflection: how you see yourself, and how you think others see you.",
    readings: ["You're taking an honest look at yourself.", "Your self-image is changing."],
    feelings: ["self-image", "truth", "reflection"],
    ask: "What did you see in the mirror, and was it you?",
  },
  {
    slug: "ring", name: "A ring", group: "Things", also: ["jewellery", "jewelry", "engagement ring"],
    meaning: "Rings are circles with no end, read as commitment, promises and wholeness.",
    readings: ["A promise matters to you right now.", "You're feeling more complete in yourself."],
    feelings: ["commitment", "love", "wholeness"],
    ask: "What promise do you want to keep?",
  },
  {
    slug: "stairs", name: "Stairs", group: "Things", also: ["staircase", "steps", "ladder", "elevator"],
    meaning: "Going up is read as progress and growth, and going down as exploring deeper feelings.",
    readings: ["You're climbing towards a goal.", "You're going deeper into something emotional."],
    feelings: ["progress", "effort", "depth"],
    ask: "Were you going up or down?",
  },
  {
    slug: "food", name: "Food", group: "Things", also: ["eating", "feast", "hungry", "cooking"],
    meaning: "Food is read as nourishment, physical or emotional. Hunger means something is missing.",
    readings: ["You're craving comfort or care.", "You're hungry for knowledge or experience."],
    feelings: ["nourishment", "comfort", "desire"],
    ask: "What are you truly hungry for?",
  },
];

export const DREAM_GROUPS = ["Situations", "Body", "People", "Animals", "Nature", "Places", "Things"] as const;
