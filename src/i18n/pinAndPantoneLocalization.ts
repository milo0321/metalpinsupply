import type { SupportedLanguage } from './config';

export interface PinPantoneFaq {
  question: string;
  answer: string;
}

export interface PinMakerContent {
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
  ctaStart: string;
  ctaPantone: string;
  faqTitle: string;
  faqs: PinPantoneFaq[];
}

export interface PantoneMatcherContent {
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
  ctaStart: string;
  ctaPinMaker: string;
  faqTitle: string;
  faqs: PinPantoneFaq[];
}

interface PinPantoneLocaleMeta {
  pinTitle: string;
  pinDesc: string;
  pinCrumb: string;
  pinHero: string;
  pinFooter: string;
  pantoneTitle: string;
  pantoneDesc: string;
  pantoneCrumb: string;
  pantoneHero: string;
  pantoneFooter: string;
}

const TOOLS_META: Record<SupportedLanguage, PinPantoneLocaleMeta> = {
  en: {
    pinTitle: 'Custom Enamel Pin Maker: Plating, Card + 1:1 SVG Die-Line',
    pinDesc: 'Design custom enamel pins live: check 0.20mm line rules, clutch posts, backing card, 1:1 SVG die-line & PNG mockup free—or request 24h quote.',
    pinCrumb: 'Custom Enamel Pin Maker',
    pinHero: 'Custom Enamel Pin Maker: Size, Plating & SVG Die-Line',
    pinFooter: 'Custom Enamel Pin Maker',
    pantoneTitle: 'Logo to Pantone Matcher (PMS C) + Plating Contrast Test',
    pantoneDesc: 'Upload any logo to extract colors & match 190+ Pantone Solid Coated (C) enamel codes with CIELAB ΔE2000 & metal plating contrast check.',
    pantoneCrumb: 'Pantone Color Matcher',
    pantoneHero: 'Logo to Pantone (PMS C) Enamel Color & Plating Matcher',
    pantoneFooter: 'Pantone Color Matcher'
  },
  de: {
    pinTitle: 'Pin-Konfigurator: Galvanik, Karte + 1:1 SVG-Stanzform',
    pinDesc: 'Emaille-Pins live gestalten: 0,20-mm-Linienprüfung, Verschlüsse, Trägerkarte, 1:1-SVG-Vorlage & PNG kostenlos laden oder 24h-Werksangebot.',
    pinCrumb: 'Pin-Konfigurator',
    pinHero: 'Custom Emaille-Pin Konfigurator: Größe, Galvanik & SVG',
    pinFooter: 'Emaille-Pin Konfigurator',
    pantoneTitle: 'Logo zu Pantone Farbabgleich (PMS C) + Kontrast-Test',
    pantoneDesc: 'Logo hochladen und Farben per CIELAB ΔE2000 mit über 190 Pantone Solid Coated (C) Emaille-Codes und Metallgalvanik-Kontrast abgleichen.',
    pantoneCrumb: 'Pantone Farbabgleich',
    pantoneHero: 'Logo zu Pantone (PMS C) Emaille- & Galvanik-Abgleich',
    pantoneFooter: 'Pantone Farbabgleich'
  },
  fr: {
    pinTitle: 'Créateur de Pin’s Émail : Placage, Carte & Gabarit SVG',
    pinDesc: 'Créez votre pin’s émail en direct : contrôle 0,20 mm, attaches, carte support, gabarit SVG 1:1 et aperçu PNG gratuits ou devis usine 24h.',
    pinCrumb: 'Créateur de Pin’s',
    pinHero: 'Studio Pin’s Émail Sur Mesure : Taille, Placage & SVG',
    pinFooter: 'Créateur de Pin’s Émail',
    pantoneTitle: 'Convertisseur Logo vers Pantone (PMS C) & Placage Métal',
    pantoneDesc: 'Importez votre logo pour extraire vos couleurs vers 190+ codes Pantone Solid Coated (C) via CIELAB ΔE2000 avec test de contraste métal.',
    pantoneCrumb: 'Nuancier Pantone C',
    pantoneHero: 'Détecteur Pantone (PMS C) pour Pin’s Émail & Contraste',
    pantoneFooter: 'Détecteur Pantone C'
  },
  nl: {
    pinTitle: 'Eigen Emaille Pin Ontwerper: Plating, Kaart & 1:1 SVG',
    pinDesc: 'Ontwerp emaille pins live: check 0,20 mm lijndikte, sluitingen, achterkaart, gratis 1:1 SVG-stanslijn & PNG-mockup of vraag 24u-offerte aan.',
    pinCrumb: 'Emaille Pin Ontwerper',
    pinHero: 'Custom Emaille Pin Studio: Maat, Plating & SVG-Stanslijn',
    pinFooter: 'Emaille Pin Ontwerper',
    pantoneTitle: 'Logo naar Pantone Kleurzoeker (PMS C) + Metaalcontrast',
    pantoneDesc: 'Upload uw logo en match tinten via CIELAB ΔE2000 met 190+ Pantone Solid Coated (C) emaillecodes en metaalplating contrastcontrole.',
    pantoneCrumb: 'Pantone Kleurzoeker',
    pantoneHero: 'Logo naar Pantone (PMS C) Emaille- & Plating-Matcher',
    pantoneFooter: 'Pantone Kleurzoeker'
  },
  es: {
    pinTitle: 'Diseñador de Pines Esmaltados: Baño, Cartón y SVG 1:1',
    pinDesc: 'Diseña pines esmaltados en vivo: valida líneas de 0,20 mm, broches, tarjeta trasera y descarga plantilla SVG 1:1 o PNG gratis sin registro.',
    pinCrumb: 'Diseñador de Pines',
    pinHero: 'Creador de Pines Esmaltados: Tamaño, Baño y Troquel SVG',
    pinFooter: 'Diseñador de Pines',
    pantoneTitle: 'Buscador Logo a Pantone (PMS C) y Contraste Metálico',
    pantoneDesc: 'Sube tu logotipo y convierte colores a más de 190 códigos Pantone Solid Coated (C) con precisión CIELAB ΔE2000 y contraste de baño metálico.',
    pantoneCrumb: 'Buscador Pantone C',
    pantoneHero: 'Convertidor Logo a Pantone (PMS C) para Esmalte y Metal',
    pantoneFooter: 'Buscador Pantone C'
  },
  it: {
    pinTitle: 'Creatore Spille Smaltate: Galvanica, Cartoncino e SVG',
    pinDesc: 'Progetta spille smaltate live: verifica linee 0,20 mm, fermagli, cartoncino e scarica tracciato SVG 1:1 o mockup PNG gratis in 1 clic.',
    pinCrumb: 'Creatore Spille Online',
    pinHero: 'Studio Spille Smaltate Custom: Misura, Galvanica e SVG',
    pinFooter: 'Creatore Spille Smaltate',
    pantoneTitle: 'Convertitore Logo in Pantone (PMS C) e Contrasto Metallo',
    pantoneDesc: 'Carica un logo per estrarre i colori e abbinare oltre 190 codici Pantone Solid Coated (C) con CIELAB ΔE2000 e test contrasto galvanica.',
    pantoneCrumb: 'Matcher Pantone C',
    pantoneHero: 'Convertitore Logo in Pantone (PMS C) per Smalto e Metalli',
    pantoneFooter: 'Matcher Pantone C'
  },
  pt: {
    pinTitle: 'Criador de Broches Esmaltados: Banho, Cartela e SVG',
    pinDesc: 'Crie pins esmaltados ao vivo: valide traços de 0,20 mm, fechos, cartela personalizada e baixe gabarito SVG 1:1 e mockup PNG grátis sem cadastro.',
    pinCrumb: 'Criador de Broches',
    pinHero: 'Estúdio de Pins Esmaltados: Medida, Banho e Gabarito SVG',
    pinFooter: 'Criador de Broches',
    pantoneTitle: 'Conversor Logo para Pantone (PMS C) + Contraste Metal',
    pantoneDesc: 'Envie seu logo para extrair cores e combinar 190+ códigos Pantone Solid Coated (C) com cálculo CIELAB ΔE2000 e teste de banho metálico.',
    pantoneCrumb: 'Conversor Pantone C',
    pantoneHero: 'Seletor Logo para Pantone (PMS C) de Esmalte e Banho',
    pantoneFooter: 'Conversor Pantone C'
  },
  sv: {
    pinTitle: 'Emaljpin-Designer: Plätering, Kort & 1:1 SVG-Mall',
    pinDesc: 'Designa emaljpins live: kontrollera 0,20 mm linjer, fästen, bakkort och ladda ner 1:1 SVG-stansmall & PNG gratis utan inloggning.',
    pinCrumb: 'Emaljpin-Designer',
    pinHero: 'Skapa Egen Emaljpin: Storlek, Plätering & 1:1 SVG-Mall',
    pinFooter: 'Emaljpin-Designer',
    pantoneTitle: 'Logo till Pantone Färgmatchare (PMS C) + Metallkontrast',
    pantoneDesc: 'Ladda upp logotyp och matcha färger mot 190+ Pantone Solid Coated (C) emaljkoder via CIELAB ΔE2000 med pläteringskontrasttest.',
    pantoneCrumb: 'Pantone Färgmatchare',
    pantoneHero: 'Logo till Pantone (PMS C) Emalj- & Pläteringsverktyg',
    pantoneFooter: 'Pantone Färgmatchare'
  },
  da: {
    pinTitle: 'Design Emalje Pin: Belægning, Bagkort & 1:1 SVG-Skabelon',
    pinDesc: 'Design emalje pins live: tjek 0,20 mm stregtykkelse, nålelås, bagkort og hent gratis 1:1 SVG-stanseskabelon & PNG-udkast uden login.',
    pinCrumb: 'Emalje Pin Designer',
    pinHero: 'Custom Emalje Pin Studio: Størrelse, Belægning & SVG',
    pinFooter: 'Emalje Pin Designer',
    pantoneTitle: 'Logo til Pantone Farvefinder (PMS C) & Metalkontrast',
    pantoneDesc: 'Upload logo og match farver med 190+ Pantone Solid Coated (C) emaljekoder via CIELAB ΔE2000 samt test af kontrast mod metalbelægning.',
    pantoneCrumb: 'Pantone Farvefinder',
    pantoneHero: 'Logo til Pantone (PMS C) Emalje- & Belægningsmatch',
    pantoneFooter: 'Pantone Farvefinder'
  },
  no: {
    pinTitle: 'Design Emalje-Pin: Plettering, Bakplate & 1:1 SVG-Mal',
    pinDesc: 'Lag emalje-pins live: sjekk 0,20 mm linjebredde, fester, bakplate og last ned gratis 1:1 SVG-stansemal og PNG-skisse uten registrering.',
    pinCrumb: 'Emalje-Pin Designer',
    pinHero: 'Custom Emalje-Pin Studio: Størrelse, Plettering & SVG',
    pinFooter: 'Emalje-Pin Designer',
    pantoneTitle: 'Logo til Pantone Fargematch (PMS C) & Metallkontrast',
    pantoneDesc: 'Last opp logo og match farger mot 190+ Pantone Solid Coated (C) emaljekoder med CIELAB ΔE2000 og kontrasttest mot metallplettering.',
    pantoneCrumb: 'Pantone Fargematch',
    pantoneHero: 'Logo til Pantone (PMS C) Emalje- & Pletteringsverktøy',
    pantoneFooter: 'Pantone Fargematch'
  },
  fi: {
    pinTitle: 'Pinssisuunnittelija: Pinnoitus, Taustakortti & 1:1 SVG',
    pinDesc: 'Suunnittele emalipinssit livenä: tarkista 0,20 mm viivat, kiinnikkeet, taustakortti ja lataa ilmainen 1:1 SVG-leikkausmalli & PNG.',
    pinCrumb: 'Pinssisuunnittelija',
    pinHero: 'Mukautetun Emalipinssin Studio: Koko, Pinnoite & SVG',
    pinFooter: 'Pinssisuunnittelija',
    pantoneTitle: 'Logo Pantone-Sävyksi (PMS C) & Metallipinnoitekontrasti',
    pantoneDesc: 'Lataa logo ja etsi lähimmät 190+ Pantone Solid Coated (C) -emalikoodia CIELAB ΔE2000 -algoritmilla ja pinnoitekontrastitestillä.',
    pantoneCrumb: 'Pantone-Sävylaskin',
    pantoneHero: 'Logo Pantone (PMS C) Emali- & Pinnoitekontrastityökalu',
    pantoneFooter: 'Pantone-Sävylaskin'
  },
  pl: {
    pinTitle: 'Kreator Przypinek Emaliowanych: Powłoka, Kartonik i SVG',
    pinDesc: 'Projektuj przypinki na żywo: sprawdź linie 0,20 mm, zapięcia, podkładkę i pobierz darmowy wykrojnik SVG 1:1 oraz makietę PNG bez rejestracji.',
    pinCrumb: 'Kreator Przypinek',
    pinHero: 'Kreator Przypinek Emaliowanych: Wymiar, Powłoka i SVG',
    pinFooter: 'Kreator Przypinek',
    pantoneTitle: 'Dopasowanie Logo do Pantone (PMS C) i Kontrast Metalu',
    pantoneDesc: 'Wgraj logo i dopasuj kolory do ponad 190 kodów Pantone Solid Coated (C) z CIELAB ΔE2000 oraz podglądem kontrastu z powłoką metalu.',
    pantoneCrumb: 'Konwerter Pantone C',
    pantoneHero: 'Konwerter Logo do Pantone (PMS C) dla Emalii i Metalu',
    pantoneFooter: 'Konwerter Pantone C'
  },
  cs: {
    pinTitle: 'Návrhář Smaltovaných Odznaků: Pokovení, Karta a SVG',
    pinDesc: 'Navrhněte smaltovaný odznak živě: ověřte linky 0,20 mm, zapínání, podkladovou kartu a stáhněte si zdarma výsekovou šablonu SVG 1:1 i PNG.',
    pinCrumb: 'Návrhář Odznaků',
    pinHero: 'Online Studio Smaltovaných Odznaků: Rozměr, Kov a SVG',
    pinFooter: 'Návrhář Odznaků',
    pantoneTitle: 'Převodník Loga na Pantone (PMS C) a Kontrast Kovu',
    pantoneDesc: 'Nahrajte logo a najděte nejbližší z více než 190 odstínů Pantone Solid Coated (C) pomocí CIELAB ΔE2000 včetně kontroly kontrastu pokovení.',
    pantoneCrumb: 'Převodník Pantone C',
    pantoneHero: 'Převodník Barev Loga na Pantone (PMS C) a Kontrast Kovu',
    pantoneFooter: 'Převodník Pantone C'
  },
  ru: {
    pinTitle: 'Конструктор значков: эмаль, крепление и макет SVG 1:1',
    pinDesc: 'Создайте эмалевый значок онлайн: проверка линий от 0,20 мм, застёжек, подложки и бесплатная выгрузка SVG 1:1 и PNG-макета без регистрации.',
    pinCrumb: 'Конструктор значков',
    pinHero: 'Студия эмалевых значков: размер, покрытие и лекало SVG',
    pinFooter: 'Конструктор значков',
    pantoneTitle: 'Подбор цветов Pantone (PMS C) по логотипу и гальваника',
    pantoneDesc: 'Загрузите логотип и подберите ближайшие из 190+ кодов Pantone Solid Coated (C) по CIELAB ΔE2000 с проверкой контраста на металле.',
    pantoneCrumb: 'Подбор Pantone C',
    pantoneHero: 'Конвертер логотипа в Pantone (PMS C) и контраст металла',
    pantoneFooter: 'Подбор Pantone C'
  },
  ja: {
    pinTitle: 'オリジナルピンバッジ作成：メッキ・台紙・1:1 SVG',
    pinDesc: '七宝・ソフトエナメルピンをリアルタイム設計：0.20mm金属線判定・留め具・台紙・無料1:1 SVG抜型＆PNG出力対応。',
    pinCrumb: 'ピンバッジ作成ツール',
    pinHero: 'オリジナルピンバッジ設計スタジオ：サイズ・メッキ・SVG型紙',
    pinFooter: 'ピンバッジ作成ツール',
    pantoneTitle: 'ロゴからPantone色見本(PMS C)抽出＆メッキ対比ツール',
    pantoneDesc: 'ロゴ画像を読み込みCIELAB ΔE2000で190色以上のPantone Solid Coated (C)へ高精度変換。金属メッキとの視認性も確認可能。',
    pantoneCrumb: 'Pantone色抽出',
    pantoneHero: 'ロゴ色Pantone(PMS C)変換・金属メッキ対比シミュレーター',
    pantoneFooter: 'Pantone色抽出'
  },
  ko: {
    pinTitle: '커스텀 에나멜 핀 제작기: 도금·배경카드·1:1 SVG',
    pinDesc: '수지칠/일반칠 핀 뱃지 실시간 설계: 0.20mm 선 굵기 체크, 뒷장식, 배경카드 및 1:1 SVG 칼선·PNG 시안 무료 다운로드.',
    pinCrumb: '에나멜 핀 제작기',
    pinHero: '커스텀 에나멜 핀 스튜디오: 규격, 도금 및 SVG 칼선',
    pinFooter: '에나멜 핀 제작기',
    pantoneTitle: '로고 팬톤 컬러(PMS C) 매칭 & 금속 도금 대비 테스트',
    pantoneDesc: '로고를 업로드해 CIELAB ΔE2000 기준으로 190개 이상의 Pantone Solid Coated (C) 코드와 도금 대비를 즉시 확인하세요.',
    pantoneCrumb: '팬톤 컬러 매처',
    pantoneHero: '로고 팬톤(PMS C) 색상 추출 및 금속 도금 대비 확인기',
    pantoneFooter: '팬톤 컬러 매처'
  },
  id: {
    pinTitle: 'Desainer Pin Enamel Custom: Plating, Kartu & SVG 1:1',
    pinDesc: 'Rancang pin enamel secara langsung: cek garis 0,20 mm, pengait, kartu backing, serta unduh gratis templat die-line SVG 1:1 & PNG.',
    pinCrumb: 'Desainer Pin Enamel',
    pinHero: 'Studio Pin Enamel Custom: Ukuran, Plating & Die-Line SVG',
    pinFooter: 'Desainer Pin Enamel',
    pantoneTitle: 'Pencocok Warna Logo ke Pantone (PMS C) & Kontras Logam',
    pantoneDesc: 'Unggah logo untuk mencocokkan warna dengan 190+ kode Pantone Solid Coated (C) via CIELAB ΔE2000 dan uji kontras plating logam.',
    pantoneCrumb: 'Pencocok Pantone C',
    pantoneHero: 'Konverter Warna Logo ke Pantone (PMS C) & Kontras Plating',
    pantoneFooter: 'Pencocok Pantone C'
  },
  ar: {
    pinTitle: 'مصمم دبابيس المينا المخصصة: الطلاء والبطاقة وملف SVG',
    pinDesc: 'صمم دبابيس المينا مباشرة: تحقق من سماكة 0.20 مم والمشبك والبطاقة الخلفية وحمّل قالب قص SVG 1:1 وصورة PNG مجاناً بدون تسجيل.',
    pinCrumb: 'مصمم دبابيس المينا',
    pinHero: 'استوديو دبابيس المينا: المقاس والطلاء وقالب SVG التفاعلي',
    pinFooter: 'مصمم دبابيس المينا',
    pantoneTitle: 'مطابق ألوان الشعار إلى بانتون (PMS C) وتباين المعدن',
    pantoneDesc: 'ارفع شعارك لاستخراج الألوان ومطابقتها مع أكثر من 190 كود بانتون Solid Coated (C) عبر CIELAB ΔE2000 واختبار التباين المعدني.',
    pantoneCrumb: 'مطابق ألوان بانتون',
    pantoneHero: 'محول ألوان الشعار إلى بانتون (PMS C) وتباين الطلاء المعدني',
    pantoneFooter: 'مطابق ألوان بانتون'
  }
};

