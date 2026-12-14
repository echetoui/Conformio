import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { language, localizedPath } = useLanguage();

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookieConsent');
      if (!consent) {
        setIsVisible(true);
      } else if (consent === 'accepted') {
        window.gtag?.('consent', 'update', {
          analytics_storage: 'granted',
        });
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    try {
      localStorage.setItem('cookieConsent', 'accepted');
    } catch {
      // Ignore storage restrictions
    }
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
    });
    setIsVisible(false);
  };

  const declineCookies = () => {
    try {
      localStorage.setItem('cookieConsent', 'declined');
    } catch {
      // Ignore storage restrictions
    }
    window.gtag?.('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <h2 id="cookie-title" className="text-base font-semibold text-gray-900 mb-1">
              {language === 'fr' ? 'Paramètres de confidentialité' : 'Privacy Settings'}
            </h2>
            <p id="cookie-description" className="text-gray-600 text-sm">
              {language === 'fr' ? (
                <>
                  Nous utilisons des cookies analytiques uniquement avec votre consentement exprès (Loi 25).{' '}
                  <Link to={localizedPath('/privacy')} className="text-blue-600 underline hover:text-blue-800">
                    En savoir plus
                  </Link>
                  .
                </>
              ) : (
                <>
                  We use analytics cookies only with your express consent (Quebec Law 25).{' '}
                  <Link to={localizedPath('/privacy')} className="text-blue-600 underline hover:text-blue-800">
                    Learn more
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
          <div className="flex flex-row gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={acceptCookies}
              className="flex-1 md:flex-none px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              {language === 'fr' ? 'Accepter' : 'Accept'}
            </button>
            <button
              type="button"
              onClick={declineCookies}
              className="flex-1 md:flex-none px-5 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              {language === 'fr' ? 'Refuser' : 'Decline'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;