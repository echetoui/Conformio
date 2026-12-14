import './index.css';
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('Failed to find the root element');

const app = (
  <React.StrictMode>
    <HelmetProvider>
      <Router>
        <App />
      </Router>
    </HelmetProvider>
  </React.StrictMode>
);

const hasPrerenderedContent =
  container.hasChildNodes() &&
  Array.from(container.childNodes).some((node) => node.nodeType === Node.ELEMENT_NODE);

if (hasPrerenderedContent) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}