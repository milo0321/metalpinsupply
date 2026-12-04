import type { SupportedLanguage } from './config';
import { useTranslations } from './utils';

export function getLocalizedPageFaqs(
  pageKey: 'home' | 'catalog' | 'branding' | 'packaging' | 'compliance' | 'about' | 'contact' | 'insights',
  defaultFaqs: { question: string; answer: string }[],
  lang: SupportedLanguage
): { question: string; answer: string }[] {
  if (lang === 'en') return defaultFaqs;
  const t = useTranslations(lang);
  const pcs = t('unit.pcs');
  const pc = t('unit.pc');

  return [
    {
      question: `1. ${t('pdp.declTitle')} — ${t('pdp.noMoldFee')}?`,
      answer: `${t('pdp.declQuote')}`
    },
    {
      question: `2. ${t('geo.metricBlankMoq')} & ${t('card.wholesale500')}?`,
      answer: `${t('geo.metricBlankMoqVal')} (${t('home.hero.kpi4Val')}/${pc}). ${t('catalog.lead')}`
    },
    {
      question: `3. ${t('brand.compTitle')}?`,
      answer: t('brand.geoAnswer')
    },
    {
      question: `4. ${t('pdp.orderSample')} & ${t('geo.metricLogoMoq')}?`,
      answer: `${t('geo.metricLogoMoqVal')}. ${t('pdp.opt4Desc')}. ${t('contact.subtitle')}`
    },
    {
      question: `5. ${t('catalog.materialLabel')} (Zamak #3 · ${t('catalog.matStainless')} · ${t('catalog.matExotic')})?`,
      answer: `${t('catalog.matZinc')} · ${t('catalog.matStainless')} · ${t('catalog.matAluminum')} · ${t('catalog.matExotic')}.`
    },
    {
      question: `6. ${t('comp.heroTitle')}?`,
      answer: `${t('comp.geoAnswer')} (${t('pdp.trust1')} · ${t('pdp.trust2')}).`
    },
    {
      question: `7. ${t('pkg.heroTitle')}?`,
      answer: `${t('pkg.card1Title')} (+$0.24–$0.32/${pc}, MOQ 500 ${pcs}) · ${t('pkg.card2Title')} (+$0.33–$0.44/${pc}, MOQ 500 ${pcs}) · ${t('pkg.card3Title')} (+$1.63–$2.19/${pc}, MOQ 300 ${pcs}).`
    },
    {
      question: `8. ${t('home.section4.title')} & ${t('home.section5.title')}?`,
      answer: `${t('home.section4.sub')} ${t('home.section5.sub')}`
    },
    {
      question: `9. ${t('footer.trust4Title')} (${t('contact.hubLabel')})?`,
      answer: `${t('about.geoAnswer')} (${t('contact.hubVal')} · DDP / EXW).`
    },
    {
      question: `10. ${t('contact.title')}?`,
      answer: `${t('contact.formDesc')} WhatsApp: +86 187 5012 6315 · sales@medalpinsupply.com.`
    }
  ];
}

export function getBrandingTableData(lang: SupportedLanguage) {
  const t = useTranslations(lang);
  const pcs = t('unit.pcs');
  const pc = t('unit.pc');
  if (lang === 'en') {
    return {
      headers: [
        'Manufacturing Specification',
        '1. Cloisonne / Hard Enamel (Jewelry Finish)',
        '2. Die-Struck Soft Enamel (Best Value & Relief)',
        '3. 3D Sculpted Zinc Die-Casting',
        '4. Photo-Etched / CMYK Offset + Epoxy'
      ],
      rows: [
        [
          'Best Application',
          'Executive corporate pins, luxury collector badges, official medallions',
          'Club pins, event pins, retail pin lines, challenge coins with vivid color',
          'Marathon 3D medals, police shields, heavy belt buckles, mascot keychains',
          'Gradients, photographic portraits, intricate ultra-fine heraldry'
        ],
        [
          'Base Alloy Substrate',
          'Die-struck copper or brass',
          'Die-struck iron, brass, or copper',
          'Hot-chamber Zamak #3 zinc alloy',
          '0.8–1.0mm etched brass / aluminum / stainless steel'
        ],
        [
          'Surface Tactile Profile',
          'Flush-ground glass-smooth level surface (stone polished)',
          'Raised metal borders framing recessed Pantone enamel wells',
          'Multi-level contoured 3D sculpture (optional enamel fill)',
          'Flat hairline photo-etched edge or smooth crystal epoxy lens dome'
        ],
        [
          'Minimum Order Quantity (MOQ)',
          '300 pcs (Pins, Medals, Coins & Cufflinks)',
          '300 pcs (Pins, Medals & Coins)',
          '300 pcs (Medals, Pins, Coins & Buckles)',
          '300 pcs (Pins & Bookmarks/Magnets) · 500 pcs (Trolley/Buttons)'
        ],
        [
          'Custom Die / Mold Tooling Fee',
          '$150 – $180 One-Time 2D Die (3-Yr Vault)',
          '$120 – $180 One-Time 2D Die (3-Yr Vault)',
          '$280 – $420 One-Time 3D Mold (3-Yr Vault)',
          '$120 – $150 One-Time Plate / Laser Setup'
        ],
        [
          'Digital Proof & Bulk Lead Time',
          '24h free proof · 7–10d sample · 15–18d bulk',
          '24h free proof · 7–10d sample · 15–18d bulk',
          '24h free proof · 10–12d sample · 18–25d bulk',
          '24h free proof · 7–10d sample · 12–15d bulk'
        ],
        [
          'Key Process Strengths',
          'Flush-ground jewelry finish, 0.15mm border lines',
          'Tactile recessed enamel wells, vivid Pantone fill',
          'Multi-level 3D sculpting, hollow cut-outs, spinners',
          'Microscopic detail, gradients & photographic art'
        ]
      ]
    };
  }
  const ux = getStaticUiExtras(lang);
  return {
    headers: [
      t('pdp.specColParam'),
      `1. ${ux.craftCloisonne}`,
      `2. ${ux.craftSoftEnamel}`,
      `3. ${ux.craft3dZinc}`,
      `4. ${ux.craftEtchedOffset}`
    ],
    rows: [
      [t('col.thMaterial'), `${t('catalog.matStainless')}`, `${t('catalog.matStainless')} / ${t('catalog.matAluminum')}`, `${t('catalog.matZinc')}`, `${t('catalog.matStainless')} / ${t('catalog.matAluminum')}`],
      [t('pdp.blankMoq'), `300 ${pcs}`, `300 ${pcs}`, `300 ${pcs}`, `300–500 ${pcs}`],
      [t('col.thLogo'), `$150–$180 (${ux.vault3yr})`, `$120–$180 (${ux.vault3yr})`, `$280–$420 (${ux.vault3yr})`, `$120–$150`],
      [t('pdp.trialBatch'), `$0.99–$3.74 / ${pc}`, `$0.76–$2.65 / ${pc}`, `$1.25–$6.61 / ${pc}`, `$0.52–$1.50 / ${pc}`],
      [t('col.stat4Label'), `${ux.proof24h} · 15–18 ${ux.daysLabel}`, `${ux.proof24h} · 15–18 ${ux.daysLabel}`, `${ux.proof24h} · 18–25 ${ux.daysLabel}`, `${ux.proof24h} · 12–15 ${ux.daysLabel}`]
    ]
  };
}

