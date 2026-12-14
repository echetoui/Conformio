export type Language = 'fr' | 'en';

export type PageKey =
  | 'home'
  | 'loi25'
  | 'soc2'
  | 'iso27001'
  | 'tgv'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact';

export const ROUTE_MAP: Record<PageKey, { fr: string; en: string }> = {
  home: { fr: '/', en: '/en' },
  loi25: { fr: '/loi-25', en: '/en/bill-25' },
  soc2: { fr: '/soc-2', en: '/en/soc-2' },
  iso27001: { fr: '/iso-27001', en: '/en/iso-27001' },
  tgv: { fr: '/tgv-quebec', en: '/en/tgv-quebec' },
  about: { fr: '/a-propos', en: '/en/about' },
  privacy: { fr: '/privacy', en: '/en/privacy' },
  terms: { fr: '/terms', en: '/en/terms' },
  contact: { fr: '/contact', en: '/en/contact' },
};

export function normalizePathname(pathname: string): string {
  const withoutHash = pathname.replace(/^#/, '').trim();
  const withSlash = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  return withSlash.replace(/\/+$/, '') || '/';
}

export function resolvePageKey(pathname: string): PageKey | null {
  const normalized = normalizePathname(pathname);
  for (const [key, pair] of Object.entries(ROUTE_MAP) as [PageKey, { fr: string; en: string }][]) {
    if (pair.fr === normalized || pair.en === normalized) {
      return key;
    }
  }
  return null;
}

export function getRoutePath(pageKey: PageKey, language: Language): string {
  return ROUTE_MAP[pageKey][language];
}
