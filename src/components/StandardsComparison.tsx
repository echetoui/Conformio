import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getRoutePath, PageKey } from '../utils/routes';

interface ComparisonRow {
  pageKey: PageKey;
  name: string;
  target: string;
  authority: string;
  timeline: string;
  businessGoal: string;
}

const comparisonData: Record<'fr' | 'en', ComparisonRow[]> = {
  fr: [
    {
      pageKey: 'loi25',
      name: 'Loi 25 (Québec)',
      target: 'Toute entreprise traitant des renseignements personnels au Québec',
      authority: "Commission d'accès à l'information du Québec (CAI)",
      timeline: '4 à 12 semaines',
      businessGoal: 'Obligation légale, confiance clients et prévention des sanctions',
    },
    {
      pageKey: 'tgv',
      name: 'TGV (Québec)',
      target: 'Startups et fournisseurs technologiques du secteur public québécois',
      authority: 'Ministère de la Cybersécurité et du Numérique (MCN)',
      timeline: '6 à 16 semaines',
      businessGoal: 'Qualification aux appels d’offres et contrats gouvernementaux',
    },
    {
      pageKey: 'soc2',
      name: 'SOC 2 (Type I & II)',
      target: 'Entreprises SaaS B2B et fournisseurs cloud nord-américains',
      authority: 'AICPA (Trust Services Criteria)',
      timeline: '3 à 6 mois',
      businessGoal: 'Accélérer les cycles de vente grands comptes et levées de fonds',
    },
    {
      pageKey: 'iso27001',
      name: 'ISO/IEC 27001',
      target: 'PME et entreprises technologiques à portée internationale',
      authority: 'ISO / IEC (organisme certificateur accrédité)',
      timeline: '4 à 9 mois',
      businessGoal: 'Reconnaissance internationale et gouvernance SMSI durable',
    },
  ],
  en: [
    {
      pageKey: 'loi25',
      name: 'Law 25 / Bill 25 (Quebec)',
      target: 'Any organization processing personal information in Quebec',
      authority: "Commission d'accès à l'information du Québec (CAI)",
      timeline: '4 to 12 weeks',
      businessGoal: 'Legal compliance, customer trust, and fine prevention',
    },
    {
      pageKey: 'tgv',
      name: 'TGV (Quebec)',
      target: 'Tech startups and vendors working with Quebec public bodies',
      authority: 'Ministère de la Cybersécurité et du Numérique (MCN)',
      timeline: '6 to 16 weeks',
      businessGoal: 'Qualify for Quebec public tenders and government contracts',
    },
    {
      pageKey: 'soc2',
      name: 'SOC 2 (Type I & II)',
      target: 'B2B SaaS startups and North American cloud service providers',
      authority: 'AICPA (Trust Services Criteria)',
      timeline: '3 to 6 months',
      businessGoal: 'Unblock enterprise deals and accelerate fundraising due diligence',
    },
    {
      pageKey: 'iso27001',
      name: 'ISO/IEC 27001',
      target: 'SMBs and tech companies scaling internationally',
      authority: 'ISO / IEC (accredited certification body)',
      timeline: '4 to 9 months',
      businessGoal: 'Global security recognition and structured ISMS governance',
    },
  ],
};

export function StandardsComparison() {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const rows = comparisonData[language];

  return (
    <section
      id="standards"
      className="py-20 bg-gray-50 border-y border-gray-100"
      aria-labelledby="standards-comparison-title"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2
            id="standards-comparison-title"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            {isFr
              ? 'Quelle norme de conformité choisir au Québec ?'
              : 'Which Compliance Standard Should You Choose in Quebec?'}
          </h2>
          <p className="text-lg text-gray-600">
            {isFr
              ? 'Au Québec, la Loi 25 est obligatoire pour toute entreprise privée qui collecte des renseignements personnels, tandis que la TGV ouvre les contrats gouvernementaux, SOC 2 accélère les ventes SaaS B2B en Amérique du Nord et ISO 27001 structure votre sécurité à l’international.'
              : 'In Quebec, Law 25 is mandatory for every private business handling personal data, while TGV unlocks provincial public-sector contracts, SOC 2 accelerates North American B2B SaaS sales, and ISO 27001 establishes an internationally recognized ISMS.'}
          </p>
        </div>

        <div className="overflow-x-auto bg-white rounded-2xl border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600">
                <th scope="col" className="py-4 px-5 font-semibold">
                  {isFr ? 'Norme / Cadre' : 'Standard / Framework'}
                </th>
                <th scope="col" className="py-4 px-5 font-semibold">
                  {isFr ? 'Public cible' : 'Target Audience'}
                </th>
                <th scope="col" className="py-4 px-5 font-semibold">
                  {isFr ? 'Autorité / Référentiel' : 'Authority / Framework'}
                </th>
                <th scope="col" className="py-4 px-5 font-semibold">
                  {isFr ? 'Délai typique' : 'Typical Timeline'}
                </th>
                <th scope="col" className="py-4 px-5 font-semibold">
                  {isFr ? 'Objectif business' : 'Business Goal'}
                </th>
                <th scope="col" className="py-4 px-5 font-semibold text-right">
                  {isFr ? 'Guide' : 'Guide'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
              {rows.map((row) => (
                <tr key={row.pageKey} className="hover:bg-blue-50/40 transition-colors">
                  <th scope="row" className="py-4 px-5 font-semibold text-gray-900 whitespace-nowrap">
                    <Link
                      to={getRoutePath(row.pageKey, language)}
                      className="text-blue-700 hover:underline"
                    >
                      {row.name}
                    </Link>
                  </th>
                  <td className="py-4 px-5">{row.target}</td>
                  <td className="py-4 px-5">{row.authority}</td>
                  <td className="py-4 px-5 whitespace-nowrap font-medium text-gray-900">
                    {row.timeline}
                  </td>
                  <td className="py-4 px-5">{row.businessGoal}</td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <Link
                      to={getRoutePath(row.pageKey, language)}
                      className="inline-flex items-center gap-1 text-blue-600 font-medium hover:text-blue-800"
                    >
                      {isFr ? 'Voir le guide' : 'View guide'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default StandardsComparison;
