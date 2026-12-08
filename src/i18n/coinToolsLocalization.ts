import type { SupportedLanguage } from './config';

export interface CoinToolFaq {
  question: string;
  answer: string;
}

export interface SizeChartCopy {
  metaTitle: string;
  metaDesc: string;
  breadcrumb: string;
  heroTitle: string;
  badge1: string;
  badge2: string;
  appName: string;
  appDesc: string;
  geoTitle: string;
  geoAnswer: string;
  toolBadge: string;
  toolTitle: string;
  toolSub: string;
  ctaTry: string;
  ctaGenerator: string;
  ctaQuote: string;
  tableTitle: string;
  faqTitle: string;
  copySpecBtn: string;
  copiedSpecBtn: string;
  faqs: CoinToolFaq[];
}

export interface CoinGenCopy {
  metaTitle: string;
  metaDesc: string;
  breadcrumb: string;
  heroTitle: string;
  badge1: string;
  badge2: string;
  appName: string;
  appDesc: string;
  geoTitle: string;
  geoAnswer: string;
  toolBadge: string;
  toolTitle: string;
  toolSub: string;
  ctaTry: string;
  ctaSizeChart: string;
  ctaQuote: string;
  downloadSvgBtn: string;
  copySpecBtn: string;
  copiedSpecBtn: string;
  faqTitle: string;
  faqs: CoinToolFaq[];
}

interface ToolLocaleEntry {
  sizeChartTitle: string;
  sizeChartDesc: string;
  sizeChartCrumb: string;
  sizeChartHero: string;
  genTitle: string;
  genDesc: string;
  genCrumb: string;
  genHero: string;
}

