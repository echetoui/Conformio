import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Mail, ShieldCheck, Lock, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sitemapService } from '../services/sitemapService';
import { getRoutePath } from '../utils/routes';
import { STANDARD_KEYS, standardsContent } from '../data/standardsContent';
import { PageHelmet } from './PageHelmet';
import { Header } from './Header';
import Footer from './Footer';

export function AboutPage() {
  const { language, localizedPath } = useLanguage();
  const isFr = language === 'fr';

  const homeUrl = sitemapService.getCanonicalUrlForKey('home', language);
  const pageUrl = sitemapService.getCanonicalUrlForKey('about', language);

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isFr ? 'Accueil' : 'Home',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isFr ? 'À propos' : 'About',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'AboutPage',
        name: isFr ? 'À propos de Conformio' : 'About Conformio',
        url: pageUrl,
        mainEntity: {
          '@id': 'https://conformio.ca/#organization',
        },
      },
    ],
  };

  return (
    <>
      <PageHelmet metaKey="about" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
      </Helmet>
      <Header />
      <main className="bg-white">
        <section className="py-14 md:py-20 bg-gradient-to-b from-blue-50/60 to-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <nav
              aria-label={isFr ? "Fil d'Ariane" : 'Breadcrumb'}
              className="mb-6 text-sm text-gray-500"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link to={localizedPath('/')} className="hover:text-blue-600 transition-colors">
                    {isFr ? 'Accueil' : 'Home'}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-gray-900 font-medium">
                  {isFr ? 'À propos' : 'About'}
                </li>
              </ol>
            </nav>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isFr
                ? 'À propos de Conformio : la conformité pensée pour les startups et PME du Québec'
                : 'About Conformio: Compliance Built for Quebec Startups & SMBs'}
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              {isFr
                ? 'Conformio est une plateforme québécoise conçue pour aider les entreprises technologiques et PME à structurer, automatiser et prouver leur conformité aux exigences locales et internationales : Loi 25, TGV Québec, SOC 2 et ISO 27001.'
                : 'Conformio is a Quebec-based platform built to help tech startups and SMBs structure, automate, and demonstrate compliance across local and international frameworks: Law 25, Quebec TGV, SOC 2, and ISO 27001.'}
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              {isFr ? 'Notre approche « Compliance by design »' : 'Our Compliance-by-Design Methodology'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <ShieldCheck className="w-8 h-8 text-blue-600 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isFr ? 'Ancrage réglementaire québécois' : 'Built for Quebec & North America'}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {isFr
                    ? 'Contrairement aux outils génériques qui ignorent la Loi 25 ou la TGV, Conformio réunit dans un seul référentiel vos obligations québécoises et vos standards d’exportation (SOC 2, ISO 27001).'
                    : 'Unlike generic tools that overlook Quebec Law 25 or TGV, Conformio unifies provincial requirements alongside North American and global standards (SOC 2, ISO 27001).'}
                </p>
              </article>

              <article className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <Layers className="w-8 h-8 text-blue-600 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isFr ? 'Collecter une fois, prouver partout' : 'Collect Once, Reuse Everywhere'}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {isFr
                    ? 'Chaque contrôle de sécurité documenté (MFA, gestion des accès, journalisation, réponse aux incidents) alimente simultanément tous vos cadres actifs sans saisie redondante.'
                    : 'Every documented control—MFA, access reviews, logging, incident response—maps across all active frameworks without duplicating manual work.'}
                </p>
              </article>

              <article className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <Lock className="w-8 h-8 text-blue-600 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isFr ? 'Transparence et confidentialité' : 'Privacy & Security First'}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {isFr ? (
                    <>
                      Nous appliquons à nous-mêmes les principes de la Loi 25 : minimisation des données, consentement exprès avant toute mesure d’audience et transparence complète dans notre{' '}
                      <Link to={localizedPath('/privacy')} className="text-blue-600 underline hover:text-blue-800">
                        politique de confidentialité
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      We hold ourselves to Quebec Law 25 principles: data minimization, express opt-in consent before analytics, and full transparency in our{' '}
                      <Link to={localizedPath('/privacy')} className="text-blue-600 underline hover:text-blue-800">
                        Privacy Policy
                      </Link>
                      .
                    </>
                  )}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Référentiels */}
        <section className="py-16 bg-gray-50 border-y border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              {isFr ? 'Nos guides et référentiels couverts' : 'Frameworks We Support'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STANDARD_KEYS.map((key) => {
                const item = standardsContent[key][language];
                return (
                  <Link
                    key={key}
                    to={getRoutePath(key, language)}
                    className="p-5 rounded-xl bg-white border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.shortName}</h3>
                      <p className="text-xs text-gray-600">{item.badge}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                      {isFr ? 'Consulter le guide' : 'Read guide'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Coordonnées & Contact E-E-A-T */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {isFr ? 'Parler à l’équipe Conformio' : 'Talk to the Conformio Team'}
                </h2>
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    {isFr ? 'Québec, QC, Canada' : 'Quebec, QC, Canada'}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    <a href="mailto:info@conformio.ca" className="text-blue-700 hover:underline">
                      info@conformio.ca
                    </a>
                  </p>
                </div>
              </div>
              <a
                href="https://cal.com/conformio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
              >
                {isFr ? 'Planifier un appel' : 'Schedule a call'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AboutPage;
