import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ROUTE_BY_ID, ROUTE_CONFIGS, getCanonicalUrl } from './src/data/seoRoutes.ts';
import { buildStructuredDataJson } from './src/utils/seo.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const PRODUCTION_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

function injectProductionCsp(html: string): string {
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) {
    return html;
  }

  const cspTag = `<meta http-equiv="Content-Security-Policy" content="${PRODUCTION_CSP}" />`;

  if (/<meta\s+name="referrer"[^>]*>/i.test(html)) {
    return html.replace(
      /<meta\s+name="referrer"[^>]*>/i,
      (match) => `${match}\n    ${cspTag}`
    );
  }

  return html.replace(
    /<\/head>/i,
    `    ${cspTag}\n  </head>`
  );
}

function gvxStaticRoutesPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'gvx-static-routes-seo',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = resolve(process.cwd(), outDir);
      const rootHtmlPath = resolve(distRoot, 'index.html');
      let templateHtml = '';
      try {
        templateHtml = readFileSync(rootHtmlPath, 'utf-8');
      } catch {
        return;
      }

      const homeLdJson = buildStructuredDataJson(ROUTE_BY_ID.home);
      const hardenedRootHtml = injectProductionCsp(templateHtml).replace(
        /<script\s+type="application\/ld\+json"\s+id="gvx-structured-data">[\s\S]*?<\/script>/i,
        () => `<script type="application/ld+json" id="gvx-structured-data">${homeLdJson}</script>`
      );
      writeFileSync(rootHtmlPath, hardenedRootHtml, 'utf-8');

      // Emit a 404.html fallback copy marked noindex for static hosts
      const notFoundHtml = hardenedRootHtml
        .replace(/<title>[\s\S]*?<\/title>/i, () => '<title>Page Not Found | GVX TECH</title>')
        .replace(
          /<meta\s+name="robots"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
          () => '<meta name="robots" content="noindex, follow" />'
        );
      writeFileSync(resolve(distRoot, '404.html'), notFoundHtml, 'utf-8');

      // Emit up-to-date sitemap.xml directly from ROUTE_CONFIGS
      const lastmod = new Date().toISOString().slice(0, 10);
      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...ROUTE_CONFIGS.map(
          (r) =>
            `  <url>\n    <loc>${getCanonicalUrl(r.id)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
        ),
        '</urlset>',
        '',
      ].join('\n');
      writeFileSync(resolve(distRoot, 'sitemap.xml'), sitemapXml, 'utf-8');

      for (const route of ROUTE_CONFIGS) {
        if (route.path === '/') continue;

        const cleanRel = route.path.replace(/^\/+|\/+$/g, '');
        const segments = cleanRel.split('/').filter(Boolean);
        const depthPrefix = '../'.repeat(segments.length);

        const canonicalUrl = getCanonicalUrl(route.id);
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDesc = escapeHtmlAttr(route.description);
        const safeImgAlt = escapeHtmlAttr(`${route.title} — Ideas Into Digital Reality`);
        const ldJson = buildStructuredDataJson(route);

        const html = hardenedRootHtml
          // Adjust relative asset & icon references for subdirectory depth
          .replace(/(["'])\.\/assets\//g, (_, quote: string) => `${quote}${depthPrefix}assets/`)
          .replace(/(["'])\.\/favicon\.svg/g, (_, quote: string) => `${quote}${depthPrefix}favicon.svg`)
          // Replace route-specific SEO tags in static HTML head using callback replacers
          .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${safeTitle}</title>`)
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
            () => `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(
            /<meta\s+name="description"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
            () => `<meta\n      name="description"\n      content="${safeDesc}"\n    />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
            () => `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
            () => `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
            () => `<meta\n      property="og:description"\n      content="${safeDesc}"\n    />`
          )
          .replace(
            /<meta\s+property="og:image:alt"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
            () => `<meta\n      property="og:image:alt"\n      content="${safeImgAlt}"\n    />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
            () => `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
            () => `<meta\n      name="twitter:description"\n      content="${safeDesc}"\n    />`
          )
          .replace(
            /<meta\s+name="twitter:image:alt"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/i,
            () => `<meta\n      name="twitter:image:alt"\n      content="${safeImgAlt}"\n    />`
          )
          .replace(
            /<script\s+type="application\/ld\+json"\s+id="gvx-structured-data">[\s\S]*?<\/script>/i,
            () => `<script type="application/ld+json" id="gvx-structured-data">${ldJson}</script>`
          );

        const targetFile = resolve(distRoot, cleanRel, 'index.html');
        mkdirSync(dirname(targetFile), { recursive: true });
        writeFileSync(targetFile, html, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), gvxStaticRoutesPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    port: Number(process.env.PORT) || 3000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  build: {
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) {
            return 'motion-vendor';
          }
        },
      },
    },
  },
});
