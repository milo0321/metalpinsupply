import type { SupportedLanguage } from './config';

export interface MedalMakerFaq {
  question: string;
  answer: string;
}

export interface MedalMakerContent {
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
  ctaCatalog: string;
  faqTitle: string;
  faqs: MedalMakerFaq[];
}

interface MedalLocaleMeta {
  title: string;
  desc: string;
  crumb: string;
  hero: string;
}

const MEDAL_LOCALE_META: Record<SupportedLanguage, MedalLocaleMeta> = {
  en: {
    title: 'Custom Medal Maker: Design Race Medals + Ribbon | MedalPin',
    desc: 'Free custom medal maker: choose medal shape, plating, neck ribbon & upload your logo live. Download SVG mockup or submit 1-click bulk factory quote.',
    crumb: 'Custom Medal Maker',
    hero: 'Custom Race Medal Maker: Shape, Ribbon & Logo Studio'
  },
  de: {
    title: 'Medaillen-Konfigurator: Form, Band + Logo | MedalPinSupply',
    desc: 'Kostenloser Medaillen-Designer: wählen Sie Form, Galvanik, Nackenband und laden Sie Ihr Logo hoch. SVG herunterladen oder Werksangebot direkt absenden.',
    crumb: 'Medaillen-Konfigurator',
    hero: 'Eigene Lauf- & Event-Medaille online gestalten'
  },
  fr: {
    title: 'Créateur de Médaille Sur Mesure + Ruban | MedalPinSupply',
    desc: 'Concepteur gratuit de médailles : choisissez forme, placage, ruban de cou et importez votre logo en direct. Export SVG et demande de devis en 1 clic.',
    crumb: 'Créateur de Médaille',
    hero: 'Studio de Création de Médaille & Ruban Sur Mesure'
  },
  nl: {
    title: 'Eigen Medaille Ontwerpen: Vorm, Lint + Logo | MedalPin',
    desc: 'Gratis online medaille-ontwerper: kies vorm, metaalkleur, halslint en upload uw logo live. Download SVG-ontwerp of vraag direct een fabrieksofferte aan.',
    crumb: 'Medaille Ontwerper',
    hero: 'Online Medaille Ontwerpen met Lint en Eigen Logo'
  },
  es: {
    title: 'Diseñador de Medallas Personalizadas + Cinta | MedalPin',
    desc: 'Creador gratuito de medallas deportivas: elige forma, baño metálico, cinta de cuello y sube tu logo en vivo. Descarga SVG o envía cotización directa.',
    crumb: 'Diseñador de Medallas',
    hero: 'Estudio Online para Diseñar Medallas con Cinta y Logo'
  },
  it: {
    title: 'Creatore Medaglie Personalizzate + Nastro | MedalPinSupply',
    desc: 'Configuratore gratuito per medaglie gara: scegli forma, galvanica, nastro stampato e carica il tuo logo live. Scarica SVG o invia richiesta preventivo.',
    crumb: 'Creatore Medaglie Online',
    hero: 'Configuratore Medaglie Sportive: Forma, Nastro e Logo'
  },
  pt: {
    title: 'Criador de Medalhas Personalizadas + Fita | MedalPinSupply',
    desc: 'Criador gratuito de medalhas de corrida: escolha formato, banho metálico, fita de pescoço e envie seu logo ao vivo. Baixe SVG ou peça orçamento.',
    crumb: 'Criador de Medalhas',
    hero: 'Estúdio Online de Medalhas: Formato, Fita e Logo'
  },
  sv: {
    title: 'Skapa Egen Medalj: Form, Band + Logo | MedalPinSupply',
    desc: 'Gratis medaljdesigner online: välj medaljform, metallfinish, halsband och ladda upp din logotyp live. Ladda ner SVG eller skicka fabriksförfrågan.',
    crumb: 'Medaljdesigner Online',
    hero: 'Skapa Egen Tävlingsmedalj med Band och Logotyp'
  },
  da: {
    title: 'Design Egen Medalje: Form, Bånd + Logo | MedalPinSupply',
    desc: 'Gratis medaljedesigner online: vælg form, metalbelægning, nakkebånd og upload dit logo live. Hent SVG-fil eller send fabriksforespørgsel med ét klik.',
    crumb: 'Medaljedesigner',
    hero: 'Design Egen Løbs- og Eventmedalje med Bånd og Logo'
  },
  no: {
    title: 'Lag Egen Medalje: Form, Bånd + Logo | MedalPinSupply NO',
    desc: 'Gratis medaljedesigner: velg medaljeform, plettering, nakkebånd og last opp logo live. Last ned SVG-skisse eller send fabrikkforespørsel med ett klikk.',
    crumb: 'Medaljedesigner',
    hero: 'Design Egen Medalje med Nakkebånd og Logo Online'
  },
  fi: {
    title: 'Suunnittele Oma Mitali: Muoto, Nauha + Logo | MedalPin',
    desc: 'Ilmainen mitalisuunnittelija: valitse mitalin muoto, pinnoitus, kaulanauha ja lataa logo livenä. Lataa SVG tai lähetä tarjouspyyntö suoraan tehtaalle.',
    crumb: 'Mitalisuunnittelija',
    hero: 'Mukautetun Kilpailumitalin ja Nauhan Suunnittelu'
  },
  pl: {
    title: 'Kreator Medali na Zamówienie + Wstążka | MedalPinSupply',
    desc: 'Darmowy kreator medali biegowych: wybierz kształt, powłokę, wstążkę i wgraj własne logo na żywo. Pobierz plik SVG lub wyślij zapytanie hurtowe.',
    crumb: 'Kreator Medali 3D',
    hero: 'Kreator Medali Sportowych: Kształt, Wstążka i Logo'
  },
  cs: {
    title: 'Online Návrhář Medailí: Tvar, Stuha + Logo | MedalPin',
    desc: 'Bezplatný konfigurátor sportovních medailí: vyberte tvar, pokovení, stuhu na krk a nahrajte logo živě. Stáhněte SVG nebo odešlete poptávku do výroby.',
    crumb: 'Návrhář Medailí Online',
    hero: 'Online Konfigurátor Medailí se Stuhou a Vlastním Logem'
  },
  ru: {
    title: 'Онлайн-конструктор медалей с лентой и лого | MedalPin',
    desc: 'Бесплатный конструктор спортивных медалей: выберите форму, покрытие, ленту и загрузите свой логотип. Скачайте SVG-макет или отправьте расчёт цены.',
    crumb: 'Конструктор медалей',
    hero: 'Онлайн-студия дизайна медалей: форма, лента и логотип'
  },
  ja: {
    title: 'オリジナルメダル・リボン作成ツール | MedalPinSupply JP',
    desc: 'マラソン・大会用メダルを無料でデザイン。形状・メッキ色・首掛けリボン・ロゴ画像をリアルタイム合成し、SVG保存や工場見積依頼がワンクリックで完了。',
    crumb: 'オリジナルメダル作成',
    hero: 'カスタムメダル・リボン リアルタイムデザインスタジオ'
  },
  ko: {
    title: '커스텀 메달 제작기: 모양·리본·로고 합성 | MedalPinSupply',
    desc: '무료 마라톤·대회 메달 디자이너: 메달 형태, 도금, 목걸이 리본, 로고 업로드를 실시간 미리보기하고 SVG 저장 및 1클릭 공장 견적을 요청하세요.',
    crumb: '커스텀 메달 제작기',
    hero: '마라톤·대회 커스텀 메달 & 리본 실시간 디자인 스튜디오'
  },
  id: {
    title: 'Pembuat Medali Custom: Bentuk, Tali + Logo | MedalPin',
    desc: 'Desainer medali lari & event gratis: pilih bentuk, warna logam, tali lanyard & unggah logo Anda langsung. Unduh mockup SVG atau kirim RFQ pabrik.',
    crumb: 'Desainer Medali Custom',
    hero: 'Studio Desain Medali Custom: Bentuk, Tali & Logo'
  },
  ar: {
    title: 'مصمم الميداليات التفاعلي: الشكل والشريط | MedalPin AR',
    desc: 'أداة تصميم ميداليات سباقات مجانية: اختر الشكل والطلاء وشريط الرقبة وارفع شعارك مباشرة مع تنزيل SVG أو إرسال طلب تسعير للمصنع بنقرة واحدة.',
    crumb: 'مصمم الميداليات',
    hero: 'استوديو تصميم الميداليات الرياضية والشريط والشعار مباشرة'
  }
};

