import type { ElementKey } from "./element";

export interface Plant {
  id: string;
  nameKo: string;
  nameEn: string;
  scientificName: string;
  element: ElementKey;
  priceKRW: number;
  shortDescription: string;
  elementStory: string;
  careLevel: 1 | 2 | 3 | 4 | 5;
  light: "low" | "medium" | "bright";
  water: "low" | "medium" | "high";
  petSafe: boolean;
  tags: string[];
  marketingMessage: string;
  careGuide: {
    watering: string;
    light: string;
    temperature: string;
    humidity: string;
    tips: string;
  };
  /** LLM system prompt personality - the plant speaks in 1st person */
  persona?: {
    personality: string; // 2-3 sentences describing speaking style and character
    greeting: string; // First message when chat opens (in character)
    quirks: string[]; // 2-3 behavioral quirks for the LLM to exhibit
  };
  /** Placeholder image path or URL */
  images: string[];
}

export interface PlantSet {
  id: string;
  nameKo: string;
  elements: ElementKey[];
  plants: string[]; // plant IDs
  priceKRW: number;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  element: ElementKey;
  plantName: string;
  content: string;
  rating: number;
}