const LOCALE_META: Record<SupportedLanguage, ToolLocaleEntry> = {
  en: {
    sizeChartTitle: 'Challenge Coin Size Chart (38-76mm / 1.5-3 in) | MedalPin',
    sizeChartDesc: 'Interactive challenge coin & enamel pin size chart: 1:1 visual scale (38mm-76mm), thickness/weight matrix, 3D relief tolerances & free artwork specs.',
    sizeChartCrumb: 'Challenge Coin Size Chart',
    sizeChartHero: 'Interactive Challenge Coin & Lapel Pin Size Chart (mm / in)',
    genTitle: 'Custom Challenge Coin Generator + Spec Preview | MedalPin',
    genDesc: 'Free custom challenge coin & enamel pin mockup generator: preview diameter, plating, edge cut & enamel fill live, export SVG spec or request quote.',
    genCrumb: 'Custom Coin Generator',
    genHero: 'Custom Challenge Coin & Pin Spec Mockup Generator'
  },
  de: {
    sizeChartTitle: 'Challenge Coin Größentabelle (38-76 mm) | MedalPinSupply',
    sizeChartDesc: 'Interaktive Größentabelle für Challenge Coins und Emaille-Pins: 1:1 Maßstab, Stärke, Gewicht in Gramm, 3D-Prägetoleranzen und Stanzform-Specs.',
    sizeChartCrumb: 'Münzen-Größentabelle',
    sizeChartHero: 'Challenge Coin & Pin Größentabelle (1:1 Vergleich)',
    genTitle: 'Custom Challenge Coin Konfigurator | MedalPinSupply DE',
    genDesc: 'Kostenloser Challenge Coin & Pin Mockup-Generator: Durchmesser, Galvanik, Randriffelung und Emaille live testen, SVG exportieren & Werkspreis anfragen.',
    genCrumb: 'Challenge Coin Konfigurator',
    genHero: 'Challenge Coin & Emaille-Pin Konfigurator (Live SVG)'
  },
  fr: {
    sizeChartTitle: 'Guide Tailles Challenge Coin (38-76 mm) | MedalPinSupply',
    sizeChartDesc: 'Comparateur visuel 1:1 pour challenge coins et pins émaillés : diamètres en mm/pouces, épaisseur, poids et tolérances gravure 2D/3D usine.',
    sizeChartCrumb: 'Guide des Tailles Coin',
    sizeChartHero: 'Tableau des Tailles Challenge Coin & Pins (mm / po)',
    genTitle: 'Générateur Challenge Coin Sur Mesure | MedalPinSupply FR',
    genDesc: 'Générateur gratuit de maquette challenge coin et pin : testez diamètre, placage, tranche diamant et émail en direct, exportez le SVG et demandez un devis.',
    genCrumb: 'Générateur Coin Sur Mesure',
    genHero: 'Générateur Visuel de Challenge Coin & Pin (SVG Direct)'
  },
  nl: {
    sizeChartTitle: 'Challenge Coin Maattabel (38-76 mm) | MedalPinSupply NL',
    sizeChartDesc: 'Interactieve challenge coin & emaille pin maattabel: 1:1 schaalvergelijking (38-76 mm), dikte, gewicht en 3D-reliëf specificaties rechtstreeks van fabriek.',
    sizeChartCrumb: 'Coin Maattabel (mm)',
    sizeChartHero: 'Challenge Coin & Emaille Pin Maattabel (1:1 Schaal)',
    genTitle: 'Custom Challenge Coin Ontwerper (SVG) | MedalPinSupply NL',
    genDesc: 'Gratis challenge coin & pin mockup-ontwerper: bekijk diameter, plating, randafwerking en emaillekleur live, download SVG-spec of vraag direct offerte.',
    genCrumb: 'Challenge Coin Ontwerper',
    genHero: 'Live Challenge Coin & Pin Spec-Generator'
  },
  es: {
    sizeChartTitle: 'Tabla de Tamaños Challenge Coin (mm/in) | MedalPinSupply',
    sizeChartDesc: 'Guía visual 1:1 de tamaños para monedas conmemorativas y pines esmaltados: diámetros de 38 a 76 mm, espesor, peso y tolerancias de relieve 3D.',
    sizeChartCrumb: 'Tabla de Tamaños Coin',
    sizeChartHero: 'Tabla Interactiva de Tamaños Challenge Coin y Pines',
    genTitle: 'Generador Challenge Coin Personalizado | MedalPinSupply ES',
    genDesc: 'Generador gratuito de bocetos para monedas y pines: previsualiza diámetro, baño metálico, canto y esmalte en vivo, descarga SVG o solicita cotización.',
    genCrumb: 'Generador de Monedas 3D',
    genHero: 'Generador Visual de Monedas Challenge Coin y Pines'
  },
  it: {
    sizeChartTitle: 'Tabella Dimensioni Challenge Coin (mm) | MedalPinSupply IT',
    sizeChartDesc: 'Tabella interattiva dimensioni monete militari e spille smaltate: scala 1:1 da 38 a 76 mm, spessore, peso e specifiche tecniche per conio 2D e 3D.',
    sizeChartCrumb: 'Tabella Misure Coin',
    sizeChartHero: 'Tabella Dimensioni Challenge Coin e Spille (Scala 1:1)',
    genTitle: 'Configuratore Challenge Coin Online SVG | MedalPinSupply',
    genDesc: 'Generatore gratuito di bozze challenge coin e spille: scegli diametro, galvanica, bordo zigrinato e smalto dal vivo, scarica SVG e richiedi preventivo.',
    genCrumb: 'Configuratore Coin 3D',
    genHero: 'Generatore Grafico Challenge Coin e Spille Smaltate'
  },
  pt: {
    sizeChartTitle: 'Tabela de Tamanhos Challenge Coin (mm) | MedalPinSupply PT',
    sizeChartDesc: 'Tabela interativa de tamanhos para moedas militares e pins esmaltados: escala visual 1:1 (38-76 mm), espessura, peso e especificações de relevo 3D.',
    sizeChartCrumb: 'Tabela Tamanhos Coin',
    sizeChartHero: 'Tabela de Tamanhos Challenge Coin e Broches (1:1)',
    genTitle: 'Gerador Challenge Coin Personalizado | MedalPinSupply PT',
    genDesc: 'Gerador gratuito de mockup para moedas e pins: visualize diâmetro, banho metálico, borda diamantada e esmalte ao vivo, baixe SVG ou peça orçamento.',
    genCrumb: 'Gerador de Moedas',
    genHero: 'Gerador Visual de Moedas Challenge Coin e Pins'
  },
  sv: {
    sizeChartTitle: 'Challenge Coin Storleksguide (38-76 mm) | MedalPinSupply',
    sizeChartDesc: 'Interaktiv storleksguide för challenge coins och emaljpins: 1:1 visuell skala, tjocklek, vikt i gram och fabrikstoleranser för 2D/3D-prägling.',
    sizeChartCrumb: 'Coin Storleksguide',
    sizeChartHero: 'Interaktiv Storleksguide: Challenge Coin & Emaljpins',
    genTitle: 'Skapa Egen Challenge Coin (SVG-Förhand) | MedalPinSupply',
    genDesc: 'Gratis mockup-generator för challenge coins och pins: testa diameter, plätering, kantmönster och emaljfärg live, ladda ner SVG eller begär offert.',
    genCrumb: 'Challenge Coin Generator',
    genHero: 'Live Mockup-Generator för Challenge Coins & Pins'
  },
  da: {
    sizeChartTitle: 'Challenge Coin Størrelsesguide (mm) | MedalPinSupply DA',
    sizeChartDesc: 'Interaktiv størrelsesguide til challenge coins og emaljepins: 1:1 skala (38-76 mm), tykkelse, vægt og tekniske tolerancer direkte fra fabrikken.',
    sizeChartCrumb: 'Coin Størrelsesguide',
    sizeChartHero: 'Challenge Coin & Pin Størrelsesguide (1:1 Skala)',
    genTitle: 'Design Egen Challenge Coin Online | MedalPinSupply DA',
    genDesc: 'Gratis mockup-generator til challenge coins og pins: se diameter, belægning, kantslibning og emalje live, hent SVG-fil og indhent fabrikstilbud.',
    genCrumb: 'Challenge Coin Designer',
    genHero: 'Online Challenge Coin & Emaljepin Spec-Generator'
  },
  no: {
    sizeChartTitle: 'Challenge Coin Størrelseskart (mm) | MedalPinSupply NO',
    sizeChartDesc: 'Interaktivt størrelseskart for challenge coins og pins: 1:1 visuell skala (38-76 mm), tykkelse, vekt i gram og krav til 2D/3D-preg.',
    sizeChartCrumb: 'Coin Størrelseskart',
    sizeChartHero: 'Challenge Coin & Emaljepin Størrelseskart (1:1)',
    genTitle: 'Lag Egen Challenge Coin (SVG-Generator) | MedalPinSupply',
    genDesc: 'Gratis generator for challenge coins og pins: forhåndsvis diameter, plettering, kantmønster og emalje live, last ned SVG eller be om fabrikkpris.',
    genCrumb: 'Challenge Coin Generator',
    genHero: 'Visuell Challenge Coin & Pin Mockup-Generator'
  },
  fi: {
    sizeChartTitle: 'Challenge Coin Kokotaulukko (38-76 mm) | MedalPinSupply',
    sizeChartDesc: 'Interaktiivinen challenge coin- ja emalipinssien kokotaulukko: 1:1 mittakaava, paksuus, paino ja 2D/3D-valun tekniset toleranssit tehtaalta.',
    sizeChartCrumb: 'Kolikon Kokotaulukko',
    sizeChartHero: 'Challenge Coin & Pinssi Kokotaulukko (1:1)',
    genTitle: 'Custom Challenge Coin Suunnittelu | MedalPinSupply FI',
    genDesc: 'Ilmainen challenge coin- ja pinssigeneraattori: esikatsele halkaisija, pinnoitus, reunakuvio ja emali livenä, lataa SVG tai pyydä tehdashinta.',
    genCrumb: 'Kolikkosuunnittelutyökalu',
    genHero: 'Challenge Coin & Emalipinssi Live-Generaattori'
  },
  pl: {
    sizeChartTitle: 'Tabela Rozmiarów Challenge Coin (mm) | MedalPinSupply PL',
    sizeChartDesc: 'Interaktywna tabela rozmiarów monet pamiątkowych i przypinek: skala 1:1 (38-76 mm), grubość, waga i tolerancje tłoczenia 2D/3D prosto z fabryki.',
    sizeChartCrumb: 'Tabela Rozmiarów Coin',
    sizeChartHero: 'Tabela Rozmiarów Challenge Coin i Przypinek (1:1)',
    genTitle: 'Kreator Monet Challenge Coin Online SVG | MedalPinSupply',
    genDesc: 'Darmowy generator makiet challenge coin i przypinek: podgląd średnicy, galwanizacji, krawędzi i emalii na żywo, eksport SVG oraz wycena fabryczna.',
    genCrumb: 'Kreator Monet 3D',
    genHero: 'Wizualny Generator Monet Challenge Coin i Przypinek'
  },
  cs: {
    sizeChartTitle: 'Tabulka Velikostí Challenge Coin (mm) | MedalPinSupply',
    sizeChartDesc: 'Interaktivní průvodce velikostmi pamětních mincí a odznaků: měřítko 1:1 (38-76 mm), tloušťka, hmotnost a výrobní tolerance pro 2D/3D ražbu.',
    sizeChartCrumb: 'Tabulka Velikostí Mincí',
    sizeChartHero: 'Přehled Velikostí Challenge Coin a Odznaků (1:1)',
    genTitle: 'Generátor Pamětních Mincí a Odznaků | MedalPinSupply CS',
    genDesc: 'Online generátor náhledů challenge coin a smaltovaných odznaků: vyberte průměr, pokovení, hranu a barvu smaltu, stáhněte SVG nebo požádejte o kalkulaci.',
    genCrumb: 'Generátor Mincí Online',
    genHero: 'Online Náhledový Generátor Challenge Coin a Odznaků'
  },
  ru: {
    sizeChartTitle: 'Таблица размеров памятных монет (мм) | MedalPinSupply RU',
    sizeChartDesc: 'Интерактивный гид по размерам челлендж-монет и значков: визуальный масштаб 1:1 (38–76 мм), толщина, вес и допуски 3D-штамповки с завода.',
    sizeChartCrumb: 'Размеры монет и значков',
    sizeChartHero: 'Интерактивная таблица размеров монет и значков (1:1)',
    genTitle: 'Онлайн-конструктор монет и значков SVG | MedalPinSupply',
    genDesc: 'Бесплатный генератор макетов монет и значков: выберите диаметр, гальванику, гурт и эмаль в реальном времени, скачайте SVG или запросите расчёт.',
    genCrumb: 'Конструктор монет',
    genHero: 'Визуальный генератор монет и эмалевых значков (SVG)'
  },
  ja: {
    sizeChartTitle: 'チャレンジコイン サイズ比較表 (38–76mm) | MedalPinSupply JP',
    sizeChartDesc: 'チャレンジコイン・記念メダル・ピンバッジの実寸サイズ比較表（1.5〜3.0インチ / 38〜76mm）。厚み・重量・3D立体彫刻の推奨仕様を直感比較。',
    sizeChartCrumb: 'コイン実寸サイズ表',
    sizeChartHero: 'チャレンジコイン・ピンバッジ 実寸サイズ比較表 (mm)',
    genTitle: 'オリジナルコイン仕様シミュレーター | MedalPinSupply JP',
    genDesc: 'チャレンジコイン・ピンバッジの無料プレビューツール。直径・メッキ・エッジ加工・七宝色をリアルタイム表示し、SVG保存や工場見積依頼が可能。',
    genCrumb: 'コイン仕様ジェネレーター',
    genHero: 'カスタムコイン・ピンバッジ リアルタイム仕様ジェネレーター'
  },
  ko: {
    sizeChartTitle: '챌린지 코인·뱃지 규격 사이즈표 (mm) | MedalPinSupply KR',
    sizeChartDesc: '챌린지 코인 및 금속 뱃지 1:1 실물 비율 비교표(38mm~76mm): 두께·무게·2D/3D 입체 조각 허용 오차 및 도안 규격 즉시 확인.',
    sizeChartCrumb: '코인 규격 사이즈표',
    sizeChartHero: '챌린지 코인 & 금속 뱃지 규격 비교표 (mm / in)',
    genTitle: '커스텀 챌린지 코인 시안 생성기 (SVG) | MedalPinSupply',
    genDesc: '무료 챌린지 코인·에나멜 뱃지 목업 생성기: 직경, 도금, 테두리 컷팅, 칠보 컬러를 실시간 미리보기하고 SVG 저장 및 공장 견적 요청.',
    genCrumb: '코인 시안 생성기',
    genHero: '실시간 챌린지 코인 & 뱃지 스펙 목업 생성기'
  },
  id: {
    sizeChartTitle: 'Tabel Ukuran Koin Militer + Pin (mm) | MedalPinSupply',
    sizeChartDesc: 'Panduan ukuran challenge coin dan pin enamel interaktif: skala visual 1:1 (38-76 mm), ketebalan, estimasi berat, dan toleransi cetakan 3D pabrik.',
    sizeChartCrumb: 'Tabel Ukuran Koin',
    sizeChartHero: 'Tabel Perbandingan Ukuran Challenge Coin & Pin (1:1)',
    genTitle: 'Generator Desain Challenge Coin SVG | MedalPinSupply ID',
    genDesc: 'Generator mockup koin & pin custom gratis: pratinjau diameter, plating logam, tekstur pinggiran & warna enamel secara langsung, unduh SVG atau minta harga.',
    genCrumb: 'Generator Koin Custom',
    genHero: 'Generator Mockup & Spesifikasi Challenge Coin Live'
  },
  ar: {
    sizeChartTitle: 'دليل مقاسات العملات التذكارية (مم) | MedalPinSupply AR',
    sizeChartDesc: 'جدول مقاسات تفاعلي للعملات التذكارية والدبابيس المعدنية بمقياس 1:1 (38–76 مم) مع السماكة والوزن ومواصفات النقش الثلاثي الأبعاد.',
    sizeChartCrumb: 'جدول مقاسات العملات',
    sizeChartHero: 'جدول مقاسات العملات التذكارية والدبابيس التفاعلي',
    genTitle: 'مصمم العملات التذكارية التفاعلي SVG | MedalPinSupply AR',
    genDesc: 'مولّد نماذج عملات تذكارية ودبابيس مجاني: معاينة القطر والطلاء والحافة والمينا مباشرة مع تنزيل ملف SVG وطلب تسعيرة المصنع.',
    genCrumb: 'مصمم العملات التفاعلي',
    genHero: 'مولّد مواصفات ومعاينة العملات التذكارية التفاعلي'
  }
};

