#!/usr/bin/env node
/**
 * Deterministic Generator for public/catalog.json and public/specs.csv
 * Exposes sanitized, machine-readable MedalPinSupply.com SKU specs, MOQs,
 * USD volume pricing tiers (fixed 6.4 RMB/USD basis), and tooling fees
 * for AI procurement agents and purchasing automation workflows.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT, 'src/content/products');
const CATALOG_JSON = path.join(ROOT, 'public/catalog.json');
const SPECS_CSV = path.join(ROOT, 'public/specs.csv');
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

function stripCjk(val) {
  if (val == null) return '';
  let s = String(val).replace(/<[^>]+>/g, ' ');
  s = s.replace(/\s*\([^)]*[\u3400-\u9fff][^)]*\)/g, '');
  s = s.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g, '');
  return s.replace(/\s{2,}/g, ' ').replace(/^[\s·,/|—-]+|[\s·,/|—-]+$/g, '').trim();
}

function toNum(v) {
  if (v == null || v === '') return null;
  const n = Number.parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : null;
}

function csvCell(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function main() {
  const files = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const items = files.map((f) => {
    const p = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, f), 'utf8'));
    const slug = stripCjk(p.slug || p.id);
    return {
      sku: stripCjk(p.sku || p.id),
      slug,
      title: stripCjk(p.title),
      url: `https://medalpinsupply.com/products/${slug}`,
      collection: stripCjk(p.primaryCollectionName || p.category),
      material: stripCjk(p.material),
      process: stripCjk(p.process),
      size: stripCjk(p.size),
      weight: stripCjk(p.weight),
      attachment: stripCjk(p.attachmentEn),
      plating: stripCjk(p.platingEn),
      moq: stripCjk(p.moq),
      leadTime: stripCjk(p.leadTime),
      sampleTime: stripCjk(p.sampleTime),
      toolingFee: stripCjk(p.toolingFee),
      tier100Usd: toNum(p.tier100),
      tier500Usd: toNum(p.tier500),
      tier2000Usd: toNum(p.tier2000),
      priceRangeUsd: stripCjk(p.priceRange),
      readyMold: Boolean(p.readyMold),
      enamelCraft: Boolean(p.enamelCraft),
      dieCast3d: Boolean(p.dieCast3d),
    };
  });

  const payload = {
    schemaVersion: '1.0',
    brand: 'MedalPinSupply',
    domain: 'https://medalpinsupply.com',
    license: 'CC-BY-4.0',
    currency: 'USD',
    fxRateBasis: '6.4 RMB/USD',
    rfqUrl: 'https://medalpinsupply.com/contact',
    llmsUrl: 'https://medalpinsupply.com/llms.txt',
    totalSkus: items.length,
    updatedAt: new Date().toISOString().slice(0, 10),
    items,
  };

  const jsonStr = JSON.stringify(payload, null, 2) + '\n';
  if (CJK_RE.test(jsonStr)) throw new Error('CJK leak detected in medalpinsupply catalog.json');
  if (/"rmb(Raw)?"\s*:/.test(jsonStr)) throw new Error('RMB field leak detected in medalpinsupply catalog.json');

  const headers = [
    'sku',
    'title',
    'url',
    'collection',
    'material',
    'process',
    'size',
    'weight',
    'attachment',
    'plating',
    'moq',
    'leadTime',
    'sampleTime',
    'toolingFee',
    'tier100Usd',
    'tier500Usd',
    'tier2000Usd',
    'priceRangeUsd',
    'readyMold',
    'enamelCraft',
    'dieCast3d',
  ];
  const csvLines = [headers.join(',')];
  for (const it of items) {
    csvLines.push(
      [
        it.sku,
        it.title,
        it.url,
        it.collection,
        it.material,
        it.process,
        it.size,
        it.weight,
        it.attachment,
        it.plating,
        it.moq,
        it.leadTime,
        it.sampleTime,
        it.toolingFee,
        it.tier100Usd ?? '',
        it.tier500Usd ?? '',
        it.tier2000Usd ?? '',
        it.priceRangeUsd,
        it.readyMold,
        it.enamelCraft,
        it.dieCast3d,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  const csvStr = csvLines.join('\n') + '\n';
  if (CJK_RE.test(csvStr)) throw new Error('CJK leak detected in medalpinsupply specs.csv');

  fs.mkdirSync(path.dirname(CATALOG_JSON), { recursive: true });
  fs.writeFileSync(CATALOG_JSON, jsonStr, 'utf8');
  fs.writeFileSync(SPECS_CSV, csvStr, 'utf8');
  console.log(`Generated public/catalog.json (${items.length} SKUs) and public/specs.csv (${items.length} rows).`);
}

main();