const BASE_PIN_FAQS: PinPantoneFaq[] = [
  {
    question: 'What is the minimum raised metal line thickness and enamel fill width for lapel pins?',
    answer: 'For die-struck Soft Enamel pins, raised metal borders must be at least 0.20 mm wide and recessed enamel pockets at least 0.30 mm wide. For high-polished Cloisonne Hard Enamel (diamond-stone sanded flush), aim for 0.25 mm metal walls so thin lines stay sharp during flat polishing.'
  },
  {
    question: 'When does a custom pin require 1 clutch post vs. 2 clutch posts?',
    answer: 'Lapel pins 1.25 inches (31.8 mm) and smaller work cleanly with a single centered post and rubber or butterfly clutch. Pins 1.50 inches (38.1 mm) and larger, or wide horizontal bar pins, automatically require 2 posts so the badge never spins upside down on jackets or lanyards.'
  },
  {
    question: 'Should I choose Soft Enamel or Hard Enamel (Cloisonne) for my artwork?',
    answer: 'Choose Hard Enamel for smooth, jewelry-flat surfaces, corporate awards, retail merch, and crisp typography. Choose Soft Enamel when you want tactile raised metal ridges, lower unit pricing, intricate dark-metal black nickel outlines, or clear epoxy dome protection.'
  },
  {
    question: 'Can this tool tell me if my logo needs Offset Printed pins instead of color enamel?',
    answer: 'Yes. Standard soft and hard enamel fill solid Pantone C pockets separated by metal walls. Whenever your artwork includes color gradients, soft drop shadows, portraits, or hairline sub-0.20 mm illustration details, switch Step 1 Craft to Offset Printed + Epoxy Dome.'
  },
  {
    question: 'What is included in the free 1:1 SVG Die-Line Template download?',
    answer: 'Clicking "Download Free 1:1 SVG Die-Line" generates a true-millimeter vector file sized to your selected diameter (e.g., 31.8 × 31.8 mm) showing the outer cut boundary, safe enamel zone inset, 0.20 mm metal stroke gauge, and 1- or 2-post center markers ready for Adobe Illustrator.'
  },
  {
    question: 'How do custom 400gsm pin backing cards work and what is the add-on cost?',
    answer: 'Adding a custom CMYK-printed 350–400gsm heavyweight cardboard backing card adds roughly +$0.12–$0.22/pc at 300+ units (mounted and polybagged inline in our Fuzhou workshop), turning bulk lapel pins into scan-ready retail or conference packs.'
  },
  {
    question: 'Why does unit cost drop so sharply between 100 pcs and 500 pcs?',
    answer: 'Custom lapel pins require cutting a hardened steel stamping die or zinc casting mold ($120–$165 one-time). Amortizing a $135 mold across 100 pins adds $1.35 per pin, whereas across 500 pins it drops to just $0.27 per pin—and your die stays archived free for 3 years for $0-mold reorders.'
  },
  {
    question: 'Which pin backing clutch is best for heavy backpacks vs. dress shirts?',
    answer: 'Black PVC rubber clutches grip collars comfortably without pinching skin. Standard brass butterfly clutches suit lanyards and light jackets. For canvas backpacks, police vests, or retail loss prevention, upgrade to Deluxe Spring Locking Clutches (+$0.28/pc). Strong neodymium magnet backs (+$0.45/pc) avoid puncturing silk or wool suits.'
  },
  {
    question: 'Can I bring Pantone color codes directly from the Pantone Color Matcher?',
    answer: 'Yes. Use our Pantone Solid Coated Color Matcher to extract PMS C codes from your logo, save them to your Color Sheet, and click "Use Colors in Pin Maker" to import your exact Pantone list straight into Step 2 without losing your palette.'
  },
  {
    question: 'What are standard lead times and CPSIA / REACH compliance specs?',
    answer: 'Free 24-hour 1:1 vector proofs come from our Fuzhou factory before payment or cutting steel. Standard production runs 12–15 business days after proof approval. All iron, brass, and zinc alloy pins meet US CPSIA (<90 ppm lead) and EU EN71-3 / REACH nickel-release limits.'
  }
];