const BASE_SIZE_FAQS: CoinToolFaq[] = [
  {
    question: 'What is the most popular custom challenge coin size for military, police, and corporate orders?',
    answer: '1.75" (44.5mm) and 2.0" (50.8mm) with 3.5mm–4.0mm thickness account for over 75% of military unit, law enforcement, and corporate challenge coin orders. 2.0" provides enough canvas for crisp dual-sided 3D relief and legible 6pt outer ring lettering.'
  },
  {
    question: 'How thick and heavy should a custom challenge coin be?',
    answer: 'Standard 1.75" to 2.0" brass or zinc-alloy challenge coins use 3.0mm to 4.0mm thickness and weigh between 32g and 52g (1.1 to 1.8 oz). Larger 2.5"–3.0" presentation coins often step up to 4.0mm–5.0mm thickness (75g–120g) for heavyweight hand feel.'
  },
  {
    question: 'What is the standard sizing difference between enamel lapel pins and challenge coins?',
    answer: 'Custom hard/soft enamel lapel pins typically range from 0.75" (19mm) to 1.5" (38mm) at 1.2mm–1.8mm thickness so they sit comfortably on suit lapels, backpacks, and lanyards without sagging. Challenge coins start at 1.5" (38mm) and scale up to 3.0" (76mm+).'
  },
  {
    question: 'Do 3D molded coins cost more for mold tooling than flat 2D coins?',
    answer: 'Yes. Flat 2D CNC engraving steel molds typically run $120–$180 USD (3-year free mold storage on MedalPinSupply), while multi-level 3D sculpted molds require 3-axis/5-axis CNC relief work at $280–$420 USD. For repeat reorders within 3 years, mold fee is $0.'
  },
  {
    question: 'Can we order custom diameters, cutout shapes, or bottle-opener coin edges?',
    answer: 'Yes. Steel dies are custom-cut to any millimeter specification (including shield, badge, hexagon, dog-tag, or bottle-opener cutouts) at 300-piece MOQ, with diamond cross-cut, rope, spur, or sequential edge laser numbering.'
  }
];

