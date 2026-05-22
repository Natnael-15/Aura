export interface Fragrance {
  id: string;
  name: string;
  tagline: string;
  collection: string;
  concentration: string;
  volume: string;
  price: number;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  editorialQuote: string;
  story: string;
  fluidColor: string;
  bgGrad: string;
  imageSrc: string;
  intensity: string;
  year: number;
}

export interface CartItem {
  fragrance: Fragrance;
  quantity: number;
  selectedVolume: string;
  price: number;
}

export interface BespokeQuizAnswers {
  mood: string;
  environment: string;
  style: string;
  sensory: string;
  memory: string;
}

export interface BespokeScentResponse {
  name: string;
  archetype: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  vibe: string;
  color: string;
  intensity: string;
  rarity: string;
  apiKeyMissing?: boolean;
}
