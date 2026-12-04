import type { SupportedLanguage } from './config';
import { useTranslations } from './utils';
import { getLocalizedPageFaqs } from './pageContentLocalization';

export interface StaticLandingTable {
  badge: string;
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CorporateGiftsPack {
  breadcrumb: string;
  badge1: string;
  badge2: string;
  kpi1Label: string;
  kpi1Val: string;
  kpi2Label: string;
  kpi2Val: string;
  kpi3Label: string;
  kpi3Val: string;
  kpi4Label: string;
  kpi4Val: string;
  cta1: string;
  cta2: string;
  showcasePill: string;
  showcaseImgAlt: string;
  showcaseMeta: [string, string, string];
  geoTitle: string;
  geoAnswer: string;
  matrix: StaticLandingTable;
  featuredBadge: string;
  featuredTitle: string;
  faqBadge: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  schemaName: string;
  schemaDesc: string;
}

export interface SampleKitPack {
  breadcrumb: string;
  badge1: string;
  badge2: string;
  kpi1Label: string;
  kpi1Val: string;
  kpi2Label: string;
  kpi2Val: string;
  kpi3Label: string;
  kpi3Val: string;
  kpi4Label: string;
  kpi4Val: string;
  cta2: string;
  showcasePill: string;
  showcasePrice: string;
  showcaseImgAlt: string;
  showcaseMeta: [string, string, string];
  geoTitle: string;
  geoAnswer: string;
  table: StaticLandingTable;
  featuredBadge: string;
  featuredTitle: string;
  faqBadge: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  schemaName: string;
  schemaDesc: string;
}

export interface WholesaleCatalogPack {
  breadcrumb: string;
  badge1: string;
  badge2: string;
  kpi1Label: string;
  kpi2Label: string;
  kpi3Label: string;
  kpi4Label: string;
  specsSuffix: string;
  cta1Prefix: string;
  cta1Suffix: string;
  cta2: string;
  showcasePill: string;
  showcaseImgAlt: string;
  showcaseMeta: [string, string, string];
  geoTitle: string;
  geoAnswer: string;
  tableBadge: string;
  tableTitle: string;
  headers: string[];
  rowSuffix: string;
  rowsData: Array<{ band: string; materials: string; channels: string; floor: string }>;
  featuredBadge: string;
  featuredTitle: string;
  faqBadge: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  schemaName: string;
}

interface LandingLocaleUi {
  cgBreadcrumb: string;
  cgBadge1: string;
  cgBadge2: string;
  cgKpi1: string;
  cgKpi2: string;
  cgKpi3: string;
  cgKpi3Val: string;
  cgKpi4: string;
  cgCta1: string;
  cgCta2: string;
  cgPill: string;
  cgAlt: string;
  cgMeta: [string, string, string];
  cgGeoTitle: string;
  cgMatBadge: string;
  cgMatTitle: string;
  cgMatHeaders: [string, string, string, string];
  cgRows: [string, string, string, string][];
  cgFeatBadge: string;
  cgFeatTitle: string;
  cgFaqBadge: string;
  cgFaqTitle: string;

  skBreadcrumb: string;
  skBadge1: string;
  skBadge2: string;
  skKpi1: string;
  skKpi1Val: string;
  skKpi2: string;
  skKpi2Val: string;
  skKpi3: string;
  skKpi3Val: string;
  skKpi4: string;
  skCta2: string;
  skPill: string;
  skPrice: string;
  skAlt: string;
  skMeta: [string, string, string];
  skGeoTitle: string;
  skTabBadge: string;
  skTabTitle: string;
  skTabHeaders: [string, string, string, string];
  skRows: [string, string, string, string][];
  skFeatBadge: string;
  skFeatTitle: string;
  skFaqBadge: string;
  skFaqTitle: string;

