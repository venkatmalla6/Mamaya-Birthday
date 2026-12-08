export interface GalleryImageItem {
  id: string;
  src: string;
  filename: string;
  title: string;
  caption: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

/**
 * Easy photo configuration:
 * Add your personal photographs to: /public/images/mamaya/
 * You can add, remove, or reorder entries below without editing any component.
 */
export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'photo-2',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-03.jpg`,
    filename: 'mamaya-03.jpg',
    title: 'Stylish Mamaya',
    caption: 'Timeless grace and royal style that never fades!',
    aspect: 'portrait',
  },
  {
    id: 'photo-3',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-01.jpg`,
    filename: 'mamaya-01.jpg',
    title: 'Hilltop Joy',
    caption: 'Surrounded by nature, with your signature warm smile',
    aspect: 'portrait',
  },
  {
    id: 'photo-4',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-02.jpg`,
    filename: 'mamaya-02.jpg',
    title: 'Sweetest Memory',
    caption: 'A heartwarming moment filled with pure affection',
    aspect: 'portrait',
  },
  {
    id: 'photo-5',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-04.jpg`,
    filename: 'mamaya-04.jpg',
    title: 'Peaceful Vibes',
    caption: 'Meditation by the waterfall — the coolest Mamaya vibe!',
    aspect: 'portrait',
  },
  {
    id: 'photo-6',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-05.jpg`,
    filename: 'mamaya-05.jpg',
    title: 'Mamaya & Nephew',
    caption: 'Our special bond that only grows stronger with time',
    aspect: 'portrait',
  },
  {
    id: 'photo-1',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-01.jpg`,
    filename: 'family-01.jpg',
    title: 'Cherished Trio',
    caption: 'An unforgettable bond of love — smiles that mean everything',
    aspect: 'portrait',
  },
  {
    id: 'photo-7',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-02.jpg`,
    filename: 'family-02.jpg',
    title: 'Mamaya & Atta',
    caption: 'A beautiful portrait of lifelong love, partnership, and care',
    aspect: 'portrait',
  },
  {
    id: 'photo-8',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-03.jpg`,
    filename: 'family-03.jpg',
    title: 'Brother & Sisters',
    caption: 'A priceless bond of sibling love and lifelong togetherness',
    aspect: 'portrait',
  },
  {
    id: 'photo-9',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-04.jpg`,
    filename: 'family-04.jpg',
    title: 'Smiling Selfie',
    caption: 'Cherished times spent laughing together',
    aspect: 'portrait',
  },
  {
    id: 'photo-10',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-05.jpg`,
    filename: 'family-05.jpg',
    title: 'Family Happiness',
    caption: 'Mamaya at the heart of our home and happiness',
    aspect: 'landscape',
  },
  {
    id: 'photo-11',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-06.jpg`,
    filename: 'family-06.jpg',
    title: 'Brother & Sisters Selfie',
    caption: 'Wishing you endless smiles together just like this forever',
    aspect: 'landscape',
  },
  {
    id: 'photo-12',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-07.jpg`,
    filename: 'family-07.jpg',
    title: 'Siblings Forever',
    caption: 'Our family strength, our pride, and our joy',
    aspect: 'landscape',
  },
  {
    id: 'photo-13',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-09.jpg`,
    filename: 'mamaya-09.jpg',
    title: 'Kanyakumari Memories',
    caption: 'Clear blue skies and unforgettable seaside moments',
    aspect: 'landscape',
  },
  {
    id: 'photo-14',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-08.jpg`,
    filename: 'family-08.jpg',
    title: 'Movie Night Out',
    caption: 'Big smiles and great times together',
    aspect: 'portrait',
  },
  {
    id: 'photo-15',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-09.jpg`,
    filename: 'family-09.jpg',
    title: 'Temple Visit',
    caption: 'Blessed moments and warm memories',
    aspect: 'portrait',
  },
  {
    id: 'photo-16',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-07.jpg`,
    filename: 'mamaya-07.jpg',
    title: 'Backwater Cruise',
    caption: 'Cruising through peaceful waters with a smile',
    aspect: 'landscape',
  },
  {
    id: 'photo-17',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-08.jpg`,
    filename: 'mamaya-08.jpg',
    title: 'Festive Evening',
    caption: 'Pure warmth and family joy',
    aspect: 'landscape',
  },
  {
    id: 'photo-18',
    src: `${import.meta.env.BASE_URL}images/mamaya/family-10.jpg`,
    filename: 'family-10.jpg',
    title: 'Birthday Celebration',
    caption: 'Balloons, selfies, and endless laughter',
    aspect: 'landscape',
  },
  {
    id: 'photo-19',
    src: `${import.meta.env.BASE_URL}images/mamaya/mamaya-06.jpg`,
    filename: 'mamaya-06.jpg',
    title: 'By the Ocean',
    caption: 'A timeless seaside memory together',
    aspect: 'landscape',
  },
];
