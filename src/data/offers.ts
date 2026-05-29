import type { LocalizedText } from './rooms';

export type Offer = {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  includedItems: { de: string[]; en: string[] };
  priceFrom: number;
  cta: LocalizedText;
};

export const offerSchemaDocumentation = 'The runtime demo data in src/app.js follows this exact Offer structure for all direct booking packages.';
