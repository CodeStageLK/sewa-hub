import { create } from 'zustand';

export type Language = 'en' | 'si';
const storageKey = 'sewa-hub-language';
const initial: Language = typeof window !== 'undefined' && window.localStorage.getItem(storageKey) === 'si' ? 'si' : 'en';
if (typeof document !== 'undefined') document.documentElement.lang = initial;

export const useLanguage = create<{ language: Language; setLanguage: (language: Language) => void }>((set) => ({
  language: initial,
  setLanguage: (language) => {
    window.localStorage.setItem(storageKey, language);
    document.documentElement.lang = language;
    set({ language });
  },
}));

export function portalLink(base: string, path: string, language: Language, query?: string) {
  const url = new URL(`${base}${path}`);
  url.searchParams.set('lang', language);
  if (query) url.searchParams.set('q', query);
  return url.toString();
}