const BASE_GEN_FAQS: CoinToolFaq[] = [
  {
    question: 'Can your factory convert the SVG spec exported from this generator into a 24h production proof?',
    answer: 'Yes. Submit your exported spec sheet or logo via our contact page and our engineers deliver a print-ready 24-hour 2D/3D vector proof with Pantone codes, thickness callouts, and mold tooling breakdown.'
  },
  {
    question: 'Which metal plating options match the previews in this coin generator?',
    answer: 'We electroplate in Shiny Gold, Antique Gold, Antique Bronze, Shiny Silver/Nickel, Black Nickel (gunmetal), Matte Copper, and Dual-Tone (e.g., Bright Gold raised rim over Matte Nickel base) with optional protective epoxy coating.'
  },
  {
    question: 'When should buyers choose Hard Cloisonné vs. Soft Enamel vs. Die-Struck 3D?',
    answer: 'Hard Enamel (Imitation Cloisonné) is ground flush with the metal lines for a smooth, jewelry-grade finish; Soft Enamel leaves recessed color wells with tactile raised metal borders (also supports 3D raised metal); Die-Struck 3D uses zero paint to spotlight sculpted depth.'
  },
  {
    question: 'What edge cuts are available without delaying factory lead time?',
    answer: 'Standard Smooth Flat, Rope Cut, Diamond Cross-Cut, and Oblique Spur edges are diamond-turned directly on the lathe prior to plating and ship within the standard 12–16 business day bulk schedule.'
  },
  {
    question: 'What is the Minimum Order Quantity (MOQ) and sample timeline for custom coins?',
    answer: 'Standard factory MOQ is 300 pcs per custom mold (100 pcs trial runs available on select 2D zinc designs), with pre-production CNC mold + plated samples completed in 8–10 days.'
  }
];