const BASE_PANTONE_FAQS: PinPantoneFaq[] = [
  {
    question: 'Do enamel pin, medal, and challenge coin factories use Pantone Solid Coated (C) or Uncoated (U)?',
    answer: 'Metal craft factories exclusively match liquid and cured enamel pigments against the Pantone Formula Guide Solid Coated (C) system. Always specify codes ending in "C" (such as PMS 286 C or PMS 186 C) because gloss enamel reflects light similarly to coated stock.'
  },
  {
    question: 'How accurate is CIELAB ΔE2000 matching when converting RGB/HEX logos to Pantone C?',
    answer: 'CIELAB ΔE2000 measures perceptual color difference the way the human eye sees hue, lightness, and saturation—far more accurately than simple RGB Euclidean distance. A ΔE2000 below 2.0 is virtually indistinguishable to the naked eye; below 5.0 is a strong solid enamel match.'
  },
  {
    question: 'Why do bright RGB screen colors sometimes look duller in physical Pantone C pigments?',
    answer: 'Backlit RGB monitors emit light (wider color gamut, especially electric blues, neon greens, and bright magentas), whereas solid enamel pigments reflect ambient light. When a brand HEX color falls outside standard enamel gamut, our matcher highlights the ΔE distance and flags neon equivalents (801 C–807 C) when needed.'
  },
  {
    question: 'What happens to contrast when enamel colors touch Black Nickel or Gold plating?',
    answer: 'Raised electroplated metal borders touch every enamel color fill. Dark navy (282 C) next to Black Nickel or Dyed Black looks flat and muddy in indoor lighting, while Shiny Gold or Chrome creates crisp legibility. Use the built-in Metal Plating Contrast Tester above to verify >= 3:1 edge contrast before production.'
  },
  {
    question: 'Is there an extra charge for using more than 4 Pantone colors on a pin or coin?',
    answer: 'Most Fuzhou factory quotes include up to 4 standard Solid Coated enamel colors in the base unit price. Adding 5+ colors typically adds ~$0.04–$0.08 per extra color syringe per piece depending on piece diameter, because each color pocket must be filled and baked separately.'
  },
  {
    question: 'How do I specify glitter, glow-in-the-dark, translucent, or metallic enamel?',
    answer: 'Pair any base Pantone C code with a craft suffix on your artwork sheet: e.g., "PMS 299 C + Fine Silver Glitter", "Translucent PMS 185 C (Stained Glass over Textured Gold)", or standard green/aqua Glow-in-the-Dark powder. Metallic inks map to Pantone 871 C–877 C.'
  },
  {
    question: 'Are uploaded logo files stored on a server when extracting colors?',
    answer: 'No. Color quantization, dominant palette clustering, and pixel eyedropper sampling run 100% locally inside your browser HTML5 Canvas memory. Your logo never leaves your device unless you intentionally attach your exported Color Sheet to a quote inquiry.'
  },
  {
    question: 'Can Solid Coated enamel reproduce gradients or photographic shading?',
    answer: 'No. Because solid enamel paints are dispensed as separate liquid pigments inside recessed metal dams, smooth gradients cannot be poured in soft or hard enamel. Convert gradients into solid stepped Pantone zones—or specify CMYK Offset Litho Printing + Clear Epoxy Dome.'
  },
  {
    question: 'Why does the same Pantone C code look slightly different on Soft Enamel vs. Hard Enamel?',
    answer: 'Soft enamel cures recessed slightly inside the metal cavity with a glossy meniscus, catching subtle shadows from raised walls. Hard enamel (Cloisonne) is filled level, cured at higher temperature, and diamond-polished completely flat with the metal, yielding slightly warmer, ultra-crisp satin depth.'
  },
  {
    question: 'How should I share my exported Pantone Color Sheet with designers or factories?',
    answer: 'Click "Download PNG Color Spec Card" or "Copy Pantone Spec List" above to get exact PMS C codes, HEX/RGB references, and chosen electroplating finish in a clean printable sheet—or send them directly into our Custom Enamel Pin Maker with one click.'
  }
];

