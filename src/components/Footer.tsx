import React from 'react';
import { LinkedinIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getRoutePath } from '../utils/routes';
import { STANDARD_KEYS, standardsContent } from '../data/standardsContent';

function Footer() {
  const { language, localizedPath, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-bg border-t border-text/10" role="contentinfo">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Marque & résumé */}
          <div>
            <Link
              to={localizedPath('/')}
              aria-label={language === 'fr' ? 'Conformio - Accueil' : 'Conformio - Home'}
            >
              <span className="text-xl font-bold text-primary hover:text-primary/90 inline-block transition-transform duration-200 hover:scale-105">
                Conformio
              </span>
            </Link>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">{t('footer.description')}</p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://linkedin.com/company/conformio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text/80 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://x.com/conformio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text/80 hover:text-primary transition-colors"
                aria-label="X (anciennement Twitter)"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Normes & Référentiels */}
          <nav aria-label={t('footer.standards')}>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              {t('footer.standards')}
            </h2>
            <ul className="space-y-2 text-sm">
              {STANDARD_KEYS.map((key) => (
                <li key={key}>
                  <Link
                    to={getRoutePath(key, language)}
                    className="text-gray-600 hover:text-primary transition-colors"
                  >
                    {standardsContent[key][language].shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Entreprise */}
          <nav aria-label={t('footer.company')}>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              {t('footer.company')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to={getRoutePath('about', language)}
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <a
                  href="https://cal.com/conformio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  {t('footer.contact')}
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@conformio.ca"
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  info@conformio.ca
                </a>
              </li>
            </ul>
          </nav>

          {/* Légal */}
          <nav aria-label={t('footer.legal')}>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              {t('footer.legal')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to={localizedPath('/privacy')}
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/terms')}
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  {t('footer.terms')}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-center text-sm text-gray-500">
            {t('footer.copyright').replace('2024', currentYear.toString())}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;