import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import type { HelmetServerState } from 'react-helmet-async';
import { App } from './App';

export interface RenderResult {
  appHtml: string;
  htmlAttributes: string;
  headTags: string;
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const appHtml = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  const { helmet } = helmetContext;
  const htmlAttributes = helmet?.htmlAttributes?.toString() || 'lang="fr-CA"';
  const headTags = [
    helmet?.title?.toString() || '',
    helmet?.priority?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return {
    appHtml,
    htmlAttributes,
    headTags,
  };
}
