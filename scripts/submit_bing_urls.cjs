#!/usr/bin/env node
/**
 * Submit up to 100 priority canonical URLs to Bing Webmaster URL Submission API.
 * Reads API key dynamically from /Users/player/code/fidgetsupply/scratch/bing_webmaster_key.txt
 * (never hardcodes credentials) and validates all URLs against built dist/sitemap-*.xml.
 */
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://medalpinsupply.com/';
const KEY_PATH = '/Users/player/code/fidgetsupply/scratch/bing_webmaster_key.txt';
const DIST_DIR = path.resolve(__dirname, '../dist');

function loadSitemapUrls() {
  const valid = new Set();
  const files = fs.readdirSync(DIST_DIR).filter((f) => f.startsWith('sitemap-') && f.endsWith('.xml') && f !== 'sitemap-index.xml');
  for (const f of files) {
    const xml = fs.readFileSync(path.join(DIST_DIR, f), 'utf8');
    const matches = xml.matchAll(/<loc>(.*?)<\/loc>/g);
    for (const m of matches) {
      valid.add(m[1].trim());
    }
  }
  return valid;
}

async function getQuota(apiKey) {
  const url = `https://ssl.bing.com/webmaster/api.svc/json/GetUrlSubmissionQuota?siteUrl=${encodeURIComponent(SITE_URL)}&apikey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url);
  const text = await res.text();
  if (!res.ok) throw new Error(`GetUrlSubmissionQuota failed (${res.status}): ${text}`);
  return JSON.parse(text);
}

function parseCliArgs(argv) {
  const args = { exclude: [], out: '/Users/player/.gemini/antigravity/brain/9dfff627-70b1-4c34-ab12-b98d5a2ad29d/scratch/bing_submit_report.json' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--exclude' && argv[i + 1]) {
      args.exclude.push(...argv[++i].split(',').map((s) => s.trim()).filter(Boolean));
    } else if (argv[i] === '--out' && argv[i + 1]) {
      args.out = argv[++i].trim();
    }
  }
  return args;
}

function loadExcludedUrls(excludePaths) {
  const excluded = new Set();
  for (const p of excludePaths) {
    if (!fs.existsSync(p)) continue;
    try {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      for (const u of data.urls || []) {
        const clean = u === 'https://medalpinsupply.com/' ? 'https://medalpinsupply.com' : u.replace(/\/+$/, '');
        excluded.add(clean);
        excluded.add(u);
      }
    } catch (e) {
      console.warn(`Warning: failed parsing exclude file ${p}: ${e.message}`);
    }
  }
  return excluded;
}

async function main() {
  const cli = parseCliArgs(process.argv.slice(2));
  if (!fs.existsSync(KEY_PATH)) {
    throw new Error(`Missing Bing Webmaster API key at ${KEY_PATH}`);
  }
  const apiKey = fs.readFileSync(KEY_PATH, 'utf8').trim();
  const sitemapUrls = loadSitemapUrls();
  const excludedUrls = loadExcludedUrls(cli.exclude);
  console.log(`Loaded ${sitemapUrls.size} canonical URLs from dist/sitemap-*.xml (excluding ${excludedUrls.size} prior entries)`);

  const beforeQuota = await getQuota(apiKey);
  console.log('Bing Quota Before:', JSON.stringify(beforeQuota));

  const dailyRemaining = Number(beforeQuota?.d?.DailyQuota ?? 100);
  const maxBatch = Math.min(100, dailyRemaining);
  if (maxBatch <= 0) {
    console.log('No Bing daily quota remaining.');
    return;
  }

  const prioritySeeds = [
    // Root + 6 interactive engineering tools + core commercial conversion pages
    'https://medalpinsupply.com',
    'https://medalpinsupply.com/custom-enamel-pin-maker',
    'https://medalpinsupply.com/pantone-color-matcher',
    'https://medalpinsupply.com/custom-medal-maker',
    'https://medalpinsupply.com/custom-coin-generator',
    'https://medalpinsupply.com/challenge-coin-size-chart',
    'https://medalpinsupply.com/cost-calculator',
    'https://medalpinsupply.com/contact',
    'https://medalpinsupply.com/wholesale-catalog',
    'https://medalpinsupply.com/sample-kit',
    'https://medalpinsupply.com/about',
    'https://medalpinsupply.com/compliance-safety',
    'https://medalpinsupply.com/corporate-gifts',
    'https://medalpinsupply.com/custom-branding',
    'https://medalpinsupply.com/custom-packaging',
    'https://medalpinsupply.com/insights',

    // All 11 EN Collections
    'https://medalpinsupply.com/collections/custom-enamel-pins',
    'https://medalpinsupply.com/collections/custom-medals',
    'https://medalpinsupply.com/collections/custom-challenge-coins',
    'https://medalpinsupply.com/collections/custom-metal-keychains',
    'https://medalpinsupply.com/collections/trolley-coin-keyrings',
    'https://medalpinsupply.com/collections/police-badges-insignia',
    'https://medalpinsupply.com/collections/executive-cufflinks-tie-bars',
    'https://medalpinsupply.com/collections/custom-golf-accessories',
    'https://medalpinsupply.com/collections/metal-bookmarks-openers-souvenirs',
    'https://medalpinsupply.com/collections/patches-pvc-packaging',
    'https://medalpinsupply.com/collections/custom-metal-fridge-magnets',

    // Wave 3 & 4 Priority SKUs + Flagship Insights + Fixed DA speed pages
    'https://medalpinsupply.com/products/military-3d-brass-challenge-coins',
    'https://medalpinsupply.com/products/custom-triathlon-cycling-medals',
    'https://medalpinsupply.com/products/24k-gold-plated-proof-coins',
    'https://medalpinsupply.com/products/double-sided-enamel-ball-markers',
    'https://medalpinsupply.com/products/western-rodeo-trophy-belt-buckles',
    'https://medalpinsupply.com/da/products/custom-enamel-charm-jewelry',
    'https://medalpinsupply.com/da/products/custom-sublimated-medal-ribbons',
    'https://medalpinsupply.com/da/products/foldable-metal-bag-hangers',
    'https://medalpinsupply.com/insights/custom-military-and-law-enforcement-challenge-coins-sizing-edge-guide',
    'https://medalpinsupply.com/insights/custom-challenge-coins-cost-pricing-tooling-guide',
    'https://medalpinsupply.com/insights/custom-enamel-pins-manufacturer-wholesale-bulk-pricing-guide',
    'https://medalpinsupply.com/insights/custom-marathon-and-5k-10k-finisher-medals-race-director-sourcing-guide',
    'https://medalpinsupply.com/insights/hard-enamel-vs-soft-enamel-pins-wholesale-cost-durability-guide',
    'https://medalpinsupply.com/insights/custom-golf-divot-repair-tools-and-magnetic-hat-clip-ball-markers-guide',
    'https://medalpinsupply.com/insights/custom-3d-western-rodeo-and-motorcycle-club-heavy-zinc-belt-buckles',
    'https://medalpinsupply.com/insights/custom-mold-tooling-fees-explained-how-to-get-zero-mold-fee-wholesale',
    'https://medalpinsupply.com/insights/cpsia-lead-free-en71-reach-nickel-free-electroplating-metal-craft-compliance',
    'https://medalpinsupply.com/insights/china-direct-custom-pins-and-medals-manufacturing-lead-times-ddp-air-shipping',

    // Priority localized hubs & tools (DE, ES, SV, FR, JA)
    'https://medalpinsupply.com/de',
    'https://medalpinsupply.com/es',
    'https://medalpinsupply.com/sv',
    'https://medalpinsupply.com/fr',
    'https://medalpinsupply.com/ja',
    'https://medalpinsupply.com/de/custom-enamel-pin-maker',
    'https://medalpinsupply.com/de/pantone-color-matcher',
    'https://medalpinsupply.com/de/custom-medal-maker',
    'https://medalpinsupply.com/de/custom-coin-generator',
    'https://medalpinsupply.com/de/challenge-coin-size-chart',
    'https://medalpinsupply.com/de/cost-calculator',
    'https://medalpinsupply.com/es/collections/custom-challenge-coins',
    'https://medalpinsupply.com/sv/collections/custom-medals',
    'https://medalpinsupply.com/de/collections/custom-enamel-pins',
    'https://medalpinsupply.com/de/collections/custom-medals',
    'https://medalpinsupply.com/de/collections/custom-challenge-coins',
    'https://medalpinsupply.com/de/contact',
    'https://medalpinsupply.com/es/contact',
    'https://medalpinsupply.com/sv/contact',
    'https://medalpinsupply.com/es/custom-coin-generator',
    'https://medalpinsupply.com/es/challenge-coin-size-chart',
    'https://medalpinsupply.com/sv/custom-medal-maker',

    // Day-2 Wave 1-4 Priority Commercial Catalog, CRO & Upgraded SKUs
    'https://medalpinsupply.com/products',
    'https://medalpinsupply.com/it/products',
    'https://medalpinsupply.com/de/products',
    'https://medalpinsupply.com/fr/products',
    'https://medalpinsupply.com/es/products',
    'https://medalpinsupply.com/sv/products/3d-zinc-alloy-die-cast-pins',
    'https://medalpinsupply.com/products/military-drape-ribbon-medals',
    'https://medalpinsupply.com/products/custom-sublimated-medal-ribbons',
    'https://medalpinsupply.com/products/custom-spinner-race-medals',
    'https://medalpinsupply.com/products/youth-sports-tournament-medals',
    'https://medalpinsupply.com/products/gold-silver-bronze-award-medals',
    'https://medalpinsupply.com/products/3d-zinc-alloy-keychains',
    'https://medalpinsupply.com/products/custom-3d-marathon-finisher-medals',
    'https://medalpinsupply.com/products/die-struck-antique-brass-pins',
    'https://medalpinsupply.com/insights/custom-metal-fridge-magnets-3d-zinc-vs-hard-soft-enamel-epoxy-guide',
    'https://medalpinsupply.com/it',
    'https://medalpinsupply.com/nl',
    'https://medalpinsupply.com/ko',
    'https://medalpinsupply.com/pl',
    'https://medalpinsupply.com/da',
    'https://medalpinsupply.com/no',
    'https://medalpinsupply.com/fr/collections/custom-enamel-pins',
    'https://medalpinsupply.com/fr/collections/custom-medals',
    'https://medalpinsupply.com/fr/collections/custom-challenge-coins',
    'https://medalpinsupply.com/it/collections/custom-enamel-pins',
    'https://medalpinsupply.com/it/collections/custom-medals',
    'https://medalpinsupply.com/it/collections/custom-challenge-coins',
    'https://medalpinsupply.com/es/collections/custom-enamel-pins',
    'https://medalpinsupply.com/es/collections/custom-medals',
    'https://medalpinsupply.com/sv/collections/custom-metal-keychains',
  ];

  // Filter seeds to exact sitemap URLs, skip already-submitted URLs & deduplicate
  const selected = [];
  const seen = new Set(excludedUrls);
  for (const u of prioritySeeds) {
    if (selected.length >= maxBatch) break;
    if (sitemapUrls.has(u) && !seen.has(u)) {
      selected.push(u);
      seen.add(u);
    }
  }

  // Fill remaining slots up to maxBatch with unpushed English products/insights, then top locales
  const fillOrder = ['sitemap-en.xml', 'sitemap-de.xml', 'sitemap-fr.xml', 'sitemap-es.xml', 'sitemap-it.xml', 'sitemap-sv.xml', 'sitemap-no.xml', 'sitemap-da.xml', 'sitemap-ja.xml', 'sitemap-ko.xml'];
  for (const smFile of fillOrder) {
    if (selected.length >= maxBatch) break;
    const smPath = path.join(DIST_DIR, smFile);
    if (!fs.existsSync(smPath)) continue;
    const smXml = fs.readFileSync(smPath, 'utf8');
    const locs = [...smXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    for (const u of locs) {
      if (selected.length >= maxBatch) break;
      if (!seen.has(u) && (u.includes('/products/') || u.includes('/insights/') || u.includes('/collections/'))) {
        selected.push(u);
        seen.add(u);
      }
    }
  }

  // Note: Bing SubmitUrlbatch requires siteUrl + canonical URLs (root can be https://medalpinsupply.com/)
  const urlList = selected.slice(0, maxBatch).map((u) => (u === 'https://medalpinsupply.com' ? 'https://medalpinsupply.com/' : u));
  console.log(`Submitting ${urlList.length} URLs to Bing Webmaster SubmitUrlbatch...`);

  const submitUrl = `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(submitUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ siteUrl: SITE_URL, urlList }),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`SubmitUrlbatch failed (${res.status}): ${text}`);
  }
  console.log('Bing SubmitUrlbatch Response:', res.status, text);

  const afterQuota = await getQuota(apiKey);
  console.log('Bing Quota After:', JSON.stringify(afterQuota));

  const outReport = cli.out;
  fs.writeFileSync(outReport, JSON.stringify({
    timestamp: new Date().toISOString(),
    submittedCount: urlList.length,
    beforeQuota,
    afterQuota,
    response: text,
    urls: urlList,
  }, null, 2));
  console.log(`Saved report to ${outReport}`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
