import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { sitemapService } from '../services/sitemapService';
import type { PageKey } from '../utils/routes';

interface PageHelmetProps {
  metaKey: PageKey;
  titleOverride?: string;
  descriptionOverride?: string;
  noindex?: boolean;
}

export const PageHelmet: React.FC<PageHelmetProps> = ({
  metaKey,
  titleOverride,
  descriptionOverride,
  noindex = false,
}) => {
  const { language, t } = useLanguage();

  const title = titleOverride || t(`meta.${metaKey}.title`);
  const description = descriptionOverride || t(`meta.${metaKey}.description`);
  const canonicalUrl = sitemapService.getCanonicalUrlForKey(metaKey, language);
  const alternates = sitemapService.getAlternateUrlsForKey(metaKey);

  const htmlLang = language === 'fr' ? 'fr-CA' : 'en-CA';
  const ogLocale = language === 'fr' ? 'fr_CA' : 'en_CA';
  const ogAlternateLocale = language === 'fr' ? 'en_CA' : 'fr_CA';
  const ogImage =
    language === 'fr'
      ? 'https://conformio.ca/og-image-fr.png'
      : 'https://conformio.ca/og-image-en.png';
  const ogImageAlt =
    language === 'fr'
      ? 'Conformio - Conformité Loi 25, SOC 2, ISO 27001 et TGV au Québec'
      : 'Conformio - Bill 25, SOC 2, ISO 27001 & TGV Compliance in Quebec';

  return (
    <Helmet htmlAttributes={{ lang: htmlLang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {!noindex && <link rel="canonical" href={canonicalUrl} />}
      {!noindex && <link rel="alternate" hrefLang="fr-CA" href={alternates.fr} />}
      {!noindex && <link rel="alternate" hrefLang="en-CA" href={alternates.en} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={alternates.xDefault} />}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:locale:alternate" content={ogAlternateLocale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
