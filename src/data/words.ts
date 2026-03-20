export interface WordEntry {
  word: string;
  category: 'Animals' | 'Food' | 'Places' | 'Objects' | 'Sports';
}

export const WORD_BANK: WordEntry[] = [
  // Animals
  { word: 'Elephant', category: 'Animals' },
  { word: 'Penguin', category: 'Animals' },
  { word: 'Dolphin', category: 'Animals' },
  { word: 'Tiger', category: 'Animals' },
  { word: 'Giraffe', category: 'Animals' },
  { word: 'Octopus', category: 'Animals' },
  { word: 'Eagle', category: 'Animals' },

  // Food
  { word: 'Pizza', category: 'Food' },
  { word: 'Sushi', category: 'Food' },
  { word: 'Ice Cream', category: 'Food' },
  { word: 'Hamburger', category: 'Food' },
  { word: 'Taco', category: 'Food' },
  { word: 'Chocolate', category: 'Food' },
  { word: 'Pancakes', category: 'Food' },

  // Places
  { word: 'Beach', category: 'Places' },
  { word: 'Library', category: 'Places' },
  { word: 'Airport', category: 'Places' },
  { word: 'Hospital', category: 'Places' },
  { word: 'Museum', category: 'Places' },
  { word: 'Supermarket', category: 'Places' },
  { word: 'Playground', category: 'Places' },

  // Objects
  { word: 'Umbrella', category: 'Objects' },
  { word: 'Telescope', category: 'Objects' },
  { word: 'Compass', category: 'Objects' },
  { word: 'Lantern', category: 'Objects' },
  { word: 'Backpack', category: 'Objects' },
  { word: 'Guitar', category: 'Objects' },
  { word: 'Mirror', category: 'Objects' },

  // Sports
  { word: 'Basketball', category: 'Sports' },
  { word: 'Swimming', category: 'Sports' },
  { word: 'Tennis', category: 'Sports' },
  { word: 'Skateboarding', category: 'Sports' },
  { word: 'Archery', category: 'Sports' },
  { word: 'Wrestling', category: 'Sports' },
  { word: 'Volleyball', category: 'Sports' },
];