export function getPinMakerContent(lang: SupportedLanguage): PinMakerContent {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    metaTitle: m.pinTitle,
    metaDesc: m.pinDesc,
    breadcrumb: m.pinCrumb,
    heroTitle: m.pinHero,
    badge1: 'Free 1:1 SVG Die-Line & PNG Mockup',
    badge2: '24h Vector Proof · No Account Needed',
    appName: m.pinHero,
    appDesc: m.pinDesc,
    geoTitle: 'Direct Answer: Enamel Pin Specs, Line Tolerances & Mold Fees',
    geoAnswer: 'Custom lapel pins require 0.20 mm minimum raised metal lines (0.25 mm for Cloisonne hard enamel), 0.30 mm minimum color pockets, 1 clutch post up to 1.25 in (2 posts for 1.50 in+), Pantone Solid Coated (C) enamel colors, and a one-time $120–$165 2D stamping mold stored free for 3 years in Fuzhou, China.',
    toolBadge: 'Photorealistic Enamel Pin Workbench',
    toolTitle: m.pinHero,
    toolSub: 'Configure shape, size, craft, plating, backing & packaging—verify live manufacturing rules and download your free 1:1 SVG die-line or PNG mockup.',
    ctaStart: 'Launch Pin Maker',
    ctaPantone: 'Match Logo to Pantone C',
    faqTitle: 'Custom Enamel Pin Engineering, Tooling & Backing FAQ',
    faqs: BASE_PIN_FAQS
  };
}

