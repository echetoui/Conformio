import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getRoutePath } from '../utils/routes';
import { STANDARD_KEYS, standardsContent } from '../data/standardsContent';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, localizedPath, t } = useLanguage();
  const navigate = useNavigate();

  const homePath = localizedPath('/');
  const aboutPath = getRoutePath('about', language);

  const hashNavItems = [
    { label: t('nav.standards'), href: '#standards' },
    { label: t('nav.features'), href: '#features' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  const handleHashNavigation = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`${homePath}${href}`);
    }
    setIsMenuOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en');
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="h-20 px-4 sm:px-6 md:px-10 mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link
            to={homePath}
            className="relative flex items-center transition-transform duration-200 hover:scale-105 active:scale-95"
            aria-label={language === 'fr' ? 'Conformio - Accueil' : 'Conformio - Home'}
          >
            <span className="text-2xl font-bold text-blue-600">Conformio</span>
          </Link>

          {/* Navigation desktop */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label={language === 'fr' ? 'Menu principal' : 'Main navigation'}
          >
            {hashNavItems.map((item) => (
              <a
                key={item.href}
                href={`${homePath}${item.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleHashNavigation(item.href);
                }}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
            <Link
              to={aboutPath}
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              {t('nav.about')}
            </Link>
          </nav>

          {/* Actions desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://cal.com/conformio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              {language === 'fr' ? "Commencer l'essai gratuit" : 'Start free trial'}
            </a>
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-lg transition-colors"
              aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
            >
              {language === 'fr' ? 'EN' : 'FR'}
            </button>
          </div>

          {/* Menu burger mobile */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={
              isMenuOpen
                ? language === 'fr'
                  ? 'Fermer le menu'
                  : 'Close menu'
                : language === 'fr'
                  ? 'Ouvrir le menu'
                  : 'Open menu'
            }
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div
            className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50"
            id="mobile-menu"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {hashNavItems.map((item) => (
                <a
                  key={item.href}
                  href={`${homePath}${item.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashNavigation(item.href);
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to={aboutPath}
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
              >
                {t('nav.about')}
              </Link>
              <div className="pt-2 mt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
                {STANDARD_KEYS.map((key) => (
                  <Link
                    key={key}
                    to={getRoutePath(key, language)}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-1.5 text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md text-center font-medium"
                  >
                    {standardsContent[key][language].shortName}
                  </Link>
                ))}
              </div>
              <a
                href="https://cal.com/conformio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
              >
                {language === 'fr' ? "Commencer l'essai gratuit" : 'Start free trial'}
              </a>
              <button
                type="button"
                onClick={toggleLanguage}
                className="w-full mt-2 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                {language === 'fr' ? 'Switch to English' : 'Passer en français'}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;