import { Language, normalizePathname, resolvePageKey, getRoutePath } from './routes';

export type { Language };

export const SUPPORTED_LANGUAGES: Language[] = ['fr', 'en'];

export function isValidLanguage(lang: string): lang is Language {
  return SUPPORTED_LANGUAGES.includes(lang as Language);
}

/**
 * Détermine la langue active à partir du chemin d'URL.
 * `/en` et `/en/*` => 'en', toutes les autres routes => 'fr' (langue par défaut au Québec).
 */
export function getLanguageFromPathname(pathname: string): Language {
  const normalized = normalizePathname(pathname);
  if (normalized === '/en' || normalized.startsWith('/en/')) {
    return 'en';
  }
  return 'fr';
}

/**
 * Construit le chemin localisé propre correspondant à une route donnée,
 * en respectant les slugs natifs bilingues (`/loi-25` <-> `/en/bill-25`, `/a-propos` <-> `/en/about`).
 */
export function getLocalizedPath(path: string, language: Language): string {
  const normalized = normalizePathname(path);
  const matchedKey = resolvePageKey(normalized);
  if (matchedKey) {
    return getRoutePath(matchedKey, language);
  }

  // Fallback générique pour un chemin non référencé
  let clean = normalized;
  if (clean === '/en') {
    clean = '/';
  } else if (clean.startsWith('/en/')) {
    clean = clean.slice(3) || '/';
  }

  if (language === 'en') {
    return clean === '/' ? '/en' : `/en${clean}`;
  }
  return clean;
}

export function getBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') {
    return 'fr';
  }
  const browserLang = navigator.language.split('-')[0];
  return isValidLanguage(browserLang) ? browserLang : 'fr';
}