export function getPantoneMatcherContent(lang: SupportedLanguage): PantoneMatcherContent {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    metaTitle: m.pantoneTitle,
    metaDesc: m.pantoneDesc,
    breadcrumb: m.pantoneCrumb,
    heroTitle: m.pantoneHero,
    badge1: 'CIELAB ΔE2000 Precision Engine',
    badge2: '190+ Solid Coated (C) · Browser-Local',
    appName: m.pantoneHero,
    appDesc: m.pantoneDesc,
    geoTitle: 'Direct Answer: Matching Brand Colors to Enamel Pantone (C)',
    geoAnswer: 'Custom enamel pins, race medals, and challenge coins use Pantone Solid Coated (C) spot pigments matched perceptually via CIELAB ΔE2000 from your brand HEX or logo file, and verified for >= 3:1 metal wall contrast across gold, nickel, black nickel, and antique platings.',
    toolBadge: 'Free Designer & Buyer Utility',
    toolTitle: m.pantoneHero,
    toolSub: 'Upload a logo to auto-extract colors & sample any pixel, test contrast against 8 metal platings, and export your Pantone Spec Card—100% browser-local.',
    ctaStart: 'Start Color Matching',
    ctaPinMaker: 'Open Enamel Pin Maker',
    faqTitle: 'Pantone Solid Coated (C), Plating Contrast & Enamel FAQ',
    faqs: BASE_PANTONE_FAQS
  };
}

export function getPinPantoneFooterLabels(lang: SupportedLanguage): { pinMakerLink: string; pantoneMatcherLink: string } {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    pinMakerLink: m.pinFooter,
    pantoneMatcherLink: m.pantoneFooter
  };
}
