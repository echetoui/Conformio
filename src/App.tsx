import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { trackPageView } from './services/analyticsService';
import Hero from './components/Hero';
import { Header } from './components/Header';
import Benefits from './components/Benefits';
import Features from './components/Features';
import StandardsComparison from './components/StandardsComparison';
import FAQ from './components/FAQ';
import TrialForm from './components/TrialForm';
import Footer from './components/Footer';
import StandardPillarPage from './components/StandardPillarPage';
import AboutPage from './components/AboutPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import NotFoundPage from './components/NotFoundPage';
import CookieConsent from './components/CookieConsent';
import { LanguageProvider } from './context/LanguageContext';
import { PageHelmet } from './components/PageHelmet';

const HomePage = () => (
  <>
    <PageHelmet metaKey="home" />
    <Header />
    <main>
      <Hero />
      <Benefits />
      <Features />
      <StandardsComparison />
      <FAQ />
      <TrialForm />
    </main>
    <Footer />
    <CookieConsent />
  </>
);

const ContactRedirect = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = 'https://cal.com/conformio';
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <PageHelmet metaKey="contact" noindex />
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Redirection vers le calendrier...</h1>
          <p className="text-gray-600">
            Si vous n&apos;êtes pas redirigé automatiquement,{' '}
            <a
              href="https://cal.com/conformio"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              cliquez ici
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export function App() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location]);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
        <Routes>
          {/* Routes FR (défaut Québec) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/loi-25" element={<StandardPillarPage standardKey="loi25" />} />
          <Route path="/soc-2" element={<StandardPillarPage standardKey="soc2" />} />
          <Route path="/iso-27001" element={<StandardPillarPage standardKey="iso27001" />} />
          <Route path="/tgv-quebec" element={<StandardPillarPage standardKey="tgv" />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/contact" element={<ContactRedirect />} />

          {/* Routes EN */}
          <Route path="/en" element={<HomePage />} />
          <Route path="/en/bill-25" element={<StandardPillarPage standardKey="loi25" />} />
          <Route path="/en/soc-2" element={<StandardPillarPage standardKey="soc2" />} />
          <Route path="/en/iso-27001" element={<StandardPillarPage standardKey="iso27001" />} />
          <Route path="/en/tgv-quebec" element={<StandardPillarPage standardKey="tgv" />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/privacy" element={<PrivacyPolicy />} />
          <Route path="/en/terms" element={<TermsOfService />} />
          <Route path="/en/contact" element={<ContactRedirect />} />

          {/* 404 explicite */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </LanguageProvider>
  );
}