const MEDAL_FAQS: MedalMakerFaq[] = [
  {
    question: 'Does uploading my logo in this custom medal maker send files to external third-party servers?',
    answer: 'Previewing your logo stays 100% inside your browser via local HTML5 FileReader rendering until you explicitly click "Submit Design & Request 24h Proof". When submitted, the generated SVG design attaches directly to your inquiry email to sales@medalpinsupply.com.'
  },
  {
    question: 'What medal shapes, sizes, and neck ribbon widths can MedalPinSupply manufacture?',
    answer: 'Our 300T–800T stamping and die-casting workshop manufactures Circle, Shield, Hexagon, Star, Cutout Frame, and fully custom contour medals from 50mm to 100mm (70mm and 75mm are standard for marathons), paired with 25mm, 32mm, or 38mm sewn V-neck woven or dye-sublimated ribbons.'
  },
  {
    question: 'What is the Minimum Order Quantity (MOQ) and bulk unit pricing for custom race medals?',
    answer: 'Factory MOQ is 300 pieces per mold (with split plating options such as Gold/Silver/Bronze finishers using the same mold at $0 extra tooling fee). Bulk race medals start from $1.15–$2.85 EXW depending on diameter, ribbon print, and packaging.'
  },
  {
    question: 'How fast do we receive a production-ready vector artwork proof after submitting our design?',
    answer: 'Once you submit your online design mockup with estimated quantity and email, our Fuzhou engineering desk reviews the SVG specs and sends a free production-ready 2D/3D vector proof (with Pantone matches and mold fee breakdown) within 24 hours.'
  },
  {
    question: 'Can we order custom gold, silver, and bronze plating from the same single medal mold?',
    answer: 'Yes. Ordering 1st/2nd/3rd place (Shiny Gold, Shiny Silver, Antique Bronze) or multiple distance colorways from the same steel die shares one single mold tooling fee, keeping custom tooling costs low for 5K/10K/Half/Full marathon events.'
  },
  {
    question: 'What do custom 2D vs. 3D race medal molds cost, and how long are they stored?',
    answer: 'Direct Fuzhou factory 2D stamping dies cost $120–$180 USD, while deep 3D sculpted zinc-alloy molds (for multi-level landmarks, cutouts, or spinner cores) cost $280–$420 USD one-time. All paid custom steel dies are archived free for 3 years for $0.00 tooling fees on identical annual repeat race orders.'
  },
  {
    question: 'Should we choose woven or full-color dye-sublimated neck ribbons (25mm, 32mm, or 38mm)?',
    answer: 'Choose full-color dye-sublimated satin ribbons when your event artwork features gradients, multi-color sponsor logos, or high-contrast runner graphics, and woven jacquard ribbons for clean classic 1–3 color crests. Standard marathon runs specify 25mm or 32mm; flagship marathons and triathlons prefer extra-wide 38mm ribbons with sewn V-folds and optional breakaway safety clasps.'
  },
  {
    question: 'How fast can physical samples and bulk race medals be delivered before event day?',
    answer: 'After approving your free 24-hour vector artwork proof, physical pre-production medal samples finish in 7–12 business days. Mass production finishes in 15–22 business days, with 5–8 day DDP express air courier (including customs clearance) straight to your race expo or fulfillment warehouse.'
  },
  {
    question: 'Can we add interactive bottle openers, 360-degree spinners, glow enamel, or back laser engraving?',
    answer: 'Yes. Our die-casting workshop regularly adds recessed bottle-opener slots, dual-axle 360-degree spinning centerpieces, phosphorescent glow-in-the-dark night-run enamel, translucent stained glass, and fiber-laser sequential bib numbers or division text on the medal reverse.'
  },
  {
    question: 'Do MedalPinSupply race medals and neck ribbons meet US CPSIA and EU EN71-3 / REACH safety rules?',
    answer: 'Yes. Every marathon and youth tournament medal uses certified low-lead virgin Zamak #3 zinc (<0.005% Pb) or solid C26000 brass paired with non-phthalate Pantone enamels and nickel-safe electroplating compliant with US CPSIA (<90 ppm lead), California Prop 65, EU EN71-3, and REACH / EN 1811 standards.'
  }
];

