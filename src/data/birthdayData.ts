export interface PhotoItem {
  id: number;
  url: string;
  caption: string;
  date?: string;
  location?: string;
  rotation: number; // e.g. -6 to +6 degrees for Polaroid aesthetic
}

export interface LoveCardItem {
  id: number;
  teaser: string;
  title: string;
  message: string;
  iconName: string;
  color: string;
}

export interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  photoUrl: string;
  badge: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  funFact: string;
}

export const BIRTHDAY_DATA = {
  husbandName: "Dudu",
  senderName: "Your Wife ❤️",
  birthDate: "Our Anniversary",
  
  // Background music audio - soft romantic ambient piano soundtrack
  bgMusicUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/54/86/f0548619-1315-d4b2-ebf0-e49703172635/mzaf_6092301650198427295.plus.aac.p.m4a",
  
  // Scene 1: Reveal Text
  revealSubheading: "Today isn't just another day...",
  revealMessage: "It's the day we celebrate us — our love, our laughter, and every moment of being yours forever.",

  // Scene 2: Photo Memory Gallery (9 real photos sequenced as a love story)
  photos: [
    {
      id: 1,
      url: "images/photo1.jpg",
      caption: "The way you make me laugh ❤️",
      date: "Candid Moments",
      location: "Just Us",
      rotation: -3,
    },
    {
      id: 2,
      url: "images/photo2.jpg",
      caption: "Holding my hand through everything",
      date: "Into the Woods",
      location: "Nature Escape",
      rotation: 4,
    },
    {
      id: 3,
      url: "images/photo3.jpg",
      caption: "Endless roads with you",
      date: "White Desert",
      location: "Roadtrip",
      rotation: -5,
    },
    {
      id: 4,
      url: "images/photo4.jpg",
      caption: "My forever date night ✨",
      date: "Celebration",
      location: "Evening Out",
      rotation: 2,
    },
    {
      id: 5,
      url: "images/photo5.jpg",
      caption: "Glowing together in fairy lights",
      date: "Festive Night",
      location: "All Dressed Up",
      rotation: -4,
    },
    {
      id: 6,
      url: "images/photo6.jpg",
      caption: "Silly, playful & madly in love 😘",
      date: "Sunny Afternoon",
      location: "Under the Trees",
      rotation: 5,
    },
    {
      id: 7,
      url: "images/photo7.jpg",
      caption: "My favorite everyday moments",
      date: "Getting Ready",
      location: "Home",
      rotation: -2,
    },
    {
      id: 8,
      url: "images/photo8.jpg",
      caption: "Our sacred forever ❤️",
      date: "Wedding Day",
      location: "Blessed & Bound",
      rotation: 3,
    },
    {
      id: 9,
      url: "images/photo9.jpg",
      caption: "Here's to forever, My Dudu 🥂",
      date: "Golden Moments",
      location: "Always Together",
      rotation: -4,
    }
  ] as PhotoItem[],

  // Scene 3: "Why I Love You" Cards (8 interactive cards)
  loveCards: [
    {
      id: 1,
      teaser: "Tap to discover...",
      title: "Your Kindness",
      message: "The way you treat everyone with warmth, patience, and compassion makes me admire you more each day.",
      iconName: "Heart",
      color: "from-rose-500 to-pink-600"
    },
    {
      id: 2,
      teaser: "There's something I want you to know...",
      title: "Your Sense of Humor",
      message: "Even on my hardest days, you know exactly how to make me laugh until my stomach hurts. You bring joy to my life.",
      iconName: "Smile",
      color: "from-amber-500 to-rose-500"
    },
    {
      id: 3,
      teaser: "One more reason...",
      title: "How Safe I Feel With You",
      message: "Wrapped in your arms is my absolute favorite place in the whole universe. With you, I am home.",
      iconName: "Shield",
      color: "from-purple-600 to-indigo-600"
    },
    {
      id: 4,
      teaser: "Open this secret...",
      title: "Your Passion & Drive",
      message: "Watching you work hard for your dreams and lead our lives with dedication inspires me constantly.",
      iconName: "Zap",
      color: "from-blue-600 to-cyan-500"
    },
    {
      id: 5,
      teaser: "A tiny truth...",
      title: "The Little Things You Do",
      message: "From small gestures to remembering tiny details I love, your thoughtfulness never goes unnoticed.",
      iconName: "Coffee",
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: 6,
      teaser: "A gentle reminder...",
      title: "Your Gentle Soul",
      message: "You possess a rare kind of tenderness that softens everything around you. I love your heart.",
      iconName: "Feather",
      color: "from-pink-500 to-rose-400"
    },
    {
      id: 7,
      teaser: "Why you're one in a million...",
      title: "Our Best Friendship",
      message: "You're not just my husband; you are my best friend, my confidant, and my partner in every silly adventure.",
      iconName: "Sparkles",
      color: "from-violet-500 to-fuchsia-600"
    },
    {
      id: 8,
      teaser: "The biggest reason of all...",
      title: "Simply Being YOU",
      message: "I love you not just for who you are, but for who I become when I am with you. Happy Anniversary, my whole world!",
      iconName: "Crown",
      color: "from-amber-400 to-orange-500"
    }
  ] as LoveCardItem[],

  // Scene 4: Memory Timeline
  timeline: [
    {
      id: 1,
      year: "Chapter 1",
      title: "THE BEGINNING",
      subtitle: "Where everything started...",
      description: "That magical moment when our paths crossed. Neither of us knew that day would change the rest of our lives forever.",
      photoUrl: "images/timeline-beginning.jpg",
      badge: "First Glance"
    },
    {
      id: 2,
      year: "Chapter 2",
      title: "THE FIRST ADVENTURE",
      subtitle: "One of the memories I'll always keep...",
      description: "Exploring new places hand in hand, talking for hours, and realizing we were truly inseparable.",
      photoUrl: "images/photo2.jpg",
      badge: "Wanderlust"
    },
    {
      id: 3,
      year: "Chapter 3",
      title: "THE LAUGHTER",
      subtitle: "All those moments when you made everything better...",
      description: "Road trips, endless smiles, silly selfies, and finding pure joy in every single day together.",
      photoUrl: "images/timeline-laughter.jpg",
      badge: "Pure Joy"
    },
    {
      id: 4,
      year: "Chapter 4",
      title: "THE JOURNEY",
      subtitle: "And somehow, every chapter became my favorite...",
      description: "Standing by each other through every celebration, milestone, and quiet evening at home.",
      photoUrl: "images/photo5.jpg",
      badge: "Side by Side"
    },
    {
      id: 5,
      year: "Chapter 5",
      title: "FOREVER",
      subtitle: "There's still so much story left to write.",
      description: "From our sacred wedding vows to a lifetime of tight hugs, warm laughs, and growing old together.",
      photoUrl: "images/photo8.jpg",
      badge: "To Infinity"
    }
  ] as TimelineEvent[],

  // Scene 5: Love Letter Content
  loveLetter: {
    salutation: "My Dudu....",
    p1: "You are really my 11:11 wish ✨",
    p2: "I never thought that someone would love me, hold me, and care for me the way you do. You have taught me the real meaning of love. I feel the warmth and comfort only around you.",
    p3: "You are very precious to me. If I could give you one thing in life, that would be the ability to see yourself through my eyes — only then could I explain to you how lovely, beautiful, and precious you are to me.",
    p4: "I just want to hold you, care for you & cherish you forever.",
    closing: "Happy Anniversary, my everything.",
    signature: "Forever Yours ❤️",
  },

  // Scene 6: Romantic Quiz
  quiz: [
    {
      id: 1,
      question: "What do you feel most when we’re together?",
      options: ["A) At peace", "B) Truly understood", "C) Deeply loved", "D) Comfortable"],
      correctIndex: 0,
      funFact: "Being with you feels like home in every single way. ❤️"
    },
    {
      id: 2,
      question: "What is something I bring into your life?",
      options: [
        "A) Happiness",
        "B) Emotional security",
        "C) Motivation to become better",
        "D) A reason to smile on difficult days"
      ],
      correctIndex: 0,
      funFact: "And you bring all of this and so much more into mine! ✨"
    },
    {
      id: 3,
      question: "If you could describe my presence in your life, what would it be?",
      options: [
        "A) A safe place",
        "B) A beautiful surprise",
        "C) An Unexpected Blessing",
        "D) Favourite part of every day"
      ],
      correctIndex: 0,
      funFact: "You are truly my 11:11 wish come true. 💕"
    },
    {
      id: 4,
      question: "What do you secretly wish I would never stop doing?",
      options: [
        "A) Physical Touch",
        "B) All the Mischiefs",
        "C) Endless Talks",
        "D) Making you feel special"
      ],
      correctIndex: 3,
      funFact: "Promise I'll never stop, not even for a day! 😘"
    },
    {
      id: 5,
      question: "What is the one thing about us that you treasure most?",
      options: [
        "A) The little moments",
        "B) The way we understand each other",
        "C) The comfort of being ourselves",
        "D) The feeling that we're a team"
      ],
      correctIndex: 0,
      funFact: "Every little moment with you means the world to me. ❤️"
    },
    {
      id: 6,
      question: "What do you want our life to look like in ten years?",
      options: [
        "A) A cozy home",
        "B) Traveling together",
        "C) Same as now, but more",
        "D) Enjoying family life"
      ],
      correctIndex: 2,
      funFact: "As long as I'm holding your hand, every year will be magical. 🥂"
    }
  ] as QuizQuestion[],

  // Scene 7 & 8: Cake & Final Gift
  cakeWishMessage: "May every wish you make today find its way to you.",
  finalSurprise: {
    heading: "YOU ARE MY FAVORITE PERSON IN THE WORLD ❤️",
    subheading: "Happy Anniversary, My Love.",
    tagline: "Here's to another year of us.",
    photoUrl: "images/final-surprise.jpg",
  }
};
