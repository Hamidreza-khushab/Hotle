export type Language = 'de' | 'en';
export const languageStorageKey = 'lang';
export function useTranslation() {
  return { language: 'de' as Language, setLanguage: (_language: Language) => undefined };
}
