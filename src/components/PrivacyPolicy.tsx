import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { sitemapService } from '../services/sitemapService';
import { PageHelmet } from './PageHelmet';
import { Header } from './Header';
import Footer from './Footer';

const PrivacyPolicy = () => {
  const { language, localizedPath } = useLanguage();
  const isFr = language === 'fr';

  const homeUrl = sitemapService.getCanonicalUrl('/', language);
  const pageUrl = sitemapService.getCanonicalUrl('/privacy', language);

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
        name: isFr ? 'Politique de confidentialité' : 'Privacy Policy',
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <PageHelmet metaKey="privacy" />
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
                {isFr ? 'Politique de confidentialité' : 'Privacy Policy'}
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {isFr ? 'Politique de Confidentialité (Loi 25)' : 'Privacy Policy (Quebec Law 25)'}
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-500 mb-8 text-sm">
              {isFr ? 'Dernière mise à jour : 13 décembre 2026' : 'Last updated: December 13, 2026'}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '1. Introduction et portée' : '1. Introduction and Scope'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "Conformio, entreprise établie au Québec (Canada), s'engage à protéger la confidentialité de vos renseignements personnels conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Loi 25 du Québec) et aux lois canadiennes applicables. Cette politique explique quels renseignements nous recueillons, à quelles fins, avec qui ils sont partagés et comment exercer vos droits."
                  : 'Conformio, a company based in Quebec (Canada), is committed to protecting your personal information in accordance with Quebec’s Act respecting the protection of personal information in the private sector (Law 25) and applicable Canadian privacy laws. This policy explains what information we collect, why we collect it, who processes it, and how you can exercise your rights.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr
                  ? '2. Responsable de la protection des renseignements personnels (RPRP)'
                  : '2. Privacy Officer (Law 25)'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? 'Conformément à la Loi 25, toute question, demande d’accès, de rectification, de retrait de consentement ou plainte relative à la protection des renseignements personnels peut être adressée à :'
                  : 'In accordance with Law 25, any inquiry, access or rectification request, consent withdrawal, or complaint regarding personal information may be directed to:'}
              </p>
              <div className="mt-3 p-4 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 text-sm">
                <p className="font-semibold">
                  {isFr
                    ? 'Responsable de la protection des renseignements personnels — Conformio'
                    : 'Privacy Officer — Conformio'}
                </p>
                <p>{isFr ? 'Québec, QC, Canada' : 'Quebec, QC, Canada'}</p>
                <p>
                  {isFr ? 'Courriel : ' : 'Email: '}
                  <a href="mailto:info@conformio.ca" className="text-blue-600 hover:underline">
                    info@conformio.ca
                  </a>
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr
                  ? '3. Renseignements recueillis et finalités'
                  : '3. Information Collected and Purposes'}
              </h2>
              <p className="text-gray-600 mb-3">
                {isFr
                  ? 'Nous recueillons uniquement les renseignements nécessaires aux finalités suivantes :'
                  : 'We collect only the information necessary for the following purposes:'}
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  {isFr
                    ? "Formulaires de contact et d'essai gratuit : nom complet, courriel professionnel, nom de l'entreprise, taille d'équipe et objectifs de conformité (Loi 25, SOC 2, ISO 27001, TGV) afin de répondre à votre demande et planifier votre démonstration."
                    : 'Contact and free trial forms: full name, business email, company name, team size, and compliance objectives (Bill 25, SOC 2, ISO 27001, TGV) to respond to your inquiry and schedule onboarding.'}
                </li>
                <li>
                  {isFr
                    ? 'Prise de rendez-vous : renseignements fournis volontairement lors de la réservation d’un appel sur Cal.com.'
                    : 'Appointment booking: details voluntarily provided when booking a meeting via Cal.com.'}
                </li>
                <li>
                  {isFr
                    ? "Mesure d'audience (uniquement avec consentement exprès) : données de navigation anonymisées via Google Analytics 4 (Consent Mode v2 activé en mode refus par défaut tant que vous n'avez pas accepté)."
                    : 'Analytics (only with express opt-in consent): anonymized usage statistics via Google Analytics 4 (Consent Mode v2 defaults to denied until you explicitly accept).'}
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr
                  ? '4. Sous-traitants et transferts hors Québec'
                  : '4. Third-Party Processors and Cross-Border Transfers'}
              </h2>
              <p className="text-gray-600 mb-3">
                {isFr
                  ? "Pour exploiter notre site et traiter vos demandes, nous faisons appel aux fournisseurs technologiques suivants, dont certains serveurs sont situés aux États-Unis. Conformément à l'article 17 de la Loi 25, nous évaluons les facteurs relatifs à la vie privée et encadrons ces transferts par des engagements contractuels de sécurité :"
                  : 'To operate our website and handle inquiries, we rely on the following service providers, some of which host data in the United States. Under Section 17 of Law 25, we conduct privacy impact assessments and apply contractual safeguards:'}
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Vercel Inc.</strong> —{' '}
                  {isFr ? 'Hébergement web et distribution CDN (États-Unis / réseau mondial).' : 'Web hosting and global CDN delivery (United States / global edge).'}
                </li>
                <li>
                  <strong>Formspree Inc.</strong> —{' '}
                  {isFr ? 'Réception sécurisée des soumissions de formulaires (États-Unis).' : 'Secure form submission processing (United States).'}
                </li>
                <li>
                  <strong>Cal.com Inc.</strong> —{' '}
                  {isFr ? 'Planification de rendez-vous en ligne (États-Unis).' : 'Online meeting scheduling (United States).'}
                </li>
                <li>
                  <strong>Google LLC (Google Analytics 4)</strong> —{' '}
                  {isFr
                    ? 'Statistiques de fréquentation activées exclusivement après consentement exprès (États-Unis).'
                    : 'Website analytics activated strictly after express opt-in consent (United States).'}
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr
                  ? '5. Conservation et sécurité des données'
                  : '5. Data Retention and Security Safeguards'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "Les renseignements professionnels soumis via nos formulaires sont conservés pendant la durée nécessaire au suivi commercial ou à la relation contractuelle, puis détruits ou anonymisés de manière sécurisée au plus tard 24 mois après le dernier contact actif (sauf obligation légale contraire). Toutes les communications sont chiffrées en transit (HTTPS/TLS avec HSTS) et l'accès aux données est restreint aux membres autorisés."
                  : 'Business contact details submitted via our forms are retained only as long as needed to handle your inquiry or commercial relationship, and securely deleted or anonymized no later than 24 months after the last active interaction (unless required longer by law). All traffic is encrypted in transit (HTTPS/TLS with HSTS) and access is restricted to authorized personnel.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr ? '6. Vos droits (Loi 25)' : '6. Your Rights Under Law 25'}
              </h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  {isFr
                    ? "Droit d'accès et de portabilité : obtenir confirmation que nous détenons des renseignements à votre sujet et en recevoir une copie structurée."
                    : 'Right of access and data portability: request confirmation and a structured copy of personal information we hold about you.'}
                </li>
                <li>
                  {isFr
                    ? 'Droit de rectification et de suppression : faire corriger tout renseignement inexact ou incomplet et demander la désindexation ou suppression lorsque la loi le permet.'
                    : 'Right of rectification and deletion: correct inaccurate or incomplete data and request deletion where permitted by law.'}
                </li>
                <li>
                  {isFr
                    ? 'Droit de retrait du consentement : retirer à tout moment votre consentement aux témoins analytiques ou communications commerciales.'
                    : 'Right to withdraw consent: withdraw consent for analytics cookies or marketing communications at any time.'}
                </li>
                <li>
                  {isFr
                    ? "Droit de plainte : vous pouvez déposer une plainte auprès de la Commission d'accès à l'information du Québec (CAI) si vous estimez que vos droits n'ont pas été respectés."
                    : "Right to complain: you may file a complaint with Quebec's Commission d'accès à l'information (CAI) if you believe your privacy rights were not respected."}
                </li>
              </ul>
              <p className="text-gray-600 mt-3">
                {isFr
                  ? 'Nous répondons à toute demande écrite adressée à info@conformio.ca dans un délai maximal de 30 jours.'
                  : 'We respond to all written requests sent to info@conformio.ca within a maximum of 30 days.'}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {isFr
                  ? '7. Gestion des incidents de confidentialité'
                  : '7. Confidentiality Incident Management'}
              </h2>
              <p className="text-gray-600">
                {isFr
                  ? "Conformio tient un registre des incidents de confidentialité conformément à la Loi 25. En cas d'incident présentant un risque de préjudice sérieux, nous prenons immédiatement les mesures d'atténuation nécessaires et avisons la Commission d'accès à l'information du Québec (CAI) ainsi que les personnes concernées avec diligence."
                  : "Conformio maintains a confidentiality incident register in accordance with Law 25. If an incident poses a risk of serious injury, we promptly take mitigation steps and notify both Quebec's CAI and affected individuals without undue delay."}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;