export function getPackagingBullets(lang: SupportedLanguage) {
  const t = useTranslations(lang);
  const pc = t('unit.pc');
  const pcs = t('unit.pcs');
  if (lang === 'en') {
    return {
      price1: '+$0.24–$0.32 / pc · MOQ 500',
      bullets1: [
        '✓ Heavy 400gsm Matte or Gloss Paper Card',
        '✓ Double-Sided CMYK Print + Optional Gold Foil',
        '✓ Pin Mounted & Sealed in Euro-Slot OPP Bag'
      ],
      price2: '+$0.33–$0.44 / pc · MOQ 500',
      bullets2: [
        '✓ Optical Virgin Polystyrene (Zero PVC Yellowing)',
        '✓ Precision 38mm–60mm Fit + Black Foam Ring',
        '✓ Scratch-Proof Edge Protection for Coins & Trolley Tokens'
      ],
      price3: '+$1.63–$2.19 / pc · MOQ 300',
      bullets3: [
        '✓ Hinged Velvet Clamshell or Leatherette Case',
        '✓ Metallic Hot-Foil Lid Logo Stamping',
        '✓ Custom Die-Cut Foam Cradle for Coins, Medals & Cufflinks'
      ]
    };
  }
  const ux = getStaticUiExtras(lang);
  return {
    price1: `+$0.24–$0.32 / ${pc} · MOQ 500 ${pcs}`,
    bullets1: [`✓ ${t('pkg.card1Title')}`, `✓ ${t('pdp.trust3')}`, `✓ ${ux.pkgOppSlot}`],
    price2: `+$0.33–$0.44 / ${pc} · MOQ 500 ${pcs}`,
    bullets2: [`✓ ${t('pkg.card2Title')}`, `✓ ${ux.pkgEvaRing}`, `✓ ${t('pdp.trust1')}`],
    price3: `+$1.63–$2.19 / ${pc} · MOQ 300 ${pcs}`,
    bullets3: [`✓ ${t('pkg.card3Title')}`, `✓ ${t('pdp.opt3Desc')}`, `✓ ${t('pdp.trust2')}`]
  };
}

export function getComplianceTableData(lang: SupportedLanguage) {
  const t = useTranslations(lang);
  if (lang === 'en') {
    return {
      headers: ['Compliance Layer', 'Foundry Material & Process Control', 'Verification Standard / Limit', 'Covered Product Lines'],
      rows: [
        [
          '1. Certified Lead-Free Base Ingots',
          'Certified virgin Zamak #3 zinc alloy (<0.005% lead), C26800 brass, copper, low-carbon iron, and 304 stainless steel.',
          'US CPSIA < 90 ppm Total Lead · CA Prop 65 Compliant',
          'All Custom Pins, Medals, Coins & Trolley Tokens'
        ],
        [
          '2. Non-Phthalate Pantone Enamels & Soft PVC',
          'RoHS-verified cloisonne hard enamel pastes, kiln-cured soft enamel pigments, optical epoxy dome resins, and phthalate-free PVC.',
          'EN71-3 Heavy Metal Migration · 6P/7P Phthalate-Free',
          'Enamel Pins, Soft PVC Patches, Keychains & Souvenirs'
        ],
        [
          '3. Nickel-Safe & Anti-Tarnish Electroplating',
          'Automated rack electroplating with optional nickel-free underplate, PVD coatings, and electrophoretic clear lacquer seals.',
          'EU REACH Annex XVII · EN 1811 Nickel Release (< 0.5 µg/cm²/wk)',
          'Cufflinks, Jewelry Pins, Military Insignia & Name Badges'
        ],
        [
          '4. Hardware Attachment Tensile & Breakaway Check',
          'Silver-soldered and ultrasonic-welded pin spurs, military butterfly clutches, M4/M5 screw posts, and breakaway marathon lanyard clasps.',
          'Pull-Force Verification (> 4.5 kg solder joint tensile integrity)',
          'Lapel Pins, Police Badges, Golf Tools & Youth Medals'
        ],
        [
          '5. 100% Cosmetic QC & Export Consolidation',
          'Pre-shipment inspection checking Pantone delta-E tolerances, smooth dome curing, ribbon stitching accuracy, and air/sea export carton labeling.',
          'SGS / Intertek Third-Party Lab Testing Ready · Global DDP',
          '100% of Custom Orders Across All 10 Craft Lines'
        ]
      ]
    };
  }
  const ux = getStaticUiExtras(lang);
  return {
    headers: [t('pdp.specColParam'), t('pdp.specColVal'), t('geo.metricSafety'), t('nav.products')],
    rows: [
      [`1. ${t('pdp.trust1')}`, t('comp.geoAnswer'), 'US CPSIA < 90 ppm Pb · Prop 65', t('nav.allCatalog')],
      [`2. ${t('pdp.trust2')}`, `${t('about.card2Title')}: ${t('about.card2Desc')}`, 'EU REACH · EN71-3 · EN 1811 (< 0.5 µg/cm²/wk)', `${t('col.custom-enamel-pins.short')} · ${t('col.custom-medals.short')}`],
      [`3. ${t('col.thMagnet')}`, `${t('about.card3Title')}: ${t('about.card3Desc')}`, `${ux.compPullForceVal} · ${ux.compLanyardSafe}`, `${t('col.police-badges-insignia.short')} · ${t('col.trolley-coin-keyrings.short')}`],
      [`4. ${t('pkg.heroTitle')}`, `${t('pkg.geoAnswer')}`, `SGS / Intertek · ${ux.compExportReady}`, t('col.patches-pvc-packaging.short')]
    ]
  };
}

export function getAboutTableData(lang: SupportedLanguage) {
  const t = useTranslations(lang);
  if (lang === 'en') {
    return {
      col1: 'Foundry Dimension',
      col2: 'Zhongshan Xiaolan Metal Craft Manufacturing Standard',
      row1Label: 'Custom-To-Order Tooling Policy (150 Craft Specs)',
      row1Val: '100% custom-tooled from buyer artwork · Custom 2D dies cost $120–$180 and 3D medal/coin molds cost $280–$420 one-time · Free 3-year die storage for $0 identical reorders',
      row2Label: 'Equipment & Compliance Stack',
      row2Val: 'CNC steel die carving, 300T–800T stamping presses, hot-chamber Zamak #3 die-casting, kiln enamel curing, 12 plating finishes, CPSIA/EN71-3/REACH'
    };
  }
  return {
    col1: t('pdp.specColParam'),
    col2: t('pdp.specColVal'),
    row1Label: t('about.heroBadge'),
    row1Val: `${t('pdp.declQuote')}`,
    row2Label: `${t('about.card1Title')} & ${t('about.card2Title')}`,
    row2Val: `${t('about.geoAnswer')}`
  };
}

export interface StaticUiExtras {
  craftCloisonne: string;
  craftSoftEnamel: string;
  craft3dZinc: string;
  craftEtchedOffset: string;
  vault3yr: string;
  proof24h: string;
  freeLabel: string;
  daysLabel: string;
  brandKpi1: string;
  brandKpi2: string;
  brandKpi3: string;
  brandKpi4: string;
  brandShowcasePill: string;
  brandShowcaseSpecs: string;
  brandBadge1: string;
  brandBadge2: string;
  brandBadge3: string;
  pkgKpi1Label: string;
  pkgKpi1Val: string;
  pkgKpi2Label: string;
  pkgKpi3Label: string;
  pkgKpi4Label: string;
  pkgShowcasePill: string;
  pkgMeta: [string, string, string];
  pkgOppSlot: string;
  pkgEvaRing: string;
  aboutPill: string;
  aboutQcBadge: string;
  aboutMeta: [string, string, string];
  compPill: string;
  compExportBadge: string;
  compKpi1Label: string;
  compKpi2Label: string;
  compKpi3Label: string;
  compKpi3Val: string;
  compKpi4Label: string;
  compKpi4Val: string;
  compMeta: [string, string, string];
  compPullForceVal: string;
  compLanyardSafe: string;
  compExportReady: string;
}

