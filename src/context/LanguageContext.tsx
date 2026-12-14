import React, { createContext, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Language,
  getLanguageFromPathname,
  getLocalizedPath,
} from '../utils/language';
import { en } from '../locales/en';
import { fr } from '../locales/fr';

type Translations = typeof en;

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  localizedPath: (path: string) => string;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'fr',
  setLanguage: () => undefined,
  localizedPath: (path: string) => path,
  t: (key: string) => key,
});

interface LanguageProviderProps {
  children: React.ReactNode;
}

const translations: Record<Language, Translations> = {
  en,
  fr,
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // La langue est strictement dérivée de l'URL (cohérence SSR, hydratation et hreflang)
  const language: Language = getLanguageFromPathname(location.pathname);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language === 'fr' ? 'fr-CA' : 'en-CA';
    }
  }, [language]);

  const setLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    const targetPath = getLocalizedPath(location.pathname, nextLang);
    navigate(`${targetPath}${location.search}${location.hash}`);
  };

  const localizedPath = (path: string) => getLocalizedPath(path, language);

  const t = (key: string): string => {
    try {
      const keys = key.split('.');
      let value: unknown = translations[language];

      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = (value as Record<string, unknown>)[k];
        } else {
          return key;
        }
      }

      return typeof value === 'string' ? value : key;
    } catch {
      return key;
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, localizedPath, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}