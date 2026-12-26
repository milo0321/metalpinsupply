import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const SITE = 'https://medalpinsupply.com';
const LOCALES = [
  'en', 'de', 'fr', 'nl', 'es', 'it', 'pt', 'sv', 'da',
  'no', 'fi', 'pl', 'cs', 'ru', 'ja', 'ko', 'id', 'ar'
];
const NON_DEFAULT_LOCALES = new Set(LOCALES.filter((l) => l !== 'en'));

function loadGitFileDates() {
  const fileDates = new Map();
  let headDate = '2026-11-26T08:00:00.000Z';
  try {
    const raw = execFileSync('git', ['log', '--name-only', '--format=COMMIT:%cI'], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024
    });
    let currentIso = null;
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith('COMMIT:')) {
        const parsed = new Date(trimmed.slice(7));
        if (!Number.isNaN(parsed.getTime())) {
          currentIso = parsed.toISOString();
          if (fileDates.size === 0) headDate = currentIso;
        }
      } else if (currentIso && !fileDates.has(trimmed)) {
        fileDates.set(trimmed, currentIso);
      }
    }
  } catch {
    // Fallback to static floor date if git history is unavailable
  }
  return { fileDates, headDate };
}

const { fileDates: GIT_FILE_DATES, headDate: GIT_HEAD_DATE } = loadGitFileDates();

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function loadInsightLastmodMap() {
  const map = new Map();
  const insightsDir = fileURLToPath(new URL('./src/content/insights', import.meta.url));
  if (!fs.existsSync(insightsDir)) return map;
  for (const file of fs.readdirSync(insightsDir)) {
    if (!file.endsWith('.md')) continue;
    const full = path.join(insightsDir, file);
    const raw = fs.readFileSync(full, 'utf8');
    const slug = (raw.match(/slug:\s*["']([^"']+)["']/) || [])[1] || file.replace(/\.md$/, '');
    const upd = (raw.match(/updatedDate:\s*["']([^"']+)["']/) || [])[1];
    const pub = (raw.match(/publishDate:\s*["']([^"']+)["']/) || [])[1];
    const d = upd || pub;
    const fmIso = d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T08:00:00.000Z` : '';
    const gitIso = GIT_FILE_DATES.get(`src/content/insights/${file}`) || '';
    const chosen = fmIso && (!gitIso || fmIso > gitIso) ? fmIso : (gitIso || GIT_HEAD_DATE);
    map.set(slug, chosen);
  }
  return map;
}

function loadProductLastmodMap() {
  const map = new Map();
  const productsDir = fileURLToPath(new URL('./src/content/products', import.meta.url));
  if (!fs.existsSync(productsDir)) return map;
  for (const file of fs.readdirSync(productsDir)) {
    if (!file.endsWith('.json')) continue;
    const full = path.join(productsDir, file);
    try {
      const data = JSON.parse(fs.readFileSync(full, 'utf8'));
      const slug = data.slug || file.replace(/\.json$/, '');
      map.set(slug, GIT_FILE_DATES.get(`src/content/products/${file}`) || GIT_HEAD_DATE);
    } catch {
      map.set(file.replace(/\.json$/, ''), GIT_FILE_DATES.get(`src/content/products/${file}`) || GIT_HEAD_DATE);
    }
  }
  return map;
}

function getLatestMtimeIso(relPaths, fallbackIso = '2026-11-26T08:00:00.000Z') {
  let latest = '';
  for (const rp of relPaths) {
    const norm = rp.replace(/^\.?\//, '');
    const iso = GIT_FILE_DATES.get(norm);
    if (iso && (!latest || iso > latest)) latest = iso;
  }
  return latest || GIT_HEAD_DATE || fallbackIso;
}

function walkHtmlFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(full, acc);
    } else if (entry.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

function multilingualSitemapIntegration() {
  return {
    name: 'multilingual-sitemap',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        fs.rmSync(path.join(distDir, 'sitemap-0.xml'), { force: true });

        const insightLastmodMap = loadInsightLastmodMap();
        const productLastmodMap = loadProductLastmodMap();
        const collectionsLastmod = getLatestMtimeIso([
          './src/pages/collections/[slug].astro',
          './src/data/collections.ts'
        ]);
        const defaultSiteLastmod = getLatestMtimeIso(['./src/pages/index.astro']);
        const perLocale = Object.fromEntries(LOCALES.map((l) => [l, []]));

        for (const file of walkHtmlFiles(distDir)) {
          let rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
          if (rel === '/404.html' || rel.startsWith('/api/')) continue;
          if (rel.endsWith('/index.html')) {
            rel = rel.slice(0, -'/index.html'.length) || '/';
          } else if (rel.endsWith('.html')) {
            rel = rel.slice(0, -'.html'.length);
          }
          if (rel.length > 1 && rel.endsWith('/')) {
            rel = rel.replace(/\/+$/, '');
          }

          const segs = rel.split('/').filter(Boolean);
          const lang = segs[0] && NON_DEFAULT_LOCALES.has(segs[0]) ? segs[0] : 'en';
          const basePath = lang === 'en' ? rel : (rel.slice(lang.length + 1) || '/');
          if (basePath === '/embed' || basePath.startsWith('/embed/')) continue;
          const loc = rel === '/' ? SITE : `${SITE}${rel}`;

          let priority = '0.85';
          let changefreq = 'weekly';
          let lastmod = defaultSiteLastmod;

          if (basePath === '/') {
            priority = '1.0';
            changefreq = 'daily';
            lastmod = defaultSiteLastmod;
          } else if (basePath.startsWith('/insights/')) {
            const slug = basePath.slice('/insights/'.length);
            priority = '0.85';
            changefreq = 'weekly';
            lastmod = insightLastmodMap.get(slug) || defaultSiteLastmod;
          } else if (
            basePath.startsWith('/collections/') ||
            basePath === '/products' ||
            basePath === '/insights'
          ) {
            priority = '0.95';
            changefreq = 'weekly';
            lastmod = collectionsLastmod;
          } else if (basePath.startsWith('/products/')) {
            const slug = basePath.slice('/products/'.length);
            priority = '0.9';
            changefreq = 'weekly';
            lastmod = productLastmodMap.get(slug) || defaultSiteLastmod;
          }

          perLocale[lang].push({ loc, priority, changefreq, lastmod });
        }

        const indexEntries = [];
        let totalUrls = 0;

        for (const lang of LOCALES) {
          const items = perLocale[lang].sort((a, b) => a.loc.localeCompare(b.loc));
          totalUrls += items.length;
          const maxLastmod = items.reduce(
            (max, cur) => (cur.lastmod > max ? cur.lastmod : max),
            '2026-11-24T08:00:00.000Z'
          );

          const xml =
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            items
              .map(
                (it) =>
                  `  <url><loc>${escapeXml(it.loc)}</loc><lastmod>${it.lastmod}</lastmod><changefreq>${it.changefreq}</changefreq><priority>${it.priority}</priority></url>`
              )
              .join('\n') +
            '\n</urlset>\n';

          fs.writeFileSync(path.join(distDir, `sitemap-${lang}.xml`), xml, 'utf8');
          indexEntries.push(
            `  <sitemap><loc>${SITE}/sitemap-${lang}.xml</loc><lastmod>${maxLastmod}</lastmod></sitemap>`
          );
        }

        const indexXml =
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          indexEntries.join('\n') +
          '\n</sitemapindex>\n';
        fs.writeFileSync(path.join(distDir, 'sitemap-index.xml'), indexXml, 'utf8');

        if (logger?.info) {
          logger.info(
            `Generated sitemap-index.xml + ${LOCALES.length} locale sitemaps (${totalUrls} URLs)`
          );
        }
      }
    }
  };
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto'
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'sv', 'da', 'no', 'fi', 'cs', 'es', 'it', 'nl', 'pl', 'pt', 'ru', 'ja', 'ko', 'id', 'ar'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false
    }
  },
  integrations: [react(), multilingualSitemapIntegration()]
});
