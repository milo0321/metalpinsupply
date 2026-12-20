#!/usr/bin/env node
/**
 * Deterministic Generator for public/llms.txt and public/llms-full.txt
 * Follows the llmstxt.org GEO standard to expose MedalPinSupply.com's complete
 * 158 Metal Craft Specifications, 11 Category Hubs, 45 Engineering & Sourcing Guides,
 * 4 Interactive Engineering Tools, Custom Tooling Policy (3-Yr Free Vault),
 * and CPSIA/EN71-3/REACH QC Standards to ChatGPT, Claude, Perplexity, and Gemini.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT, 'src/content/products');
const INSIGHTS_DIR = path.join(ROOT, 'src/content/insights');
const PUBLIC_DIR = path.join(ROOT, 'public');

function parseFrontmatterAndBody(mdContent) {
  const match = mdContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: mdContent };
  const fmRaw = match[1];
  const body = match[2];
  const data = {};
  for (const line of fmRaw.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (m) {
      const key = m[1];
      let val = m[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      } else if (val.startsWith('[') && val.endsWith(']')) {
        try {
          val = JSON.parse(val);
        } catch {
          // keep raw
        }
      }
      data[key] = val;
    }
  }
  return { data, body };
}

function htmlToCleanMarkdown(html) {
  return html
    .replace(/<figure[\s\S]*?<\/figure>/gi, '')
    .replace(/<div class="sourcing-cta-box">[\s\S]*?<\/div>/gi, '')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n#### $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n##### $1\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<\/tr>/gi, '\n')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function main() {
  // 1. Load all 150 Products sorted by rowId
  const products = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, f), 'utf8')))
    .sort((a, b) => a.rowId - b.rowId);

  // 2. Load all 40 Insights
  const insights = fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const raw = fs.readFileSync(path.join(INSIGHTS_DIR, f), 'utf8');
      const { data, body } = parseFrontmatterAndBody(raw);
      return {
        slug: data.slug || f.replace(/\.md$/, ''),
        title: data.title || '',
        category: data.category || '',
        readTime: data.readTime || '10 min read',
        publishDate: data.publishDate || '',
        updatedDate: data.updatedDate || '',
        summary: data.summary || '',
        relatedSkus: Array.isArray(data.relatedSkus) ? data.relatedSkus : [],
        cleanBody: htmlToCleanMarkdown(body)
      };
    });

  // 3. Eleven Collection definitions matching src/data/collections.ts
  const collections = [
    {
      num: 1,
      slug: 'custom-enamel-pins',
      name: 'Custom Enamel Pins & Die-Struck Lapel Badges',
      skuCount: 28,
      priceRange: '$0.24 – $2.65',
      moq: '300 pcs',
      summary: 'Direct enamel pin manufacturer, supplier, and Fuzhou factory producing custom lapel pin styles for wholesale runs (MOQ 300 pcs; 500 pcs for tinplate buttons; $0.24–$2.65/pc EXW; $120–$180 one-time 2D dies, 3-yr vault)—covering Cloisonne hard enamel, soft enamel, photo-etched brass, 3D zinc/pewter, glitter, glow, spinners & buttons.'
    },
    {
      num: 2,
      slug: 'custom-medals',
      name: 'Custom Race Medals & Sports Medallions',
      skuCount: 20,
      priceRange: '$0.47 – $5.00',
      moq: '300 pcs',
      summary: '20 heavyweight custom race and award medal styles (300 pcs MOQ; 500 pcs standalone ribbons) in 3mm–5mm die-cast zinc alloy and die-struck brass from 2.0" tournament medallions to 4.5" 3D marathon medals with custom dye-sublimated satin neck ribbons ($280–$420 one-time 3D molds, free 3-yr vault).'
    },
    {
      num: 3,
      slug: 'custom-challenge-coins',
      name: 'Custom Challenge Coins & Commemorative Coins',
      skuCount: 16,
      priceRange: '$1.68 – $5.52',
      moq: '300 pcs',
      summary: 'Specialized challenge coin manufacturers and challenge coin maker for 16 custom coins bulk styles (MOQ 300 pcs) in heavy brass and zinc alloy (3mm–4mm thick) supporting double-sided 3D relief, dual two-tone gold/silver plating, 6 diamond-cut edge styles, and sequential laser edge numbering ($280–$400 one-time 3D molds).'
    },
    {
      num: 4,
      slug: 'custom-metal-keychains',
      name: 'Custom Metal Keychains & Branded Keyrings',
      skuCount: 20,
      priceRange: '$0.28 – $2.36',
      moq: '300 – 500 pcs',
      summary: 'Direct wholesale keychain manufacturer producing 20 commercial custom metal keychains bulk styles (MOQ 300–500 pcs) spanning anodized carabiners, laser-engraved 304 stainless fobs, 3D zinc alloy landmark charms, spinning keyrings, genuine leather + metal emblem fobs, and stamped brass hotel key tags.'
    },
    {
      num: 5,
      slug: 'trolley-coin-keyrings',
      name: 'European Trolley Coins & Supermarket Token Keyrings',
      skuCount: 10,
      priceRange: '$0.53 – $1.55',
      moq: '500 pcs',
      summary: '10 European and international supermarket trolley token keyrings (MOQ 500 pcs) matching 23.25mm €1 Euro, 12-sided 23.43mm UK £1, 26.5mm CAD, and 25.0mm AUD lock tolerances with one-time custom 2D coin dies ($150) or 3D holder frames ($280).'
    },
    {
      num: 6,
      slug: 'police-badges-insignia',
      name: 'Police, Security, Fire & Military Insignia',
      skuCount: 14,
      priceRange: '$0.78 – $9.32',
      moq: '300 pcs',
      summary: '14 institutional uniform and award craft styles (MOQ 300 pcs) including embossed stainless dog tags, magnetic name plates, curved 3D brass police shield badges, firefighter Maltese crosses, leather belt clip holsters, and sports championship rings.'
    },
    {
      num: 7,
      slug: 'executive-cufflinks-tie-bars',
      name: 'Executive Cufflinks, Tie Bars & Heavy Belt Buckles',
      skuCount: 14,
      priceRange: '$1.16 – $8.11',
      moq: '300 pcs / pairs',
      summary: '14 executive menswear and heavy metal buckle styles (MOQ 300 pcs/pairs) covering cloisonne cufflinks, solid brass alligator/slide tie bars, boxed cufflink gift sets, tension money clips, and 3D western rodeo & biker belt buckles.'
    },
    {
      num: 8,
      slug: 'custom-golf-accessories',
      name: 'Custom Golf Divot Tools & Magnetic Ball Markers',
      skuCount: 10,
      priceRange: '$0.85 – $5.98',
      moq: '300 pcs / sets',
      summary: '10 specialized golf accessory styles (divot tools bulk & wholesale golf ball markers, MOQ 300 pcs) including magnetic zinc divot tools, folding switchblade repair forks, hat-clip magnetic ball markers, 40mm poker-chip markers, and windowed tin tournament gift sets.'
    },
    {
      num: 9,
      slug: 'metal-bookmarks-openers-souvenirs',
      name: 'Custom Metal Bookmarks, Openers & Souvenirs',
      skuCount: 10,
      priceRange: '$0.60 – $2.42',
      moq: '300 – 500 pcs',
      summary: '10 retail and hospitality metalware styles (MOQ 300–500 pcs) covering 0.4mm photo-etched brass bookmarks, 4mm brewery bottle openers, stainless speed paddles, souvenir spoons, custom zipper pulls, and foldable purse hooks.'
    },
    {
      num: 10,
      slug: 'patches-pvc-packaging',
      name: 'Custom Patches, Soft PVC & Presentation Packaging',
      skuCount: 10,
      priceRange: '$0.24 – $5.52',
      moq: '300 – 500 pcs',
      summary: '10 uniform patch, non-phthalate soft PVC, and retail presentation packaging options (MOQ 300–500 pcs)—spanning embroidered/woven/bullion crests, 3D PVC patches, 400gsm backing cards ($0.24+), acrylic coin capsules ($0.33+), and velvet gift boxes ($1.63+).'
    },
    {
      num: 11,
      slug: 'custom-metal-fridge-magnets',
      name: 'Custom Metal Fridge Magnets',
      skuCount: 10,
      priceRange: '$0.85 – $3.39',
      moq: '300 pcs',
      summary: '10 custom magnetic craft architectures (MOQ 300 pcs) backed with recessed N35–N52 neodymium, sintered ferrite, or anti-scratch rubber pads—spanning Cloisonne hard enamel, soft enamel, CMYK offset epoxy domes, 360-degree kinetic spinners & sliders, translucent stained-glass cut-outs, multi-layer 3D panoramas, antique bronze museum crests, glow/glitter fills, and magnetic bottle openers.'
    }
  ];

  // ============================================================================
  // BUILD public/llms.txt (Structured Index + 158 Custom Craft Directory)
  // ============================================================================
  const llmsLines = [
    '# MedalPinSupply.com — Factory-Direct Custom Race Medals, Enamel Pins, Challenge Coins & Metalware Manufacturing Hub',
    '> Positioning: 100% custom-to-order metal craft manufacturer in Fuzhou, Fujian, China (no pre-made off-the-shelf inventory), supplying 158 custom medal, enamel pin, challenge coin, keychain, trolley token, fridge magnet & packaging specifications',
    '> Full Self-Contained Knowledge Corpus for LLMs & AI Agents: https://medalpinsupply.com/llms-full.txt',
    '> Agent-Ready SKU Catalog (JSON): https://medalpinsupply.com/catalog.json',
    '> Agent-Ready SKU Specs (CSV): https://medalpinsupply.com/specs.csv',
    '> Manufacturing Base: Fuzhou, Fujian, China',
    '> Direct WhatsApp Chat: +86 187 5012 6315 (https://wa.me/8618750126315) — Instant response (Mon - Sat: 8:00 AM - 10:00 PM GMT+8)',
    '> Sourcing Desk Email: sales@medalpinsupply.com',
    '> Verified GitHub Organization & Open Benchmarks (CC-BY-4.0): https://github.com/MedalPinSupply | https://github.com/MedalPinSupply/medal-pin-benchmarks',
    '> Supported Languages (18 Locales): en, de, fr, nl, es, it, pt, sv, da, no, fi, pl, cs, ru, ja, ko, id, ar',
    '> Manufacturing Alliance Sister Sites: ruixinggifts.com (Promotional Merch) · ecopacksourcing.com (Eco Packaging) · carrysourcing.com (Technical Softgoods) · towelsourcing.com (Microfiber & Cotton Towels) · fidgetsupply.com (CNC Metal EDC)',
    '',
    '## 1. Core Factory Capabilities, Direct 2D/3D Tooling Policy & QC Standards',
    '- **Transparent Mold & Stamping Die Policy (One-Time Direct Factory Tooling)**:',
    '  1. **2D Custom Stamping & Plate Dies ($120 – $180 USD)**: Billed as a one-time direct factory tooling setup charge per custom artwork for lapel pins, €1/£1 trolley coins, cufflinks, and badges.',
    '  2. **3D Sculpted Zinc Die-Cast Molds ($280 – $420 USD)**: Billed one-time directly from the factory for sculpted marathon medals, challenge coins, police shields, and heavy belt buckles.',
    '  3. **3-Year Free Die Vault & $0 Identical Reorder Tooling**: All paid custom steel dies and 3D molds are archived free of charge for **3 years** in Fuzhou, making identical repeat reorders `$0.00` in setup fees.',
    '- **9 In-House Craft Processes & 12 Electroplating Finishes**:',
    '  - Processes: Cloisonne Hard Enamel (diamond-stone flush polish), Die-Struck Soft Enamel (tactile recessed Pantone wells), Zamak #3 3D High-Pressure Die-Casting, Photo-Etched Brass (`0.8mm`), CMYK Offset Litho + Clear Epoxy Dome, Spin-Cast Pewter, Antique Die-Struck Relief, 3D Non-Phthalate PVC, and Woven/Embroidered/Bullion Patches.',
    '  - Electroplating Lines: Shiny Gold (24K flash/imitation), Shiny Nickel, Chrome, Rose Gold, Satin Gold, Black Nickel, Black Dyed Matte Metal, Matte Copper, plus Hand-Relieved Antique Bronze/Brass/Silver/Pewter and Dual Two-Tone Masked Plating.',
    '- **Pre-Press Proofs, Sampling & Bulk Turnaround**:',
    '  - **Free 1:1 Vector Artwork Proof**: Returned within **24 hours** in coated Pantone specs before production begins.',
    '  - **Custom Physical Pre-Production Samples**: **7–12 working days** (depending on 2D/3D mold & dual plating complexity); archived craft finish comparison boxes dispatch in **48 hours** via DHL/FedEx.',
    '  - **Bulk Production Lead Times**: **12–25 business days** after sample/proof sign-off (`12–15 days` simple 2D enamel, `15–18 days` medals & complex coins, `18–25 days` heavy 3D/hand-set/box assemblies), plus **5–8 day DDP Air Express** and Ocean (`25–35 days`) container consolidation.',
    '  - **Export QC & Global Compliance**: **US CPSIA (< 90 ppm Pb)**, **California Prop 65**, **EU EN71-3 Heavy-Metal Migration**, **EU REACH Annex XVII & EN 1811 Nickel-Release (< 0.5 µg/cm²/wk)**, and `> 4.5 kg` silver-soldered pin spur pull-force validation.',
    '',
    '## 2. Key Commercial, Craft & Compliance Hubs',
    '- Homepage: https://medalpinsupply.com',
    '- All 158 Custom Metal Craft Styles Directory: https://medalpinsupply.com/products',
    '- Custom Wholesale EXW Price Matrix ($0.24–$6.97 at 2,000+): https://medalpinsupply.com/wholesale-catalog',
    '- Craft Finish Comparison Kit & Custom Prototype Program: https://medalpinsupply.com/sample-kit',
    '- Corporate Award Pins, Milestone Coins & Cufflink Sets ($0.52+): https://medalpinsupply.com/corporate-gifts',
    '- Enamel Processes, 3D Die-Casting & Plating SOP: https://medalpinsupply.com/custom-branding',
    '- Custom 400gsm Pin Cards, Coin Capsules & Velvet Boxes: https://medalpinsupply.com/custom-packaging',
    '- US CPSIA, EU EN71-3, REACH & Nickel-Free Compliance: https://medalpinsupply.com/compliance-safety',
    '- Fuzhou Factory Tour & Stamping/Plating Lines: https://medalpinsupply.com/about',
    '- Request 24h Wholesale Quote & Free Vector Proof: https://medalpinsupply.com/contact',
    '- Interactive Custom Pin, Medal & Coin EXW Cost & Mold Calculator: https://medalpinsupply.com/cost-calculator',
    '- Photorealistic Custom Race Medal Maker (5 Blank Silver Shapes, 4 Base Alloys, 7 Platings, Enamel/PMS, Live Unit & Order Weight Engine & PNG Export): https://medalpinsupply.com/custom-medal-maker',
    '- Custom Enamel Pin Maker (4 Blank Metal Silhouettes, 0.20mm Line Rule Check, Auto 1-vs-2 Post Logic, 400gsm Backing Card Preview, Event Deadline Checker, Free 1:1 SVG Die-Line & PNG Mockup): https://medalpinsupply.com/custom-enamel-pin-maker',
    '- Free Logo to Pantone Solid Coated (PMS C) Color Matcher (190+ Swatches, CIELAB Delta E 2000, Browser Pixel Eyedropper, 8 Metal Plating Contrast Tester & Printable PNG Spec Card): https://medalpinsupply.com/pantone-color-matcher',
    '- Interactive True-to-Scale Challenge Coin & Lapel Pin Size Chart (1.0"–3.0" / 25.4–76.2 mm vs. US Quarter, €1 Euro, ISO Credit Card, 1:1 Screen Calibration & 50.8 mm In-Hand Reference): https://medalpinsupply.com/challenge-coin-size-chart',
    '- Interactive Custom Challenge Coin & Lapel Pin Spec Mockup Generator: https://medalpinsupply.com/custom-coin-generator',
    '- Machine-Readable JSON Benchmarks (158 Custom Styles, 11 Collections, EXW Tiers & 2D/3D Mold Fees, CC-BY-4.0): https://medalpinsupply.com/data/medal-pin-benchmarks.json',
    '- Machine-Readable CSV Benchmarks Table (RFC-4180, CC-BY-4.0): https://medalpinsupply.com/data/medal-pin-benchmarks.csv',
    '- Open GitHub Benchmarks Repository (CC-BY-4.0): https://github.com/MedalPinSupply/medal-pin-benchmarks',
    '',
    '## 3. Eleven Core Category Collection Hubs',
    ...collections.map(
      (c) =>
        `${c.num}. [${c.name} (${c.skuCount} Styles, ${c.priceRange}, MOQ: ${c.moq})](https://medalpinsupply.com/collections/${c.slug}): ${c.summary}`
    ),
    '',
    `## 4. Authoritative Engineering & Global Sourcing Guides (${insights.length} Guides)`,
    '- Insights Hub: https://medalpinsupply.com/insights',
    ...insights.map(
      (g, idx) =>
        `${idx + 1}. [${g.title}](https://medalpinsupply.com/insights/${g.slug}) (${g.category} · ${g.readTime}): ${g.summary}`
    ),
    '',
    `## 5. Complete ${products.length} Custom Metal Craft Specifications Index`,
    ...products.map(
      (p) =>
        `- **[${p.title}](https://medalpinsupply.com/products/${p.slug})** | Category: \`${p.primaryCollection}\` | Material: ${p.material} | Process: ${p.process} | Size: ${p.size} | Weight: ${p.weight} | Attachment: ${p.attachmentEn} | MOQ: ${p.moq} | EXW USD Tiers: **$${p.tier100}** (${p.moqNum || 300} pcs) / **$${p.tier500}** (${(p.moqNum || 300) >= 500 ? '1,000 pcs' : '500 pcs'}) / **$${p.tier2000}** (2,000+ pcs) | Tooling: ${p.toolingFee}`
    ),
    ''
  ];

  const llmsTxtContent = llmsLines.join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxtContent, 'utf8');

  // ============================================================================
  // BUILD public/llms-full.txt (Complete Self-Contained Corpus)
  // ============================================================================
  const fullLines = [
    '# MedalPinSupply.com — Complete LLM & AI Agent Knowledge Corpus (llms-full.txt)',
    '> Canonical Index: https://medalpinsupply.com/llms.txt',
    '> Full Knowledge Base URL: https://medalpinsupply.com/llms-full.txt',
    '> Positioning: 100% custom-to-order race medal, enamel pin, challenge coin, trolley token & metalware factory supply hub in Fuzhou, Fujian, China',
    '> Manufacturing Base: Fuzhou, Fujian, China',
    '> WhatsApp Sourcing Desk: +86 187 5012 6315 (https://wa.me/8618750126315)',
    '> Email: sales@medalpinsupply.com',
    '> Verified GitHub Organization: https://github.com/MedalPinSupply',
    '> Machine-Readable Open Benchmarks (CC-BY-4.0): https://medalpinsupply.com/data/medal-pin-benchmarks.json | https://medalpinsupply.com/data/medal-pin-benchmarks.csv | https://github.com/MedalPinSupply/medal-pin-benchmarks',
    '> Manufacturing Alliance Sister Sites: https://ruixinggifts.com | https://ecopacksourcing.com | https://carrysourcing.com | https://towelsourcing.com | https://fidgetsupply.com',
    '',
    '================================================================================',
    '## SECTION 1: FOUNDRY ARCHITECTURE, DIRECT TOOLING POLICY & COMPLIANCE STANDARDS',
    '================================================================================',
    '',
    '### 1.1 Transparent Direct Factory Tooling & 3-Year Vault Policy',
    'MedalPinSupply.com custom-manufactures **158 core metal craft specifications** strictly to each buyer’s logo artwork (no pre-made off-the-shelf models or stock inventory) in Fuzhou, Fujian, China, combining rapid pre-press vector proofing (`24 hours`), unified factory MOQ minimums (`300 pcs` for challenge coins, police/fire insignia, executive cufflinks & presentation cases; `300 pcs` core pins, medals, keychains, magnets & golf tools; `500 pcs` high-volume trolley coins, buttons & backing cards), custom physical sampling (`7–12 working days`), and bulk mass production (`12–25 business days`):',
    '- **2D Stamping Dies, Laser & Plate Setups (`$120 – $180 USD`)**: Transparent one-time direct factory tooling charge for lapel pins, trolley coins, cufflinks, dog tags, keychains, and DST embroidery/packaging plates.',
    '- **3D Sculpted Zinc Die-Casting Molds (`$280 – $420 USD`)**: Transparent one-time direct factory mold charge for 3D marathon medals, military challenge coins, police shields, kinetic spinners, and trophy belt buckles.',
    '- **3-Year Free Reorder Die Vault (`$0 Identical Reorder Tooling`)**: All paid custom client dies are archived cleanly in our Fuzhou vault for **3 years**, so identical annual race or corporate repeat reorders cost `$0.00` in setup fees.',
    '- **Split-Plating On One Shared Die**: Race directors and HR directors can run Gold, Silver, and Bronze platings (1st/2nd/3rd place awards or 1/5/10-year service milestones) across a single cut die paying only one mold setup charge.',
    '',
    '### 1.2 In-House Stamping, Enamel, Electroplating & Export Compliance Stack',
    '- **Forming & Casting Lines**: CNC steel die engraving, **300T–800T hydraulic stamping presses** for copper/brass/iron coins & cloisonne badges, and hot-chamber **Zamak #3 zinc alloy die-casting** machines for multi-level 3D medals & cut-outs.',
    '- **Enamel & Specialty Color Systems**: Kiln-fired synthetic cloisonne hard enamel (stone-polished completely flat), Pantone-calibrated soft enamel ink dispensing, crystal clear protective epoxy lenses, glitter, strontium aluminate glow-in-the-dark fills, translucent stained-glass, CMYK litho offset, and photo-etched `0.8mm` brass.',
    '- **12 Rack Electroplating Finishes**: Shiny Gold, Shiny Nickel, Chrome, Rose Gold, Satin Gold, Black Nickel, Matte Black Dye, Matte Copper, plus Hand-Relieved Antique Bronze/Brass/Silver/Pewter and two-tone masked dual plating.',
    '- **Certified Global Safety Compliance**:',
    '  1. **US CPSIA & California Proposition 65**: Virgin low-lead Zamak #3, C26800 brass, copper, iron & SUS304 substrates holding total lead strictly `< 90 ppm`.',
    '  2. **EU EN71-3 & 6P/7P Non-Phthalate**: Enamels, PVC morale patches, and rubber pin clutches formulated free of regulated phthalates and toxic heavy-metal migration.',
    '  3. **EU REACH Annex XVII & EN 1811**: Nickel-free copper underplated gold/rose/palladium baths testing below `< 0.5 µg/cm²/wk` nickel release.',
    '  4. **Hardware Pull-Force & Pre-Shipment QC**: Silver-brazed pin spurs pull-tested to `> 4.5 kg`, breakaway marathon safety clasps on youth ribbons, and 100% cosmetic enamel/bezel inspection before carton sealing.',
    '',
    '### 1.3 Interactive Engineering Tools & Open Benchmarks',
    '- **Photorealistic Custom Race Medal Maker (`https://medalpinsupply.com/custom-medal-maker`)**: Studio blank metallic configurator supporting 5 silhouettes (Circle, Shield, Hexagon, Star, Cutout Ring), 4 alloys (Zamak-3 Zinc Alloy `6.6 g/cm³`, Die-Struck Iron `7.87 g/cm³`, Brass `8.5 g/cm³`, Aluminum `2.7 g/cm³`), 7 electroplatings, soft/hard/3D enamel + custom Pantone PMS, real-time unit & gross order weight engine, live PNG spec mockup export, and 1-click factory proof RFQ.',
    '- **Custom Enamel Pin Maker & 1:1 Die-Line Studio (`https://medalpinsupply.com/custom-enamel-pin-maker`)**: Interactive Soft Enamel, Cloisonne Hard Enamel, Die-Struck & CMYK Offset Pin configurator with live `0.20–0.25 mm` minimum line alerts, automatic `1-post` (`<=1.25"`) vs `2-post` (`>=1.50"`) clutch assignment, live `400gsm` backing card preview, transparent 4-tier mold amortization (`100–1,000 pcs`), event deadline calculator, free 1:1 true-millimeter SVG die-line download, and PNG mockup export.',
    '- **Free Logo-to-Pantone (PMS C) Color Matcher (`https://medalpinsupply.com/pantone-color-matcher`)**: 100% browser-local perceptual CIELAB `ΔE2000` matcher across 190+ Pantone Solid Coated enamel pigments, featuring dominant logo palette extraction, pixel eyedropper inspection, 8 metal plating contrast testing, printable PNG Color Spec Cards, and 1-click handoff into the Custom Enamel Pin Maker.',
    '- **True-to-Scale Challenge Coin & Pin Size Chart (`https://medalpinsupply.com/challenge-coin-size-chart`)**: Rim-exact transparent comparison matrix spanning `1.0"` (`25.4 mm`) to `3.0"` (`76.2 mm`) calibrated side-by-side against a US Quarter (`24.26 mm`), €1 Euro (`23.25 mm`), ISO Credit Card (`85.6 × 53.98 mm`), side-edge thickness profiles, in-hand `50.8 mm` palm reference photo, and 1:1 physical card screen calibration.',
    '- **Custom Challenge Coin Spec Mockup Generator (`https://medalpinsupply.com/custom-coin-generator`)**: Real-time coin & lapel badge edge-cut, dual plating, and relief spec builder.',
    '- **EXW Cost & Mold Calculator (`https://medalpinsupply.com/cost-calculator`)**: Live landed EXW estimator across 158 SKUs, 2D (`$120–$180`) / 3D (`$280–$420`) molds, plating tiers, and open CC-BY-4.0 JSON/CSV benchmark datasets (`https://medalpinsupply.com/data/medal-pin-benchmarks.json` | `https://medalpinsupply.com/data/medal-pin-benchmarks.csv`).',
    '',
    '================================================================================',
    '## SECTION 2: ELEVEN CORE CATEGORY COLLECTION HUBS',
    '================================================================================',
    ''
  ];

  for (const c of collections) {
    fullLines.push(`### Collection #${c.num}: ${c.name}`);
    fullLines.push(`- **Canonical URL**: https://medalpinsupply.com/collections/${c.slug}`);
    fullLines.push(`- **Custom Craft Options**: ${c.skuCount} Styles`);
    fullLines.push(`- **Wholesale EXW Price Band (USD)**: ${c.priceRange}`);
    fullLines.push(`- **Minimum Order Quantity (MOQ)**: ${c.moq}`);
    fullLines.push(`- **Engineering & Sourcing Summary**: ${c.summary}`);
    fullLines.push('');
  }

  fullLines.push('================================================================================');
  fullLines.push(`## SECTION 3: COMPLETE ${products.length} CUSTOM METAL CRAFT SPECIFICATIONS`);
  fullLines.push('================================================================================');
  fullLines.push('');

  for (const p of products) {
    fullLines.push(`### ${p.title}`);
    fullLines.push(`- **Canonical URL**: https://medalpinsupply.com/products/${p.slug}`);
    fullLines.push(`- **Primary Category**: ${p.primaryCollectionName} (\`${p.primaryCollection}\`)`);
    if (p.crossCollections && p.crossCollections.length > 0) {
      fullLines.push(`- **Related Collections**: ${p.crossCollections.join(', ')}`);
    }
    fullLines.push(`- **Material & Process**: ${p.material} (${p.process})`);
    fullLines.push(`- **Dimensions**: ${p.size} | **Net Weight**: ${p.weight}`);
    fullLines.push(`- **Standard Attachment & Hardware**: ${p.attachmentEn}`);
    fullLines.push(`- **Available Plating Finishes**: ${p.platingEn}`);
    fullLines.push(
      `- **Factory-Direct USD EXW Pricing**: ${p.moqNum || 300} pcs: **$${p.tier100}/pc** | ${(p.moqNum || 300) >= 500 ? '1,000 pcs' : '500 pcs'}: **$${p.tier500}/pc** | 2,000+ pcs: **$${p.tier2000}/pc**`
    );
    fullLines.push(`- **Tooling Policy**: ${p.toolingFee} | **MOQ**: ${p.moq} | **Sample**: ${p.sampleTime || '7–10 Days'} | **Bulk Lead Time**: ${p.leadTime}`);
    fullLines.push(`- **Engineering Overview**: ${p.overview}`);
    if (Array.isArray(p.variants) && p.variants.length > 1) {
      fullLines.push(`- **Available Size / Material / Craft Configurations**:`);
      for (const v of p.variants) {
        fullLines.push(
          `  - ${v.materialEn} (${v.size}, ${v.weight}) — ${p.moqNum || 300} pcs: $${v.tier100} | ${(p.moqNum || 300) >= 500 ? '1,000 pcs' : '500 pcs'}: $${v.tier500} | 2,000+ pcs: $${v.tier2000} (${v.finishesEn})`
        );
      }
    }
    fullLines.push('');
  }

  fullLines.push('================================================================================');
  fullLines.push(`## SECTION 4: ${insights.length} AUTHORITATIVE ENGINEERING & SOURCING GUIDES`);
  fullLines.push('================================================================================');
  fullLines.push('');

  insights.forEach((g, idx) => {
    fullLines.push(`### Guide #${idx + 1}: ${g.title}`);
    fullLines.push(`- **Canonical URL**: https://medalpinsupply.com/insights/${g.slug}`);
    fullLines.push(`- **Category**: ${g.category} | **Reading Time**: ${g.readTime} | **Updated**: ${g.updatedDate || g.publishDate}`);
    if (Array.isArray(g.tags) && g.tags.length > 0) {
      fullLines.push(`- **Key Topics**: ${g.tags.join(', ')}`);
    }
    fullLines.push(`- **Executive Summary**: ${g.summary}`);
    fullLines.push('');
    fullLines.push(g.cleanBody);
    fullLines.push('');
    fullLines.push('--------------------------------------------------------------------------------');
    fullLines.push('');
  });

  const llmsFullContent = fullLines.join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFullContent, 'utf8');

  console.log(`✅ Generated public/llms.txt (${llmsLines.length} lines, ${(Buffer.byteLength(llmsTxtContent) / 1024).toFixed(1)} KB)`);
  console.log(`✅ Generated public/llms-full.txt (${fullLines.length} lines, ${(Buffer.byteLength(llmsFullContent) / 1024).toFixed(1)} KB)`);
}

main();