const STATIC_UI_EXTRAS: Record<SupportedLanguage, StaticUiExtras> = {
  en: {
    craftCloisonne: 'Hard Enamel (Cloisonne)',
    craftSoftEnamel: 'Soft Enamel (Die-Struck)',
    craft3dZinc: '3D Zinc Die-Cast',
    craftEtchedOffset: 'Photo-Etched / CMYK Offset',
    vault3yr: '3-Yr Vault',
    proof24h: '24h Proof',
    freeLabel: 'Free Art',
    daysLabel: 'd',
    brandKpi1: 'Hard & Soft Enamel',
    brandKpi2: '3D Zinc Medals & Coins',
    brandKpi3: '2D Stamping Die',
    brandKpi4: '3D Zinc Mold',
    brandShowcasePill: 'CLOISONNE · SOFT ENAMEL · 3D ZINC',
    brandShowcaseSpecs: '158 Custom Metal Specs',
    brandBadge1: 'Free 24h Vector Proof & Direct Tooling →',
    brandBadge2: 'Corporate Awards & Gifts ($0.52+) →',
    brandBadge3: 'Hard vs. Soft Enamel Engineering Guide →',
    pkgKpi1Label: 'OPP Polybag',
    pkgKpi1Val: '$0.00 Included',
    pkgKpi2Label: '400gsm Backing Card',
    pkgKpi3Label: 'Acrylic Coin Capsule',
    pkgKpi4Label: 'Velvet Award Box',
    pkgShowcasePill: 'BACKING CARD · CAPSULE · VELVET BOX',
    pkgMeta: ['400gsm CMYK + Foil', 'Optical Coin Capsules', 'FNSKU & CPSIA Labels'],
    pkgOppSlot: 'Euro-Slot OPP Bag',
    pkgEvaRing: '38mm–60mm EVA Ring',
    aboutPill: 'DIE CARVING · STAMPING · ENAMEL · PLATING',
    aboutQcBadge: '100% Pre-Shipment QC',
    aboutMeta: ['Zamak #3 Die-Casting', 'Die-Struck Brass & Iron', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NICKEL-FREE',
    compExportBadge: '100% Export Compliant',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nickel',
    compKpi3Label: 'Soft PVC Compound',
    compKpi3Val: '6P/7P Phthalate-Free',
    compKpi4Label: 'Solder Pull-Force',
    compKpi4Val: '> 4.5 kg Tensile',
    compMeta: ['Lead-Free Brass & Zinc', 'Zero-Phthalate Enamel', 'SGS / Intertek Ready'],
    compPullForceVal: 'Pull-Force > 4.5 kg',
    compLanyardSafe: 'Breakaway Lanyard',
    compExportReady: 'Global DDP Export Ready'
  },
  de: {
    craftCloisonne: 'Hartemaille (Cloisonné)',
    craftSoftEnamel: 'Weichemaille (Prägung)',
    craft3dZinc: '3D-Zinkdruckguss',
    craftEtchedOffset: 'Fotoätzung / CMYK-Offset',
    vault3yr: '3-Jahres-Depot',
    proof24h: '24h Entwurf',
    freeLabel: 'Gratis-Entwurf',
    daysLabel: 'T',
    brandKpi1: 'Hart- & Weichemaille',
    brandKpi2: '3D-Medaillen & Münzen',
    brandKpi3: '2D-Prägewerkzeug',
    brandKpi4: '3D-Gussform',
    brandShowcasePill: 'CLOISONNÉ · WEICHEMAILLE · 3D-ZINK',
    brandShowcaseSpecs: '158 Werksspezifikationen',
    brandBadge1: 'Gratis 24h-Vektorentwurf & Werkzeugpreise →',
    brandBadge2: 'Firmenpreise & Geschenke ($0.52+) →',
    brandBadge3: 'Hart- vs. Weichemaille Technik-Leitfaden →',
    pkgKpi1Label: 'OPP-Einzelbeutel',
    pkgKpi1Val: '$0.00 Inklusive',
    pkgKpi2Label: '400g Trägerkarte',
    pkgKpi3Label: 'Acryl-Münzkapsel',
    pkgKpi4Label: 'Samt-Geschenketui',
    pkgShowcasePill: 'TRÄGERKARTE · KAPSEL · SAMTETUI',
    pkgMeta: ['400g CMYK + Folienprägung', 'Klare Münzkapseln', 'FNSKU & CPSIA Etiketten'],
    pkgOppSlot: 'Euro-Loch OPP-Beutel',
    pkgEvaRing: '38–60 mm EVA-Einlage',
    aboutPill: 'GRAVUR · PRÄGUNG · EMAILLE · GALVANIK',
    aboutQcBadge: '100% Endkontrolle',
    aboutMeta: ['Zamak #3 Druckguss', 'Geprägtes Messing & Eisen', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NICKELFREI',
    compExportBadge: '100% Exportkonform',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nickel',
    compKpi3Label: 'Weich-PVC-Material',
    compKpi3Val: '6P/7P Phthalatfrei',
    compKpi4Label: 'Löt-Zugfestigkeit',
    compKpi4Val: '> 4,5 kg Zugkraft',
    compMeta: ['Bleifreies Messing & Zink', 'Phthalatfreie Emaille', 'SGS / Intertek geprüft'],
    compPullForceVal: 'Zugfestigkeit > 4,5 kg',
    compLanyardSafe: 'Sicherheitsverschluss',
    compExportReady: 'Weltweiter DDP-Export'
  },
  fr: {
    craftCloisonne: 'Émail Dur (Cloisonné)',
    craftSoftEnamel: 'Émail Souple (Estampé)',
    craft3dZinc: 'Moulage Zinc 3D',
    craftEtchedOffset: 'Photogravure / Offset CMJN',
    vault3yr: 'Garde 3 ans',
    proof24h: 'BAT 24h',
    freeLabel: 'Gratuit',
    daysLabel: 'j',
    brandKpi1: 'Émail Dur & Souple',
    brandKpi2: 'Médailles & Pièces 3D',
    brandKpi3: 'Matrice 2D',
    brandKpi4: 'Moule Zinc 3D',
    brandShowcasePill: 'CLOISONNÉ · ÉMAIL SOUPLE · ZINC 3D',
    brandShowcaseSpecs: '158 Spécifications Métal',
    brandBadge1: 'BAT Vectoriel 24h Gratuit & Outillage →',
    brandBadge2: 'Récompenses d’Entreprise ($0.52+) →',
    brandBadge3: 'Guide Émail Dur vs Souple →',
    pkgKpi1Label: 'Sachet OPP individuel',
    pkgKpi1Val: '$0.00 Inclus',
    pkgKpi2Label: 'Carton Support 400g',
    pkgKpi3Label: 'Capsule Acrylique',
    pkgKpi4Label: 'Écrin Velours',
    pkgShowcasePill: 'CARTON · CAPSULE · ÉCRIN VELOURS',
    pkgMeta: ['400g CMJN + Dorure', 'Capsules Optiques', 'Étiquettes FNSKU / CPSIA'],
    pkgOppSlot: 'Sachet Euro-Slot OPP',
    pkgEvaRing: 'Mousse EVA 38–60 mm',
    aboutPill: 'GRAVURE · ESTAMPAGE · ÉMAIL · PLACAGE',
    aboutQcBadge: 'Contrôle Qualité 100%',
    aboutMeta: ['Moulage Zamak #3', 'Laiton & Fer Estampé', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH SANS NICKEL',
    compExportBadge: '100% Conforme Export',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nickel',
    compKpi3Label: 'Composé PVC Souple',
    compKpi3Val: 'Sans Phtalates 6P/7P',
    compKpi4Label: 'Traction Soudure',
    compKpi4Val: '> 4,5 kg Résistance',
    compMeta: ['Laiton & Zinc Sans Plomb', 'Émail Sans Phtalates', 'Prêt SGS / Intertek'],
    compPullForceVal: 'Traction > 4,5 kg',
    compLanyardSafe: 'Attache de sécurité',
    compExportReady: 'Prêt Export DDP Mondial'
  },
  nl: {
    craftCloisonne: 'Harde Emaille (Cloisonné)',
    craftSoftEnamel: 'Zachte Emaille (Gestanst)',
    craft3dZinc: '3D Zink Spuitgieten',
    craftEtchedOffset: 'Foto-ets / CMYK Offset',
    vault3yr: '3 Jaar Opslag',
    proof24h: '24u Proef',
    freeLabel: 'Gratis',
    daysLabel: 'd',
    brandKpi1: 'Harde & Zachte Emaille',
    brandKpi2: '3D Medailles & Munten',
    brandKpi3: '2D Stempelmatrijs',
    brandKpi4: '3D Gietmal',
    brandShowcasePill: 'CLOISONNÉ · ZACHT EMAILLE · 3D ZINK',
    brandShowcaseSpecs: '158 Metaal Specificaties',
    brandBadge1: 'Gratis 24u Vectorproef & Matrijsinfo →',
    brandBadge2: 'Relatiegeschenken & Jubilea ($0.52+) →',
    brandBadge3: 'Harde vs. Zachte Emaille Gids →',
    pkgKpi1Label: 'OPP Zakje',
    pkgKpi1Val: '$0.00 Inbegrepen',
    pkgKpi2Label: '400g Achterkaart',
    pkgKpi3Label: 'Acryl Muntcapsule',
    pkgKpi4Label: 'Fluwelen Doosje',
    pkgShowcasePill: 'ACHTERKAART · CAPSULE · FLUWELEN DOOS',
    pkgMeta: ['400g CMYK + Foliedruk', 'Heldere Capsules', 'FNSKU & CPSIA Labels'],
    pkgOppSlot: 'Euro-Slot OPP Zakje',
    pkgEvaRing: '38–60 mm EVA Ring',
    aboutPill: 'GRAVURE · STANSEN · EMAILLE · PLATING',
    aboutQcBadge: '100% Eindcontrole',
    aboutMeta: ['Zamak #3 Spuitgieten', 'Gestanst Messing & IJzer', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NIKKELVRIJ',
    compExportBadge: '100% Export Conform',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikkel',
    compKpi3Label: 'Zacht PVC Materiaal',
    compKpi3Val: '6P/7P Ftalaatvrij',
    compKpi4Label: 'Trekkracht Soldeer',
    compKpi4Val: '> 4,5 kg Treksterkte',
    compMeta: ['Loodvrij Messing & Zink', 'Ftalaatvrije Emaille', 'SGS / Intertek Klaar'],
    compPullForceVal: 'Trekkracht > 4,5 kg',
    compLanyardSafe: 'Veiligheidssluiting',
    compExportReady: 'Wereldwijde DDP Export'
  },
  es: {
    craftCloisonne: 'Esmalte Duro (Cloisonné)',
    craftSoftEnamel: 'Esmalte Blando (Troquelado)',
    craft3dZinc: 'Fundición Zinc 3D',
    craftEtchedOffset: 'Fotograbado / Offset CMYK',
    vault3yr: 'Archivo 3 Años',
    proof24h: 'Boceto 24h',
    freeLabel: 'Gratis',
    daysLabel: 'd',
    brandKpi1: 'Esmalte Duro y Blando',
    brandKpi2: 'Medallas y Monedas 3D',
    brandKpi3: 'Troquel 2D',
    brandKpi4: 'Molde Zinc 3D',
    brandShowcasePill: 'CLOISONNÉ · ESMALTE BLANDO · ZINC 3D',
    brandShowcaseSpecs: '158 Especificaciones Metal',
    brandBadge1: 'Boceto Vectorial 24h Gratis y Moldes →',
    brandBadge2: 'Regalos Corporativos ($0.52+) →',
    brandBadge3: 'Guía Esmalte Duro vs Blando →',
    pkgKpi1Label: 'Bolsa OPP Individual',
    pkgKpi1Val: '$0.00 Incluida',
    pkgKpi2Label: 'Cartón Soporte 400g',
    pkgKpi3Label: 'Cápsula Acrílica',
    pkgKpi4Label: 'Estuche de Terciopelo',
    pkgShowcasePill: 'CARTÓN · CÁPSULA · ESTUCHE TERCIOPELO',
    pkgMeta: ['400g CMYK + Estampado Oro', 'Cápsulas Ópticas', 'Etiquetas FNSKU / CPSIA'],
    pkgOppSlot: 'Bolsa OPP Euro-Slot',
    pkgEvaRing: 'Anillo EVA 38–60 mm',
    aboutPill: 'GRABADO · TROQUEL · ESMALTE · BAÑO',
    aboutQcBadge: 'Control Calidad 100%',
    aboutMeta: ['Fundición Zamak #3', 'Latón y Hierro Troquelado', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH SIN NÍQUEL',
    compExportBadge: '100% Apto Exportación',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Níquel',
    compKpi3Label: 'Compuesto PVC Blando',
    compKpi3Val: 'Sin Ftalatos 6P/7P',
    compKpi4Label: 'Tracción Soldadura',
    compKpi4Val: '> 4.5 kg Tensión',
    compMeta: ['Latón y Zinc Sin Plomo', 'Esmalte Sin Ftalatos', 'Listo SGS / Intertek'],
    compPullForceVal: 'Tensión > 4.5 kg',
    compLanyardSafe: 'Cierre Antirrotura',
    compExportReady: 'Exportación DDP Global'
  },
  it: {
    craftCloisonne: 'Smalto Duro (Cloisonné)',
    craftSoftEnamel: 'Smalto Morbido (Coniato)',
    craft3dZinc: 'Pressofusione Zinco 3D',
    craftEtchedOffset: 'Fotoincisione / Offset CMYK',
    vault3yr: 'Custodia 3 Anni',
    proof24h: 'Bozza 24h',
    freeLabel: 'Gratis',
    daysLabel: 'gg',
    brandKpi1: 'Smalto Duro & Morbido',
    brandKpi2: 'Medaglie & Monete 3D',
    brandKpi3: 'Conio 2D',
    brandKpi4: 'Stampo Zinco 3D',
    brandShowcasePill: 'CLOISONNÉ · SMALTO MORBIDO · ZINCO 3D',
    brandShowcaseSpecs: '158 Specifiche Metallo',
    brandBadge1: 'Bozza Vettoriale 24h Gratis e Stampi →',
    brandBadge2: 'Regali Aziendali ($0.52+) →',
    brandBadge3: 'Guida Smalto Duro vs Morbido →',
    pkgKpi1Label: 'Bustina OPP Singola',
    pkgKpi1Val: '$0.00 Inclusa',
    pkgKpi2Label: 'Cartoncino 400g',
    pkgKpi3Label: 'Capsula Acrilica',
    pkgKpi4Label: 'Cofanetto Velluto',
    pkgShowcasePill: 'CARTONCINO · CAPSULA · VELLUTO',
    pkgMeta: ['400g CMYK + Oro a Caldo', 'Capsule Ottiche', 'Etichette FNSKU / CPSIA'],
    pkgOppSlot: 'Bustina Euro-Slot OPP',
    pkgEvaRing: 'Anello EVA 38–60 mm',
    aboutPill: 'INCISIONE · CONIO · SMALTO · GALVANICA',
    aboutQcBadge: 'Controllo Qualità 100%',
    aboutMeta: ['Pressofusione Zama #3', 'Ottone e Ferro Coniati', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH SENZA NICHEL',
    compExportBadge: '100% Conforme Export',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nichel',
    compKpi3Label: 'Composto PVC Morbido',
    compKpi3Val: 'Senza Ftalati 6P/7P',
    compKpi4Label: 'Tenuta Saldatura',
    compKpi4Val: '> 4,5 kg Trazione',
    compMeta: ['Ottone & Zinco Senza Piombo', 'Smalto Senza Ftalati', 'Pronto SGS / Intertek'],
    compPullForceVal: 'Trazione > 4,5 kg',
    compLanyardSafe: 'Chiusura di Sicurezza',
    compExportReady: 'Export DDP Globale'
  },
  pt: {
    craftCloisonne: 'Esmalte Duro (Cloisonné)',
    craftSoftEnamel: 'Esmalte Macio (Estampado)',
    craft3dZinc: 'Fundição Zinco 3D',
    craftEtchedOffset: 'Fotocorrosão / Offset CMYK',
    vault3yr: 'Guarda 3 Anos',
    proof24h: 'Arte 24h',
    freeLabel: 'Grátis',
    daysLabel: 'd',
    brandKpi1: 'Esmalte Duro e Macio',
    brandKpi2: 'Medalhas e Moedas 3D',
    brandKpi3: 'Matriz 2D',
    brandKpi4: 'Molde Zinco 3D',
    brandShowcasePill: 'CLOISONNÉ · ESMALTE MACIO · ZINCO 3D',
    brandShowcaseSpecs: '158 Especificações Metal',
    brandBadge1: 'Arte Vetorial 24h Grátis e Moldes →',
    brandBadge2: 'Brindes Corporativos ($0.52+) →',
    brandBadge3: 'Guia Esmalte Duro vs Macio →',
    pkgKpi1Label: 'Saco OPP Individual',
    pkgKpi1Val: '$0.00 Incluído',
    pkgKpi2Label: 'Cartela 400g',
    pkgKpi3Label: 'Cápsula Acrílica',
    pkgKpi4Label: 'Estojo Veludo',
    pkgShowcasePill: 'CARTELA · CÁPSULA · ESTOJO VELUDO',
    pkgMeta: ['400g CMYK + Hot Stamp', 'Cápsulas Ópticas', 'Etiquetas FNSKU / CPSIA'],
    pkgOppSlot: 'Saco OPP Euro-Slot',
    pkgEvaRing: 'Anel EVA 38–60 mm',
    aboutPill: 'GRAVAÇÃO · ESTAMPO · ESMALTE · BANHO',
    aboutQcBadge: 'Inspeção 100% Pré-Envio',
    aboutMeta: ['Injeção Zamak #3', 'Latão e Ferro Estampados', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH SEM NÍQUEL',
    compExportBadge: '100% Conforme Exportação',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Níquel',
    compKpi3Label: 'Composto PVC Macio',
    compKpi3Val: 'Sem Ftalatos 6P/7P',
    compKpi4Label: 'Tração da Solda',
    compKpi4Val: '> 4,5 kg Tração',
    compMeta: ['Latão e Zinco Sem Chumbo', 'Esmalte Sem Ftalatos', 'Pronto SGS / Intertek'],
    compPullForceVal: 'Tração > 4,5 kg',
    compLanyardSafe: 'Fecho de Segurança',
    compExportReady: 'Exportação DDP Global'
  },
  sv: {
    craftCloisonne: 'Hård emalj (Cloisonné)',
    craftSoftEnamel: 'Mjuk emalj (Präglad)',
    craft3dZinc: '3D Zinkgjutning',
    craftEtchedOffset: 'Fotoetsning / CMYK-tryck',
    vault3yr: '3-års arkiv',
    proof24h: '24h skiss',
    freeLabel: 'Gratis',
    daysLabel: 'd',
    brandKpi1: 'Hård & Mjuk Emalj',
    brandKpi2: '3D-medaljer & Mynt',
    brandKpi3: '2D-stansverktyg',
    brandKpi4: '3D-gjutform',
    brandShowcasePill: 'CLOISONNÉ · MJUK EMALJ · 3D ZINK',
    brandShowcaseSpecs: '158 Metallmodeller',
    brandBadge1: 'Gratis 24h vektorskiss & verktygspriser →',
    brandBadge2: 'Företagsgåvor & Jubileum ($0.52+) →',
    brandBadge3: 'Guide Hård vs Mjuk Emalj →',
    pkgKpi1Label: 'OPP-påse',
    pkgKpi1Val: '$0.00 Ingår',
    pkgKpi2Label: '400g Baksideskort',
    pkgKpi3Label: 'Akrylkapsel',
    pkgKpi4Label: 'Sammetsetui',
    pkgShowcasePill: 'KORT · KAPSEL · SAMMETSETUI',
    pkgMeta: ['400g CMYK + Foliering', 'Optiska kapslar', 'FNSKU & CPSIA-märkning'],
    pkgOppSlot: 'Euro-Slot OPP-påse',
    pkgEvaRing: '38–60 mm EVA-ring',
    aboutPill: 'GRAVYR · PRÄGLING · EMALJ · PLÄTERING',
    aboutQcBadge: '100% Slutkontroll',
    aboutMeta: ['Zamak #3 Gjutning', 'Präglad Mässing & Järn', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NICKELFRI',
    compExportBadge: '100% Exportgodkänd',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nickel',
    compKpi3Label: 'Mjuk PVC-massa',
    compKpi3Val: '6P/7P Ftalatfri',
    compKpi4Label: 'Lödhållfasthet',
    compKpi4Val: '> 4,5 kg Dragkraft',
    compMeta: ['Blyfri Mässing & Zink', 'Ftalatfri Emalj', 'SGS / Intertek Redo'],
    compPullForceVal: 'Dragkraft > 4,5 kg',
    compLanyardSafe: 'Säkerhetsspänne',
    compExportReady: 'Global DDP-export'
  },
  da: {
    craftCloisonne: 'Hård emalje (Cloisonné)',
    craftSoftEnamel: 'Blød emalje (Præget)',
    craft3dZinc: '3D Zinkstøbning',
    craftEtchedOffset: 'Fotoætsning / CMYK-tryk',
    vault3yr: '3-års arkiv',
    proof24h: '24t udkast',
    freeLabel: 'Gratis',
    daysLabel: 'd',
    brandKpi1: 'Hård & Blød Emalje',
    brandKpi2: '3D-medaljer & Mønter',
    brandKpi3: '2D-stanseværktøj',
    brandKpi4: '3D-støbeform',
    brandShowcasePill: 'CLOISONNÉ · BLØD EMALJE · 3D ZINK',
    brandShowcaseSpecs: '158 Metalspecifikationer',
    brandBadge1: 'Gratis 24t vektorskitse & værktøj →',
    brandBadge2: 'Firmagaver & Jubilæum ($0.52+) →',
    brandBadge3: 'Guide Hård vs Blød Emalje →',
    pkgKpi1Label: 'OPP-pose',
    pkgKpi1Val: '$0.00 Inkluderet',
    pkgKpi2Label: '400g Bagsidekort',
    pkgKpi3Label: 'Akryl Møntkapsel',
    pkgKpi4Label: 'Fløjlsgaveæske',
    pkgShowcasePill: 'KORT · KAPSEL · FLØJLSÆSKE',
    pkgMeta: ['400g CMYK + Folietryk', 'Klare Møntkapsler', 'FNSKU & CPSIA Labels'],
    pkgOppSlot: 'Euro-Slot OPP-pose',
    pkgEvaRing: '38–60 mm EVA-ring',
    aboutPill: 'GRAVERING · PRÆGNING · EMALJE · GALVANIK',
    aboutQcBadge: '100% Kvalitetskontrol',
    aboutMeta: ['Zamak #3 Støbning', 'Præget Messing & Jern', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NIKKELFRI',
    compExportBadge: '100% Eksportgodkendt',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikkel',
    compKpi3Label: 'Blød PVC-masse',
    compKpi3Val: '6P/7P Ftalatfri',
    compKpi4Label: 'Loddestyrke',
    compKpi4Val: '> 4,5 kg Trækkraft',
    compMeta: ['Blyfri Messing & Zink', 'Ftalatfri Emalje', 'SGS / Intertek Klar'],
    compPullForceVal: 'Trækkraft > 4,5 kg',
    compLanyardSafe: 'Sikkerhedsspænde',
    compExportReady: 'Global DDP-eksport'
  },
  no: {
    craftCloisonne: 'Hard emalje (Cloisonné)',
    craftSoftEnamel: 'Myk emalje (Preget)',
    craft3dZinc: '3D Sinkstøping',
    craftEtchedOffset: 'Fotoetsing / CMYK-trykk',
    vault3yr: '3-års arkiv',
    proof24h: '24t skisse',
    freeLabel: 'Gratis',
    daysLabel: 'd',
    brandKpi1: 'Hard & Myk Emalje',
    brandKpi2: '3D-medaljer & Mynter',
    brandKpi3: '2D-stanseverktøy',
    brandKpi4: '3D-støpeform',
    brandShowcasePill: 'CLOISONNÉ · MYK EMALJE · 3D SINK',
    brandShowcaseSpecs: '158 Metallspesifikasjoner',
    brandBadge1: 'Gratis 24t vektorskisse & verktøy →',
    brandBadge2: 'Firmagaver & Jubileum ($0.52+) →',
    brandBadge3: 'Guide Hard vs Myk Emalje →',
    pkgKpi1Label: 'OPP-pose',
    pkgKpi1Val: '$0.00 Inkludert',
    pkgKpi2Label: '400g Bakgrunnskort',
    pkgKpi3Label: 'Akryl Myntkapsel',
    pkgKpi4Label: 'Fløyelseske',
    pkgShowcasePill: 'KORT · KAPSEL · FLØYELSESKE',
    pkgMeta: ['400g CMYK + Folietrykk', 'Klare Myntkapsler', 'FNSKU & CPSIA Etiketter'],
    pkgOppSlot: 'Euro-Slot OPP-pose',
    pkgEvaRing: '38–60 mm EVA-ring',
    aboutPill: 'GRAVERING · PREGING · EMALJE · PLETTERING',
    aboutQcBadge: '100% Kvalitetskontroll',
    aboutMeta: ['Zamak #3 Støping', 'Preget Messing & Jern', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NIKKELFRI',
    compExportBadge: '100% Eksportgodkjent',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikkel',
    compKpi3Label: 'Myk PVC-blanding',
    compKpi3Val: '6P/7P Ftalatfri',
    compKpi4Label: 'Loddestyrke',
    compKpi4Val: '> 4,5 kg Strekkfasthet',
    compMeta: ['Blyfri Messing & Sink', 'Ftalatfri Emalje', 'SGS / Intertek Klar'],
    compPullForceVal: 'Strekkraft > 4,5 kg',
    compLanyardSafe: 'Sikkerhetslås',
    compExportReady: 'Global DDP-eksport'
  },
  fi: {
    craftCloisonne: 'Kova emali (Cloisonné)',
    craftSoftEnamel: 'Pehmeä emali (Prässätty)',
    craft3dZinc: '3D-sinkkipainevalu',
    craftEtchedOffset: 'Valokuvausetsaus / CMYK',
    vault3yr: '3 vuoden säilytys',
    proof24h: '24h vedos',
    freeLabel: 'Ilmainen',
    daysLabel: 'pv',
    brandKpi1: 'Kova & Pehmeä Emali',
    brandKpi2: '3D-mitalit & Kolikot',
    brandKpi3: '2D-meisti',
    brandKpi4: '3D-valumuotti',
    brandShowcasePill: 'CLOISONNÉ · PEHMEÄ EMALI · 3D SINKKI',
    brandShowcaseSpecs: '158 Metallispesifikaatiota',
    brandBadge1: 'Ilmainen 24h vektorivedos & työkaluhinnat →',
    brandBadge2: 'Yrityslahjat & Palkinnot ($0.52+) →',
    brandBadge3: 'Kova vs. Pehmeä Emali Opas →',
    pkgKpi1Label: 'OPP-suojapussi',
    pkgKpi1Val: '$0.00 Sisältyy',
    pkgKpi2Label: '400g Taustakortti',
    pkgKpi3Label: 'Akryylikapseli',
    pkgKpi4Label: 'Samettikotelo',
    pkgShowcasePill: 'KORTTI · KAPSELI · SAMETTIKOTELO',
    pkgMeta: ['400g CMYK + Foliopainatus', 'Kirkkaat Kapselit', 'FNSKU & CPSIA Merkinnät'],
    pkgOppSlot: 'Euro-reikä OPP-pussi',
    pkgEvaRing: '38–60 mm EVA-rengas',
    aboutPill: 'KAIVERRUS · PRÄSSÄYS · EMALI · PINNOITUS',
    aboutQcBadge: '100% Laaduntarkastus',
    aboutMeta: ['Zamak #3 Valu', 'Prässätty Messinki & Rauta', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH NIKKELITÖN',
    compExportBadge: '100% Vientikelpoinen',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikkeli',
    compKpi3Label: 'Pehmeä PVC-seos',
    compKpi3Val: '6P/7P Ftalaatiton',
    compKpi4Label: 'Juotoksen vetolujuus',
    compKpi4Val: '> 4,5 kg Vetolujuus',
    compMeta: ['Lyijytön Messinki & Sinkki', 'Ftalaatiton Emali', 'SGS / Intertek Valmis'],
    compPullForceVal: 'Vetolujuus > 4,5 kg',
    compLanyardSafe: 'Turvalukko',
    compExportReady: 'Maailmanlaajuinen DDP-vienti'
  },
  pl: {
    craftCloisonne: 'Twarda Emalia (Cloisonné)',
    craftSoftEnamel: 'Miękka Emalia (Tłoczona)',
    craft3dZinc: 'Odlew Cynkowy 3D',
    craftEtchedOffset: 'Fototrawienie / Offset CMYK',
    vault3yr: 'Przechowalnia 3 lata',
    proof24h: 'Projekt 24h',
    freeLabel: 'Gratis',
    daysLabel: 'dni',
    brandKpi1: 'Twarda i Miękka Emalia',
    brandKpi2: 'Medale i Monety 3D',
    brandKpi3: 'Matryca 2D',
    brandKpi4: 'Forma Cynk 3D',
    brandShowcasePill: 'CLOISONNÉ · MIĘKKA EMALIA · CYNK 3D',
    brandShowcaseSpecs: '158 Specyfikacji Metalu',
    brandBadge1: 'Darmowy projekt 24h i cennik matryc →',
    brandBadge2: 'Upominki Firmowe ($0.52+) →',
    brandBadge3: 'Poradnik Emalia Twarda vs Miękka →',
    pkgKpi1Label: 'Woreczek OPP',
    pkgKpi1Val: '$0.00 W cenie',
    pkgKpi2Label: 'Kartonik 400g',
    pkgKpi3Label: 'Kapsuła Akrylowa',
    pkgKpi4Label: 'Pudełko Aksamitne',
    pkgShowcasePill: 'KARTONIK · KAPSUŁA · AKSAMIT',
    pkgMeta: ['400g CMYK + Złocenie', 'Przejrzyste Kapsuły', 'Etykiety FNSKU / CPSIA'],
    pkgOppSlot: 'Woreczek Euro-Slot OPP',
    pkgEvaRing: 'Wkładka EVA 38–60 mm',
    aboutPill: 'GRAWER · TŁOCZENIE · EMALIA · GALWANIZACJA',
    aboutQcBadge: '100% Kontroli Jakości',
    aboutMeta: ['Odlewnia Zamak #3', 'Tłoczony Mosiądz i Żelazo', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH BEZ NIKLU',
    compExportBadge: '100% Zgodność Eksportowa',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikiel',
    compKpi3Label: 'Miękkie PVC',
    compKpi3Val: 'Bez Ftalatów 6P/7P',
    compKpi4Label: 'Wytrzymałość Lutu',
    compKpi4Val: '> 4,5 kg Siły',
    compMeta: ['Mosiądz i Cynk Bezołowiowy', 'Emalia Bez Ftalatów', 'Testy SGS / Intertek'],
    compPullForceVal: 'Rozciąganie > 4,5 kg',
    compLanyardSafe: 'Zapięcie Bezpieczne',
    compExportReady: 'Globalny Eksport DDP'
  },
  cs: {
    craftCloisonne: 'Tvrdý smalt (Cloisonné)',
    craftSoftEnamel: 'Měkký smalt (Ražený)',
    craft3dZinc: '3D Zinko-slitinový odlitek',
    craftEtchedOffset: 'Fotoleptání / CMYK Offset',
    vault3yr: 'Úschova 3 roky',
    proof24h: 'Náhled 24h',
    freeLabel: 'Zdarma',
    daysLabel: 'dní',
    brandKpi1: 'Tvrdý a Měkký Smalt',
    brandKpi2: '3D Medaile a Mince',
    brandKpi3: '2D Raznice',
    brandKpi4: '3D Forma Zinek',
    brandShowcasePill: 'CLOISONNÉ · MĚKKÝ SMALT · 3D ZINEK',
    brandShowcaseSpecs: '158 Kovových Specifikací',
    brandBadge1: 'Vektorový náhled 24h zdarma a formy →',
    brandBadge2: 'Firemní dárky a ocenění ($0.52+) →',
    brandBadge3: 'Průvodce Tvrdý vs. Měkký smalt →',
    pkgKpi1Label: 'OPP Sáček',
    pkgKpi1Val: '$0.00 V ceně',
    pkgKpi2Label: '400g Podkladová Karta',
    pkgKpi3Label: 'Akrylová Kapsle',
    pkgKpi4Label: 'Sametová Krabička',
    pkgShowcasePill: 'KARTA · KAPSLE · SAMETOVÁ ETUJE',
    pkgMeta: ['400g CMYK + Ražba Fólií', 'Čiré Kapsle na Mince', 'Štítky FNSKU / CPSIA'],
    pkgOppSlot: 'Euro-Slot OPP Sáček',
    pkgEvaRing: 'EVA Vložka 38–60 mm',
    aboutPill: 'RYTÍ · RAŽBA · SMALT · GALVANIZACE',
    aboutQcBadge: '100% Výstupní Kontrola',
    aboutMeta: ['Tlakové Lití Zamak #3', 'Ražená Mosaz a Železo', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH BEZ NIKLU',
    compExportBadge: '100% Exportní Shoda',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikl',
    compKpi3Label: 'Měkčené PVC',
    compKpi3Val: 'Bez Ftalátů 6P/7P',
    compKpi4Label: 'Pevnost Pájeného Spoje',
    compKpi4Val: '> 4,5 kg Tahu',
    compMeta: ['Bezolovnatá Mosaz a Zinek', 'Smalt Bez Ftalátů', 'Připraveno SGS / Intertek'],
    compPullForceVal: 'Tah > 4,5 kg',
    compLanyardSafe: 'Bezpečnostní Pojistka',
    compExportReady: 'Globální Export DDP'
  },
  ru: {
    craftCloisonne: 'Твёрдая эмаль (Клуазоне)',
    craftSoftEnamel: 'Мягкая эмаль (Штамповка)',
    craft3dZinc: '3D-литьё из цинка',
    craftEtchedOffset: 'Фототравление / Офсет CMYK',
    vault3yr: 'Хранение 3 года',
    proof24h: 'Макет за 24ч',
    freeLabel: 'Бесплатно',
    daysLabel: 'дн.',
    brandKpi1: 'Твёрдая и мягкая эмаль',
    brandKpi2: '3D медали и монеты',
    brandKpi3: '2D штамп-матрица',
    brandKpi4: '3D литейная форма',
    brandShowcasePill: 'КЛУАЗОНЕ · МЯГКАЯ ЭМАЛЬ · ЦИНК 3D',
    brandShowcaseSpecs: '158 Заводских опций',
    brandBadge1: 'Бесплатный макет 24ч и цены форм →',
    brandBadge2: 'Корпоративные награды ($0.52+) →',
    brandBadge3: 'Гид: Твёрдая vs Мягкая эмаль →',
    pkgKpi1Label: 'Индивидуальный OPP-пакет',
    pkgKpi1Val: '$0.00 Включено',
    pkgKpi2Label: 'Подложка 400г',
    pkgKpi3Label: 'Акриловая капсула',
    pkgKpi4Label: 'Бархатный футляр',
    pkgShowcasePill: 'ПОДЛОЖКА · КАПСУЛА · БАРХАТ',
    pkgMeta: ['400г CMYK + Тиснение фольгой', 'Оптические капсулы', 'Стикеры FNSKU / CPSIA'],
    pkgOppSlot: 'Пакет OPP с европодвесом',
    pkgEvaRing: 'Кольцо EVA 38–60 мм',
    aboutPill: 'ГРАВИРОВКА · ШТАМПОВКА · ЭМАЛЬ · ГАЛЬВАНИКА',
    aboutQcBadge: '100% Контроль перед отгрузкой',
    aboutMeta: ['Литьё ЦАМ-3 (Zamak #3)', 'Штампованная латунь и сталь', 'Чжуншань, Сяолань'],
    compPill: 'CPSIA · EN71-3 · REACH БЕЗ НИКЕЛЯ',
    compExportBadge: '100% Соответствие экспорту',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Никель',
    compKpi3Label: 'Мягкий ПВХ',
    compKpi3Val: 'Без фталатов 6P/7P',
    compKpi4Label: 'Прочность пайки',
    compKpi4Val: '> 4,5 кг на разрыв',
    compMeta: ['Бессвинцовая латунь и цинк', 'Эмаль без фталатов', 'Готово к SGS / Intertek'],
    compPullForceVal: 'Нагрузка > 4,5 кг',
    compLanyardSafe: 'Безопасный замок',
    compExportReady: 'Мировой экспорт DDP'
  },
  ja: {
    craftCloisonne: '本七宝（ハードエナメル）',
    craftSoftEnamel: 'ソフトエナメル（凸凹仕上げ）',
    craft3dZinc: '3D亜鉛ダイカスト',
    craftEtchedOffset: 'エッチング／オフセット印刷',
    vault3yr: '3年間保管無料',
    proof24h: '24時間無料校正',
    freeLabel: '無料データ作成',
    daysLabel: '日',
    brandKpi1: '本七宝・ソフトエナメル',
    brandKpi2: '3Dメダル＆記念コイン',
    brandKpi3: '2Dプレス金型費',
    brandKpi4: '3D鋳造金型費',
    brandShowcasePill: '本七宝 · ソフトエナメル · 3D亜鉛',
    brandShowcaseSpecs: '全158種 工場仕様対応',
    brandBadge1: '24時間無料デザイン校正＆金型見積り →',
    brandBadge2: '法人表彰・周年記念ギフト ($0.52+) →',
    brandBadge3: 'ハード vs ソフトエナメル技術比較 →',
    pkgKpi1Label: '個別OPP袋包装',
    pkgKpi1Val: '$0.00 標準無料',
    pkgKpi2Label: '400g フルカラー台紙',
    pkgKpi3Label: '透明コインカプセル',
    pkgKpi4Label: 'ベルベット記念ケース',
    pkgShowcasePill: '台紙 · カプセル · ベルベット化粧箱',
    pkgMeta: ['400g両面CMYK＋箔押し', '高透明アクリル保護', 'FNSKU・CPSIAラベル対応'],
    pkgOppSlot: 'ヘッダー穴付OPP袋',
    pkgEvaRing: '38–60mm EVAクッションリング',
    aboutPill: '金型彫刻 · プレス · 彩色 · メッキライン',
    aboutQcBadge: '全数出荷前検品実施',
    aboutMeta: ['Zamak #3 高圧ダイカスト', '純真鍮・鉄プレス成型', '広東省中山市小欖工場'],
    compPill: 'CPSIA · EN71-3 · REACH ニッケルフリー',
    compExportBadge: '世界輸出安全基準 100%適合',
    compKpi1Label: '米国 CPSIA / Prop 65',
    compKpi2Label: '欧州 EN 1811 ニッケル',
    compKpi3Label: 'ソフトPVCラバー',
    compKpi3Val: '6P/7P フタル酸フリー',
    compKpi4Label: 'ピン針溶接引張強度',
    compKpi4Val: '> 4.5 kg 高耐久',
    compMeta: ['無鉛真鍮＆亜鉛合金', 'フタル酸ゼロ塗料', 'SGS / Intertek 検査対応'],
    compPullForceVal: '引張強度 > 4.5 kg',
    compLanyardSafe: '安全分離バックル対応',
    compExportReady: 'グローバルDDP輸送対応'
  },
  ko: {
    craftCloisonne: '하드 에나멜 (칠보 평면)',
    craftSoftEnamel: '소프트 에나멜 (음각 요철)',
    craft3dZinc: '3D 아연합금 다이캐스팅',
    craftEtchedOffset: '부식 에칭 / CMYK 옵셋 인쇄',
    vault3yr: '금형 3년 무료 보관',
    proof24h: '24시간 무료 시안',
    freeLabel: '시안 무료',
    daysLabel: '일',
    brandKpi1: '하드 & 소프트 에나멜',
    brandKpi2: '3D 메달 & 챌린지 코인',
    brandKpi3: '2D 프레스 금형',
    brandKpi4: '3D 다이캐스팅 금형',
    brandShowcasePill: '칠보 · 소프트 에나멜 · 3D 아연합금',
    brandShowcaseSpecs: '전 158종 공장 직영 사양',
    brandBadge1: '24시간 무료 벡터 시안 및 금형 단가 →',
    brandBadge2: '기업 표창 및 기념 선물 ($0.52+) →',
    brandBadge3: '하드 vs 소프트 에나멜 공법 가이드 →',
    pkgKpi1Label: '개별 OPP 폴리백',
    pkgKpi1Val: '$0.00 기본 포함',
    pkgKpi2Label: '400g 인쇄 배경지 카드',
    pkgKpi3Label: '투명 아크릴 캡슐',
    pkgKpi4Label: '벨벳 표창 케이스',
    pkgShowcasePill: '인쇄 배경지 · 캡슐 · 벨벳 박스',
    pkgMeta: ['400g CMYK + 금박 인쇄', '광학 투명 코인 캡슐', 'FNSKU & CPSIA 라벨 지원'],
    pkgOppSlot: '유로 슬롯 걸이형 OPP 봉투',
    pkgEvaRing: '38–60mm EVA 완충 링',
    aboutPill: 'CNC 금형 조각 · 프레스 · 에나멜 · 도금',
    aboutQcBadge: '출고 전 100% 전수 검사',
    aboutMeta: ['Zamak #3 정밀 다이캐스팅', '프레스 황동 및 철제 가공', '중국 중산시 샤오란 직영'],
    compPill: 'CPSIA · EN71-3 · REACH 무니켈',
    compExportBadge: '글로벌 수출 규격 100% 충족',
    compKpi1Label: '미국 CPSIA / Prop 65',
    compKpi2Label: '유럽 EN 1811 니켈',
    compKpi3Label: '연질 PVC 소재',
    compKpi3Val: '6P/7P 프탈레이트 프리',
    compKpi4Label: '뒷핀 용접 인장 강도',
    compKpi4Val: '> 4.5 kg 고강도',
    compMeta: ['무납 황동 & 아연 합금', '무프탈레이트 안료', 'SGS / Intertek 시험 대응'],
    compPullForceVal: '용접 인장력 > 4.5 kg',
    compLanyardSafe: '안전 분리 랜야드',
    compExportReady: '전 세계 DDP 직배송 대응'
  },
  id: {
    craftCloisonne: 'Enamel Keras (Cloisonné)',
    craftSoftEnamel: 'Enamel Lunak (Stempel)',
    craft3dZinc: 'Cor Logam Seng 3D',
    craftEtchedOffset: 'Etsa Foto / Cetak Offset CMYK',
    vault3yr: 'Simpan 3 Tahun',
    proof24h: 'Desain 24 Jam',
    freeLabel: 'Gratis',
    daysLabel: 'hr',
    brandKpi1: 'Enamel Keras & Lunak',
    brandKpi2: 'Medali & Koin 3D',
    brandKpi3: 'Cetakan Stempel 2D',
    brandKpi4: 'Cetakan Cor Seng 3D',
    brandShowcasePill: 'CLOISONNÉ · ENAMEL LUNAK · SENG 3D',
    brandShowcaseSpecs: '158 Spesifikasi Logam Pabrik',
    brandBadge1: 'Desain Vektor 24 Jam Gratis & Cetakan →',
    brandBadge2: 'Suvenir & Penghargaan Korporat ($0.52+) →',
    brandBadge3: 'Panduan Enamel Keras vs Lunak →',
    pkgKpi1Label: 'Kemasan OPP Satuan',
    pkgKpi1Val: '$0.00 Termasuk',
    pkgKpi2Label: 'Kartu Pendukung 400g',
    pkgKpi3Label: 'Kapsul Koin Akrilik',
    pkgKpi4Label: 'Kotak Beludru Penghargaan',
    pkgShowcasePill: 'KARTU · KAPSUL · KOTAK BELUDRU',
    pkgMeta: ['400g CMYK + Hot Foil', 'Kapsul Koin Bening', 'Label FNSKU & CPSIA'],
    pkgOppSlot: 'Kantong OPP Euro-Slot',
    pkgEvaRing: 'Cincin Busa EVA 38–60 mm',
    aboutPill: 'UKIR CETAKAN · STEMPEL · ENAMEL · PLATING',
    aboutQcBadge: '100% Inspeksi Pra-Kirim',
    aboutMeta: ['Die-Casting Zamak #3', 'Kuningan & Besi Stempel', 'Zhongshan Xiaolan'],
    compPill: 'CPSIA · EN71-3 · REACH BEBAS NIKEL',
    compExportBadge: '100% Memenuhi Standar Ekspor',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 Nikel',
    compKpi3Label: 'Material PVC Lunak',
    compKpi3Val: 'Bebas Ftalat 6P/7P',
    compKpi4Label: 'Daya Tarik Las',
    compKpi4Val: '> 4,5 kg Ketahanan',
    compMeta: ['Kuningan & Seng Bebas Timbal', 'Enamel Tanpa Ftalat', 'Siap Uji SGS / Intertek'],
    compPullForceVal: 'Daya Tarik > 4,5 kg',
    compLanyardSafe: 'Gesper Pengaman Lepas',
    compExportReady: 'Siap Ekspor DDP Global'
  },
  ar: {
    craftCloisonne: 'مينا صلبة (كلوازونيه)',
    craftSoftEnamel: 'مينا لينة (مختومة)',
    craft3dZinc: 'سبك زنك ثلاثي الأبعاد 3D',
    craftEtchedOffset: 'حفر ضوئي / طباعة أوفست',
    vault3yr: 'حفظ 3 سنوات مجاناً',
    proof24h: 'معاينة 24 ساعة',
    freeLabel: 'مجاناً',
    daysLabel: 'يوم',
    brandKpi1: 'مينا صلبة ولينة',
    brandKpi2: 'ميداليات وعملات 3D',
    brandKpi3: 'قالب ختم 2D',
    brandKpi4: 'قالب زنك 3D',
    brandShowcasePill: 'كلوازونيه · مينا لينة · زنك 3D',
    brandShowcaseSpecs: '158 مواصفة تصنيع معدنية',
    brandBadge1: 'تصميم فيكتور مجاني 24 ساعة وتسعير القوالب ←',
    brandBadge2: 'دبابيس وهدايا الشركات ($0.52+) ←',
    brandBadge3: 'دليل المينا الصلبة مقابل اللينة ←',
    pkgKpi1Label: 'غلاف OPP فردي',
    pkgKpi1Val: '$0.00 مشمول',
    pkgKpi2Label: 'بطاقة عرض 400 جم',
    pkgKpi3Label: 'كبسولة عملات أكريليك',
    pkgKpi4Label: 'علبة تكريم مخملية',
    pkgShowcasePill: 'بطاقة عرض · كبسولة · علبة مخمل',
    pkgMeta: ['طباعة 400 جم + ورق ذهبي', 'كبسولات شفافة بصرية', 'ملصقات FNSKU و CPSIA'],
    pkgOppSlot: 'كيس OPP بتعليق أوروبي',
    pkgEvaRing: 'حلقة حماية EVA 38–60 مم',
    aboutPill: 'حفر القوالب · الكبس · المينا · الطلاء',
    aboutQcBadge: 'فحص جودة 100% قبل الشحن',
    aboutMeta: ['سبك زاماك #3 عالي الضغط', 'نحاس وحديد مختوم', 'مصنع تشونغشان شياولان'],
    compPill: 'CPSIA · EN71-3 · REACH خالٍ من النيكل',
    compExportBadge: 'مطابق 100% لمعايير التصدير',
    compKpi1Label: 'US CPSIA / Prop 65',
    compKpi2Label: 'EU EN 1811 نيكل',
    compKpi3Label: 'مركب PVC اللين',
    compKpi3Val: 'خالٍ من الفثالات 6P/7P',
    compKpi4Label: 'قوة شد اللحام',
    compKpi4Val: 'متانة > 4.5 كجم',
    compMeta: ['نحاس وزنك خالٍ من الرصاص', 'مينا خالية من الفثالات', 'جاهز لاختبارات SGS / Intertek'],
    compPullForceVal: 'شد اللحام > 4.5 كجم',
    compLanyardSafe: 'شريط عنق بفك آمن',
    compExportReady: 'تصدير DDP عالمي'
  }
};

export function getStaticUiExtras(lang: SupportedLanguage): StaticUiExtras {
  return STATIC_UI_EXTRAS[lang] || STATIC_UI_EXTRAS.en;
}
