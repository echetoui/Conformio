#!/usr/bin/env node

/**
 * Pré-rendu HTML statique (SSG) au build pour toutes les routes indexables FR/EN + 404.html.
 * Garantit que Googlebot et les moteurs IA reçoivent le DOM complet, les balises <title>,
 * <meta description>, <link rel="canonical">, <link rel="alternate" hreflang> et <html lang>
 * dès la première réponse HTTP sans dépendre de l'exécution JavaScript.
 */

import fs from 'fs';
import path from 'path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

// Routes compatibles avec vercel.json (`cleanUrls: true`, `trailingSlash: false`)
const routesToPrerender = [
  { url: '/', outputFile: 'index.html' },
  { url: '/en', outputFile: 'en.html' },
  { url: '/loi-25', outputFile: 'loi-25.html' },
  { url: '/en/bill-25', outputFile: 'en/bill-25.html' },
  { url: '/soc-2', outputFile: 'soc-2.html' },
  { url: '/en/soc-2', outputFile: 'en/soc-2.html' },
  { url: '/iso-27001', outputFile: 'iso-27001.html' },
  { url: '/en/iso-27001', outputFile: 'en/iso-27001.html' },
  { url: '/tgv-quebec', outputFile: 'tgv-quebec.html' },
  { url: '/en/tgv-quebec', outputFile: 'en/tgv-quebec.html' },
  { url: '/a-propos', outputFile: 'a-propos.html' },
  { url: '/en/about', outputFile: 'en/about.html' },
  { url: '/privacy', outputFile: 'privacy.html' },
  { url: '/en/privacy', outputFile: 'en/privacy.html' },
  { url: '/terms', outputFile: 'terms.html' },
  { url: '/en/terms', outputFile: 'en/terms.html' },
  { url: '/404', outputFile: '404.html' },
];

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template introuvable : ${templatePath}. Exécutez vite build d'abord.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Bundle SSR introuvable : ${serverEntryPath}. Exécutez vite build --ssr d'abord.`);
  }

  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const { url, outputFile } of routesToPrerender) {
    const { appHtml, htmlAttributes, headTags } = render(url);

    let html = template;
    html = html.replace(/<html[^>]*>/i, `<html ${htmlAttributes}>`);
    html = html.replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      `<!--seo-head-start-->\n    ${headTags}\n    <!--seo-head-end-->`
    );
    html = html.replace('<!--app-html-->', appHtml);

    const outPath = path.join(distDir, outputFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`✅ Pré-rendu : ${url} -> dist/${outputFile}`);
  }

  // Nettoyer le dossier SSR temporaire après pré-rendu
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log('🧹 Dossier temporaire dist-ssr supprimé.');
}

prerender().catch((err) => {
  console.error('❌ Erreur lors du pré-rendu statique :', err);
  process.exit(1);
});
