import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, '.vite-ssr');
const SITEMAP_PATH = path.resolve(ROOT_DIR, 'public', 'sitemap.xml');

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function extractSitemapRoutes() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)];
  const routes = new Set();

  for (const m of matches) {
    try {
      const u = new URL(m[1]);
      routes.add(u.pathname.replace(/\/+$/, '') || '/');
    } catch {
      // Ignore malformed URL entries
    }
  }

  return [...routes];
}

function resolveSsrBundlePath() {
  const candidates = [
    path.join(SSR_DIR, 'entry-server.js'),
    path.join(SSR_DIR, 'entry-server.mjs')
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(`SSR entry bundle not found in ${SSR_DIR}`);
}

function replaceOrInsertHeadTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function buildPageHtml(template, routePath, renderedHtml, meta) {
  let output = template;

  // Inject rendered React markup inside <div id="root"></div>
  output = output.replace('<div id="root"></div>', `<div id="root">${renderedHtml}</div>`);

  // Title
  output = output.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  // Meta description, robots, canonical
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+name="description"[\s\S]*?content="[^"]*"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+name="robots"[\s\S]*?content="[^"]*"[\s\S]*?\/>/i,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`
  );

  // OpenGraph tags
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />`
  );

  // Twitter card tags
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  output = replaceOrInsertHeadTag(
    output,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />`
  );

  // Route-specific JSON-LD schema without duplication
  const schemaJson = serializeJsonLd({
    '@context': 'https://schema.org',
    '@graph': meta.schemaGraph
  });

  output = output.replace(
    /<script\s+id="core-schema"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-schema" type="application/ld+json">${schemaJson}</script>`
  );

  return output;
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const ssrBundleUrl = pathToFileURL(resolveSsrBundlePath()).href;
  const { renderRoute } = await import(ssrBundleUrl);

  const sitemapRoutes = extractSitemapRoutes();
  const routesToRender = [...sitemapRoutes, '/404'];

  for (const routePath of routesToRender) {
    const { html: renderedHtml, meta } = renderRoute(routePath);
    const fullHtml = buildPageHtml(template, routePath, renderedHtml, meta);

    let outFile;
    if (routePath === '/') {
      outFile = path.join(DIST_DIR, 'index.html');
    } else if (routePath === '/404') {
      outFile = path.join(DIST_DIR, '404.html');
    } else {
      const cleanRel = routePath.replace(/^\/+/, '');
      const dir = path.join(DIST_DIR, cleanRel);
      fs.mkdirSync(dir, { recursive: true });
      outFile = path.join(dir, 'index.html');
    }

    fs.writeFileSync(outFile, fullHtml, 'utf8');
  }

  // Ensure _redirects is present in dist/
  const publicRedirects = path.join(ROOT_DIR, 'public', '_redirects');
  const distRedirects = path.join(DIST_DIR, '_redirects');
  if (fs.existsSync(publicRedirects) && !fs.existsSync(distRedirects)) {
    fs.copyFileSync(publicRedirects, distRedirects);
  }

  // Clean up temporary SSR build folder
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`Pre-rendered ${routesToRender.length} routes (${sitemapRoutes.length} sitemap URLs + /404).`);
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