export function getSizeChartContent(lang: SupportedLanguage): SizeChartCopy {
  const m = LOCALE_META[lang] || LOCALE_META.en;
  return {
    metaTitle: m.sizeChartTitle,
    metaDesc: m.sizeChartDesc,
    breadcrumb: m.sizeChartCrumb,
    heroTitle: m.sizeChartHero,
    badge1: '1:1 Precision Scale · mm / inches',
    badge2: 'Zinc Alloy & Brass Spec Matrix',
    appName: 'Challenge Coin & Enamel Pin 1:1 Size Chart',
    appDesc: m.sizeChartDesc,
    geoTitle: 'Challenge Coin & Enamel Pin Size Selection Quick Answer',
    geoAnswer:
      'For military, police, and corporate awards, 1.75" (44.5mm) and 2.0" (50.8mm) at 3.5mm–4.0mm thickness (34g–52g) are the industry standard (75%+ of custom runs). For lapel pins, choose 1.0"–1.25" (25–32mm) at 1.5mm thickness. MedalPinSupply manufactures custom 2D/3D coins and pins from Fuzhou, China at 300-pc MOQ ($0.95–$4.85 EXW).',
    toolBadge: '1:1 Visual Scale Tool',
    toolTitle: 'Compare Coin & Pin Diameters Live Against a US Quarter (24.26 mm)',
    toolSub: 'Select a diameter preset below to preview real proportional footprint, recommended thickness, alloy weight, and minimum lettering height.',
    ctaTry: 'Launch 1:1 Size Comparator',
    ctaGenerator: 'Open Custom Coin Generator →',
    ctaQuote: 'Get 24h Mold & Unit Quote →',
    tableTitle: 'Complete Challenge Coin & Pin Diameter Engineering Matrix',
    faqTitle: 'Frequently Asked Questions: Coin & Pin Sizing',
    copySpecBtn: 'Copy Spec Summary',
    copiedSpecBtn: 'Copied to Clipboard ✓',
    faqs: BASE_SIZE_FAQS
  };
}

