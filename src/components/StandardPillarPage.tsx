import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sitemapService } from '../services/sitemapService';
import { getRoutePath } from '../utils/routes';
import {
  STANDARD_KEYS,
  StandardKey,
  standardsContent,
} from '../data/standardsContent';
import { PageHelmet } from './PageHelmet';
import { Header } from './Header';
import Footer from './Footer';
import FAQItem from './FAQItem';

interface StandardPillarPageProps {
  standardKey: StandardKey;
}

export function StandardPillarPage({ standardKey }: StandardPillarPageProps) {
  const { language, localizedPath } = useLanguage();
  const isFr = language === 'fr';
  const content = standardsContent[standardKey][language];

  const homeUrl = sitemapService.getCanonicalUrlForKey('home', language);
  const pageUrl = sitemapService.getCanonicalUrlForKey(standardKey, language);

  const pageGraphSchema = {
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
            name: content.shortName,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        name: content.h1,
        serviceType: content.serviceType,
        description: content.directAnswer,
        url: pageUrl,
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Québec, Canada',
        },
        provider: {
          '@id': 'https://conformio.ca/#organization',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const otherStandards = STANDARD_KEYS.filter((key) => key !== standardKey);

  return (
    <>
      <PageHelmet metaKey={standardKey} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(pageGraphSchema)}</script>
      </Helmet>
      <Header />
      <main className="bg-white">
        {/* Hero & Réponse directe GEO */}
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
                  {content.shortName}
                </li>
              </ol>
            </nav>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mb-4">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              {content.badge}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {content.h1}
            </h1>

            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">
              {content.directAnswer}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://cal.com/conformio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                {isFr ? 'Planifier un diagnostic gratuit' : 'Book a free readiness call'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to={`${localizedPath('/')}#trial`}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-blue-700 bg-white border border-blue-200 hover:bg-blue-50 rounded-lg transition-colors"
              >
                {isFr ? "Demander l'essai gratuit" : 'Request a free trial'}
              </Link>
            </div>
          </div>
        </section>

        {/* Repères clés */}
        <section className="py-12 border-b border-gray-100 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.keyFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-5 rounded-xl bg-gray-50 border border-gray-200"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-gray-800 font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Exigences clés */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              {content.requirementsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.requirements.map((req) => (
                <article
                  key={req.title}
                  className="p-6 rounded-2xl bg-gray-50 border border-gray-200"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{req.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{req.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Approche Conformio */}
        <section className="py-16 bg-gray-50 border-y border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              {content.howTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.howSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold mb-4">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ spécifique */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              {isFr
                ? `Questions fréquentes sur ${content.shortName}`
                : `Frequently Asked Questions About ${content.shortName}`}
            </h2>
            <div className="space-y-2">
              {content.faqs.map((faq) => (
                <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* Maillage interne vers les autres normes & À propos */}
        <section className="py-14 bg-gray-50 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              {isFr ? 'Autres référentiels pris en charge par Conformio' : 'Other Frameworks Supported by Conformio'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherStandards.map((key) => {
                const other = standardsContent[key][language];
                return (
                  <Link
                    key={key}
                    to={getRoutePath(key, language)}
                    className="p-4 rounded-xl bg-white border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all flex items-center justify-between"
                  >
                    <span className="font-semibold text-gray-900">{other.shortName}</span>
                    <ArrowRight className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  </Link>
                );
              })}
              <Link
                to={getRoutePath('about', language)}
                className="p-4 rounded-xl bg-white border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all flex items-center justify-between"
              >
                <span className="font-semibold text-gray-900">
                  {isFr ? 'À propos de Conformio' : 'About Conformio'}
                </span>
                <ArrowRight className="w-4 h-4 text-blue-600" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default StandardPillarPage;