export function getMedalMakerContent(lang: SupportedLanguage): MedalMakerContent {
  const m = MEDAL_LOCALE_META[lang] || MEDAL_LOCALE_META.en;
  return {
    metaTitle: m.title,
    metaDesc: m.desc,
    breadcrumb: m.crumb,
    heroTitle: m.hero,
    badge1: '5 Shapes · Custom Logo Upload',
    badge2: '25–38mm Dye-Sub Neck Ribbon',
    appName: 'Custom Race Medal & Neck Ribbon Designer',
    appDesc: m.desc,
    geoTitle: 'Custom Race Medal Builder & Direct Factory Proof Summary',
    geoAnswer:
      'Design custom 3D zinc-alloy marathon and award medals online by choosing diameter (65mm–80mm), silhouette (Circle, Shield, Hexagon, Star, Cutout), gold/silver/bronze plating, sewn V-neck woven or dye-sublimated ribbons (25mm–38mm), and uploading your event logo—then submit your SVG design directly to MedalPinSupply (Fuzhou, China) for a free 24-hour factory proof at 300-pc MOQ.',
    toolBadge: '4-Step Medal Design Studio',
    toolTitle: 'Select Shape, Metal Finish, Neck Ribbon & Upload Logo Live',
    toolSub: 'Configure your race medal artwork in 4 designer steps, then download the SVG or attach it automatically to a 1-click factory RFQ.',
    ctaStart: 'Start Designing Medal',
    ctaCatalog: 'Explore Medal Collection →',
    faqTitle: 'Frequently Asked Questions: Custom Medal Design & Tooling',
    faqs: MEDAL_FAQS
  };
}