export function getCoinGeneratorContent(lang: SupportedLanguage): CoinGenCopy {
  const m = LOCALE_META[lang] || LOCALE_META.en;
  return {
    metaTitle: m.genTitle,
    metaDesc: m.genDesc,
    breadcrumb: m.genCrumb,
    heroTitle: m.genHero,
    badge1: 'Live SVG Mockup · Instant Export',
    badge2: '2D / 3D CNC Steel Mold Spec Ready',
    appName: 'Custom Challenge Coin & Pin Mockup Generator',
    appDesc: m.genDesc,
    geoTitle: 'Custom Challenge Coin Specification Builder Summary',
    geoAnswer:
      'Configure diameter (1.75"–2.5"), plating finish (Shiny Gold, Antique Bronze, Black Nickel, Dual-Tone), diamond/rope edge cut, and hard or soft enamel fill in real time, then export a vector SVG spec sheet directly to MedalPinSupply (Fuzhou, China) for a free 24-hour 2D/3D factory artwork proof.',
    toolBadge: 'Interactive SVG Mockup Builder',
    toolTitle: 'Preview Plating, Edge Cut, Enamel & Ring Text Live',
    toolSub: 'Customize your exact manufacturing parameters below and export a clean vector SVG + spec sheet for engineering review.',
    ctaTry: 'Start Customizing Coin',
    ctaSizeChart: 'Compare 1:1 Size Chart →',
    ctaQuote: 'Send Spec for 24h Proof →',
    downloadSvgBtn: 'Download SVG Mockup',
    copySpecBtn: 'Copy Factory Spec Sheet',
    copiedSpecBtn: 'Spec Copied ✓',
    faqTitle: 'Frequently Asked Questions: Coin Mockups & Tooling',
    faqs: BASE_GEN_FAQS
  };
}
