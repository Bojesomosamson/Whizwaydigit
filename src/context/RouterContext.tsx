import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { RouterState } from '../types';
import {
  resolveLegacyRedirect,
  parsePath,
  formatStateToPath,
  getRouteMeta
} from '../utils/routeMeta';

export { resolveLegacyRedirect, parsePath, formatStateToPath };

interface RouterContextType {
  state: RouterState;
  navigate: (path: string) => void;
  goBack: () => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider = ({
  children,
  initialPath
}: {
  children: ReactNode;
  initialPath?: string;
}) => {
  const [state, setState] = useState<RouterState>(() => {
    if (typeof window === 'undefined') {
      return parsePath(initialPath || '/');
    }
    const pathname = window.location.pathname;
    const redirected = resolveLegacyRedirect(pathname);
    if (redirected) {
      window.history.replaceState(null, '', redirected);
    }
    return parsePath(pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      const redirected = resolveLegacyRedirect(window.location.pathname);
      if (redirected) {
        window.history.replaceState(null, '', redirected);
      }
      setState(parsePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path.startsWith('http')) {
      window.location.assign(path);
      return;
    }

    const redirected = resolveLegacyRedirect(path);
    const targetPath = redirected || path;
    const stateObj = parsePath(targetPath);
    setState(stateObj);
    window.history.pushState(null, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = () => {
    window.history.back();
  };

  useEffect(() => {
    const meta = getRouteMeta(state);
    document.title = meta.title;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonicalUrl);
    upsertMeta('property', 'og:image', meta.ogImage);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.ogImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = meta.canonicalUrl;

    const existingCore = document.getElementById('core-schema');
    if (existingCore) {
      existingCore.remove();
    }
    const existingSchema = document.getElementById('seo-schema');
    if (existingSchema) {
      existingSchema.remove();
    }

    const schemaScript = document.createElement('script');
    schemaScript.id = 'seo-schema';
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': meta.schemaGraph
    });
    document.head.appendChild(schemaScript);
  }, [state]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      const href = anchor?.getAttribute('href');
      if (
        anchor &&
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !anchor.getAttribute('target') &&
        !anchor.hasAttribute('download')
      ) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  return (
    <RouterContext.Provider value={{ state, navigate, goBack }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
