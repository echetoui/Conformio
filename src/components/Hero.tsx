import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getRoutePath, PageKey } from '../utils/routes';
import { ShieldIcon, FileTextIcon, BoxIcon } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';

// Import des images WebP optimisées
import soc2Logo from '/soc2-logo.webp';
import iso27001Logo from '/iso27001-logo.webp';
import quebecLogo from '/quebec-logo.webp';

const HERO_FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || 'xrbpvpod';

const StandardBadge = ({
  name,
  icon: Icon,
  description,
  imageSrc,
  to,
  loading = 'lazy',
}: {
  name: string;
  icon: typeof ShieldIcon;
  description: string;
  imageSrc?: string;
  to: string;
  loading?: 'lazy' | 'eager';
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      to={to}
      className="relative group flex flex-col items-center justify-center h-full focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl"
      aria-label={`${name} — ${description}`}
    >
      <div className="absolute inset-0 bg-primary/5 blur-xl group-hover:bg-primary/10 transition-all duration-300" />
      <div className="relative bg-bg/80 backdrop-blur-sm border border-primary/10 rounded-xl p-4 flex flex-col items-center gap-2 group-hover:border-primary/30 group-hover:scale-105 transition-all w-full h-full">
        {imageSrc && !imageError ? (
          <img
            src={imageSrc}
            alt={`${name} — ${description}`}
            loading={loading}
            decoding="async"
            className="w-16 h-16 object-contain"
            width={64}
            height={64}
            onError={() => setImageError(true)}
          />
        ) : (
          <Icon className="w-6 h-6 text-secondary" aria-hidden="true" />
        )}
        <span className="text-sm font-semibold text-text group-hover:text-blue-600 transition-colors">
          {name}
        </span>
      </div>
    </Link>
  );
};

export function Hero() {
  const { t, language, localizedPath } = useLanguage();
  const [state, handleSubmit] = useForm(HERO_FORMSPREE_ID);

  const standards: Array<{
    pageKey: PageKey;
    name: string;
    icon: typeof ShieldIcon;
    description: string;
    imageSrc: string;
    loading: 'eager';
  }> = [
    {
      pageKey: 'soc2',
      name: 'SOC 2',
      icon: BoxIcon,
      description: t('hero.standards.soc2'),
      imageSrc: soc2Logo,
      loading: 'eager',
    },
    {
      pageKey: 'iso27001',
      name: 'ISO 27001',
      icon: BoxIcon,
      description: t('hero.standards.iso27001'),
      imageSrc: iso27001Logo,
      loading: 'eager',
    },
    {
      pageKey: 'loi25',
      name: language === 'fr' ? 'Loi 25' : 'Bill 25',
      icon: FileTextIcon,
      description: t('hero.standards.loi25'),
      imageSrc: quebecLogo,
      loading: 'eager',
    },
    {
      pageKey: 'tgv',
      name: 'TGV',
      icon: ShieldIcon,
      description: t('hero.standards.tgv'),
      imageSrc: quebecLogo,
      loading: 'eager',
    },
  ];

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-bg to-bg-soft py-12 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center pt-6 md:pt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text mb-4 md:mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-text/80 mb-8 md:mb-12">
            {t('hero.subtitle')}
          </p>

          {state.succeeded ? (
            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 font-medium">
                {language === 'fr'
                  ? 'Génial ! Votre message nous est bien parvenu. On vous envoie bientôt des nouvelles !'
                  : "Great! Your message has been received. We'll be in touch soon!"}
              </p>
            </div>
          ) : (
            <div className="mt-8 max-w-md mx-auto">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <label htmlFor="hero-email" className="sr-only">
                    {language === 'fr' ? 'Votre adresse email' : 'Your email address'}
                  </label>
                  <input
                    id="hero-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={language === 'fr' ? 'Votre adresse email' : 'Your email address'}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="text-red-600 text-sm mt-1"
                  />
                </div>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🚀 {language === 'fr' ? 'Parlez-Nous' : 'Talk to Us'}
                </button>
              </form>
              <p className="mt-2 text-xs text-gray-500">
                {language === 'fr' ? (
                  <>
                    En soumettant votre courriel, vous acceptez notre{' '}
                    <Link
                      to={localizedPath('/privacy')}
                      className="underline hover:text-blue-600"
                    >
                      politique de confidentialité
                    </Link>{' '}
                    (Loi 25).
                  </>
                ) : (
                  <>
                    By submitting your email, you agree to our{' '}
                    <Link
                      to={localizedPath('/privacy')}
                      className="underline hover:text-blue-600"
                    >
                      privacy policy
                    </Link>{' '}
                    (Quebec Law 25).
                  </>
                )}
              </p>
            </div>
          )}

          <div className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {standards.map((standard) => (
              <StandardBadge
                key={standard.pageKey}
                name={standard.name}
                icon={standard.icon}
                description={standard.description}
                imageSrc={standard.imageSrc}
                to={getRoutePath(standard.pageKey, language)}
                loading={standard.loading}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;