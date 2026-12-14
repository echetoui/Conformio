// Service d'analytique respectant Google Consent Mode v2 (GA4 géré via gtag dans index.html)

export const trackEvent = (eventName: string, properties: Record<string, unknown> = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, properties);
  }
};

export const identifyUser = (_userId: string, _userProperties: Record<string, unknown> = {}) => {
  // Intentionnellement désactivé pour respecter la minimisation des données (Loi 25)
  void _userId;
  void _userProperties;
};

export const trackPageView = (pagePath: string, properties: Record<string, unknown> = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      ...properties,
    });
  }
};

export const resetUser = () => {
  // Aucune donnée utilisateur persistée côté analytics
};
