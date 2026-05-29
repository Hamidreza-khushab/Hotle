export type LocalizedText = { de: string; en: string };
export type Room = {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  pricePerNight: number;
  seasonalMultiplier: number;
  size: number;
  guests: number;
  beds: string;
  type: string;
  images: string[];
  amenities: string[];
  highlights: string[];
  availabilityStatus: 'available' | 'limited' | 'unavailable';
  rating: number;
};

export const roomSchemaDocumentation = 'The runtime demo data in src/app.js follows this exact Room structure for all Maison Aurelia rooms.';
