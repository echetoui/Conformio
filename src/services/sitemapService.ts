/**
 * Service pour gérer les URLs canoniques, alternates hreflang et la génération du sitemap.xml.
 * S'appuie sur la table centralisée ROUTE_MAP pour garantir l'exactitude des slugs FR/EN.
 */

import { Language, PageKey, ROUTE_MAP, getRoutePath } from '../utils/routes';
import { getLocalizedPath } from '../utils/language';

export type SupportedLanguage = Language;

interface RouteConfig {
  key: PageKey;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export interface AlternateUrls {
  fr: string;
  en: string;
  xDefault: string;
}

const INDEXABLE_ROUTES: RouteConfig[] = [
  { key: 'home', changefreq: 'weekly', priority: 1.0 },
  { key: 'loi25', changefreq: 'weekly', priority: 0.9 },
  { key: 'soc2', changefreq: 'weekly', priority: 0.9 },
  { key: 'iso27001', changefreq: 'weekly', priority: 0.9 },
  { key: 'tgv', changefreq: 'weekly', priority: 0.9 },
  { key: 'about', changefreq: 'monthly', priority: 0.7 },
  { key: 'privacy', changefreq: 'monthly', priority: 0.5 },
  { key: 'terms', changefreq: 'monthly', priority: 0.5 },
];

export class SitemapService {
  private baseUrl: string;

  constructor(baseUrl = 'https://conformio.ca') {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  private toAbsoluteUrl(routePath: string): string {
    return routePath === '/' ? `${this.baseUrl}/` : `${this.baseUrl}${routePath}`;
  }

  getCanonicalUrl(path: string, language: SupportedLanguage = 'fr'): string {
    const localized = getLocalizedPath(path, language);
    return this.toAbsoluteUrl(localized);
  }

  getCanonicalUrlForKey(pageKey: PageKey, language: SupportedLanguage = 'fr'): string {
    return this.toAbsoluteUrl(getRoutePath(pageKey, language));
  }

  getAlternateUrls(path: string): AlternateUrls {
    const fr = this.getCanonicalUrl(path, 'fr');
    const en = this.getCanonicalUrl(path, 'en');
    return { fr, en, xDefault: fr };
  }

  getAlternateUrlsForKey(pageKey: PageKey): AlternateUrls {
    const fr = this.toAbsoluteUrl(ROUTE_MAP[pageKey].fr);
    const en = this.toAbsoluteUrl(ROUTE_MAP[pageKey].en);
    return { fr, en, xDefault: fr };
  }

  generateSitemapXml(): string {
    const today = new Date().toISOString().split('T')[0];
    const entries = INDEXABLE_ROUTES.flatMap((cfg) => {
      const frUrl = this.toAbsoluteUrl(ROUTE_MAP[cfg.key].fr);
      const enUrl = this.toAbsoluteUrl(ROUTE_MAP[cfg.key].en);
      return [
        { loc: frUrl, frUrl, enUrl, changefreq: cfg.changefreq, priority: cfg.priority },
        { loc: enUrl, frUrl, enUrl, changefreq: cfg.changefreq, priority: cfg.priority },
      ];
    });

    const urlElements = entries
      .map(
        (entry) => `  <url>
    <loc>${this.escapeXml(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${this.escapeXml(entry.frUrl)}" />
    <xhtml:link rel="alternate" hreflang="en-CA" href="${this.escapeXml(entry.enUrl)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${this.escapeXml(entry.frUrl)}" />
  </url>`
      )
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlElements}
</urlset>
`;
  }

  private escapeXml(str: string): string {
    const xmlEscapes: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    };
    return str.replace(/[&<>"']/g, (char) => xmlEscapes[char]);
  }
}

export const sitemapService = new SitemapService();
