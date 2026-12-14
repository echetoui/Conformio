import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Header } from './Header';
import Footer from './Footer';

export function NotFoundPage() {
  const { language, localizedPath } = useLanguage();
  const isFr = language === 'fr';

  return (
    <>
      <Helmet htmlAttributes={{ lang: isFr ? 'fr-CA' : 'en-CA' }}>
        <title>{isFr ? 'Page introuvable (404) - Conformio' : 'Page Not Found (404) - Conformio'}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Header />
      <main className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-white">
        <div className="max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-2">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {isFr ? 'Page introuvable' : 'Page not found'}
          </h1>
          <p className="text-gray-600 mb-8">
            {isFr
              ? "La page que vous recherchez n'existe pas ou a été déplacée."
              : 'The page you are looking for does not exist or has been moved.'}
          </p>
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            {isFr ? "Retour à l'accueil" : 'Back to home'}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default NotFoundPage;