  wcBreadcrumb: string;
  wcBadge1: string;
  wcBadge2: string;
  wcKpi1: string;
  wcKpi2: string;
  wcKpi3: string;
  wcKpi4: string;
  wcSpecsSuffix: string;
  wcCta1Pre: string;
  wcCta1Post: string;
  wcCta2: string;
  wcPill: string;
  wcAlt: string;
  wcMeta: [string, string, string];
  wcGeoTitle: string;
  wcTabBadge: string;
  wcTabTitle: string;
  wcHeaders: [string, string, string, string, string];
  wcRowSuffix: string;
  wcRows: Array<{ band: string; materials: string; channels: string; floor: string }>;
  wcFeatBadge: string;
  wcFeatTitle: string;
  wcFaqBadge: string;
  wcFaqTitle: string;
}

const I18N_LANDING: Record<SupportedLanguage, LandingLocaleUi> = {
  en: {
    cgBreadcrumb: 'Corporate Gifts',
    cgBadge1: 'CORPORATE AWARDS & VIP SETS',
    cgBadge2: 'Years-of-Service · Multi-Plating Split OK',
    cgKpi1: 'Promo Pins & Badges',
    cgKpi2: 'Hard Enamel Pins',
    cgKpi3: 'Digital Proof',
    cgKpi3Val: 'Free in 24h',
    cgKpi4: '2D / 3D Tooling',
    cgCta1: 'Get Free 24h Vector Proof →',
    cgCta2: 'View Cufflinks & Gift Sets →',
    cgPill: 'SERVICE PINS · COINS · CUFFLINKS',
    cgAlt: 'Custom hard enamel years-of-service lapel pins, mint brass anniversary coins, and velvet-boxed cufflink gift sets',
    cgMeta: ['Cloisonne Hard Enamel', '24K Gold / Bronze Plating', 'Velvet Foil Cases'],
    cgGeoTitle: 'Direct Answer: Factory-Direct Corporate Award Pins, Milestone Coins & Menswear Gift Sets',
    cgMatBadge: 'CORPORATE RECOGNITION BUDGET MATRIX',
    cgMatTitle: 'Match Your Corporate Event Tier to Custom Metal Recognition',
    cgMatHeaders: ['Corporate Program Tier', 'Factory Unit Range (500–2,000+ Pcs)', 'Recommended Custom Styles', 'Craft & Packaging Pairing'],
    cgRows: [
      ['Trade Shows, Recruiters & Mass Events', '$0.52 – $1.15 / pc', 'Black-Nickel Enamel Pins ($0.86+), Flag Pins ($0.52+), Credit-Card Stainless Openers ($0.72+)', 'Soft Enamel or CMYK Offset + Custom 400gsm Backing Card (+$0.24/pc)'],
      ['Years-of-Service Milestones (1 / 5 / 10 / 20 Yr)', '$0.99 – $2.70 / pc', 'Cloisonne Hard Enamel Pins ($0.99+), Service Award Pins ($1.03+), Antique Bronze Coins ($2.02+)', 'One Shared Stamping Die ($150 2D) + Split Bronze/Silver/Gold Plating + Magnetic Clasp'],
      ['Executive VIP, Board & Founders Sets', '$3.01 – $8.11 / set', '24K Proof Collector Coins ($4.13+), 3D Logo Cufflinks ($3.01+), Brass Tie Bar + Velvet Gift Set ($6.06+)', 'Sequential Laser Numbering + Optical Coin Capsule + Hinged Velvet Box']
    ],
    cgFeatBadge: 'TOP 8 CORPORATE RECOGNITION SPECS',
    cgFeatTitle: 'Flagship Lapel Pins, Milestone Coins & Executive Menswear Sets',
    cgFaqBadge: 'CORPORATE GIFTING FAQ',
    cgFaqTitle: 'Logo Proofing, Pricing & Event Turnaround Questions',

    skBreadcrumb: 'Sample Kit',
    skBadge1: 'REFERENCE SAMPLES & CUSTOM PROTOTYPES',
    skBadge2: '158 Specs · 7–10 Day Custom Strike',
    skKpi1: 'Craft Kit Dispatch',
    skKpi1Val: '48h Handoff',
    skKpi2: 'Custom Sample Strike',
    skKpi2Val: '7–12 Days',
    skKpi3: 'Digital Vector Proof',
    skKpi3Val: 'Free in 24h',
    skKpi4: 'Courier Consolidation',
    skCta2: 'Custom Price Guide →',
    skPill: 'PHYSICAL EVALUATION DESK',
    skPrice: '158 Metal Craft Specs',
    skAlt: 'Physical evaluation sample kit featuring cloisonne enamel pins, 3D zinc medals, challenge coins, and plating swatches',
    skMeta: ['Enamel & Plating Swatches', '1:1 24h Digital Proof', 'Zhongshan Direct DHL'],
    skGeoTitle: 'Direct Answer: How Custom Pin, Medal & Coin Sampling Works',
    skTabBadge: 'CURATED EVALUATION ASSORTMENTS',
    skTabTitle: '3 Proven Sample Swatch Kits to Inspect Before Bulk Production',
    skTabHeaders: ['Sample Kit Focus', 'Included Archive Craft Pieces', 'Engineering Details Evaluated', 'Turnaround & Dispatch'],
    skRows: [
      ['1. Enamel Craft & Plating Comparison (6 Pcs)', 'Cloisonne Hard Enamel Pin, Black Nickel Soft Enamel Pin, 3D Sculpted Zinc Pin, Spin-Cast Pewter Pin', 'Inspect stone-polished flush enamel vs. recessed soft enamel bevels, Pantone ink gloss, and butterfly vs. locking clasps.', 'Archive finish swatches dispatch in 48h via DHL/FedEx; optional custom die strike in 7–10d.'],
      ['2. Marathon Medal & Coin Weight Pack (4 Pcs)', '3D Marathon Finisher Medal, Bottle Opener Finisher Medal, Antique Bronze Coin, 24K Proof Collector Coin', 'Evaluate 3mm–4mm alloy thickness, 3D sculptural contours, diamond-cut coin edges, and sublimated vs. woven medal ribbons.', 'Consolidated air parcel from Zhongshan Hub with custom ribbon swatch card.'],
      ['3. Trolley Token, Hardware & Retail Card Pack (5 Pcs)', '€1 Euro Trolley Coin, 3D Zinc Keychain, Magnetic Golf Divot Tool, Acrylic Coin Capsule, 400gsm Pin Card', 'Test €1 / UK £1 trolley token sizing, carabiner tension, card thickness, and retail capsule tolerances.', 'Ships together in one tracked parcel with complimentary CAD dieline templates.']
    ],
    skFeatBadge: 'TOP-SAMPLED CUSTOM CRAFT FORMATS',
    skFeatTitle: 'Popular Custom Craft Styles Evaluated Across 11 Collections',
    skFaqBadge: 'SAMPLE & LOGISTICS FAQ',
    skFaqTitle: 'Transparent Policies for Paid Evaluation Samples',

    wcBreadcrumb: 'Wholesale Price Guide',
    wcBadge1: 'FACTORY-DIRECT EXW MATRIX',
    wcBadge2: '158 Custom Craft Specs · 3-Yr Vault',
    wcKpi1: 'Entry Tier (≤$1.00)',
    wcKpi2: 'Core Retail ($1.01–$2.00)',
    wcKpi3: 'Medals & Coins ($2.01–$4)',
    wcKpi4: 'Heavy Badges ($4+)',
    wcSpecsSuffix: 'Specs',
    wcCta1Pre: 'Explore All ',
    wcCta1Post: ' Styles →',
    wcCta2: 'Sample Box Program →',
    wcPill: '3-TIER VOLUME PRICING',
    wcAlt: 'MedalPinSupply custom pin, medal, and challenge coin wholesale price matrix',
    wcMeta: ['MOQ / Mid / 2,000+ Tiers', '2D $120–$180 · 3D $280–$420', '24h Free Vector Proof'],
    wcGeoTitle: 'Direct Answer: Wholesale Custom Pin, Medal & Coin Price Tiers',
    wcTabBadge: 'FACTORY PRICE BAND ARCHITECTURE',
    wcTabTitle: '158 Craft Specifications Grouped by 500-Pc EXW Price Band',
    wcHeaders: ['Price Band (500-Pc EXW)', 'Active Specs', 'Primary Materials & Process', 'Best-Fit Buyer Channels', '2,000+ Tier Floor'],
    wcRowSuffix: 'Custom Styles',
    wcRows: [
      { band: '$0.28 – $1.00 / pc', materials: '400gsm Cardstock, 0.25mm Tinplate, Stamped Iron, Aluminum Loops, Custom Die Trolley Coins', channels: 'Mass event buttons, supermarket trolley coin promos, pin display cards, retail bag hardware', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / pc', materials: 'Cloisonne Hard Enamel, Die-Struck Soft Enamel, Spin-Cast Keychains, Satin Medal Ribbons', channels: 'Corporate service milestones, retail enamel pin lines, brewery openers, tourist fridge magnets', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / pc', materials: 'Hot-Chamber 3D Zamak #3 Zinc Alloy, Brass Divot Tools, Stamped Brass Coin Blanks', channels: 'Marathon & triathlon finisher medals, military & fire department coins, country club golf events', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / pc', materials: 'Thick Dual-Plated Brass Coins, 3D Curved Shield Badges, Trophy Rings & Bullion Patch Sets', channels: 'Law enforcement uniform badges, championship rings, executive boxed cufflink & tie-bar gifts', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'REPRESENTATIVE BENCHMARKS ACROSS ALL 4 TIERS',
    wcFeatTitle: 'Flagship Specifications From $0.24 Cards & Pins to Heavy 3D Shields',
    wcFaqBadge: 'WHOLESALE CATALOG FAQ',
    wcFaqTitle: 'Pricing Tiers, MOQ & Factory Sourcing Questions'
  },
  de: {
    cgBreadcrumb: 'Firmengeschenke',
    cgBadge1: 'FIRMENPREISE & VIP-SETS',
    cgBadge2: 'Dienstjubiläen · Mehrfach-Galvanik auf einer Form',
    cgKpi1: 'Werbe-Pins & Buttons',
    cgKpi2: 'Hartemaille-Pins',
    cgKpi3: 'Digital-Entwurf',
    cgKpi3Val: 'Gratis in 24h',
    cgKpi4: '2D / 3D Formen',
    cgCta1: 'Gratis 24h-Vektor-Entwurf →',
    cgCta2: 'Manschettenknöpfe & Sets →',
    cgPill: 'ANSTECKER · MÜNZEN · MANCHETTEN',
    cgAlt: 'Maßgefertigte Hartemaille-Jubiläumspins, Messing-Münzen und Manschettenknopf-Etuis',
    cgMeta: ['Hartemaille (Cloisonné)', '24K Gold / Bronze', 'Samt-Geschenketuis'],
    cgGeoTitle: 'Direkte Werk-Antwort: Firmen-Pins, Jubiläumsmünzen & VIP-Geschenksets',
    cgMatBadge: 'FIRMEN-BUDGET-MATRIX',
    cgMatTitle: 'Passende Metall-Auszeichnungen für jedes Firmenbudget',
    cgMatHeaders: ['Programm-Stufe', 'Werkspreis (500–2.000+ Stk.)', 'Empfohlene Ausführungen', 'Verfahren & Verpackung'],
    cgRows: [
      ['Messen, Recruiting & Großevents', '$0.52 – $1.15 / Stk.', 'Schwarz-Nickel Emaille-Pins ($0.86+), Flaggen-Pins ($0.52+), Edelstahl-Öffner ($0.72+)', 'Weichemaille / CMYK-Offset + 400g Trägerkarte (+$0.24/Stk.)'],
      ['Dienstjubiläen (1 / 5 / 10 / 20 Jahre)', '$0.99 – $2.70 / Stk.', 'Cloisonné Hartemaille-Pins ($0.99+), Service-Pins ($1.03+), Antik-Bronze-Münzen ($2.02+)', 'Eine 2D-Form ($150) + Split Bronze/Silber/Gold + Magnetverschluss'],
      ['Vorstand, VIP & Gründer-Sets', '$3.01 – $8.11 / Set', '24K-Proof-Münzen ($4.13+), 3D-Manschettenknöpfe ($3.01+), Krawattennadel-Samtset ($6.06+)', 'Fortlaufende Lasernummerierung + Münzkapsel + Samtetui']
    ],
    cgFeatBadge: 'TOP 8 FIRMEN-AUSZEICHNUNGEN',
    cgFeatTitle: 'Beliebte Firmenpins, Jubiläumsmünzen & Manschettensets',
    cgFaqBadge: 'FAQ ZU FIRMEN-ANFERTIGUNGEN',
    cgFaqTitle: 'Fragen zu Entwurf, Staffelpreisen & Lieferzeit',

    skBreadcrumb: 'Musterkoffer',
    skBadge1: 'REFERENZMUSTER & EINZEL-PROTOTYPEN',
    skBadge2: '158 Modelle · 7–10 Tage Sonderanfertigung',
    skKpi1: 'Muster-Versand',
    skKpi1Val: '48h Übergabe',
    skKpi2: 'Eigenes Vorserienmuster',
    skKpi2Val: '7–12 Tage',
    skKpi3: 'Vektor-Korrekturabzug',
    skKpi3Val: 'Gratis in 24h',
    skKpi4: 'Sammelversand',
    skCta2: 'Werkspreisliste →',
    skPill: 'PHYSISCHE MUSTERPRÜFUNG',
    skPrice: '158 Metall-Spezifikationen',
    skAlt: 'Musterkoffer mit Hartemaille-Pins, 3D-Zinkmedaillen, Challenge Coins und Galvanik-Mustern',
    skMeta: ['Emaille- & Galvanikmuster', '1:1 24h Digital-Entwurf', 'Direkt per DHL ab Werk'],
    skGeoTitle: 'Direkte Werk-Antwort: Ablauf für Musterkästen & Sonderprototypen',
    skTabBadge: 'KURATIERTE MUSTERSETS',
    skTabTitle: '3 bewährte Prüfpakete vor Serienstart anfordern',
    skTabHeaders: ['Muster-Schwerpunkt', 'Enthaltene Werksmuster', 'Geprüfte Details', 'Lieferzeit & Versand'],
    skRows: [
      ['1. Emaille & Galvanik-Vergleich (6 Stk.)', 'Hartemaille-Pin, Weichemaille Schwarz-Nickel, 3D-Zink-Pin, Zinnguss-Pin', 'Prüfung von planpolierter Emaille vs. Relief, Pantone-Glanz und Verschlüssen.', 'Referenzmuster in 48h per DHL; eigene Form in 7–10 Tagen.'],
      ['2. Marathon-Medaillen & Münzen (4 Stk.)', '3D-Laufmedaille, Öffner-Medaille, Antik-Bronze-Münze, 24K-Proof-Münze', 'Bewertung von 3–4 mm Stärke, 3D-Tiefe, Diamantschliff-Rand und Bändern.', 'Konsolidiertes Luftpaket inkl. Bandmusterkarte.'],
      ['3. Einkaufswagenchip & Karten-Set (5 Stk.)', '1-Euro Einkaufswagenchip, 3D-Schlüsselanhänger, Golf-Pitchgabel, Kapsel, 400g Karte', 'Prüfung der €1/£1 Maße, Karabinerfedern, Kapseln und Kartonstärke.', 'Komplettpaket mit kostenlosen CAD-Stanzvorlagen.']
    ],
    skFeatBadge: 'HÄUFIG BEMUSTERTE PRODUKTE',
    skFeatTitle: 'Meistgeprüfte Modelle aus unseren 11 Kategorien',
    skFaqBadge: 'MUSTER- & VERSAND-FAQ',
    skFaqTitle: 'Transparente Konditionen für Prüfmuster',

    wcBreadcrumb: 'Werkspreisliste',
    wcBadge1: 'WERKSEIGENE EXW-PREISMATRIX',
    wcBadge2: '158 Fertigungsarten · 3-Jahres-Depot',
    wcKpi1: 'Einstieg (≤$1.00)',
    wcKpi2: 'Kern-Sortiment ($1.01–$2)',
    wcKpi3: 'Medaillen & Coins ($2–$4)',
    wcKpi4: 'Schwer-Abzeichen ($4+)',
    wcSpecsSuffix: 'Modelle',
    wcCta1Pre: 'Alle ',
    wcCta1Post: ' Modelle ansehen →',
    wcCta2: 'Musterprogramm →',
    wcPill: '3-STUFEN-STAFFELPREISE',
    wcAlt: 'Übersicht der Werkspreisstaffeln für Pins, Medaillen und Münzen',
    wcMeta: ['MOQ / 500 / 2.000+ Stufen', '2D $120–$180 · 3D $280–$420', '24h Gratis-Vektorentwurf'],
    wcGeoTitle: 'Direkte Werk-Antwort: Preisstufen ab Werk für Pins, Medaillen & Coins',
    wcTabBadge: 'PREISBAND-ARCHITEKTUR',
    wcTabTitle: '158 Fertigungsspezifikationen nach 500-Stk.-EXW-Preisklasse',
    wcHeaders: ['Preisband (500 Stk. EXW)', 'Modelle', 'Material & Verfahren', 'Typische Einsatzbereiche', 'Ab 2.000 Stk.'],
    wcRowSuffix: 'Varianten',
    wcRows: [
      { band: '$0.28 – $1.00 / Stk.', materials: '400g Karton, 0,25mm Weißblech, Eisen gestanzt, Alu-Karabiner, Einkaufswagenchips', channels: 'Event-Buttons, Supermarkt-Einkaufswagenchips, Trägerkarten, Taschenzubehör', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / Stk.', materials: 'Cloisonné Hartemaille, Weichemaille, Zink-Schlüsselanhänger, Sublimationsbänder', channels: 'Firmenjubiläen, Einzelhandels-Pins, Brauerei-Öffner, Souvenir-Magnete', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / Stk.', materials: 'Zamak #3 3D-Druckguss, Messing-Pitchgabeln, Geprägte Messing-Münzrohlinge', channels: 'Marathon- & Triathlonmedaillen, Feuerwehr- & Militärmünzen, Golf-Turniere', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / Stk.', materials: 'Doppelgalvanisierte Münzen, Gewölbte 3D-Polizeimarken, Meisterschaftsringe', channels: 'Polizei-Dienstabzeichen, Trophäenringe, VIP-Manschettenknopf-Sets im Samtetui', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'BENCHMARKS AUS ALLEN 4 PREISKLASSEN',
    wcFeatTitle: 'Ausgewählte Werksspezifikationen von $0.24 bis 3D-Dienstabzeichen',
    wcFaqBadge: 'PREISLISTE FAQ',
    wcFaqTitle: 'Häufige Fragen zu Staffelpreisen, MOQ & Formenbau'
  },
  fr: {
    cgBreadcrumb: 'Cadeaux d’Entreprise',
    cgBadge1: 'RÉCOMPENSES CORPORATE & COFFRETS VIP',
    cgBadge2: 'Ancienneté · Placages multi-finitions sur 1 moule',
    cgKpi1: 'Pins & Badges Promo',
    cgKpi2: 'Pins Émail Dur',
    cgKpi3: 'Maquette BAT',
    cgKpi3Val: 'Gratuite 24h',
    cgKpi4: 'Moules 2D / 3D',
    cgCta1: 'Recevoir maquette 24h →',
    cgCta2: 'Voir Boutons & Coffrets →',
    cgPill: 'PINS · PIÈCES · BOUTONS DE MANCHETTE',
    cgAlt: 'Pins en émail dur, pièces commémoratives en laiton et coffrets boutons de manchette en velours',
    cgMeta: ['Émail Dur Cloisonné', 'Dorure 24K / Bronze', 'Coffrets Velours'],
    cgGeoTitle: 'Réponse directe : Pins d’ancienneté, pièces d’anniversaire et coffrets VIP usine',
    cgMatBadge: 'MATRICE BUDGET ENTREPRISE',
    cgMatTitle: 'Adaptez votre dotation métallique à chaque niveau d’événement',
    cgMatHeaders: ['Gamme Programme', 'Prix Usine (500–2 000+ pcs)', 'Modèles Recommandés', 'Finition & Emballage'],
    cgRows: [
      ['Salons, Recrutement & Événements', '$0.52 – $1.15 / pc', 'Pins Nickel Noir ($0.86+), Pins Drapeau ($0.52+), Décapsuleurs Inox ($0.72+)', 'Émail souple ou Offset CMJN + Carte 400g (+$0.24/pc)'],
      ['Ancienneté (1 / 5 / 10 / 20 ans)', '$0.99 – $2.70 / pc', 'Pins Émail Dur Cloisonné ($0.99+), Pins Service ($1.03+), Pièces Bronze ($2.02+)', 'Matrice 2D unique ($150) + Placage Bronze/Argent/Or + Fermoir Aimanté'],
      ['Direction, VIP & Fondateurs', '$3.01 – $8.11 / set', 'Pièces Collector 24K ($4.13+), Boutons 3D ($3.01+), Pince Cravate + Coffret ($6.06+)', 'Numérotation laser + Capsule acrylique + Écrin velours']
    ],
    cgFeatBadge: 'TOP 8 RÉFÉRENCES CORPORATE',
    cgFeatTitle: 'Pins de distinction, médaillons et coffrets cadres dirigeants',
    cgFaqBadge: 'FAQ CADEAUX D’ENTREPRISE',
    cgFaqTitle: 'Maquettes BAT, tarifs usine et délais de livraison',

    skBreadcrumb: 'Coffret Échantillons',
    skBadge1: 'ÉCHANTILLONS DE RÉFÉRENCE & PROTOTYPES',
    skBadge2: '158 Procédés · Prototype 7–10 Jours',
    skKpi1: 'Expédition Kit',
    skKpi1Val: 'Sous 48h',
    skKpi2: 'Prototype sur mesure',
    skKpi2Val: '7–12 Jours',
    skKpi3: 'Maquette Vectorielle',
    skKpi3Val: 'Gratuite 24h',
    skKpi4: 'Regroupement DHL/FedEx',
    skCta2: 'Tarifs Grossiste →',
    skPill: 'BUREAU D’ÉVALUATION PHYSIQUE',
    skPrice: '158 Spécifications Métal',
    skAlt: 'Coffret d’échantillons physiques avec pins en émail, médailles 3D et pièces de défi',
    skMeta: ['Nuancier Émail & Placage', 'BAT 1:1 sous 24h', 'Expédition Directe DHL'],
    skGeoTitle: 'Réponse directe : Commander des échantillons ou prototypes personnalisés',
    skTabBadge: 'ASSORTIMENTS D’ÉVALUATION',
    skTabTitle: '3 coffrets d’échantillons éprouvés avant production en série',
    skTabHeaders: ['Focus du Kit', 'Pièces Incluses', 'Points Techniques Évalués', 'Délai & Expédition'],
    skRows: [
      ['1. Comparatif Émail & Placage (6 pcs)', 'Pin Émail Dur, Pin Émail Souple Nickel Noir, Pin Zinc 3D, Pin Étain', 'Polissage affleurant vs relief émail, brillance Pantone et fermoirs.', 'Expédition sous 48h via DHL/FedEx ; prototype dédié en 7–10j.'],
      ['2. Pack Poids Médailles & Pièces (4 pcs)', 'Médaille Marathon 3D, Médaille Décapsuleur, Pièce Bronze, Pièce 24K', 'Épaisseur 3–4mm, relief sculptural, bord diamanté et rubans.', 'Colis aérien consolidé avec nuancier de rubans.'],
      ['3. Jetons Caddie, Visserie & Cartes (5 pcs)', 'Jeton €1, Porte-clé Zinc 3D, Relève-pitch, Capsule Acrylique, Carte 400g', 'Calibrage €1 / £1, tension mousqueton, tolérance capsule.', 'Envoi groupé avec gabarits de découpe CAD offerts.']
    ],
    skFeatBadge: 'FORMATS LES PLUS TESTÉS',
    skFeatTitle: 'Modèles phares évalués à travers 11 collections',
    skFaqBadge: 'FAQ ÉCHANTILLONS & LOGISTIQUE',
    skFaqTitle: 'Conditions transparentes des kits d’évaluation',

    wcBreadcrumb: 'Tarifs Grossiste',
    wcBadge1: 'GRILLE TARIFAIRE USINE EXW',
    wcBadge2: '158 Options · Conservation Moules 3 Ans',
    wcKpi1: 'Entrée (≤$1.00)',
    wcKpi2: 'Cœur Retail ($1.01–$2)',
    wcKpi3: 'Médailles & Coins ($2–$4)',
    wcKpi4: 'Insignes Lourds ($4+)',
    wcSpecsSuffix: 'Modèles',
    wcCta1Pre: 'Explorer les ',
    wcCta1Post: ' modèles →',
    wcCta2: 'Programme Échantillons →',
    wcPill: 'TARIFS DÉGRESSIFS 3 PALIERS',
    wcAlt: 'Matrice tarifaire d’usine pour pins, médailles et pièces de défi',
    wcMeta: ['Paliers MOQ / 500 / 2 000+', '2D $120–$180 · 3D $280–$420', 'BAT Vectoriel Gratuit 24h'],
    wcGeoTitle: 'Réponse directe : Paliers de prix usine pour pins, médailles et pièces',
    wcTabBadge: 'ARCHITECTURE DES GAMMES',
    wcTabTitle: '158 spécifications classées par tranche EXW (base 500 pcs)',
    wcHeaders: ['Tranche EXW (500 pcs)', 'Modèles', 'Matières & Procédés', 'Canaux Adaptés', 'Plancher 2 000+'],
    wcRowSuffix: 'Styles',
    wcRows: [
      { band: '$0.28 – $1.00 / pc', materials: 'Carton 400g, Fer-blanc 0,25mm, Fer estampé, Mousquetons Alu, Jetons caddie', channels: 'Badges événementiels, jetons supermarché, cartes retail, bouclerie', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / pc', materials: 'Émail Dur Cloisonné, Émail Souple, Porte-clés Zinc, Rubans Satin', channels: 'Ancienneté RH, boutiques de pins, décapsuleurs brasserie, aimants', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / pc', materials: 'Zamak #3 3D haute pression, Relève-pitch laiton, Flans laiton', channels: 'Marathons & triathlons, pièces militaires & pompiers, clubs de golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / pc', materials: 'Pièces double placage, Insignes police incurvés 3D, Coffrets boutons manchette', channels: 'Forces de l’ordre, bagues de championnat, cadeaux de direction', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'EXEMPLES REPRÉSENTATIFS DES 4 GAMMES',
    wcFeatTitle: 'Des cartes dès $0.24 aux insignes 3D lourds',
    wcFaqBadge: 'FAQ CATALOGUE USINE',
    wcFaqTitle: 'Paliers de quantité, MOQ et frais de moule'
  },
  nl: {
    cgBreadcrumb: 'Relatiegeschenken',
    cgBadge1: 'BEDRIJFSONDERSCHEIDINGEN & VIP SETS',
    cgBadge2: 'Jubilea · Meerdere finishes op één stempel',
    cgKpi1: 'Promotiepins',
    cgKpi2: 'Harde Emaille Pins',
    cgKpi3: 'Digitale Proefdruk',
    cgKpi3Val: 'Gratis binnen 24u',
    cgKpi4: '2D / 3D Matrijzen',
    cgCta1: 'Gratis 24u Proefdruk →',
    cgCta2: 'Manchetknopen & Sets →',
    cgPill: 'JUBILEUMPINS · MUNTEN · MANCHETKNOPEN',
    cgAlt: 'Maatwerk harde emaille jubileumpins, messing jubileummunten en fluwelen manchetknopsets',
    cgMeta: ['Cloisonné Harde Emaille', '24K Goud / Brons', 'Fluwelen Doosjes'],
    cgGeoTitle: 'Direct Antwoord: Bedrijfspins, jubileummunten & relatiegeschenken uit fabriek',
    cgMatBadge: 'ZAKELIJKE BUDGETMATRIX',
    cgMatTitle: 'Kies de juiste metalen uitvoering voor uw evenementbudget',
    cgMatHeaders: ['Programma-niveau', 'Fabrieksprijs (500–2.000+ st.)', 'Aanbevolen Modellen', 'Afwerking & Verpakking'],
    cgRows: [
      ['Beurzen, Werving & Grote Events', '$0.52 – $1.15 / st', 'Zwart-Nikkel Emaille Pins ($0.86+), Vlagpins ($0.52+), RVS Openers ($0.72+)', 'Zachte emaille / CMYK + 400g achterkaart (+$0.24/st)'],
      ['Dienstjubilea (1 / 5 / 10 / 20 jaar)', '$0.99 – $2.70 / st', 'Cloisonné Harde Emaille ($0.99+), Spelden ($1.03+), Antiek Brons Munten ($2.02+)', '1 Gedeelde 2D-Matrijs ($150) + Brons/Zilver/Goud + Magneetsluiting'],
      ['Directie, VIP & Oprichter Sets', '$3.01 – $8.11 / set', '24K Proof Munten ($4.13+), 3D Manchetknopen ($3.01+), Dasklem Fluwelen Set ($6.06+)', 'Lasernummering + Muntcapsule + Fluwelen Geschenkdoos']
    ],
    cgFeatBadge: 'TOP 8 ZAKELIJKE ERKENNINGEN',
    cgFeatTitle: 'Populaire jubileumpins, munten & manchetknopensets',
    cgFaqBadge: 'VEELGESTELDE VRAGEN',
    cgFaqTitle: 'Proefdrukken, staffelprijzen en levertijden',

    skBreadcrumb: 'Monsterpakket',
    skBadge1: 'REFERENTIEMONSTERS & MAATWERK PROTOTYPES',
    skBadge2: '158 Specs · 7–10 Dagen Maatwerk Monster',
    skKpi1: 'Kit Verzending',
    skKpi1Val: 'Binnen 48u',
    skKpi2: 'Maatwerk Prototype',
    skKpi2Val: '7–12 Dagen',
    skKpi3: 'Vectorproefdruk',
    skKpi3Val: 'Gratis in 24u',
    skKpi4: 'Gecombineerde Koerier',
    skCta2: 'Fabrieksprijslijst →',
    skPill: 'FYSIEKE KWALITEITSBEOORDELING',
    skPrice: '158 Metaal Specificaties',
    skAlt: 'Monsterdoos met cloisonné pins, 3D zinken medailles, challenge coins en plating voorbeelden',
    skMeta: ['Emaille & Plating Stalen', '1:1 24u Digitale Proef', 'Direct DHL uit Zhongshan'],
    skGeoTitle: 'Direct Antwoord: Hoe fysieke proefdozen en maatwerk monsters werken',
    skTabBadge: 'SAMENGESTELDE PROEFPAKKETTEN',
    skTabTitle: '3 beproefde monsterkits voor inspectie vóór serieproductie',
    skTabHeaders: ['Focus van het Pakket', 'Inbegrepen Archiefmonsters', 'Geteste Details', 'Doorlooptijd & Verzending'],
    skRows: [
      ['1. Emaille & Galvanik Vergelijk (6 st.)', 'Cloisonné Pin, Zwart-Nikkel Zachte Pin, 3D Zink Pin, Tin Pin', 'Vlak gepolijst emaille vs. verdiept reliëf, Pantone kleur en sluitingen.', 'Binnen 48u via DHL/FedEx; eigen stempel binnen 7–10d.'],
      ['2. Marathon Medaille & Munt Pakket (4 st.)', '3D Medaille, Opener Medaille, Brons Munt, 24K Proof Munt', '3–4mm dikte, 3D reliëfdiepte, diamantgeslepen rand en linten.', 'Geconsolideerde luchtvracht inclusief lintstalen.'],
      ['3. Winkelwagenmunt & Retailkaart Set (5 st.)', '€1 Muntje, 3D Sleutelhanger, Golf Pitchfork, Muntcapsule, 400g Kaart', 'Test €1 / £1 afmeting, karabijnveer, capsule en kaartdikte.', 'Samen verzonden met gratis CAD-stansmallen.']
    ],
    skFeatBadge: 'MEEST AANGEVRAAGDE MODELLEN',
    skFeatTitle: 'Populaire uitvoeringen uit 11 categorieën',
    skFaqBadge: 'MONSTER & LOGISTIEK FAQ',
    skFaqTitle: 'Heldere voorwaarden voor evaluatiemonsters',

    wcBreadcrumb: 'Groothandelsprijzen',
    wcBadge1: 'DIRECTE EXW FABRIEKSMATRIX',
    wcBadge2: '158 Maatwerk Specs · 3 Jaar Opslag',
    wcKpi1: 'Instap (≤$1.00)',
    wcKpi2: 'Retail Kern ($1.01–$2)',
    wcKpi3: 'Medailles & Munten ($2–$4)',
    wcKpi4: 'Zware Emblemen ($4+)',
    wcSpecsSuffix: 'Specs',
    wcCta1Pre: 'Bekijk alle ',
    wcCta1Post: ' stijlen →',
    wcCta2: 'Monsterpakketten →',
    wcPill: '3-TRAPS STAFFELPRIJZEN',
    wcAlt: 'Groothandelsprijsmatrix voor maatwerk pins, medailles en challenge coins',
    wcMeta: ['MOQ / 500 / 2.000+ Staffels', '2D $120–$180 · 3D $280–$420', '24u Gratis Vectorproef'],
    wcGeoTitle: 'Direct Antwoord: Fabrieksprijsklassen voor pins, medailles & munten',
    wcTabBadge: 'PRIJSKLASSE STRUCTUUR',
    wcTabTitle: '158 uitvoeringen per 500-stuks EXW prijsband',
    wcHeaders: ['Prijsband (500 st. EXW)', 'Modellen', 'Materialen & Techniek', 'Ideale Doelgroepen', 'Vanaf 2.000 st.'],
    wcRowSuffix: 'Stijlen',
    wcRows: [
      { band: '$0.28 – $1.00 / st', materials: '400g Karton, 0.25mm Blik, Gestanst IJzer, Alu Karabijn, Winkelwagenmunten', channels: 'Evenementbuttons, supermarkt winkelwagenmunten, winkelkaarten, tassen', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / st', materials: 'Harde Emaille, Zachte Emaille, 3D Zink Sleutelhangers, Satijnlint', channels: 'Jubileumpins, detailhandel, brouwerij-openers, toeristenmagneten', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / st', materials: 'Zamak #3 3D Gietwerk, Messing Pitchforks, Gestanste Messing Munten', channels: 'Marathons & triatlons, brandweer & defensie munten, golftoernooien', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / st', materials: 'Dubbelgeplateerde Munten, Gebogen Politiebadges, Fluwelen Manchetsets', channels: 'Beveiliging & politie, kampioensringen, directiegeschenken in doos', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'BENCHMARKS UIT ALLE 4 PRIJSLAGEN',
    wcFeatTitle: 'Van $0.24 achterkaarten tot zware 3D dienstinsignes',
    wcFaqBadge: 'GROOTHANDEL FAQ',
    wcFaqTitle: 'Veelgestelde vragen over staffels, MOQ en matrijzen'
  },
  es: {
    cgBreadcrumb: 'Regalos Corporativos',
    cgBadge1: 'RECONOCIMIENTOS Y SETS VIP',
    cgBadge2: 'Antigüedad · Múltiples acabados en un troquel',
    cgKpi1: 'Pines Promocionales',
    cgKpi2: 'Pines Esmalte Duro',
    cgKpi3: 'Boceto Digital',
    cgKpi3Val: 'Gratis en 24h',
    cgKpi4: 'Moldes 2D / 3D',
    cgCta1: 'Solicitar Boceto Gratis 24h →',
    cgCta2: 'Ver Gemelos y Estuches →',
    cgPill: 'PINES · MONEDAS · GEMELOS',
    cgAlt: 'Pines corporativos de esmalte duro, monedas de aniversario y estuches de gemelos en terciopelo',
    cgMeta: ['Esmalte Duro Cloisonné', 'Oro 24K / Bronce', 'Estuches Terciopelo'],
    cgGeoTitle: 'Respuesta directa: Pines, monedas y gemelos corporativos directo de fábrica',
    cgMatBadge: 'MATRIZ DE PRESUPUESTO CORPORATIVO',
    cgMatTitle: 'Elija el acabado metálico adecuado según su evento',
    cgMatHeaders: ['Nivel de Programa', 'Precio Fábrica (500–2,000+ uds)', 'Estilos Recomendados', 'Proceso y Empaque'],
    cgRows: [
      ['Ferias, Eventos y Reclutamiento', '$0.52 – $1.15 / ud', 'Pines Níquel Negro ($0.86+), Pines Bandera ($0.52+), Abridores Acero ($0.72+)', 'Esmalte blando / Offset CMYK + Cartón 400g (+$0.24/ud)'],
      ['Aniversarios Laborales (1–20 años)', '$0.99 – $2.70 / ud', 'Pines Cloisonné ($0.99+), Pines Servicio ($1.03+), Monedas Bronce ($2.02+)', 'Troquel único ($150) + Baño Bronce/Plata/Oro + Cierre Magnético'],
      ['Directivos, VIP y Fundadores', '$3.01 – $8.11 / set', 'Monedas Proof 24K ($4.13+), Gemelos 3D ($3.01+), Set Pasador + Terciopelo ($6.06+)', 'Numeración láser + Cápsula acrílica + Caja terciopelo']
    ],
    cgFeatBadge: 'TOP 8 MODELOS CORPORATIVOS',
    cgFeatTitle: 'Pines de servicio, monedas de aniversario y gemelos ejecutivos',
    cgFaqBadge: 'PREGUNTAS FRECUENTES',
    cgFaqTitle: 'Dudas sobre bocetos, precios y plazos corporativos',

    skBreadcrumb: 'Kit de Muestras',
    skBadge1: 'CAJA DE MUESTRAS Y PROTOTIPOS',
    skBadge2: '158 Especificaciones · Prototipo en 7–10 Días',
    skKpi1: 'Envío de Kit',
    skKpi1Val: 'En 48h',
    skKpi2: 'Muestra Propia',
    skKpi2Val: '7–12 Días',
    skKpi3: 'Boceto Vectorial',
    skKpi3Val: 'Gratis 24h',
    skKpi4: 'Envío Consolidado',
    skCta2: 'Guía de Precios →',
    skPill: 'MESA DE EVALUACIÓN FÍSICA',
    skPrice: '158 Especificaciones Metal',
    skAlt: 'Kit físico de muestras con pines de esmalte, medallas 3D y monedas conmemorativas',
    skMeta: ['Muestras Esmalte y Baños', 'Boceto 1:1 en 24h', 'DHL Directo Zhongshan'],
    skGeoTitle: 'Respuesta directa: Cómo solicitar cajas de muestras y prototipos',
    skTabBadge: 'KITS DE EVALUACIÓN',
    skTabTitle: '3 paquetes probados para inspeccionar antes de producir en masa',
    skTabHeaders: ['Enfoque del Kit', 'Piezas de Archivo Incluidas', 'Detalles Técnicos Evaluados', 'Plazo y Envío'],
    skRows: [
      ['1. Esmaltes y Galvanizados (6 pzs)', 'Pin Esmalte Duro, Pin Níquel Negro, Pin Zinc 3D, Pin Peltre', 'Brillo plano vs relieve táctil, tonos Pantone y cierres.', 'Envío 48h por DHL/FedEx; troquel propio en 7–10 días.'],
      ['2. Medallas Maratón y Monedas (4 pzs)', 'Medalla 3D, Medalla Abridor, Moneda Bronce, Moneda 24K Proof', 'Espesor 3–4mm, relieve 3D, cantos diamantados y cintas.', 'Paquete aéreo consolidado con muestrario de cintas.'],
      ['3. Fichas Carro y Empaque (5 pzs)', 'Ficha €1, Llavero Zinc 3D, Arreglapiques Golf, Cápsula, Cartón 400g', 'Ajuste €1 / £1, tensión del mosquetón y grosor de cartón.', 'Incluye plantillas troquel CAD gratuitas.']
    ],
    skFeatBadge: 'MODELOS MÁS SOLICITADOS',
    skFeatTitle: 'Estilos populares evaluados en nuestras 11 líneas',
    skFaqBadge: 'FAQ DE MUESTRAS Y ENVÍOS',
    skFaqTitle: 'Políticas claras para muestras de evaluación',

    wcBreadcrumb: 'Precios Mayoristas',
    wcBadge1: 'MATRIZ DIRECTA DE FÁBRICA EXW',
    wcBadge2: '158 Opciones · Archivo de Moldes 3 Años',
    wcKpi1: 'Entrada (≤$1.00)',
    wcKpi2: 'Retail Central ($1.01–$2)',
    wcKpi3: 'Medallas y Monedas ($2–$4)',
    wcKpi4: 'Insignias Pesadas ($4+)',
    wcSpecsSuffix: 'Opciones',
    wcCta1Pre: 'Ver los ',
    wcCta1Post: ' estilos →',
    wcCta2: 'Programa de Muestras →',
    wcPill: 'TARIFAS POR 3 TRAMOS DE VOLUMEN',
    wcAlt: 'Lista de precios mayoristas para pines, medallas y monedas personalizadas',
    wcMeta: ['Tramos MOQ / 500 / 2,000+', '2D $120–$180 · 3D $280–$420', 'Boceto Vectorial Gratis 24h'],
    wcGeoTitle: 'Respuesta directa: Tramos de precio directos de fábrica EXW',
    wcTabBadge: 'BANDAS DE PRECIO',
    wcTabTitle: '158 especificaciones agrupadas por rango EXW (500 uds)',
    wcHeaders: ['Rango (500 uds EXW)', 'Modelos', 'Materiales y Procesos', 'Sectores Ideales', 'Mínimo 2,000+'],
    wcRowSuffix: 'Estilos',
    wcRows: [
      { band: '$0.28 – $1.00 / ud', materials: 'Cartón 400g, Hojalata 0.25mm, Hierro Estampado, Aluminio, Fichas €1', channels: 'Chapas de eventos, fichas de supermercado, cartones retail', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / ud', materials: 'Esmalte Duro Cloisonné, Esmalte Blando, Llaveros Zinc, Cintas Satín', channels: 'Antigüedad laboral, líneas de pines, abridores cerveceros, imanes', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / ud', materials: 'Fundición 3D Zamak #3, Arreglapiques Latón, Monedas Latón', channels: 'Maratones y triatlones, monedas militares/policiales, torneos golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / ud', materials: 'Monedas Doble Baño, Placas Curvas 3D, Anillos y Conjuntos Terciopelo', channels: 'Placas policiales, anillos de campeonato, regalos ejecutivos', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'EJEMPLOS EN LAS 4 CATEGORÍAS',
    wcFeatTitle: 'Desde tarjetas a $0.24 hasta placas 3D profesionales',
    wcFaqBadge: 'FAQ CATÁLOGO MAYORISTA',
    wcFaqTitle: 'Dudas sobre tramos, MOQ y costos de molde'
  },
  it: {
    cgBreadcrumb: 'Regali Aziendali',
    cgBadge1: 'PREMI AZIENDALI & SET VIP',
    cgBadge2: 'Anzianità · Più finiture sullo stesso stampo',
    cgKpi1: 'Spille Promo',
    cgKpi2: 'Smalto Duro',
    cgKpi3: 'Bozza Digitale',
    cgKpi3Val: 'Gratis in 24h',
    cgKpi4: 'Stampi 2D / 3D',
    cgCta1: 'Ricevi Bozza Gratis 24h →',
    cgCta2: 'Vedi Gemelli e Cofanetti →',
    cgPill: 'SPILLE · MONETE · GEMELLI',
    cgAlt: 'Spille aziendali smalto duro, monete anniversario in ottone e cofanetti gemelli in velluto',
    cgMeta: ['Smalto Duro Cloisonné', 'Oro 24K / Bronzo', 'Cofanetti in Velluto'],
    cgGeoTitle: 'Risposta diretta: Spille aziendali, monete e gemelli direttamente dalla fabbrica',
    cgMatBadge: 'MATRICE BUDGET AZIENDALE',
    cgMatTitle: 'Abbina la fascia di evento alla giusta lavorazione metallica',
    cgMatHeaders: ['Livello Programma', 'Prezzo Fabbrica (500–2.000+ pz)', 'Modelli Consigliati', 'Lavorazione e Packaging'],
    cgRows: [
      ['Fiere, Recruiting e Grandi Eventi', '$0.52 – $1.15 / pz', 'Spille Nichel Nero ($0.86+), Spille Bandiera ($0.52+), Apribottiglie Inox ($0.72+)', 'Smalto morbido / Offset CMYK + Cartoncino 400g (+$0.24/pz)'],
      ['Premi Anzianità (1–20 anni)', '$0.99 – $2.70 / pz', 'Spille Cloisonné ($0.99+), Service Pins ($1.03+), Monete Bronzo ($2.02+)', 'Conio condiviso ($150) + Placcatura Bronzo/Argento/Oro + Magnete'],
      ['Dirigenti, VIP e Fondatori', '$3.01 – $8.11 / set', 'Monete Proof 24K ($4.13+), Gemelli 3D ($3.01+), Set Fermacravatta Velluto ($6.06+)', 'Numerazione laser + Capsula acrilica + Scatola velluto']
    ],
    cgFeatBadge: 'TOP 8 ARTICOLI AZIENDALI',
    cgFeatTitle: 'Spille premio, monete celebrative e set uomo eleganti',
    cgFaqBadge: 'FAQ REGALI AZIENDALI',
    cgFaqTitle: 'Domande su bozze grafiche, listini e consegne',

    skBreadcrumb: 'Kit Campioni',
    skBadge1: 'CAMPIONARI FISICI & PROTOTIPI DEDICATI',
    skBadge2: '158 Specifiche · Prototipo in 7–10 Giorni',
    skKpi1: 'Spedizione Kit',
    skKpi1Val: 'Entro 48h',
    skKpi2: 'Prototipo su misura',
    skKpi2Val: '7–12 Giorni',
    skKpi3: 'Bozza Vettoriale',
    skKpi3Val: 'Gratis 24h',
    skKpi4: 'Corriere Consolidato',
    skCta2: 'Listino Fabbrica →',
    skPill: 'VALUTAZIONE QUALITÀ DAL VIVO',
    skPrice: '158 Lavorazioni Metallo',
    skAlt: 'Kit di valutazione con spille smaltate, medaglie 3D, monete e campioni galvanici',
    skMeta: ['Campioni Smalti e Bagni', 'Bozza 1:1 in 24h', 'DHL Diretto Zhongshan'],
    skGeoTitle: 'Risposta diretta: Come ordinare cofanetti campioni e prototipi',
    skTabBadge: 'ASSORTIMENTI DI PROVA',
    skTabTitle: '3 kit testati per ispezionare materiali e finiture prima della produzione',
    skTabHeaders: ['Focus del Kit', 'Campioni d’Archivio Inclusi', 'Dettagli Verificati', 'Tempi e Spedizione'],
    skRows: [
      ['1. Confronto Smalti e Finiture (6 pz)', 'Spilla Smalto Duro, Spilla Nichel Nero, Spilla Zinco 3D, Spilla Peltro', 'Lucidatura a filo vs rilievo, colori Pantone e fermagli.', 'Spedito in 48h con DHL/FedEx; conio dedicato in 7–10 gg.'],
      ['2. Pack Peso Medaglie & Monete (4 pz)', 'Medaglia Maratona 3D, Medaglia Apribottiglie, Moneta Bronzo, Moneta 24K', 'Spessore 3–4mm, profondità 3D, bordo diamantato e nastri.', 'Spedizione aerea consolidata con campionario nastri.'],
      ['3. Gettoni Carrello & Cartoncini (5 pz)', 'Gettone €1, Portachiavi 3D, Alzapitch Golf, Capsula, Cartoncino 400g', 'Tolleranze €1 / £1, molla moschettone, spessore carta.', 'Inclusi tracciati fustella CAD gratuiti.']
    ],
    skFeatBadge: 'FORMATI PIÙ CAMPIONATI',
    skFeatTitle: 'Modelli più valutati nelle nostre 11 linee',
    skFaqBadge: 'FAQ CAMPIONI E LOGISTICA',
    skFaqTitle: 'Condizioni chiare per l’invio dei campioni',

    wcBreadcrumb: 'Listino Ingrosso',
    wcBadge1: 'MATRICE PREZZI EXW DI FABBRICA',
    wcBadge2: '158 Specifiche · Stampi Custoditi 3 Anni',
    wcKpi1: 'Fascia Base (≤$1.00)',
    wcKpi2: 'Retail ($1.01–$2.00)',
    wcKpi3: 'Medaglie e Monete ($2–$4)',
    wcKpi4: 'Distintivi 3D ($4+)',
    wcSpecsSuffix: 'Modelli',
    wcCta1Pre: 'Esplora i ',
    wcCta1Post: ' modelli →',
    wcCta2: 'Programma Campioni →',
    wcPill: '3 SCAGLIONI DI QUANTITÀ',
    wcAlt: 'Listino prezzi di fabbrica per spille, medaglie e monete',
    wcMeta: ['Scaglioni MOQ / 500 / 2.000+', '2D $120–$180 · 3D $280–$420', 'Bozza Vettoriale Gratis 24h'],
    wcGeoTitle: 'Risposta diretta: Fasce di prezzo EXW direttamente dallo stabilimento',
    wcTabBadge: 'FASCE DI PREZZO EXW',
    wcTabTitle: '158 specifiche suddivise per fascia di prezzo (500 pz)',
    wcHeaders: ['Fascia (500 pz EXW)', 'Modelli', 'Materiali e Processi', 'Canali Ideali', 'Minimo 2.000+'],
    wcRowSuffix: 'Stili',
    wcRows: [
      { band: '$0.28 – $1.00 / pz', materials: 'Cartoncino 400g, Latta 0,25mm, Ferro Stampato, Moschettoni Alluminio, Gettoni', channels: 'Spille eventi, gettoni carrello supermercato, espositori retail', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / pz', materials: 'Smalto Duro Cloisonné, Smalto Morbido, Portachiavi Zinco, Nastri Raso', channels: 'Anzianità aziendale, spille boutique, apribottiglie, magneti souvenir', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / pz', materials: 'Zama #3 Pressofusione 3D, Alzapitch Ottone, Tondelli Ottone', channels: 'Maratone e triathlon, monete militari/vigili del fuoco, club golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / pz', materials: 'Monete Doppia Placcatura, Scudi Polizia 3D, Anelli e Set Velluto', channels: 'Distintivi sicurezza, anelli celebrativi, cofanetti direzionali', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'BENCHMARK DELLE 4 FASCE',
    wcFeatTitle: 'Dalle schede a $0.24 fino agli scudi 3D pesanti',
    wcFaqBadge: 'FAQ CATALOGO INGROSSO',
    wcFaqTitle: 'Domande su scaglioni, MOQ e costi stampo'
  },
  pt: {
    cgBreadcrumb: 'Brindes Corporativos',
    cgBadge1: 'PRÊMIOS CORPORATIVOS & KITS VIP',
    cgBadge2: 'Tempo de Casa · Múltiplos banhos no mesmo molde',
    cgKpi1: 'Pins Promocionais',
    cgKpi2: 'Pins Esmalte Duro',
    cgKpi3: 'Prova Digital',
    cgKpi3Val: 'Grátis em 24h',
    cgKpi4: 'Moldes 2D / 3D',
    cgCta1: 'Pedir Arte Grátis 24h →',
    cgCta2: 'Ver Abotoaduras e Estojos →',
    cgPill: 'PINS · MOEDAS · ABOTOADURAS',
    cgAlt: 'Pins corporativos em esmalte duro, moedas comemorativas e kits de abotoaduras em veludo',
    cgMeta: ['Esmalte Duro Cloisonné', 'Ouro 24K / Bronze', 'Estojos em Veludo'],
    cgGeoTitle: 'Resposta direta: Pins, moedas e abotoaduras corporativas direto da fábrica',
    cgMatBadge: 'MATRIZ DE ORÇAMENTO CORPORATIVO',
    cgMatTitle: 'Combine a categoria do evento com o acabamento metálico ideal',
    cgMatHeaders: ['Nível do Programa', 'Faixa de Fábrica (500–2.000+ un)', 'Modelos Recomendados', 'Acabamento e Embalagem'],
    cgRows: [
      ['Feiras, Recrutamento e Eventos', '$0.52 – $1.15 / un', 'Pins Níquel Preto ($0.86+), Pins Bandeira ($0.52+), Abridores Inox ($0.72+)', 'Esmalte macio / Offset CMYK + Cartela 400g (+$0.24/un)'],
      ['Marcos de Tempo de Casa (1–20 anos)', '$0.99 – $2.70 / un', 'Pins Cloisonné ($0.99+), Serviço ($1.03+), Moedas Bronze ($2.02+)', 'Matriz única ($150) + Banho Bronze/Prata/Ouro + Imã'],
      ['Diretoria, VIP e Fundadores', '$3.01 – $8.11 / kit', 'Moedas Proof 24K ($4.13+), Abotoaduras 3D ($3.01+), Kit Veludo Gravata ($6.06+)', 'Numeração a laser + Cápsula acrílica + Estojo veludo']
    ],
    cgFeatBadge: 'TOP 8 MODELOS CORPORATIVOS',
    cgFeatTitle: 'Pins de reconhecimento, moedas e conjuntos executivos',
    cgFaqBadge: 'FAQ CORPORATIVO',
    cgFaqTitle: 'Dúvidas sobre arte, preços e prazos de entrega',

    skBreadcrumb: 'Kit de Amostras',
    skBadge1: 'AMOSTRAS FÍSICAS E PROTÓTIPOS',
    skBadge2: '158 Modelos · Protótipo em 7–10 Dias',
    skKpi1: 'Envio do Kit',
    skKpi1Val: 'Em 48h',
    skKpi2: 'Protótipo Próprio',
    skKpi2Val: '7–12 Dias',
    skKpi3: 'Prova Vetorial',
    skKpi3Val: 'Grátis 24h',
    skKpi4: 'Envio Consolidado',
    skCta2: 'Tabela Atacado →',
    skPill: 'AVALIAÇÃO FÍSICA DE FÁBRICA',
    skPrice: '158 Especificações Metal',
    skAlt: 'Kit de amostras físicas com pins de esmalte, medalhas 3D e moedas comemorativas',
    skMeta: ['Amostras Esmalte e Banho', 'Arte 1:1 em 24h', 'DHL Direto Zhongshan'],
    skGeoTitle: 'Resposta direta: Como funcionam as caixas de amostra e protótipos',
    skTabBadge: 'SELEÇÕES DE AVALIAÇÃO',
    skTabTitle: '3 kits aprovados para inspecionar antes da produção em massa',
    skTabHeaders: ['Foco do Kit', 'Peças de Arquivo Inclusas', 'Detalhes Avaliados', 'Prazo e Envio'],
    skRows: [
      ['1. Comparativo Esmalte e Banhos (6 un)', 'Pin Esmalte Duro, Pin Níquel Preto, Pin Zinco 3D, Pin Estanho', 'Polimento nivelado vs relevo, brilho Pantone e fechos.', 'Despacho 48h via DHL/FedEx; molde próprio em 7–10d.'],
      ['2. Kit Peso Medalhas e Moedas (4 un)', 'Medalha Maratona 3D, Medalha Abridor, Moeda Bronze, Moeda 24K', 'Espessura 3–4mm, relevo 3D, bordas diamantadas e fitas.', 'Pacote aéreo consolidado com amostras de fitas.'],
      ['3. Fichas Carrinho e Cartelas (5 un)', 'Ficha €1, Chaveiro 3D, Garfo Divot Golfe, Cápsula, Cartela 400g', 'Medidas €1 / £1, mola do mosquetão e gramatura da cartela.', 'Enviado com gabaritos CAD gratuitos.']
    ],
    skFeatBadge: 'FORMATOS MAIS AVALIADOS',
    skFeatTitle: 'Estilos populares testados em nossas 11 coleções',
    skFaqBadge: 'FAQ DE AMOSTRAS E LOGÍSTICA',
    skFaqTitle: 'Políticas transparentes para amostras pagas',

    wcBreadcrumb: 'Tabela Atacado',
    wcBadge1: 'MATRIZ DIRETA DE FÁBRICA EXW',
    wcBadge2: '158 Modelos · Moldes Guardados 3 Anos',
    wcKpi1: 'Entrada (≤$1.00)',
    wcKpi2: 'Varejo Central ($1.01–$2)',
    wcKpi3: 'Medalhas e Moedas ($2–$4)',
    wcKpi4: 'Distintivos 3D ($4+)',
    wcSpecsSuffix: 'Modelos',
    wcCta1Pre: 'Explorar os ',
    wcCta1Post: ' estilos →',
    wcCta2: 'Programa de Amostras →',
    wcPill: '3 FAIXAS DE QUANTIDADE',
    wcAlt: 'Tabela de preços atacado de fábrica para pins, medalhas e moedas',
    wcMeta: ['Faixas MOQ / 500 / 2.000+', '2D $120–$180 · 3D $280–$420', 'Prova Vetorial Grátis 24h'],
    wcGeoTitle: 'Resposta direta: Faixas de preço EXW direto da fábrica',
    wcTabBadge: 'ARQUITETURA DE PREÇOS',
    wcTabTitle: '158 especificações agrupadas por faixa EXW (500 un)',
    wcHeaders: ['Faixa (500 un EXW)', 'Modelos', 'Materiais e Processos', 'Canais Indicados', 'Mínimo 2.000+'],
    wcRowSuffix: 'Estilos',
    wcRows: [
      { band: '$0.28 – $1.00 / un', materials: 'Cartão 400g, Flandres 0,25mm, Ferro Estampado, Alumínio, Fichas €1', channels: 'Bottons de eventos, fichas de supermercado, cartelas varejo', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / un', materials: 'Esmalte Duro Cloisonné, Macio, Chaveiros Zinco, Fitas Cetim', channels: 'Premiações de tempo de casa, pins de loja, abridores, ímãs', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / un', materials: 'Zamak #3 Injeção 3D, Divots de Latão, Moedas de Latão', channels: 'Maratonas e triatlos, moedas militares/bombeiros, golfe', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / un', materials: 'Moedas Banho Duplo, Distintivos 3D Curvos, Anéis e Kits Veludo', channels: 'Segurança pública, anéis campeões, presentes diretoria', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'EXEMPLOS NAS 4 FAIXAS',
    wcFeatTitle: 'De cartelas a $0.24 até distintivos 3D pesados',
    wcFaqBadge: 'FAQ CATÁLOGO ATACADO',
    wcFaqTitle: 'Dúvidas sobre faixas, MOQ e moldes'
  },
  sv: {
    cgBreadcrumb: 'Företagsgåvor',
    cgBadge1: 'FÖRETAGSUTMÄRKELSER & VIP-SET',
    cgBadge2: 'Tjänsteår · Flera pläteringar på ett verktyg',
    cgKpi1: 'Eventpins',
    cgKpi2: 'Hård emalj-pins',
    cgKpi3: 'Digital skiss',
    cgKpi3Val: 'Gratis inom 24h',
    cgKpi4: '2D / 3D verktyg',
    cgCta1: 'Få gratis 24h skiss →',
    cgCta2: 'Se manschettknappar & set →',
    cgPill: 'PINS · MYNT · MANSCHETTKNAPPAR',
    cgAlt: 'Specialtillverkade hårda emaljpins, jubileumsmynt i mässing och sammetset med manschettknappar',
    cgMeta: ['Cloisonné hård emalj', '24K guld / brons', 'Sammetsetuier'],
    cgGeoTitle: 'Direkt svar: Företagspins, jubileumsmynt & VIP-presentaskar från fabrik',
    cgMatBadge: 'BUDGETMATRIS FÖR FÖRETAG',
    cgMatTitle: 'Anpassa metallutförandet efter er eventbudget',
    cgMatHeaders: ['Programnivå', 'Fabrikspris (500–2 000+ st)', 'Rekommenderade modeller', 'Teknik & förpackning'],
    cgRows: [
      ['Mässor, rekrytering & storevent', '$0.52 – $1.15 / st', 'Svartnickel emaljpins ($0.86+), Flaggpins ($0.52+), Stålöppnare ($0.72+)', 'Mjuk emalj / CMYK + 400g baksideskort (+$0.24/st)'],
      ['Tjänsteårsjubileum (1–20 år)', '$0.99 – $2.70 / st', 'Cloisonné hård emalj ($0.99+), Jubileumspins ($1.03+), Bronsmynt ($2.02+)', 'Ett delat 2D-verktyg ($150) + Brons/Silver/Guld + Magnetfäste'],
      ['Ledning, VIP & grundarset', '$3.01 – $8.11 / set', '24K proofmynt ($4.13+), 3D-manschettknappar ($3.01+), Sammetset ($6.06+)', 'Lasernumrering + Akrylkapsel + Sammetsetui']
    ],
    cgFeatBadge: 'TOP 8 FÖRETAGSPRODUKTER',
    cgFeatTitle: 'Populära jubileumspins, mynt & presentaskar',
    cgFaqBadge: 'VANLIGA FRÅGOR',
    cgFaqTitle: 'Frågor om korrektur, priser och leveranstid',

    skBreadcrumb: 'Provlåda',
    skBadge1: 'REFERENSPROVER & EGNA PROTOTYPER',
    skBadge2: '158 Modeller · 7–10 dagars specialprov',
    skKpi1: 'Utskick av provkit',
    skKpi1Val: 'Inom 48h',
    skKpi2: 'Eget provslag',
    skKpi2Val: '7–12 dagar',
    skKpi3: 'Vektorskiss',
    skKpi3Val: 'Gratis 24h',
    skKpi4: 'Samfrakt express',
    skCta2: 'Prisguide →',
    skPill: 'FYSISK KVALITETSGRANSKNING',
    skPrice: '158 metallmodeller',
    skAlt: 'Fysisk provlåda med cloisonné emaljpins, 3D-medaljer och mynt',
    skMeta: ['Emalj- & pläteringsprover', '1:1 24h skiss', 'Direkt DHL från Zhongshan'],
    skGeoTitle: 'Direkt svar: Så beställer du provlådor och egna prototyper',
    skTabBadge: 'UTVALDA PROVPAKET',
    skTabTitle: '3 beprövade provkit att granska före serieproduktion',
    skTabHeaders: ['Fokusområde', 'Inkluderade referensprover', 'Detaljer som testas', 'Tid & frakt'],
    skRows: [
      ['1. Emalj & plätering (6 st)', 'Hård emalj-pin, Svartnickel mjuk emalj, 3D zink-pin, Tenn-pin', 'Planpolerad yta mot relief, Pantone-nyanser och lås.', 'Skickas inom 48h med DHL/FedEx; eget prov 7–10d.'],
      ['2. Medaljvikt & myntpaket (4 st)', '3D maratonmedalj, Öppnarmedalj, Bronsmynt, 24K proofmynt', '3–4mm tjocklek, 3D-relief, diamantskuren kant & band.', 'Samlad flygfrakt med bandprover.'],
      ['3. Kundvagnsmynt & kort (5 st)', '€1 mynt, 3D-nyckelring, Greengaffel, Myntkapsel, 400g kort', '€1/£1 mått, karbinhake, kapseltolerans och papper.', 'Levereras med kostnadsfria CAD-stansmallar.']
    ],
    skFeatBadge: 'POPULÄRASTE PROVMODELLERNA',
    skFeatTitle: 'Vanliga modeller ur våra 11 kollektioner',
    skFaqBadge: 'PROV & FRAKT FAQ',
    skFaqTitle: 'Tydliga villkor för utvärderingsprover',

    wcBreadcrumb: 'Prisguide Grossist',
    wcBadge1: 'FABRIKSDIREKT EXW-MATRIS',
    wcBadge2: '158 Specifikationer · 3-års arkiv',
    wcKpi1: 'Insteg (≤$1.00)',
    wcKpi2: 'Kärnsortiment ($1.01–$2)',
    wcKpi3: 'Medaljer & mynt ($2–$4)',
    wcKpi4: 'Tunga märken ($4+)',
    wcSpecsSuffix: 'Modeller',
    wcCta1Pre: 'Se alla ',
    wcCta1Post: ' modeller →',
    wcCta2: 'Provprogram →',
    wcPill: '3 VOLYMPRISNIVÅER',
    wcAlt: 'Prisöversikt från fabrik för pins, medaljer och challenge coins',
    wcMeta: ['MOQ / 500 / 2 000+ nivåer', '2D $120–$180 · 3D $280–$420', 'Gratis 24h vektorskiss'],
    wcGeoTitle: 'Direkt svar: Fabriksprisklasser för pins, medaljer & mynt',
    wcTabBadge: 'PRISKLASSER',
    wcTabTitle: '158 modeller grupperade efter 500-st EXW-prisband',
    wcHeaders: ['Prisband (500 st EXW)', 'Modeller', 'Material & teknik', 'Lämpliga användare', 'Från 2 000 st'],
    wcRowSuffix: 'Stilar',
    wcRows: [
      { band: '$0.28 – $1.00 / st', materials: '400g kartong, 0,25mm plåt, Präglat järn, Alu-hakar, Kundvagnspolletter', channels: 'Eventbuttons, matbutikspolletter, butikskort, väskbeslag', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / st', materials: 'Cloisonné hård emalj, Mjuk emalj, Zink-nyckelringar, Satinband', channels: 'Företagsjubileer, butikspins, bryggeriöppnare, kylskåpsmagneter', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / st', materials: 'Zamak #3 3D-gjutning, Greengafflar i mässing, Myntämnen', channels: 'Maraton & triathlon, militär- & brandkårsmynt, golftävlingar', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / st', materials: 'Tvåtonsmynt, Välvda polisbrickor 3D, Mästareringar & set', channels: 'Väktare & polis, mästerskap, exklusiva VIP-presentaskar', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'RIKTPRISER FRÅN ALLA 4 NIVÅER',
    wcFeatTitle: 'Från $0.24 kort & pins till tunga 3D-märken',
    wcFaqBadge: 'GROSSIST FAQ',
    wcFaqTitle: 'Frågor om pristrappor, MOQ & verktygsavgifter'
  },
  da: {
    cgBreadcrumb: 'Firmagaver',
    cgBadge1: 'FIRMAUDMÆRKELSER & VIP-SÆT',
    cgBadge2: 'Jubilæer · Flere pletteringer på ét værktøj',
    cgKpi1: 'Eventpins',
    cgKpi2: 'Hård emalje pins',
    cgKpi3: 'Digital skitse',
    cgKpi3Val: 'Gratis inden 24t',
    cgKpi4: '2D / 3D værktøj',
    cgCta1: 'Få gratis 24t skitse →',
    cgCta2: 'Se manchetknapper & sæt →',
    cgPill: 'PINS · MØNTER · MANCHETKNAPPER',
    cgAlt: 'Specialfremstillede hårde emalje jubilæumspins, messingmønter og fløjlsgaveæsker',
    cgMeta: ['Cloisonné hård emalje', '24K guld / bronze', 'Fløjlsgaveæsker'],
    cgGeoTitle: 'Direkte svar: Firmapins, jubilæumsmønter & VIP-gavesæt fra fabrik',
    cgMatBadge: 'FIRMABUDGET-MATRIX',
    cgMatTitle: 'Tilpas metalkvaliteten til jeres eventbudget',
    cgMatHeaders: ['Programniveau', 'Fabrikspris (500–2.000+ stk.)', 'Anbefalede modeller', 'Håndværk & emballage'],
    cgRows: [
      ['Messer, rekruttering & store events', '$0.52 – $1.15 / stk.', 'Sort-nikkel pins ($0.86+), Flagpins ($0.52+), Stål oplukkere ($0.72+)', 'Blød emalje / CMYK + 400g bagsidekort (+$0.24/stk.)'],
      ['Anciennitetsjubilæer (1–20 år)', '$0.99 – $2.70 / stk.', 'Cloisonné pins ($0.99+), Jubilæumspins ($1.03+), Bronzemønter ($2.02+)', 'Ét delt 2D-stempel ($150) + Bronze/Sølv/Guld + Magnetlås'],
      ['Direktion, VIP & stiftere', '$3.01 – $8.11 / sæt', '24K proof-mønter ($4.13+), 3D manchetknapper ($3.01+), Fløjlssæt ($6.06+)', 'Lasernummerering + Akrylkapsel + Fløjlsæske']
    ],
    cgFeatBadge: 'TOP 8 FIRMAARTIKLER',
    cgFeatTitle: 'Flagskibs-pins, jubilæumsmønter & herresæt',
    cgFaqBadge: 'OFTE STILLEDE SPØRGSMÅL',
    cgFaqTitle: 'Spørgsmål om korrektur, priser og levering',

    skBreadcrumb: 'Prøveæske',
    skBadge1: 'REFERENCEPRØVER & EGNE PROTOTYPER',
    skBadge2: '158 Modeller · 7–10 dages specialprøve',
    skKpi1: 'Afsendelse af kit',
    skKpi1Val: 'Inden 48t',
    skKpi2: 'Egen prototype',
    skKpi2Val: '7–12 dage',
    skKpi3: 'Vektorskitse',
    skKpi3Val: 'Gratis 24t',
    skKpi4: 'Samlet kurerfragt',
    skCta2: 'Engros prisliste →',
    skPill: 'FYSISK KVALITETSVURDERING',
    skPrice: '158 metalspecifikationer',
    skAlt: 'Prøveæske med emaljepins, 3D-zinkmedaljer, challenge coins og pletteringsprøver',
    skMeta: ['Emalje- & overfladeprøver', '1:1 24t digital udkast', 'Direkte DHL fra Zhongshan'],
    skGeoTitle: 'Direkte svar: Sådan bestiller du prøveæsker og prototyper',
    skTabBadge: 'UDVALGTE PRØVESÆT',
    skTabTitle: '3 gennemtestede prøvesæt til inspektion før masseproduktion',
    skTabHeaders: ['Sættets fokus', 'Inkluderede arkivprøver', 'Tekniske detaljer', 'Tid & forsendelse'],
    skRows: [
      ['1. Emalje & overflader (6 stk.)', 'Hård emalje-pin, Sort-nikkel blød pin, 3D zink-pin, Tin-pin', 'Planpoleret emalje vs. relief, Pantone-glans og låse.', 'Sendes på 48t via DHL/FedEx; eget værktøj på 7–10d.'],
      ['2. Medaljevægt & møntpakke (4 stk.)', '3D maratonmedalje, Oplukkermedalje, Bronzemønt, 24K proofmønt', '3–4mm tykkelse, 3D-dybde, diamantslebet kant og bånd.', 'Samlet luftpakke med båndprøvekort.'],
      ['3. Indkøbsvogn-pollet & kort (5 stk.)', '€1 indkøbsmønt, 3D nøglering, Golf pitchfork, Kapsel, 400g kort', '€1/£1 mål, karabinfjeder, kapselpasform og karton.', 'Sendes med gratis CAD-udstansningsskabeloner.']
    ],
    skFeatBadge: 'MEST TESTEDE MODELLER',
    skFeatTitle: 'Populære modeller fra vores 11 kollektioner',
    skFaqBadge: 'PRØVE & FRAGT FAQ',
    skFaqTitle: 'Klare vilkår for prøvebestilling',

    wcBreadcrumb: 'Engros prisliste',
    wcBadge1: 'FABRIKSDIREKTE EXW-PRISMATRIX',
    wcBadge2: '158 Specifikationer · 3-års formarkiv',
    wcKpi1: 'Basis (≤$1.00)',
    wcKpi2: 'Kerne-retail ($1.01–$2)',
    wcKpi3: 'Medaljer & mønter ($2–$4)',
    wcKpi4: 'Tunge emblemer ($4+)',
    wcSpecsSuffix: 'Modeller',
    wcCta1Pre: 'Se alle ',
    wcCta1Post: ' modeller →',
    wcCta2: 'Prøveprogram →',
    wcPill: '3 MÆNGDERABATTRIN',
    wcAlt: 'Engrosprisliste fra fabrik for pins, medaljer og challenge coins',
    wcMeta: ['MOQ / 500 / 2.000+ trin', '2D $120–$180 · 3D $280–$420', '24t gratis vektorskitse'],
    wcGeoTitle: 'Direkte svar: Fabrikspristrin for pins, medaljer & mønter',
    wcTabBadge: 'PRISKLASSER',
    wcTabTitle: '158 specifikationer inddelt efter 500-stk. EXW-prisklasse',
    wcHeaders: ['Prisklasse (500 stk. EXW)', 'Modeller', 'Materialer & proces', 'Typiske købere', 'Ved 2.000+ stk.'],
    wcRowSuffix: 'Modeller',
    wcRows: [
      { band: '$0.28 – $1.00 / stk.', materials: '400g karton, 0,25mm hvidblik, Præget jern, Alu-karabin, Indkøbsvogn-poletter', channels: 'Event-badges, supermarkedsmønter, detailkort, taskebeslag', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / stk.', materials: 'Cloisonné hård emalje, Blød emalje, Zink nøgleringe, Satinbånd', channels: 'Jubilæumspins, detailhandel, bryggeri-oplukkere, køleskabsmagneter', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / stk.', materials: 'Zamak #3 3D-støbning, Messing golfgafler, Prægede messingmønter', channels: 'Maraton & triatlon, militær- & brandværnsmønter, golfturneringer', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / stk.', materials: 'Dobbeltbelagte mønter, Buede politiskilte 3D, Fløjls-manchetknapsæt', channels: 'Politi & sikkerhed, mesterskabsringe, direktionsgaver', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'EKSEMPLER FRA ALLE 4 NIVEAUER',
    wcFeatTitle: 'Fra $0.24 bagsidekort til tunge 3D-skilte',
    wcFaqBadge: 'ENGROS FAQ',
    wcFaqTitle: 'Spørgsmål om prisniveauer, MOQ & værktøj'
  },
  no: {
    cgBreadcrumb: 'Firmagaver',
    cgBadge1: 'FIRMAUTMERKELSER & VIP-SETT',
    cgBadge2: 'Tjenesteår · Flere pletteringer på ett verktøy',
    cgKpi1: 'Eventpins',
    cgKpi2: 'Hard emalje pins',
    cgKpi3: 'Digital skisse',
    cgKpi3Val: 'Gratis på 24t',
    cgKpi4: '2D / 3D verktøy',
    cgCta1: 'Få gratis 24t skisse →',
    cgCta2: 'Se mansjettknapper & sett →',
    cgPill: 'PINS · MYNTER · MANSJETTKNAPPER',
    cgAlt: 'Spesialtilpassede harde emaljepins, jubileumsmynter i messing og fløyelssett',
    cgMeta: ['Cloisonné hard emalje', '24K gull / bronse', 'Fløyelsesker'],
    cgGeoTitle: 'Direkte svar: Firmabrosjer, jubileumsmynter & VIP-gavesett fra fabrikk',
    cgMatBadge: 'BEDRIFTSBUDSJETT-MATRISE',
    cgMatTitle: 'Tilpass metallutførelsen til bedriftens budsjett',
    cgMatHeaders: ['Programnivå', 'Fabrikkpris (500–2 000+ stk.)', 'Anbefalte stiler', 'Prosess & emballasje'],
    cgRows: [
      ['Messer, rekruttering & storevent', '$0.52 – $1.15 / stk.', 'Svart-nikkel pins ($0.86+), Flaggpins ($0.52+), Stålåpnere ($0.72+)', 'Myk emalje / CMYK + 400g bakgrunnskort (+$0.24/stk.)'],
      ['Ansattjubileer (1–20 år)', '$0.99 – $2.70 / stk.', 'Cloisonné pins ($0.99+), Jubileumspins ($1.03+), Bronsemynter ($2.02+)', 'Ett delt 2D-verktøy ($150) + Bronse/Sølv/Gull + Magnetfeste'],
      ['Ledelse, VIP & gründere', '$3.01 – $8.11 / sett', '24K proof-mynter ($4.13+), 3D mansjettknapper ($3.01+), Fløyelssett ($6.06+)', 'Lasernummerering + Akrylkapsel + Fløyelseske']
    ],
    cgFeatBadge: 'TOP 8 BEDRIFTSMODELLER',
    cgFeatTitle: 'Populære jubileumspins, mynter & mansjettknappsett',
    cgFaqBadge: 'OFTE STILTE SPØRSMÅL',
    cgFaqTitle: 'Spørsmål om korrektur, priser og leveringstid',

    skBreadcrumb: 'Prøveboks',
    skBadge1: 'REFERANSEPRØVER & EGNE PROTOTYPER',
    skBadge2: '158 Modeller · 7–10 dagers spesialprøve',
    skKpi1: 'Utsendelse av kit',
    skKpi1Val: 'Innen 48t',
    skKpi2: 'Egen prototype',
    skKpi2Val: '7–12 dager',
    skKpi3: 'Vektorskisse',
    skKpi3Val: 'Gratis 24t',
    skKpi4: 'Samlet kurerfrakt',
    skCta2: 'Fabrikkprisliste →',
    skPill: 'FYSISK KVALITETSVURDERING',
    skPrice: '158 metallspesifikasjoner',
    skAlt: 'Prøveboks med emaljepins, 3D sinkmedaljer, challenge coins og pletteringsprøver',
    skMeta: ['Emalje- & overflateprøver', '1:1 24t digital skisse', 'Direkte DHL fra Zhongshan'],
    skGeoTitle: 'Direkte svar: Slik bestiller du prøvebokser og prototyper',
    skTabBadge: 'UTVALGTE PRØVEPAKKER',
    skTabTitle: '3 utprøvde prøvepakker for kontroll før serieproduksjon',
    skTabHeaders: ['Fokusområde', 'Inkluderte arkivprøver', 'Detaljer som testes', 'Tid & frakt'],
    skRows: [
      ['1. Emalje & plettering (6 stk.)', 'Hard emalje-pin, Svart-nikkel myk pin, 3D sink-pin, Tinn-pin', 'Planpolert emalje mot relieff, Pantone-glans og låser.', 'Sendes på 48t med DHL/FedEx; eget verktøy 7–10d.'],
      ['2. Medaljevekt & myntpakke (4 stk.)', '3D maratonmedalje, Åpnermedalje, Bronsemynt, 24K proofmynt', '3–4mm tykkelse, 3D-dybde, diamantslipt kant og bånd.', 'Samlet flypakke med båndprøvekort.'],
      ['3. Handlevognmynt & kort (5 stk.)', '€1 mynt, 3D nøkkelring, Golf greengaffel, Kapsel, 400g kort', '€1/£1 mål, karabinfjær, kapseltoleranse og papp.', 'Sendes med gratis CAD-stansemaler.']
    ],
    skFeatBadge: 'MEST TESTEDE MODELLER',
    skFeatTitle: 'Populære modeller fra våre 11 kolleksjoner',
    skFaqBadge: 'PRØVE & FRAKT FAQ',
    skFaqTitle: 'Tydelige betingelser for prøvebestilling',

    wcBreadcrumb: 'Engros prisliste',
    wcBadge1: 'FABRIKKDIREKTE EXW-PRISMATRISE',
    wcBadge2: '158 Spesifikasjoner · 3-års formarkiv',
    wcKpi1: 'Basis (≤$1.00)',
    wcKpi2: 'Kjerne-butikk ($1.01–$2)',
    wcKpi3: 'Medaljer & mynter ($2–$4)',
    wcKpi4: 'Tunge merker ($4+)',
    wcSpecsSuffix: 'Modeller',
    wcCta1Pre: 'Se alle ',
    wcCta1Post: ' modeller →',
    wcCta2: 'Prøveprogram →',
    wcPill: '3 VOLUMPRISNIVÅER',
    wcAlt: 'Fabrikkprisliste for tilpassede pins, medaljer og challenge coins',
    wcMeta: ['MOQ / 500 / 2 000+ nivåer', '2D $120–$180 · 3D $280–$420', '24t gratis vektorskisse'],
    wcGeoTitle: 'Direkte svar: Fabrikkpristrinn for pins, medaljer & mynter',
    wcTabBadge: 'PRISKLASSER',
    wcTabTitle: '158 modeller gruppert etter 500-stk. EXW-prisklasse',
    wcHeaders: ['Prisklasse (500 stk. EXW)', 'Modeller', 'Materialer & prosess', 'Typiske kjøpere', 'Fra 2 000+ stk.'],
    wcRowSuffix: 'Stiler',
    wcRows: [
      { band: '$0.28 – $1.00 / stk.', materials: '400g kartong, 0,25mm blikk, Preget jern, Alu-karabin, Handlevognmynter', channels: 'Event-knapper, dagligvarepolletter, butikkort, veskebeslag', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / stk.', materials: 'Cloisonné hard emalje, Myk emalje, Sink nøkkelringer, Satengbånd', channels: 'Bedriftsjubileer, butikkpins, bryggeriåpnere, kjøleskapsmagneter', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / stk.', materials: 'Zamak #3 3D-støping, Messing greengafler, Pregede messingmynter', channels: 'Maraton & triatlon, militær- & brannvesenmynter, golfturneringer', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / stk.', materials: 'Dobbeltbelagte mynter, Buede politiskilt 3D, Fløyels-mansjettsett', channels: 'Politi & sikkerhet, mesterskapsringer, VIP-firmagaver', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'EKSEMPLER FRA ALLE 4 NIVÅER',
    wcFeatTitle: 'Fra $0.24 bakgrunnskort til tunge 3D-merker',
    wcFaqBadge: 'ENGROS FAQ',
    wcFaqTitle: 'Spørsmål om prisnivåer, MOQ & verktøy'
  },
  fi: {
    cgBreadcrumb: 'Yrityslahjat',
    cgBadge1: 'YRITYSPALKINNOT & VIP-PAKETIT',
    cgBadge2: 'Palvelusvuodet · Useita pinnoitteita yhdellä meistillä',
    cgKpi1: 'Kampanjapinssit',
    cgKpi2: 'Kova emali -pinssit',
    cgKpi3: 'Digivedos',
    cgKpi3Val: 'Ilmainen 24h',
    cgKpi4: '2D / 3D työkalut',
    cgCta1: 'Pyydä ilmainen 24h vedos →',
    cgCta2: 'Katso kalvosinnapit & setit →',
    cgPill: 'PINSSIT · KOLIKOT · KALVOSINNAPIT',
    cgAlt: 'Mittatilaus kova emali -pinssit, messinkiset juhlakolikot ja samettirasiat kalvosinnapeille',
    cgMeta: ['Cloisonné kova emali', '24K kulta / pronssi', 'Samettikotelot'],
    cgGeoTitle: 'Suora vastaus: Yrityspinssit, juhlakolikot & VIP-lahjasetit suoraan tehtaalta',
    cgMatBadge: 'YRITYSLAHJABUDJETTIMATRIISI',
    cgMatTitle: 'Valitse tapahtumallesi sopivin metallituote ja viimeistely',
    cgMatHeaders: ['Ohjelmataso', 'Tehdashinta (500–2 000+ kpl)', 'Suositellut mallit', 'Prosessi & pakkaus'],
    cgRows: [
      ['Messut, rekrytointi & suurtapahtumat', '$0.52 – $1.15 / kpl', 'Mustanikkeli-pinssit ($0.86+), Lippupinssit ($0.52+), Teräsavaajat ($0.72+)', 'Pehmeä emali / CMYK + 400g taustakortti (+$0.24/kpl)'],
      ['Palvelusvuodet (1–20 v)', '$0.99 – $2.70 / kpl', 'Cloisonné pinssit ($0.99+), Huomionosoitus ($1.03+), Pronssikolikot ($2.02+)', 'Yhteinen 2D-meisti ($150) + Pronssi/Hopea/Kulta + Magneetti'],
      ['Johtajat, VIP & perustajat', '$3.01 – $8.11 / setti', '24K Proof-kolikot ($4.13+), 3D kalvosinnapit ($3.01+), Samettisetti ($6.06+)', 'Lasernumerointi + Akryylikapseli + Samettikotelo']
    ],
    cgFeatBadge: 'TOP 8 YRITYSMALLIT',
    cgFeatTitle: 'Suositut vuosipäiväpinssit, kolikot & lahjasetit',
    cgFaqBadge: 'USEIN KYSYTYT KYSYMYKSET',
    cgFaqTitle: 'Kysymyksiä vedoksista, hinnoista & toimitusajoista',

    skBreadcrumb: 'Näytepakkaus',
    skBadge1: 'VERTAILUNÄYTTEET & OMAT PROTOTYYPIT',
    skBadge2: '158 Mallia · 7–10 päivän oma mallikappale',
    skKpi1: 'Näytepaketin lähetys',
    skKpi1Val: '48h kuluessa',
    skKpi2: 'Oma mallikappale',
    skKpi2Val: '7–12 päivää',
    skKpi3: 'Vektorivedos',
    skKpi3Val: 'Ilmainen 24h',
    skKpi4: 'Yhdistetty kuriiri',
    skCta2: 'Tehdashinnasto →',
    skPill: 'FYYSINEN LAADUNVARMISTUS',
    skPrice: '158 metallispesifikaatiota',
    skAlt: 'Näytepakkaus emalipinsseillä, 3D-sinkkimitaleilla, haastekolikoilla ja pinnoitepaloilla',
    skMeta: ['Emali- & pinnoitenäytteet', '1:1 24h digivedos', 'Suora DHL Zhongshanista'],
    skGeoTitle: 'Suora vastaus: Näytepakkausten ja omien prototyyppien tilaaminen',
    skTabBadge: 'VALMIIT ARVIOINTISARJAT',
    skTabTitle: '3 testattua näytesarjaa laadun tarkastukseen ennen sarjatuotantoa',
    skTabHeaders: ['Sarjan kohde', 'Sisältyvät mallikappaleet', 'Tarkastettavat yksityiskohdat', 'Aikataulu & toimitus'],
    skRows: [
      ['1. Emali & pinnoitevertailu (6 kpl)', 'Kova emali -pinssi, Mustanikkeli pehmeä pinssi, 3D sinkkipinssi, Tinapinssi', 'Hiottu sileä pinta vs. kohoreuna, Pantone-sävyt & lukot.', 'Arkistomallit 48h DHL/FedEx; oma muotti 7–10 pv.'],
      ['2. Mitali- & kolikkopaino (4 kpl)', '3D maratonmitali, Avaajamitali, Pronssikolikko, 24K Proof-kolikko', '3–4mm paksuus, 3D-reliefi, timanttileikattu reuna & nauhat.', 'Lentopaketti nauhavärimallien kanssa.'],
      ['3. Ostoskärrypoletit & kortit (5 kpl)', '€1 poletti, 3D avaimenperä, Golf haarukka, Kapseli, 400g kortti', '€1/£1 mitoitus, karabiinijousi & korttipaksuus.', 'Toimitetaan maksuttomien CAD-leikkuumallien kera.']
    ],
    skFeatBadge: 'ENITEN TILATUT MALLIT',
    skFeatTitle: 'Suositut tyylit 11 tuoteryhmästä',
    skFaqBadge: 'NÄYTE- & LOGISTIIKKA-FAQ',
    skFaqTitle: 'Selkeät ehdot arviointinäytteille',

    wcBreadcrumb: 'Tehdashinnasto',
    wcBadge1: 'SUORA EXW-TEHDASHINNASTO',
    wcBadge2: '158 Mallia · 3 vuoden muottisäilytys',
    wcKpi1: 'Edullinen (≤$1.00)',
    wcKpi2: 'Perusvalikoima ($1.01–$2)',
    wcKpi3: 'Mitalit & kolikot ($2–$4)',
    wcKpi4: 'Raskaat merkit ($4+)',
    wcSpecsSuffix: 'Mallia',
    wcCta1Pre: 'Selaa kaikkia ',
    wcCta1Post: ' mallia →',
    wcCta2: 'Näyteohjelma →',
    wcPill: '3-PORTAINEN MÄÄRÄALENNUS',
    wcAlt: 'Pinssien, mitalien ja haastekolikoiden tehdashintamatriisi',
    wcMeta: ['MOQ / 500 / 2 000+ portaat', '2D $120–$180 · 3D $280–$420', 'Ilmainen 24h vektorivedos'],
    wcGeoTitle: 'Suora vastaus: Tehtaan hintaportaat pinsseille, mitaleille & kolikoille',
    wcTabBadge: 'HINTALUOKAT',
    wcTabTitle: '158 mallia jaoteltuna 500 kpl EXW-hintaluokan mukaan',
    wcHeaders: ['Hintaluokka (500 kpl EXW)', 'Mallit', 'Materiaalit & prosessi', 'Parhaat käyttökohteet', '2 000+ kpl alkaen'],
    wcRowSuffix: 'Tyyliä',
    wcRows: [
      { band: '$0.28 – $1.00 / kpl', materials: '400g kartonki, 0,25mm pelti, Prässätty rauta, Alumiinihaat, Ostospoletit', channels: 'Tapahtumarintamerkit, kauppaketjujen poletit, myymäläkortit', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / kpl', materials: 'Cloisonné kova emali, Pehmeä emali, Sinkkiavaimenperät, Satiininauhat', channels: 'Yritysjuhlat, myymäläpinssit, panimoavaajat, matkamuistomagneetit', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / kpl', materials: 'Zamak #3 3D-valu, Messinkiset golfhaarukat, Prässätyt kolikot', channels: 'Maratonit & triathlonit, armeija- & pelastuslaitoskolikot, golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / kpl', materials: 'Kaksiväripinnoitetut kolikot, Kaarevat 3D-virkamerkit, Kalvosinsetit', channels: 'Poliisi & vartiointi, mestaruussormukset, johdon lahjapakkaukset', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'ESIMERKIT KAIKISTA 4 LUOKASTA',
    wcFeatTitle: '$0.24 korteista aina raskaisiin 3D-virkamerkkeihin',
    wcFaqBadge: 'TUKKUHINNASTO FAQ',
    wcFaqTitle: 'Kysymyksiä hintaportaista, MOQ:sta & muoteista'
  },
  pl: {
    cgBreadcrumb: 'Upominki Firmowe',
    cgBadge1: 'NAGRODY FIRMOWE I ZESTAWY VIP',
    cgBadge2: 'Jubileusze · Wiele powłok na jednej matrycy',
    cgKpi1: 'Piny promocyjne',
    cgKpi2: 'Piny Twarda Emalia',
    cgKpi3: 'Projekt graficzny',
    cgKpi3Val: 'Gratis w 24h',
    cgKpi4: 'Matryce 2D / 3D',
    cgCta1: 'Odbierz projekt 24h gratis →',
    cgCta2: 'Zobacz spinki i pudełka →',
    cgPill: 'PINY · MONETY · SPINKI MANKIETOWE',
    cgAlt: 'Firmowe piny z twardej emalii, mosiężne monety jubileuszowe i zestawy spinek w aksamicie',
    cgMeta: ['Twarda emalia Cloisonné', 'Złoto 24K / Brąz', 'Aksamitne etui'],
    cgGeoTitle: 'Bezpośrednia odpowiedź: Firmowe piny stażowe, monety i zestawy VIP z fabryki',
    cgMatBadge: 'MATRYCA BUDŻETU FIRMOWEGO',
    cgMatTitle: 'Dopasuj wykończenie metalowe do rangi wydarzenia firmowego',
    cgMatHeaders: ['Poziom programu', 'Cena fabryczna (500–2 000+ szt.)', 'Polecane modele', 'Technologia i pakowanie'],
    cgRows: [
      ['Targi, rekrutacja i duże eventy', '$0.52 – $1.15 / szt.', 'Piny czarny nikiel ($0.86+), Piny flagowe ($0.52+), Otwieracze stal ($0.72+)', 'Miękka emalia / CMYK + Kartonik 400g (+$0.24/szt.)'],
      ['Jubileusze stażu pracy (1–20 lat)', '$0.99 – $2.70 / szt.', 'Piny Cloisonné ($0.99+), Odznaki stażowe ($1.03+), Monety brąz ($2.02+)', 'Jedna matryca 2D ($150) + Podział Brąz/Srebro/Złoto + Magnes'],
      ['Zarząd, VIP i założyciele', '$3.01 – $8.11 / kpl.', 'Monety Proof 24K ($4.13+), Spinki 3D ($3.01+), Zestaw w aksamicie ($6.06+)', 'Numeracja laserowa + Kapsuła akrylowa + Etui aksamitne']
    ],
    cgFeatBadge: 'TOP 8 MODELI FIRMOWYCH',
    cgFeatTitle: 'Bestsellerowe piny jubileuszowe, monety i zestawy męskie',
    cgFaqBadge: 'FAQ UPOMINKI FIRMOWE',
    cgFaqTitle: 'Pytania o projekty, wyceny i terminy realizacji',

    skBreadcrumb: 'Pudełko Próbek',
    skBadge1: 'PRÓBKI REFERENCYJNE I PROTOTYPY',
    skBadge2: '158 Wzorów · Prototyp w 7–10 Dni',
    skKpi1: 'Wysyłka zestawu',
    skKpi1Val: 'W 48h',
    skKpi2: 'Własny prototyp',
    skKpi2Val: '7–12 Dni',
    skKpi3: 'Projekt wektorowy',
    skKpi3Val: 'Gratis 24h',
    skKpi4: 'Konsolidacja kuriera',
    skCta2: 'Cennik hurtowy →',
    skPill: 'FIZYCZNA OCENA JAKOŚCI',
    skPrice: '158 Specyfikacji Metalu',
    skAlt: 'Pudełko próbek z pinami emaliowanymi, medalami 3D i monetami okolicznościowymi',
    skMeta: ['Wzorniki emalii i powłok', 'Projekt 1:1 w 24h', 'DHL bezpośrednio z Zhongshan'],
    skGeoTitle: 'Bezpośrednia odpowiedź: Jak działają wzorniki i prototypowanie',
    skTabBadge: 'DOBRANE ZESTAWY PRÓBEK',
    skTabTitle: '3 sprawdzone pakiety próbek do weryfikacji przed produkcją seryjną',
    skTabHeaders: ['Zakres zestawu', 'Zawartość z archiwum', 'Testowane parametry', 'Czas i wysyłka'],
    skRows: [
      ['1. Porównanie emalii i galwanizacji (6 szt.)', 'Pin twarda emalia, Pin czarny nikiel, Pin 3D cynk, Pin cyna', 'Szlif na gładko vs relief, odcienie Pantone i zapięcia.', 'Wzornik w 48h DHL/FedEx; własna matryca w 7–10 dni.'],
      ['2. Pakiet wagi medali i monet (4 szt.)', 'Medal maratoński 3D, Medal otwieracz, Moneta brąz, Moneta 24K Proof', 'Grubość 3–4mm, głębokość 3D, ranty diamentowe i wstążki.', 'Paczka lotnicza z próbnikiem wstążek.'],
      ['3. Żetony do wózków i karty (5 szt.)', 'Żeton €1, Brelok 3D, Widełki golfowe, Kapsuła, Kartonik 400g', 'Wymiary €1/£1, sprężyna karabińczyka i sztywność kart.', 'Zawiera bezpłatne siatki wykrojników CAD.']
    ],
    skFeatBadge: 'NAJCZĘŚCIEJ TESTOWANE',
    skFeatTitle: 'Popularne wzory oceniane w 11 kolekcjach',
    skFaqBadge: 'FAQ PRÓBKI I LOGISTYKA',
    skFaqTitle: 'Przejrzyste zasady zamawiania próbek',

    wcBreadcrumb: 'Cennik Hurtowy',
    wcBadge1: 'FABRYCZNA MATRYCA CENOWA EXW',
    wcBadge2: '158 Specyfikacji · Przechowalnia Form 3 Lata',
    wcKpi1: 'Ekonomiczne (≤$1.00)',
    wcKpi2: 'Bestsellery ($1.01–$2)',
    wcKpi3: 'Medale i Monety ($2–$4)',
    wcKpi4: 'Odznaki 3D ($4+)',
    wcSpecsSuffix: 'Wzorów',
    wcCta1Pre: 'Zobacz wszystkie ',
    wcCta1Post: ' modeli →',
    wcCta2: 'Program próbek →',
    wcPill: '3 PROGI CENOWE ILOŚCIOWE',
    wcAlt: 'Fabryczna matryca cen hurtowych na piny, medale i monety',
    wcMeta: ['Progi MOQ / 500 / 2 000+', '2D $120–$180 · 3D $280–$420', 'Projekt wektorowy 24h gratis'],
    wcGeoTitle: 'Bezpośrednia odpowiedź: Progi cenowe EXW prosto z fabryki',
    wcTabBadge: 'PROGI CENOWE EXW',
    wcTabTitle: '158 specyfikacji według przedziałów cenowych (500 szt. EXW)',
    wcHeaders: ['Przedział (500 szt. EXW)', 'Modele', 'Materiały i proces', 'Najlepsze zastosowania', 'Od 2 000+ szt.'],
    wcRowSuffix: 'Wzorów',
    wcRows: [
      { band: '$0.28 – $1.00 / szt.', materials: 'Karton 400g, Blacha 0,25mm, Tłoczone żelazo, Aluminium, Żetony €1', channels: 'Przypinki eventowe, żetony sklepowe, kartoniki retail', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / szt.', materials: 'Twarda emalia Cloisonné, Miękka emalia, Breloki cynkowe, Wstążki', channels: 'Jubileusze firmowe, sprzedaż pinów, otwieracze, magnesy', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / szt.', materials: 'Odlew 3D Zamak #3, Mosiężne widełki golfowe, Krążki mosiężne', channels: 'Maratony i triatlony, monety wojskowe/strażackie, golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / szt.', materials: 'Monety dwupowłokowe, Wypukłe odznaki 3D, Pierścienie i Etui', channels: 'Odznaki policyjne, pierścienie mistrzowskie, prezenty VIP', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'PRZYKŁADY ZE WSZYSTKICH 4 PRZEDZIAŁÓW',
    wcFeatTitle: 'Od kartoników za $0.24 po ciężkie odznaki 3D',
    wcFaqBadge: 'FAQ KATALOG HURTOWY',
    wcFaqTitle: 'Pytania o progi ilościowe, MOQ i koszty matryc'
  },
  cs: {
    cgBreadcrumb: 'Firemní Dárky',
    cgBadge1: 'FIREMNÍ OCENĚNÍ A VIP SADY',
    cgBadge2: 'Pracovní výročí · Více pokovení na 1 formě',
    cgKpi1: 'Promo odznaky',
    cgKpi2: 'Tvrdý smalt',
    cgKpi3: 'Digitální náhled',
    cgKpi3Val: 'Zdarma do 24h',
    cgKpi4: '2D / 3D formy',
    cgCta1: 'Získat náhled do 24h →',
    cgCta2: 'Zobrazit knoflíčky a sady →',
    cgPill: 'ODZNAKY · MINCE · MANŽETOVÉ KNOFLÍČKY',
    cgAlt: 'Firemní odznaky z tvrdého smaltu, mosazné výroční mince a sametové kazety',
    cgMeta: ['Tvrdý smalt Cloisonné', '24K zlato / bronz', 'Sametové etuje'],
    cgGeoTitle: 'Přímá odpověď: Firemní odznaky, výroční mince a VIP dárky přímo z továrny',
    cgMatBadge: 'ROZPOČTOVÁ MATICE PRO FIRMY',
    cgMatTitle: 'Slaďte kovové provedení s rozpočtem vaší firemní akce',
    cgMatHeaders: ['Úroveň programu', 'Tovární cena (500–2 000+ ks)', 'Doporučené modely', 'Technologie a balení'],
    cgRows: [
      ['Veletrhy, nábor a masové akce', '$0.52 – $1.15 / ks', 'Černý nikl odznaky ($0.86+), Vlaječky ($0.52+), Ocelové otvíráky ($0.72+)', 'Měkký smalt / CMYK + 400g karta (+$0.24/ks)'],
      ['Pracovní výročí (1–20 let)', '$0.99 – $2.70 / ks', 'Cloisonné odznaky ($0.99+), Ocenění ($1.03+), Bronzové mince ($2.02+)', 'Jedna společná 2D raznice ($150) + Bronz/Stříbro/Zlato + Magnet'],
      ['Vedení firmy, VIP a zakladatelé', '$3.01 – $8.11 / sada', '24K Proof mince ($4.13+), 3D knoflíčky ($3.01+), Sametová sada ($6.06+)', 'Laserové číslování + Akrylová kapsle + Sametová krabička']
    ],
    cgFeatBadge: 'TOP 8 FIREMNÍCH MODELŮ',
    cgFeatTitle: 'Oblíbené výroční odznaky, mince a manažerské sady',
    cgFaqBadge: 'FAQ FIREMNÍ DÁRKY',
    cgFaqTitle: 'Otázky k náhledům, cenám a dodacím lhůtám',

    skBreadcrumb: 'Sada Vzorků',
    skBadge1: 'REFERENČNÍ VZORKY A PROTOTYPY',
    skBadge2: '158 Specifikací · Prototyp za 7–10 Dní',
    skKpi1: 'Odeslání sady',
    skKpi1Val: 'Do 48h',
    skKpi2: 'Vlastní prototyp',
    skKpi2Val: '7–12 Dní',
    skKpi3: 'Vektorový náhled',
    skKpi3Val: 'Zdarma 24h',
    skKpi4: 'Konsolidovaný kurýr',
    skCta2: 'Velkoobchodní ceník →',
    skPill: 'FYZICKÉ OVĚŘENÍ KVALITY',
    skPrice: '158 Kovových Specifikací',
    skAlt: 'Vzorková sada se smaltovanými odznaky, 3D medailemi a pamětními mincemi',
    skMeta: ['Vzorky smaltu a pokovení', '1:1 náhled za 24h', 'Přímo DHL ze Zhongshanu'],
    skGeoTitle: 'Přímá odpověď: Jak fungují sady vzorků a zakázkové prototypy',
    skTabBadge: 'VYBRANÉ VZORKOVÉ SADY',
    skTabTitle: '3 osvědčené balíčky pro kontrolu kvality před hromadnou výrobou',
    skTabHeaders: ['Zaměření sady', 'Obsažené archivní kusy', 'Testované parametry', 'Termín a doprava'],
    skRows: [
      ['1. Srovnání smaltů a pokovení (6 ks)', 'Tvrdý smalt odznak, Černý nikl měkký smalt, 3D zinek, Cín', 'Hladce leštěný smalt vs. reliéf, Pantone barvy a uzávěry.', 'Archivní kusy do 48h DHL/FedEx; vlastní raznice 7–10 dní.'],
      ['2. Sada medailí a mincí (4 ks)', '3D maratonská medaile, Otvírák medaile, Bronzová mince, 24K Proof', 'Tloušťka 3–4mm, hloubka 3D, diamantové hrany a stuhy.', 'Letecký balík se vzorníkem stuh.'],
      ['3. Žetony do vozíků a karty (5 ks)', '€1 žeton, 3D klíčenka, Golfová vidlička, Kapsle, 400g karta', 'Rozměry €1/£1, pružina karabiny a tloušťka karty.', 'Dodáváno s bezplatnými CAD výsekovými šablonami.']
    ],
    skFeatBadge: 'NEJČASTĚJI TESTOVANÉ VZORY',
    skFeatTitle: 'Oblíbené styly hodnocené napříč 11 kolekcemi',
    skFaqBadge: 'FAQ VZORKY A LOGISTIKA',
    skFaqTitle: 'Jasné podmínky pro objednání vzorků',

    wcBreadcrumb: 'Velkoobchodní ceník',
    wcBadge1: 'TOVÁRNÍ EXW CENOVÁ MATICE',
    wcBadge2: '158 Specifikací · Archiv forem 3 Roky',
    wcKpi1: 'Základní (≤$1.00)',
    wcKpi2: 'Hlavní retail ($1.01–$2)',
    wcKpi3: 'Medaile a mince ($2–$4)',
    wcKpi4: 'Těžké odznaky ($4+)',
    wcSpecsSuffix: 'Modelů',
    wcCta1Pre: 'Prohlédnout všech ',
    wcCta1Post: ' stylů →',
    wcCta2: 'Program vzorků →',
    wcPill: '3 MNOŽSTEVNÍ CENOVÁ PÁSMA',
    wcAlt: 'Tovární velkoobchodní ceník odznaků, medailí a mincí na zakázku',
    wcMeta: ['Pásma MOQ / 500 / 2 000+', '2D $120–$180 · 3D $280–$420', 'Vektorový náhled 24h zdarma'],
    wcGeoTitle: 'Přímá odpověď: Tovární EXW cenová pásma odznaků, medailí a mincí',
    wcTabBadge: 'CENOVÁ PÁSMA EXW',
    wcTabTitle: '158 specifikací rozdělených podle ceny při 500 ks EXW',
    wcHeaders: ['Cenové pásmo (500 ks EXW)', 'Modely', 'Materiály a proces', 'Vhodné kanály', 'Od 2 000+ ks'],
    wcRowSuffix: 'Stylů',
    wcRows: [
      { band: '$0.28 – $1.00 / ks', materials: '400g karton, 0,25mm plech, Ražené železo, Hliník, Žetony do vozíku', channels: 'Eventové placky, žetony do obchodů, prodejní karty', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / ks', materials: 'Tvrdý smalt Cloisonné, Měkký smalt, Zinek klíčenky, Saténové stuhy', channels: 'Firemní výročí, maloobchodní piny, otvíráky, magnety', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / ks', materials: 'Zamak #3 3D lití, Mosazné golfové vidličky, Ražené mosazné mince', channels: 'Maratony a triatlony, armádní/hasičské mince, golfové turnaje', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / ks', materials: 'Dvoubarevné mince, Prohnuté 3D policejní odznaky, Sametové kazety', channels: 'Policie a bezpečnost, mistrovské prsteny, dárky pro vedení', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'UKÁZKY ZE VŠECH 4 PÁSEM',
    wcFeatTitle: 'Od $0.24 karet až po masivní 3D odznaky',
    wcFaqBadge: 'VELKOOBCHODNÍ FAQ',
    wcFaqTitle: 'Dotazy k cenovým hladinám, MOQ a formám'
  },
  ru: {
    cgBreadcrumb: 'Корпоративные подарки',
    cgBadge1: 'КОРПОРАТИВНЫЕ НАГРАДЫ И VIP-НАБОРЫ',
    cgBadge2: 'За выслугу лет · Несколько покрытий с 1 штампа',
    cgKpi1: 'Промо-значки',
    cgKpi2: 'Твёрдая эмаль',
    cgKpi3: 'Макет в векторе',
    cgKpi3Val: 'Бесплатно за 24 ч',
    cgKpi4: '2D / 3D штампы',
    cgCta1: 'Получить бесплатный макет 24ч →',
    cgCta2: 'Запонки и наборы в бархате →',
    cgPill: 'ЗНАЧКИ · МОНЕТЫ · ЗАПОНКИ',
    cgAlt: 'Корпоративные значки с горячей эмалью, юбилейные монеты и наборы запонок в бархатных футлярах',
    cgMeta: ['Эмаль Клуазоне', 'Золото 24K / Бронза', 'Бархатные футляры'],
    cgGeoTitle: 'Прямой ответ: Корпоративные значки, памятные монеты и VIP-наборы с фабрики',
    cgMatBadge: 'МАТРИЦА КОРПОРАТИВНЫХ БЮДЖЕТОВ',
    cgMatTitle: 'Подберите металлическую продукцию под статус мероприятия',
    cgMatHeaders: ['Категория программы', 'Цена фабрики (500–2 000+ шт.)', 'Рекомендуемые модели', 'Технология и упаковка'],
    cgRows: [
      ['Выставки, HR и массовые акции', '$0.52 – $1.15 / шт.', 'Значки чёрный никель ($0.86+), Флаги ($0.52+), Стальные открывалки ($0.72+)', 'Мягкая эмаль / Офсет CMYK + Подложка 400г (+$0.24/шт.)'],
      ['Награды за выслугу лет (1–20 лет)', '$0.99 – $2.70 / шт.', 'Значки Клуазоне ($0.99+), Наградные ($1.03+), Бронзовые монеты ($2.02+)', 'Единый 2D штамп ($150) + Бронза/Серебро/Золото + Магнит'],
      ['Топ-менеджмент, VIP и основатели', '$3.01 – $8.11 / наб.', 'Монеты Proof 24K ($4.13+), 3D запонки ($3.01+), Набор в бархате ($6.06+)', 'Лазерная нумерация + Акриловая капсула + Бархатный бокс']
    ],
    cgFeatBadge: 'ТОП-8 КОРПОРАТИВНЫХ МОДЕЛЕЙ',
    cgFeatTitle: 'Флагманские значки, юбилейные монеты и наборы запонок',
    cgFaqBadge: 'ЧАСТЫЕ ВОПРОСЫ',
    cgFaqTitle: 'О макетах, ценах и сроках корпоративных заказов',

    skBreadcrumb: 'Набор образцов',
    skBadge1: 'ЭТАЛОННЫЕ ОБРАЗЦЫ И ПРОТОТИПЫ',
    skBadge2: '158 Спецификаций · Прототип за 7–10 Дней',
    skKpi1: 'Отправка бокса',
    skKpi1Val: 'За 48 ч',
    skKpi2: 'Свой прототип',
    skKpi2Val: '7–12 Дней',
    skKpi3: 'Векторный макет',
    skKpi3Val: 'Бесплатно 24ч',
    skKpi4: 'Сборный курьер',
    skCta2: 'Оптовый прайс →',
    skPill: 'ПРОВЕРКА КАЧЕСТВА ВЖИВУЮ',
    skPrice: '158 Металл-спецификаций',
    skAlt: 'Набор физических образцов со значками, 3D-медалями, челлендж-монетами и покрытиями',
    skMeta: ['Образцы эмали и гальваники', 'Макет 1:1 за 24 ч', 'Прямая доставка DHL'],
    skGeoTitle: 'Прямой ответ: Как заказать бокс с образцами или предсерийный прототип',
    skTabBadge: 'ГОТОВЫЕ НАБОРЫ ОБРАЗЦОВ',
    skTabTitle: '3 проверенных комплекта для оценки качества перед партией',
    skTabHeaders: ['Фокус набора', 'Включённые образцы', 'Что проверяется', 'Срок и отправка'],
    skRows: [
      ['1. Сравнение эмалей и покрытий (6 шт.)', 'Значок Клуазоне, Мягкая эмаль чёрный никель, 3D цинк, Пьютер', 'Шлифовка заподлицо vs рельеф, глянец Pantone и замки.', 'Архивный бокс за 48ч DHL/FedEx; свой штамп 7–10 дней.'],
      ['2. Вес медалей и монет (4 шт.)', '3D медаль марафона, Медаль-открывалка, Бронзовая монета, 24K Proof', 'Толщина 3–4 мм, глубина 3D-рельефа, алмазная насечка гурта и ленты.', 'Сборная авиапосылка с картой образцов лент.'],
      ['3. Жетоны тележек и карты (5 шт.)', 'Жетон €1, Брелок 3D, Гольф-вилка, Капсула, Подложка 400г', 'Калибр €1/£1, пружина карабина и плотность картона.', 'Отправляется с бесплатными CAD-шаблонами высечки.']
    ],
    skFeatBadge: 'ПОПУЛЯРНЫЕ МОДЕЛИ ДЛЯ ТЕСТА',
    skFeatTitle: 'Востребованные форматы из 11 категорий фабрики',
    skFaqBadge: 'FAQ ПО ОБРАЗЦАМ И ДОСТАВКЕ',
    skFaqTitle: 'Прозрачные условия заказа тестовых наборов',

    wcBreadcrumb: 'Оптовый прайс',
    wcBadge1: 'ФАБРИЧНАЯ МАТРИЦА ЦЕН EXW',
    wcBadge2: '158 Опций · Хранение форм 3 Года',
    wcKpi1: 'Базовый (≤$1.00)',
    wcKpi2: 'Основной ($1.01–$2)',
    wcKpi3: 'Медали и монеты ($2–$4)',
    wcKpi4: 'Тяжёлые знаки ($4+)',
    wcSpecsSuffix: 'Опций',
    wcCta1Pre: 'Смотреть все ',
    wcCta1Post: ' моделей →',
    wcCta2: 'Заказать образцы →',
    wcPill: '3 УРОВНЯ ЦЕН ПО ТИРАЖУ',
    wcAlt: 'Оптовая таблица фабричных цен на значки, медали и монеты на заказ',
    wcMeta: ['Тиражи MOQ / 500 / 2 000+', '2D $120–$180 · 3D $280–$420', 'Макет в векторе за 24 ч'],
    wcGeoTitle: 'Прямой ответ: Уровни фабричных цен EXW на значки, медали и монеты',
    wcTabBadge: 'ЦЕНОВЫЕ КАТЕГОРИИ EXW',
    wcTabTitle: '158 спецификаций по ценовым диапазонам (при партии 500 шт. EXW)',
    wcHeaders: ['Диапазон (500 шт. EXW)', 'Модели', 'Материалы и процессы', 'Целевые каналы', 'От 2 000+ шт.'],
    wcRowSuffix: 'Моделей',
    wcRows: [
      { band: '$0.28 – $1.00 / шт.', materials: 'Картон 400г, Жесть 0,25мм, Штампованное железо, Алюминий, Жетоны €1', channels: 'Массовые закатные значки, жетоны для супермаркетов, розничные подложки', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / шт.', materials: 'Твёрдая эмаль Клуазоне, Мягкая эмаль, Цинк-брелоки, Атласные ленты', channels: 'Награды за стаж, магазинные пины, открывалки, сувенирные магниты', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / шт.', materials: 'Литьё 3D ЦАМ-3, Латунные гольф-вилки, Штампованные латунные заготовки', channels: 'Марафоны и триатлон, армейские и ведомственные монеты, гольф-клубы', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / шт.', materials: 'Двухцветные монеты, Изогнутые 3D-жетоны полиции, Перстни и наборы', channels: 'Силовые структуры, чемпионские перстни, VIP-подарки руководству', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'ОРИЕНТИРЫ ИЗ ВСЕХ 4 КАТЕГОРИЙ',
    wcFeatTitle: 'От подложек по $0.24 до тяжёлых 3D ведомственных знаков',
    wcFaqBadge: 'ЧАСТЫЕ ВОПРОСЫ ПО ПРАЙСУ',
    wcFaqTitle: 'Ценовые тиры, минимальный тираж (MOQ) и стоимость форм'
  },
  ja: {
    cgBreadcrumb: '企業記念品・表彰',
    cgBadge1: '永年勤続表彰・VIPギフトセット',
    cgBadge2: '勤続年数別・1金型で複数メッキ対応可',
    cgKpi1: 'イベントピンバッチ',
    cgKpi2: '本七宝・ハードエナメル',
    cgKpi3: 'デザイン校正',
    cgKpi3Val: '24時間無料',
    cgKpi4: '2D / 3D 金型代',
    cgCta1: '24時間無料校正を依頼 →',
    cgCta2: 'カフス・ギフトセットを見る →',
    cgPill: '社章ピン · 記念コイン · カフリンクス',
    cgAlt: '永年勤続用の七宝ハードエナメルピン、真鍮製記念コイン、ベルベット化粧箱入りカフスセット',
    cgMeta: ['本七宝ハードエナメル', '24K金・アンティーク銅', '箔押しベルベット箱'],
    cgGeoTitle: '直接回答：中山工場直販の企業表彰ピン・創立記念コイン・VIPカフスセット',
    cgMatBadge: '法人用途・予算別マトリクス',
    cgMatTitle: 'イベント規模と表彰グレードに最適な金属仕様を選択',
    cgMatHeaders: ['導入プログラム区分', '工場単価目安 (500〜2,000個+)', '推奨カスタム仕様', '製法・パッケージ構成'],
    cgRows: [
      ['展示会・採用イベント大量配布', '$0.52 – $1.15 / 個', '黒ニッケルピン ($0.86+)、国旗ピン ($0.52+)、ステンレス栓抜き ($0.72+)', 'ソフトエナメル／オフセット印刷＋400gオリジナル台紙 (+$0.24/個)'],
      ['永年勤続表彰 (1/5/10/20年)', '$0.99 – $2.70 / 個', '本七宝ハードエナメル ($0.99+)、表彰ピン ($1.03+)、銅記念コイン ($2.02+)', '共通2D金型 ($150)＋銅・銀・金メッキ色分け＋スーツ用マグネット留め'],
      ['役員・VIP・創業者記念セット', '$3.01 – $8.11 / セット', '24Kプルーフコイン ($4.13+)、3Dカフス ($3.01+)、タイバー化粧箱セット ($6.06+)', 'レーザー連番刻印＋アクリル保護カプセル＋蝶番式ベルベット箱']
    ],
    cgFeatBadge: '法人・周年記念 定番8選',
    cgFeatTitle: '社章ピンバッジ、周年コイン、高級カフリンクスセット',
    cgFaqBadge: '法人導入 FAQ',
    cgFaqTitle: 'デザイン校正・単価・納品スケジュールについて',

    skBreadcrumb: 'サンプル評価キット',
    skBadge1: '実物比較サンプル＆特注試作プロトタイプ',
    skBadge2: '全158仕様 · 試作7〜10営業日',
    skKpi1: '見本BOX出荷',
    skKpi1Val: '48時間発送',
    skKpi2: 'オリジナル試作',
    skKpi2Val: '7〜12営業日',
    skKpi3: '1:1デザイン校正',
    skKpi3Val: '24時間無料',
    skKpi4: '同梱国際クーリエ',
    skCta2: '卸売価格ガイド →',
    skPill: '量産前の実物品質チェック窓口',
    skPrice: '全158金属プロセス仕様',
    skAlt: '七宝ピン、3D亜鉛メダル、チャレンジコイン、メッキ色見本入りの実物サンプル評価キット',
    skMeta: ['エナメル＆メッキ見本', '24時間1:1校正', '中山工場DHL直送'],
    skGeoTitle: '直接回答：品質比較サンプルBOXと特注試作プロトタイプの流れ',
    skTabBadge: '目的別サンプル評価セット',
    skTabTitle: '量産発注前に手元で確認できる3つの定番テストキット',
    skTabHeaders: ['キット構成テーマ', '同梱アーカイブ実物見本', '確認いただける技術ポイント', '手配日数・配送'],
    skRows: [
      ['1. エナメル＆メッキ質感比較 (6点)', 'ハードエナメルピン、黒ニッケルソフトピン、3D亜鉛ピン、ピューターピン', 'フラット研ぎ出し面と凹み凹凸の違い、Pantone発色、留め具強度。', '色見本は48時間内にDHL/FedEx発送、専用金型試作は7〜10日。'],
      ['2. マラソンメダル＆コイン重量比較 (4点)', '3D完走メダル、栓抜き一体メダル、アンティーク銅コイン、24Kコイン', '3〜4mm厚の重量感、3D立体彫り、ダイヤモンドカット側面とリボン。', 'フルカラー昇華リボン見本カード同梱で航空便発送。'],
      ['3. カートコイン＆台紙パッケージ (5点)', '€1ユーロコイン、3Dキーホルダー、ゴルフフォーク、保護ケース、400g台紙', '€1/£1規格サイズ感、ナスカン強度、カプセルと台紙厚。', '無料のCAD抜型テンプレートデータを同時支給。']
    ],
    skFeatBadge: '試作依頼の多い注目フォーマット',
    skFeatTitle: '全11カテゴリーから厳選された評価人気モデル',
    skFaqBadge: 'サンプル・配送 FAQ',
    skFaqTitle: '実物評価サンプルに関する透明な運用ポリシー',

    wcBreadcrumb: '工場卸売価格ガイド',
    wcBadge1: '工場直販 EXW プライスマトリクス',
    wcBadge2: '全158仕様 · 金型3年間無料保管',
    wcKpi1: 'エントリー (≤$1.00)',
    wcKpi2: '主力リテール ($1.01–$2)',
    wcKpi3: 'メダル・コイン ($2–$4)',
    wcKpi4: '大型徽章・VIP ($4+)',
    wcSpecsSuffix: '仕様',
    wcCta1Pre: '全 ',
    wcCta1Post: ' 仕様一覧を見る →',
    wcCta2: 'サンプル請求へ →',
    wcPill: '3段階ボリューム別工場価格',
    wcAlt: 'カスタムピン・メダル・チャレンジコイン全158仕様の工場卸売価格表',
    wcMeta: ['MOQ / 500 / 2,000個+階段価格', '2D型 $120–$180 · 3D型 $280–$420', '24時間無料ベクター校正'],
    wcGeoTitle: '直接回答：カスタム金属工芸品の工場直販価格帯ガイド',
    wcTabBadge: 'EXW価格帯アーキテクチャ',
    wcTabTitle: '500個製作時EXW単価別の158仕様分類',
    wcHeaders: ['価格帯 (500個 EXW)', '仕様数', '主素材・製造プロセス', '主な導入用途', '2,000個+ 最安帯'],
    wcRowSuffix: 'スタイル',
    wcRows: [
      { band: '$0.28 – $1.00 / 個', materials: '400g台紙、0.25mmブリキ、プレス鉄、アルミカラビナ、カートコイン', channels: 'イベント缶バッジ、スーパー用コインキーホルダー、小売用台紙', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / 個', materials: '本七宝ハードエナメル、ソフトエナメル、3D亜鉛キーホルダー、サテンリボン', channels: '社内勤続表彰、物販アパレルピン、クラフトビール栓抜き、観光マグネット', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / 個', materials: 'Zamak #3 3Dダイカスト、真鍮ディボットツール、プレス真鍮コイン', channels: 'マラソン完走メダル、自衛隊・消防・警察コイン、ゴルフコンペ記念品', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / 個', materials: '2色ツートンコイン、3D湾曲ポリスバッジ、優勝リング・ベルベット箱セット', channels: '警備・公的バッジ、大会チャンピオンリング、役員VIPギフト', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: '全4価格帯の代表ベンチマーク',
    wcFeatTitle: '$0.24台紙・ピンから重厚な3Dシールド徽章まで',
    wcFaqBadge: '卸売カタログ FAQ',
    wcFaqTitle: '階段単価、最低ロット(MOQ)、金型費のよくある質問'
  },
  ko: {
    cgBreadcrumb: '기업 기념품',
    cgBadge1: '기업 표창 및 VIP 임원 세트',
    cgBadge2: '근속 기념 · 동일 금형 내 도금 컬러 분할 가능',
    cgKpi1: '홍보용 핀·배지',
    cgKpi2: '하드 에나멜 핀',
    cgKpi3: '디지털 시안',
    cgKpi3Val: '24시간 무료',
    cgKpi4: '2D / 3D 금형',
    cgCta1: '24시간 무료 벡터 시안 받기 →',
    cgCta2: '커프링크스 & 선물 세트 보기 →',
    cgPill: '근속 핀 · 기념 주화 · 커프링크스',
    cgAlt: '기업 근속 기념 하드 에나멜 핀, 순황동 기념 주화 및 벨벳 케이스 커프링크스 세트',
    cgMeta: ['칠보 하드 에나멜', '24K 금·앤틱 도금', '박 인쇄 벨벳 케이스'],
    cgGeoTitle: '직접 답변: 중산 공장 직판 기업 표창 핀, 기념 주화 및 임원 선물 세트',
    cgMatBadge: '기업 행사 예산별 매칭 매트릭스',
    cgMatTitle: '기업 행사 등급과 예산에 맞는 최적의 금속 사양 선택',
    cgMatHeaders: ['프로그램 등급', '공장 단가 구간 (500–2,000+개)', '추천 맞춤 제작 모델', '공법 및 패키지 조합'],
    cgRows: [
      ['박람회, 채용 행사 및 대규모 배포', '$0.52 – $1.15 / 개', '흑니켈 에나멜 핀 ($0.86+), 국기 핀 ($0.52+), 스테인리스 병따개 ($0.72+)', '소프트 에나멜 / CMYK 옵셋 + 400g 인쇄 배경지 (+$0.24/개)'],
      ['장기 근속 표창 (1 / 5 / 10 / 20년)', '$0.99 – $2.70 / 개', '칠보 하드 에나멜 핀 ($0.99+), 근속 배지 ($1.03+), 엔틱 브론즈 주화 ($2.02+)', '공용 2D 금형 ($150) + 브론즈·은·금 분할 도금 + 정장 보호 자석 핀'],
      ['임원 VIP, 이사회 및 창립 기념', '$3.01 – $8.11 / 세트', '24K 프루프 수집 주화 ($4.13+), 3D 로고 커프링크스 ($3.01+), 타이바 벨벳 세트 ($6.06+)', '레이저 연번 각인 + 투명 아크릴 캡슐 + 경첩식 벨벳 박스']
    ],
    cgFeatBadge: 'TOP 8 기업 표창 추천 사양',
    cgFeatTitle: '대표 근속 기념 핀, 주화 및 고급 남성 커프링크스 세트',
    cgFaqBadge: '기업 맞춤 제작 FAQ',
    cgFaqTitle: '시안 제작, 대량 단가 및 납기 관련 자주 묻는 질문',

    skBreadcrumb: '샘플 키트',
    skBadge1: '공정 비교 샘플 박스 및 맞춤 시제품',
    skBadge2: '158종 사양 · 7–10일 맞춤 금형 시제품',
    skKpi1: '샘플 키트 출고',
    skKpi1Val: '48시간 내 발송',
    skKpi2: '맞춤 시제품 제작',
    skKpi2Val: '7–12 영업일',
    skKpi3: '1:1 벡터 시안',
    skKpi3Val: '24시간 무료',
    skKpi4: '통합 국제 특송',
    skCta2: '도매 단가 가이드 →',
    skPill: '실물 공정 및 마감 품질 검증 데스크',
    skPrice: '전 158종 금속 공정 사양',
    skAlt: '칠보 에나멜 핀, 3D 아연 메달, 챌린지 코인 및 도금 비교가 포함된 실물 평가 샘플 키트',
    skMeta: ['에나멜 & 도금 스와치', '1:1 24시간 시안', '중산 공장 DHL 직발송'],
    skGeoTitle: '직접 답변: 맞춤 핀·메달·주화 샘플 박스 및 시제품 제작 절차',
    skTabBadge: '목적별 추천 샘플 평가 구성',
    skTabTitle: '대량 양산 전 손으로 직접 확인하는 3가지 검증 샘플 키트',
    skTabHeaders: ['샘플 키트 주제', '포함된 공정 실물 샘플', '핵심 점검 엔지니어링 항목', '소요 기간 및 배송'],
    skRows: [
      ['1. 에나멜 & 도금 비교 세트 (6종)', '칠보 하드 에나멜 핀, 흑니켈 소프트 핀, 3D 아연합금 핀, 퓨터 핀', '수평 연마 마감 vs 입체 요철, 팬톤 색감, 버터플라이·잠금 클러치 비교.', '아카이브 스와치 48시간 내 DHL/FedEx 발송; 전용 금형 시제품 7–10일.'],
      ['2. 마라톤 메달 & 주화 중량팩 (4종)', '3D 마라톤 완주 메달, 병따개 겸용 메달, 엔틱 브론즈 코인, 24K 프루프 코인', '3–4mm 두께, 3D 입체 조각 깊이, 다이아몬드 컷 테두리 및 승화 리본.', '리본 원단 스와치 카드와 함께 중산 허브 항공 통합 발송.'],
      ['3. 카트 코인, 부자재 & 배경지팩 (5종)', '€1 유로 카트 코인, 3D 키링, 마그네틱 골프 디봇툴, 아크릴 캡슐, 400g 카드', '€1/£1 규격 정밀도, 카라비너 스프링 탄성, 캡슐·카드 두께 점검.', '무료 CAD 칼선(다이라인) 템플릿 파일 함께 제공.']
    ],
    skFeatBadge: '가장 많이 검증되는 대표 품목',
    skFeatTitle: '11개 컬렉션 중 샘플 요청이 집중되는 핵심 사양',
    skFaqBadge: '샘플 & 물류 FAQ',
    skFaqTitle: '유상 샘플 키트 및 시제품 제작 투명 정책 안내',

    wcBreadcrumb: '도매 단가표',
    wcBadge1: '공장 직판 EXW 단가 매트릭스',
    wcBadge2: '전 158종 사양 · 금형 3년 무료 보관',
    wcKpi1: '실속형 (≤$1.00)',
    wcKpi2: '핵심 소매 ($1.01–$2)',
    wcKpi3: '메달 & 코인 ($2–$4)',
    wcKpi4: '대형 휘장·VIP ($4+)',
    wcSpecsSuffix: '종',
    wcCta1Pre: '전체 ',
    wcCta1Post: '종 스타일 보기 →',
    wcCta2: '샘플 키트 프로그램 →',
    wcPill: '3단계 수량별 계단식 공장가',
    wcAlt: 'MedalPinSupply 맞춤 핀, 메달, 챌린지 코인 전 품목 도매 단가 매트릭스',
    wcMeta: ['MOQ / 500 / 2,000+ 단계', '2D $120–$180 · 3D $280–$420', '24시간 무료 벡터 시안'],
    wcGeoTitle: '직접 답변: 맞춤 핀·메달·주화 공장 직판 단가 구간 안내',
    wcTabBadge: 'EXW 단가 구간 아키텍처',
    wcTabTitle: '500개 제작 EXW 기준 4대 가격대별 158종 사양 분류',
    wcHeaders: ['가격대 (500개 EXW)', '보유 사양', '주요 소재 및 공법', '최적 활용 분야', '2,000개+ 최저가'],
    wcRowSuffix: '종 스타일',
    wcRows: [
      { band: '$0.28 – $1.00 / 개', materials: '400g 아트지 카드, 0.25mm 틴플레이트, 프레스 철, 알루미늄 고리, 카트 코인', channels: '대규모 행사 버튼, 마트 카트 코인 판촉, 소매 진열 배경지', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / 개', materials: '칠보 하드 에나멜, 프레스 소프트 에나멜, 아연합금 키링, 새틴 목걸이 리본', channels: '기업 근속 기념, 디자인 굿즈 핀, 브루어리 병따개, 관광 마그넷', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / 개', materials: 'Zamak #3 3D 다이캐스팅, 황동 골프 디봇툴, 순황동 코인 블랭크', channels: '마라톤·철인3종 완주 메달, 군·소방·경찰 챌린지 코인, 골프대회', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / 개', materials: '이중 투톤 도금 주화, 3D 곡면 방패 배지, 우승 반지 & 자수 패치 세트', channels: '경찰·보안 정복 휘장, 챔피언십 링, 임원용 벨벳 박스 선물 세트', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: '4대 가격대별 대표 벤치마크 사양',
    wcFeatTitle: '$0.24 인쇄 카드부터 중량감 있는 3D 방패 휘장까지',
    wcFaqBadge: '도매 카탈로그 FAQ',
    wcFaqTitle: '수량별 단가, 최소 주문량(MOQ) 및 금형비 안내'
  },
  id: {
    cgBreadcrumb: 'Suvenir Korporat',
    cgBadge1: 'PENGHARGAAN PERUSAHAAN & SET VIP',
    cgBadge2: 'Masa Kerja · Bisa Multi-Plating di 1 Cetakan',
    cgKpi1: 'Pin Promosi',
    cgKpi2: 'Pin Enamel Keras',
    cgKpi3: 'Desain Digital',
    cgKpi3Val: 'Gratis 24 Jam',
    cgKpi4: 'Cetakan 2D / 3D',
    cgCta1: 'Minta Desain Gratis 24 Jam →',
    cgCta2: 'Lihat Manset & Kotak Kado →',
    cgPill: 'PIN · KOIN · MANSET EKSEKUTIF',
    cgAlt: 'Pin enamel keras masa kerja kustom, koin kuningan perayaan, dan set manset kotak beludru',
    cgMeta: ['Enamel Keras Cloisonné', 'Emas 24K / Perunggu', 'Kotak Beludru Foil'],
    cgGeoTitle: 'Jawaban Langsung: Pin Penghargaan, Koin & Manset Korporat Langsung Pabrik',
    cgMatBadge: 'MATRIKS ANGGARAN KORPORAT',
    cgMatTitle: 'Sesuaikan Spesifikasi Logam dengan Tingkatan Acara Perusahaan',
    cgMatHeaders: ['Tingkat Program', 'Kisaran Harga Pabrik (500–2.000+ pcs)', 'Model Kustom Disarankan', 'Teknik & Kemasan'],
    cgRows: [
      ['Pameran, Rekrutmen & Acara Massal', '$0.52 – $1.15 / pcs', 'Pin Nikel Hitam ($0.86+), Pin Bendera ($0.52+), Pembuka Baja ($0.72+)', 'Enamel Lunak / Offset CMYK + Kartu 400g (+$0.24/pcs)'],
      ['Penghargaan Masa Kerja (1–20 Th)', '$0.99 – $2.70 / pcs', 'Pin Cloisonné ($0.99+), Pin Jasa ($1.03+), Koin Perunggu Antik ($2.02+)', 'Satu Cetakan 2D ($150) + Plating Perunggu/Perak/Emas + Pengait Magnet'],
      ['Direksi, VIP & Pendiri', '$3.01 – $8.11 / set', 'Koin Proof 24K ($4.13+), Manset 3D ($3.01+), Set Penjepit Dasi Beludru ($6.06+)', 'Penomoran Laser + Kapsul Akrilik + Kotak Beludru']
    ],
    cgFeatBadge: 'TOP 8 SPESIFIKASI KORPORAT',
    cgFeatTitle: 'Pin Penghargaan, Koin Perayaan & Set Manset Eksekutif',
    cgFaqBadge: 'FAQ SUVENIR KORPORAT',
    cgFaqTitle: 'Pertanyaan Seputar Desain, Harga & Waktu Produksi',

    skBreadcrumb: 'Paket Sampel',
    skBadge1: 'KOTAK SAMPEL REFERENSI & PROTOTIPE',
    skBadge2: '158 Spesifikasi · Prototipe 7–10 Hari',
    skKpi1: 'Kirim Paket Sampel',
    skKpi1Val: 'Dalam 48 Jam',
    skKpi2: 'Sampel Kustom',
    skKpi2Val: '7–12 Hari',
    skKpi3: 'Bukti Vektor 1:1',
    skKpi3Val: 'Gratis 24 Jam',
    skKpi4: 'Kurir Terkonsolidasi',
    skCta2: 'Panduan Harga Pabrik →',
    skPill: 'EVALUASI KUALITAS FISIK',
    skPrice: '158 Spesifikasi Logam',
    skAlt: 'Paket sampel fisik berisi pin enamel cloisonne, medali 3D seng, dan koin tantangan',
    skMeta: ['Sampel Enamel & Plating', 'Desain 1:1 24 Jam', 'DHL Langsung Zhongshan'],
    skGeoTitle: 'Jawaban Langsung: Cara Kerja Kotak Sampel & Prototipe Kustom',
    skTabBadge: 'PAKET EVALUASI PILIHAN',
    skTabTitle: '3 Paket Sampel Teruji untuk Diperiksa Sebelum Produksi Massal',
    skTabHeaders: ['Fokus Paket Sampel', 'Potongan Arsip yang Disertakan', 'Detail Teknik yang Diuji', 'Waktu & Pengiriman'],
    skRows: [
      ['1. Perbandingan Enamel & Plating (6 pcs)', 'Pin Enamel Keras, Pin Nikel Hitam, Pin 3D Seng, Pin Timah', 'Permukaan rata vs timbul, kilau Pantone & jenis pengunci.', 'Kirim arsip 48 jam DHL/FedEx; cetakan khusus 7–10 hari.'],
      ['2. Paket Berat Medali & Koin (4 pcs)', 'Medali Maraton 3D, Medali Pembuka, Koin Perunggu, Koin 24K Proof', 'Ketebalan 3–4mm, relief 3D, tepi diamond-cut & pita.', 'Kirim udara terkonsolidasi dengan kartu contoh pita.'],
      ['3. Koin Troli & Kartu Ritel (5 pcs)', 'Koin Troli €1, Gantungan Kunci 3D, Divot Golf, Kapsul, Kartu 400g', 'Akurasi ukuran €1/£1, pegas kait & tebal kartu.', 'Dilengkapi templat pisau potong CAD gratis.']
    ],
    skFeatBadge: 'FORMAT PALING SERING DIUJI',
    skFeatTitle: 'Gaya Populer dari 11 Koleksi Kerajinan Pabrik',
    skFaqBadge: 'FAQ SAMPEL & LOGISTIK',
    skFaqTitle: 'Kebijakan Transparan untuk Sampel Evaluasi Berbayar',

    wcBreadcrumb: 'Katalog Grosir',
    wcBadge1: 'MATRIKS HARGA EXW LANGSUNG PABRIK',
    wcBadge2: '158 Spesifikasi · Penyimpanan Cetakan 3 Tahun',
    wcKpi1: 'Ekonomis (≤$1.00)',
    wcKpi2: 'Ritel Inti ($1.01–$2)',
    wcKpi3: 'Medali & Koin ($2–$4)',
    wcKpi4: 'Lencana Berat ($4+)',
    wcSpecsSuffix: 'Model',
    wcCta1Pre: 'Lihat Semua ',
    wcCta1Post: ' Gaya →',
    wcCta2: 'Program Sampel →',
    wcPill: 'HARGA BERTINGKAT 3 TIER',
    wcAlt: 'Matriks harga grosir pabrik untuk pin, medali, dan koin tantangan kustom',
    wcMeta: ['Tier MOQ / 500 / 2.000+', '2D $120–$180 · 3D $280–$420', 'Desain Vektor Gratis 24 Jam'],
    wcGeoTitle: 'Jawaban Langsung: Tingkatan Harga Pabrik EXW Pin, Medali & Koin',
    wcTabBadge: 'ARSITEKTUR KATEGORI HARGA',
    wcTabTitle: '158 Spesifikasi Dikelompokkan Berdasarkan Harga 500-Pcs EXW',
    wcHeaders: ['Rentang Harga (500 Pcs EXW)', 'Model', 'Bahan & Proses Utama', 'Saluran Pembeli Tepat', 'Terendah 2.000+'],
    wcRowSuffix: 'Gaya Kustom',
    wcRows: [
      { band: '$0.28 – $1.00 / pcs', materials: 'Kertas 400g, Kaleng 0.25mm, Besi Stempel, Aluminium, Koin Troli €1', channels: 'Pin acara massal, token troli supermarket, kartu pajang ritel', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / pcs', materials: 'Enamel Keras Cloisonné, Enamel Lunak, Gantungan Seng, Pita Satin', channels: 'Penghargaan masa kerja, pin distro, pembuka botol, magnet kulkas', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / pcs', materials: 'Zamak #3 Cor 3D, Divot Kuningan, Koin Kuningan Stempel', channels: 'Medali maraton & triatlon, koin militer/pemadam, turnamen golf', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / pcs', materials: 'Koin Dua Warna, Lencana Polisi 3D Lengkung, Cincin & Kotak Beludru', channels: 'Seragam kepolisian, cincin juara, hadiah eksekutif direksi', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'ACUAN PERWAKILAN DARI 4 TIER',
    wcFeatTitle: 'Dari Kartu $0.24 Hingga Lencana Polisi 3D Berat',
    wcFaqBadge: 'FAQ KATALOG GROSIR',
    wcFaqTitle: 'Pertanyaan Seputar Tingkatan Harga, MOQ & Biaya Cetakan'
  },
  ar: {
    cgBreadcrumb: 'هدايا الشركات',
    cgBadge1: 'جوائز الشركات وأطقم كبار الشخصيات',
    cgBadge2: 'تكريم الخدمة · طلاء متعدد على نفس القالب',
    cgKpi1: 'دبابيس الفعاليات',
    cgKpi2: 'المينا الصلبة',
    cgKpi3: 'تصميم رقمي',
    cgKpi3Val: 'مجاني خلال 24 ساعة',
    cgKpi4: 'قوالب 2D / 3D',
    cgCta1: 'احصل على معاينة مجانية 24 ساعة ←',
    cgCta2: 'استعرض أزرار الأكمام والعلب ←',
    cgPill: 'دبابيس · عملات · أزرار أكمام',
    cgAlt: 'دبابيس مينا صلبة لتكريم الموظفين وعملات نحاسية تذكارية وعلب أزرار أكمام مخملية',
    cgMeta: ['مينا كلوازونيه صلبة', 'طلاء ذهب 24K / برونز', 'علب مخملية مذهبة'],
    cgGeoTitle: 'إجابة مباشرة: دبابيس تكريم الموظفين وعملات الذكرى السنوية وأطقم كبار الشخصيات من المصنع',
    cgMatBadge: 'مصفوفة ميزانية هدايا الشركات',
    cgMatTitle: 'طابق فئة فعاليتك المؤسسية مع أفضل مواصفات التصنيع المعدني',
    cgMatHeaders: ['مستوى البرنامج', 'نطاق سعر المصنع (500–2,000+ قطعة)', 'التصاميم الموصى بها', 'التقنية والتغليف'],
    cgRows: [
      ['المعارض والتوظيف والفعاليات الكبرى', '$0.52 – $1.15 / قطعة', 'دبابيس نيكل أسود ($0.86+)، دبابيس أعلام ($0.52+)، فتاحات ستانلس ($0.72+)', 'مينا لينة / طباعة أوفست + بطاقة 400 جم (+$0.24/قطعة)'],
      ['مكافآت سنوات الخدمة (1–20 سنة)', '$0.99 – $2.70 / قطعة', 'دبابيس كلوازونيه ($0.99+)، دبابيس خدمة ($1.03+)، عملات برونزية ($2.02+)', 'قالب 2D مشترك ($150) + تقسيم برونز/فضة/ذهب + مشبك مغناطيسي'],
      ['الإدارة التنفيذية وكبار الشخصيات', '$3.01 – $8.11 / طقم', 'عملات بروف 24K ($4.13+)، أزرار أكمام 3D ($3.01+)، طقم مشبك ربطة مخمل ($6.06+)', 'ترقيم ليزر متسلسل + كبسولة أكريليك + علبة مخمل']
    ],
    cgFeatBadge: 'أبرز 8 تصاميم للشركات',
    cgFeatTitle: 'دبابيس التكريم وعملات الذكرى السنوية وأطقم الهدايا الفاخرة',
    cgFaqBadge: 'الأسئلة الشائعة للشركات',
    cgFaqTitle: 'استفسارات التصميم والتسعير ومواعيد التسليم',

    skBreadcrumb: 'صندوق العينات',
    skBadge1: 'عينات مرجعية ونماذج أولية مخصصة',
    skBadge2: '158 مواصفة · نموذج مخصص خلال 7–10 أيام',
    skKpi1: 'شحن الصندوق',
    skKpi1Val: 'خلال 48 ساعة',
    skKpi2: 'نموذج مخصص',
    skKpi2Val: '7–12 يوم عمل',
    skKpi3: 'مخطط فيكتور 1:1',
    skKpi3Val: 'مجاني 24 ساعة',
    skKpi4: 'شحن سريع مجمع',
    skCta2: 'دليل أسعار الجملة ←',
    skPill: 'فحص الجودة الفعلي من المصنع',
    skPrice: '158 مواصفة تصنيع معدنية',
    skAlt: 'صندوق عينات فعلي يضم دبابيس المينا والميداليات ثلاثية الأبعاد وعملات التحدي',
    skMeta: ['عينات المينا والطلاء', 'معاينة 1:1 في 24 ساعة', 'شحن DHL مباشر من تشونغشان'],
    skGeoTitle: 'إجابة مباشرة: كيف تعمل صناديق العينات المرجعية والنماذج المخصصة',
    skTabBadge: 'مجموعات تقييم مختارة',
    skTabTitle: '3 باقات عينات عملية للفحص قبل بدء الإنتاج الكمي',
    skTabHeaders: ['تركيز الحقيبة', 'القطع المشمولة', 'التفاصيل الهندسية المختبرة', 'المدة والشحن'],
    skRows: [
      ['1. مقارنة المينا والطلاء (6 قطع)', 'دبوس مينا صلبة، دبوس نيكل أسود، دبوس زنك 3D، دبوس بيوتر', 'المينا المصقولة مقابل البارزة، ألوان بانتون والأقفال.', 'شحن خلال 48 ساعة عبر DHL/FedEx؛ قالب خاص في 7–10 أيام.'],
      ['2. حزمة وزن الميداليات والعملات (4 قطع)', 'ميدالية ماراثون 3D، ميدالية فتاحة، عملة برونز، عملة 24K بروف', 'سماكة 3–4 مم، النقش 3D، الحواف الماسية والأشرطة.', 'طرد جوي موحد مع بطاقة ألوان الأشرطة.'],
      ['3. عملات التسوق وبطاقات البيع (5 قطع)', 'عملة عربة €1، ميدالية مفاتيح 3D، أداة غولف، كبسولة، بطاقة 400 جم', 'مقاسات €1/£1، قوة الخطاف وسماكة البطاقة.', 'يشحن مع قوالب قطع CAD مجانية.']
    ],
    skFeatBadge: 'الأكثر طلباً للتجربة',
    skFeatTitle: 'التصاميم الشائعة عبر 11 مجموعة تصنيع',
    skFaqBadge: 'أسئلة العينات والشحن',
    skFaqTitle: 'سياسات واضحة لطلبات العينات التقييمية',

    wcBreadcrumb: 'دليل أسعار الجملة',
    wcBadge1: 'مصفوفة أسعار المصنع المباشرة EXW',
    wcBadge2: '158 مواصفة · حفظ القوالب 3 سنوات مجاناً',
    wcKpi1: 'فئة اقتصادية (≤$1.00)',
    wcKpi2: 'فئة أساسية ($1.01–$2)',
    wcKpi3: 'ميداليات وعملات ($2–$4)',
    wcKpi4: 'شارات ثقيلة ($4+)',
    wcSpecsSuffix: 'تصميم',
    wcCta1Pre: 'تصفح جميع ',
    wcCta1Post: ' تصميماً ←',
    wcCta2: 'برنامج العينات ←',
    wcPill: '3 شرائح تسعير حسب الكمية',
    wcAlt: 'جدول أسعار المصنع بالجملة للدبابيس والميداليات وعملات التحدي',
    wcMeta: ['شرائح MOQ / 500 / 2,000+', 'قالب 2D $120–$180 · 3D $280–$420', 'معاينة فيكتور مجانية 24 ساعة'],
    wcGeoTitle: 'إجابة مباشرة: شرائح أسعار المصنع للدبابيس والميداليات والعملات',
    wcTabBadge: 'شرائح التسعير EXW',
    wcTabTitle: '158 مواصفة مصنفة حسب شريحة سعر 500 قطعة EXW',
    wcHeaders: ['نطاق السعر (500 قطعة EXW)', 'الموديلات', 'الخامات وعمليات التصنيع', 'أبرز الاستخدامات', 'عند 2,000+ قطعة'],
    wcRowSuffix: 'تصاميم',
    wcRows: [
      { band: '$0.28 – $1.00 / قطعة', materials: 'ورق 400 جم، صفيح 0.25 مم، حديد مختوم، ألومنيوم، عملات عربات €1', channels: 'أزرار الفعاليات الكبرى، عملات المتاجر، بطاقات العرض بالتجزئة', floor: '$0.24 – $0.86' },
      { band: '$1.01 – $2.00 / قطعة', materials: 'مينا كلوازونيه صلبة، مينا لينة، ميداليات زنك، أشرطة ساتان', channels: 'مكافآت الموظفين، متاجر الدبابيس، فتاحات المشروبات، مغناطيس', floor: '$0.87 – $1.72' },
      { band: '$2.01 – $4.00 / قطعة', materials: 'سبائك زاماك #3 ثلاثية الأبعاد، أدوات غولف نحاسية، عملات نحاس', channels: 'سباقات الماراثون والترايثلون، العملات العسكرية والشرطية، الغولف', floor: '$1.73 – $3.44' },
      { band: '$4.05 – $8.10 / قطعة', materials: 'عملات بطلاء ثنائي اللون، شارات شرطة مقوسة 3D، أطقم مخملية', channels: 'أجهزة الأمن والشرطة، خواتم البطولات، هدايا كبار المديرين', floor: '$3.48 – $6.97' }
    ],
    wcFeatBadge: 'نماذج قياسية من الفئات الأربع',
    wcFeatTitle: 'من البطاقات بسعر $0.24 حتى شارات الشرطة الثقيلة 3D',
    wcFaqBadge: 'الأسئلة الشائعة للكتالوج',
    wcFaqTitle: 'شرائح الأسعار والحد الأدنى للطلب وتكاليف القوالب'
  }
};

export function getCorporateGiftsContent(lang: SupportedLanguage, pageDesc: string): CorporateGiftsPack {
  const t = useTranslations(lang);
  const L = I18N_LANDING[lang] || I18N_LANDING.en;
  const faqs = lang === 'en' ? [] : getLocalizedPageFaqs('branding', [], lang);
  return {
    breadcrumb: L.cgBreadcrumb,
    badge1: L.cgBadge1,
    badge2: L.cgBadge2,
    kpi1Label: L.cgKpi1,
    kpi1Val: '$0.52 – $1.15',
    kpi2Label: L.cgKpi2,
    kpi2Val: '$0.99 – $1.38',
    kpi3Label: L.cgKpi3,
    kpi3Val: L.cgKpi3Val,
    kpi4Label: L.cgKpi4,
    kpi4Val: '$120–$180 · $280+',
    cta1: L.cgCta1,
    cta2: L.cgCta2,
    showcasePill: L.cgPill,
    showcaseImgAlt: L.cgAlt,
    showcaseMeta: L.cgMeta,
    geoTitle: L.cgGeoTitle,
    geoAnswer: lang === 'en'
      ? 'MedalPinSupply manufactures custom corporate award pins (MOQ 300 pcs/design), anniversary challenge coins, and velvet-boxed cufflink sets (MOQ 300 pcs/design) directly in Zhongshan Xiaolan: Conference Handout Pins ($0.52–$1.15/pc), Years-of-Service Cloisonne Hard Enamel Pins ($0.99–$1.38/pc, split bronze/silver/gold plating on one shared mold), 40mm Anniversary Coins ($2.02–$4.20/pc), and Leatherette Cufflink & Tie Bar Sets ($6.06–$8.11/set). Every order includes a free 24-hour vector proof and direct factory tooling (2D $120–$180; 3D $280–$420) stored free for 3 years.'
      : `${pageDesc} ${t('pdp.declQuote')}`,
    matrix: {
      badge: L.cgMatBadge,
      title: L.cgMatTitle,
      headers: L.cgMatHeaders,
      rows: L.cgRows
    },
    featuredBadge: L.cgFeatBadge,
    featuredTitle: L.cgFeatTitle,
    faqBadge: L.cgFaqBadge,
    faqTitle: L.cgFaqTitle,
    faqs,
    schemaName: L.cgBreadcrumb,
    schemaDesc: pageDesc
  };
}

export function getSampleKitContent(lang: SupportedLanguage, pageDesc: string): SampleKitPack {
  const t = useTranslations(lang);
  const L = I18N_LANDING[lang] || I18N_LANDING.en;
  const faqs = lang === 'en' ? [] : getLocalizedPageFaqs('packaging', [], lang);
  return {
    breadcrumb: L.skBreadcrumb,
    badge1: L.skBadge1,
    badge2: L.skBadge2,
    kpi1Label: L.skKpi1,
    kpi1Val: L.skKpi1Val,
    kpi2Label: L.skKpi2,
    kpi2Val: L.skKpi2Val,
    kpi3Label: L.skKpi3,
    kpi3Val: L.skKpi3Val,
    kpi4Label: L.skKpi4,
    kpi4Val: 'DHL / FedEx / UPS',
    cta2: L.skCta2,
    showcasePill: L.skPill,
    showcasePrice: L.skPrice,
    showcaseImgAlt: L.skAlt,
    showcaseMeta: L.skMeta,
    geoTitle: L.skGeoTitle,
    geoAnswer: lang === 'en'
      ? 'Every bulk order is 100% custom-tooled (no off-the-shelf ready molds or resale stock). MedalPinSupply offers Craft Finish Evaluation Kits (comparing hard enamel, soft enamel, 3D zinc relief, antique bronze, and 24K gold finishes across archived client strikes) shipped within 48 hours, plus custom tool-cut Pre-Production Prototypes ($120–$180 2D die / $280–$420 3D mold, 7–10 days turnaround) with free 3-year mold vault archiving for $0 identical repeat reorders.'
      : `${pageDesc} ${t('pdp.opt4Desc')} · ${t('pdp.declQuote')}`,
    table: {
      badge: L.skTabBadge,
      title: L.skTabTitle,
      headers: L.skTabHeaders,
      rows: L.skRows
    },
    featuredBadge: L.skFeatBadge,
    featuredTitle: L.skFeatTitle,
    faqBadge: L.skFaqBadge,
    faqTitle: L.skFaqTitle,
    faqs,
    schemaName: L.skBreadcrumb,
    schemaDesc: pageDesc
  };
}

export function getWholesaleCatalogContent(
  lang: SupportedLanguage,
  pageDesc: string,
  pageTitle: string
): WholesaleCatalogPack {
  const t = useTranslations(lang);
  const L = I18N_LANDING[lang] || I18N_LANDING.en;
  const faqs = lang === 'en' ? [] : getLocalizedPageFaqs('catalog', [], lang);
  return {
    breadcrumb: L.wcBreadcrumb,
    badge1: L.wcBadge1,
    badge2: L.wcBadge2,
    kpi1Label: L.wcKpi1,
    kpi2Label: L.wcKpi2,
    kpi3Label: L.wcKpi3,
    kpi4Label: L.wcKpi4,
    specsSuffix: L.wcSpecsSuffix,
    cta1Prefix: L.wcCta1Pre,
    cta1Suffix: L.wcCta1Post,
    cta2: L.wcCta2,
    showcasePill: L.wcPill,
    showcaseImgAlt: L.wcAlt,
    showcaseMeta: L.wcMeta,
    geoTitle: L.wcGeoTitle,
    geoAnswer: lang === 'en'
      ? 'MedalPinSupply\'s wholesale pricing matrix spans 158 custom metal craft specifications (all custom-molded to client artwork—never stock items), grouped into four 500-pc EXW price bands: Budget & Packaging ($0.28–$1.00), Core Enamel Pins & Keychains ($1.01–$2.00), 3D Medals, Coins & Golf Gear ($2.01–$4.00), and Heavy Badges & Velvet Gift Sets ($4.05–$8.10). Direct factory 2D dies cost $120–$180 and 3D molds cost $280–$420 one-time, stored free for 3 years for $0 identical repeat reorders.'
      : `${pageDesc} ${t('catalog.geoAnswer')}`,
    tableBadge: L.wcTabBadge,
    tableTitle: L.wcTabTitle,
    headers: L.wcHeaders,
    rowSuffix: L.wcRowSuffix,
    rowsData: L.wcRows,
    featuredBadge: L.wcFeatBadge,
    featuredTitle: L.wcFeatTitle,
    faqBadge: L.wcFaqBadge,
    faqTitle: L.wcFaqTitle,
    faqs,
    schemaName: pageTitle
  };
}
