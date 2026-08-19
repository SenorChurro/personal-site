import { createContext } from 'react';
import type { Content, Language } from './types';
import { en } from './en';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Content;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: en,
});
