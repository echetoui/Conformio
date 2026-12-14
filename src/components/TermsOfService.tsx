import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { sitemapService } from '../services/sitemapService';
import { PageHelmet } from './PageHelmet';
import { Header } from './Header';
import Footer from './Footer';

const TermsOfService = () => {
  const { language, localizedPath } = useLanguage();
  const isFr = language === 'fr';

  const homeUrl = sitemapService.getCanonicalUrl('/', language);
  const pageUrl = sitemapService.getCanonicalUrl('/terms', language);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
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
        name: isFr ? "Conditions d'utilisation" : 'Terms of Service',
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <PageHelmet metaKey="terms" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Header />
      <main className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <nav
            aria-label={isFr ? "Fil d'Ariane" : 'Breadcrumb'}
            className="mb-8 text-sm text-gray-500"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link to={localizedPath('/')} className="hover:text-blue-600 transition-colors">
                  {isFr ? 'Accueil' : 'Home'}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-gray-900 font-medium">
                {isFr ? "Conditions d'utilisation" : 'Terms of Service'}
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {isFr ? "Conditions d'Utilisation" : 'Terms of Service'}
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-500 mb-8 text-sm">
              {isFr ? 'Dernière mise à jour : 13 décembre 2026' : 'Last updated: December 13, 2026'}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '1. Acceptation des Conditions' : '1. Acceptance of Terms'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "En accédant au site conformio.ca et en utilisant les services de Conformio, vous acceptez d'être lié par les présentes conditions d'utilisation ainsi que par notre "
                  : 'By accessing conformio.ca and using Conformio’s services, you agree to be bound by these terms of service as well as our '}
                <Link to={localizedPath('/privacy')} className="text-blue-600 hover:underline">
                  {isFr ? 'politique de confidentialité' : 'Privacy Policy'}
                </Link>
                .
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '2. Description du Service' : '2. Service Description'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "Conformio fournit une plateforme logicielle d'accompagnement et d'automatisation pour la gestion de la conformité (Loi 25, SOC 2, ISO 27001, TGV). Les contenus publiés sur ce site sont fournis à titre informatif et ne constituent pas un avis juridique formel."
                  : 'Conformio provides a software platform to streamline and automate compliance management (Bill 25, SOC 2, ISO 27001, TGV). Content published on this website is provided for informational purposes and does not constitute formal legal advice.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? "3. Responsabilités de l'Utilisateur" : '3. User Responsibilities'}
              </h2>
              <p className="text-gray-600 mb-3">
                {isFr ? 'En utilisant nos services, vous vous engagez à :' : 'By using our services, you agree to:'}
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  {isFr
                    ? 'Fournir des informations exactes et à jour'
                    : 'Provide accurate and up-to-date information'}
                </li>
                <li>
                  {isFr
                    ? 'Maintenir la confidentialité de vos accès et identifiants'
                    : 'Maintain the confidentiality of your account and credentials'}
                </li>
                <li>
                  {isFr
                    ? 'Utiliser les services de manière légale et éthique, sans tenter de compromettre leur sécurité'
                    : 'Use the services legally and ethically without attempting to compromise system security'}
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '4. Propriété Intellectuelle' : '4. Intellectual Property'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? 'Tous les droits de propriété intellectuelle liés au site, à la marque et à la plateforme Conformio demeurent la propriété exclusive de Conformio.'
                  : 'All intellectual property rights related to the Conformio website, brand, and platform remain the exclusive property of Conformio.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '5. Droit applicable et juridiction' : '5. Governing Law and Jurisdiction'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? 'Les présentes conditions sont régies par les lois en vigueur dans la province de Québec et les lois fédérales du Canada qui y sont applicables.'
                  : 'These terms are governed by the laws in force in the Province of Quebec and the federal laws of Canada applicable therein.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '6. Contact' : '6. Contact'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "Pour toute question concernant ces conditions d'utilisation, veuillez nous contacter à : "
                  : 'For any questions about these terms of service, please contact us at: '}
                <a href="mailto:info@conformio.ca" className="text-blue-600 hover:underline">
                  info@conformio.ca
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TermsOfService;