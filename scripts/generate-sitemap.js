#!/usr/bin/env node

/**
 * Script pour générer le sitemap.xml multilingue (fr-CA / en-CA) avec URLs canoniques propres
 * Exécuté avant `vite build` pour être inclus dans `dist/sitemap.xml`.
 *
 * Usage: node scripts/generate-sitemap.js
 */

import fs from 'fs';
import path from 'path';
import process from 'node:process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseUrl = 'https://conformio.ca';

const routes = [
  { fr: '/', en: '/en', changefreq: 'weekly', priority: '1.0' },
  { fr: '/loi-25', en: '/en/bill-25', changefreq: 'weekly', priority: '0.9' },
  { fr: '/soc-2', en: '/en/soc-2', changefreq: 'weekly', priority: '0.9' },
  { fr: '/iso-27001', en: '/en/iso-27001', changefreq: 'weekly', priority: '0.9' },
  { fr: '/tgv-quebec', en: '/en/tgv-quebec', changefreq: 'weekly', priority: '0.9' },
  { fr: '/a-propos', en: '/en/about', changefreq: 'monthly', priority: '0.7' },
  { fr: '/privacy', en: '/en/privacy', changefreq: 'monthly', priority: '0.5' },
  { fr: '/terms', en: '/en/terms', changefreq: 'monthly', priority: '0.5' },
];

function escapeXml(str) {
  const xmlEscapes = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  };
  return str.replace(/[&<>"']/g, (char) => xmlEscapes[char]);
}

function buildUrl(routePath) {
  return routePath === '/' ? `${baseUrl}/` : `${baseUrl}${routePath}`;
}

function generateSitemapXml() {
  const today = new Date().toISOString().split('T')[0];

  const entries = routes.flatMap((route) => {
    const frUrl = buildUrl(route.fr);
    const enUrl = buildUrl(route.en);
    return [
      { loc: frUrl, frUrl, enUrl, changefreq: route.changefreq, priority: route.priority },
      { loc: enUrl, frUrl, enUrl, changefreq: route.changefreq, priority: route.priority },
    ];
  });

  const urlElements = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${escapeXml(entry.frUrl)}" />
    <xhtml:link rel="alternate" hreflang="en-CA" href="${escapeXml(entry.enUrl)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(entry.frUrl)}" />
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

function main() {
  try {
    const xml = generateSitemapXml();
    const outputPath = path.join(__dirname, '../public/sitemap.xml');

    const publicDir = path.dirname(outputPath);
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, xml, 'utf-8');

    console.log('✅ Sitemap généré avec succès!');
    console.log(`📍 Fichier: ${outputPath}`);
    console.log(`📊 Nombre d'URLs: ${(xml.match(/<url>/g) || []).length}`);
  } catch (error) {
    console.error('❌ Erreur lors de la génération du sitemap:', error);
    process.exit(1);
  }
}

main();
