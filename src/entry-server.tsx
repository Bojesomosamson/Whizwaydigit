import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { parsePath, getRouteMeta } from './utils/routeMeta';

export function renderRoute(url: string) {
  const cleanUrl = url || '/';
  const state = parsePath(cleanUrl);
  const meta = getRouteMeta(state);
  const html = renderToString(
    <StrictMode>
      <App initialPath={cleanUrl} />
    </StrictMode>
  );

  return { html, meta };
}
