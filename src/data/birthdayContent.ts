export interface MemoryItem {
  id: string;
  tag: string;
  title: string;
  message: string;
  category: 'emotion' | 'respect' | 'fun';
}

export const BIRTHDAY_CONFIG = {
  personName: 'Ganesh',
  affectionateName: 'Ganesh Mamaya',
  dob: '1988-12-09',
  dobDisplay: '09 • DECEMBER • 1988',
  musicPath: `${import.meta.env.BASE_URL}audio/birthday-music.mp3`,
  shareTitle: 'Happy Birthday Ganesh Mamaya ❤️',
  shareText: 'A special birthday surprise made with love for our beloved Ganesh Mamaya! 🎉',
};

export const INTRO_CONTENT = {
  leadText: 'A little surprise for you...',
  nameText: 'Ganesh Mamaya ❤️',
  subNote: 'A heartfelt gift crafted with love by your nephew',
  ctaButton: 'Open Your Surprise',
};

export const REVEAL_CONTENT = {
  teluguHeading: 'Happy Birthday, Mamaya!',
  englishHeading: 'Celebrating Ganesh Mamaya',
  birthdayModeBadge: '🎉 Today is Your Special Birthday Celebration!',
  normalModeBadge: '✨ A Timeless Birthday Celebration',
  subtitle:
    'Your smile, warmth, and affection will forever be a guiding light in our family.',
};

export const MEMORY_SECTION_CONTENT = {
  heading: 'Your Place in Our Lives is Special ❤️',
  subheading: 'Words from the heart... with love, respect, and a smile',
  items: [
    {
      id: 'mem-1',
      tag: 'Family Bond',
      title: 'Our Blessing',
      message: 'Having someone like you in our family is truly our good fortune.',
      category: 'emotion',
    },
    {
      id: 'mem-2',
      tag: 'Affection',
      title: 'Cherished Memories',
      message: 'Your smile, your words, and your love will always be special to us.',
      category: 'emotion',
    },
    {
      id: 'mem-3',
      tag: 'Best Wishes',
      title: 'Always Happy',
      message: 'May you always stay just as happy and cheerful as you are today.',
      category: 'respect',
    },
    {
      id: 'mem-4',
      tag: 'Blessings',
      title: 'Health & Success',
      message: 'May your life be filled with good health, endless joy, and great success.',
      category: 'respect',
    },
    {
      id: 'mem-5',
      tag: 'Special Bond',
      title: 'Mamaya Magic',
      message:
        'Just having you around turns any ordinary moment into a celebration.',
      category: 'fun',
    },
    {
      id: 'mem-6',
      tag: 'Smiles',
      title: 'Every Day a Festival',
      message:
        'Seeing you smiling without a single worry is all we ever wish for!',
      category: 'fun',
    },
  ] satisfies MemoryItem[],
};

export const LETTER_CONTENT = {
  sectionTitle: 'A Little Note From the Heart for Mamaya...',
  tapPrompt: 'Break the Seal & Read the Letter',
  salutation: 'Dear Ganesh Mamaya,',
  paragraphs: [
    'Wishing you a very Happy Birthday!',
    'Your place in our family will always be irreplaceable. Your love, your warmth, and your smile mean the world to all of us.',
    'May you always keep smiling and stay happy just like this. May every dream of yours come true, and may your life always be blessed with good health, peace, joy, and success.',
    'And Mamaya... today you are extra special. So no work or chores today — just eat cake, laugh lots, and enjoy every moment!',
  ],
  closing: 'Always with love,',
  signature: 'Your Nephew ❤️',
};

export const CAKE_CONTENT = {
  heading: 'Mamaya... Make a Wish!',
  subheading: 'Light the candles, make a wish from the heart, and blow them out',
  lightButton: 'Light the Candles ✨',
  blowButton: 'Blow Out Candles 🎂',
  micPromptButton: 'Blow Using Mic 🎤',
  micListeningText: 'Blow gently into the mic now, Mamaya... (or tap the button)',
  cakeBannerText: 'Happy Birthday Mamaya',
  wishFulfilledMessage: 'May all your wishes come true, Mamaya! ❤️',
  resetCakeButton: 'Light the Candles Again',
};

export const GIFT_CONTENT = {
  promptText: 'A Little Gift for Mamaya 🎁',
  tapToOpen: 'Click to Open Your Gift Box',
  revealedTitle: 'You Are the Greatest Gift to Our Family, Mamaya!',
  revealedSubtitle:
    'Your love, support, and laughter are the best present we could ever ask for. Stay with us just like this forever!',
};

export const FINALE_CONTENT = {
  mainHeading: 'Once Again, Happy Birthday Ganesh Mamaya!',
  subHeading: 'May your life forever be filled with laughter, warmth, and happiness.',
  loveLine: 'Lots of Love ❤️',
  replayButton: 'Replay From the Beginning',
  shareButton: 'Share This Surprise',
  copiedText: 'Link Copied! Share it on WhatsApp ✨',
};
