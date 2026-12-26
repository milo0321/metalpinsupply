import type { SupportedLanguage } from './config';

export interface EmbedCostCalcCopy {
  metaTitle: string;
  metaDesc: string;
  creditPrefix: string;
  openFull: string;
  pdfTitle: string;
  pdfSub: string;
  pdfBtn: string;
  pdfPlaceholder: string;
  pdfSent: string;
  iframeBadge: string;
  iframeTitle: string;
  iframeDesc: string;
  iframeCopyBtn: string;
  iframeCopiedBtn: string;
  citationLabel: string;
}

export interface ProofOfFactoryCopy {
  badge: string;
  title: string;
  subtitle: string;
  videoCaption: string;
  videoAlt: string;
  videoBadge: string;
  complianceTitle: string;
  complianceItems: string[];
  complianceLink: string;
  qaTitle: string;
  qaName: string;
  qaRole: string;
  qaSla: string;
  qaBullets: string[];
  fastTrackTitle: string;
  fastTrackFxNote: string;
  fastTrackItems: string[];
  ctaPrimary: string;
  ctaSecondary: string;
}

const EMBED_COPY: Record<SupportedLanguage, EmbedCostCalcCopy> = {
  en: {
    metaTitle: 'Embed Widget: Pin, Medal & Coin Cost Calculator',
    metaDesc: 'Lightweight embeddable EXW cost and mold calculator widget for custom enamel pins, 3D marathon medals, and challenge coins.',
    creditPrefix: 'Powered by',
    openFull: 'Full Estimator & PDF Sheet →',
    pdfTitle: 'Email Calculated PDF Mold & Tier Quote Sheet',
    pdfSub: 'Get your live 300/500/1,000/2,000+ EXW breakdown + 2D/3D tooling schedule by email.',
    pdfBtn: 'Email PDF Quote Sheet',
    pdfPlaceholder: 'Enter your work email...',
    pdfSent: 'Sent! Check your inbox for your PDF mold & tier quote sheet.',
    iframeBadge: 'Partner Iframe Widget',
    iframeTitle: 'Embed This Live Calculator on Race Director or Club Portals',
    iframeDesc: 'Add our lightweight, responsive EXW cost & mold widget to your marathon planning guide, league portal, or creator resource page.',
    iframeCopyBtn: 'Copy Iframe Embed Code',
    iframeCopiedBtn: '✓ Iframe Code Copied',
    citationLabel: 'Prefer a plain HTML text citation?'
  },
  de: {
    metaTitle: 'Embed-Widget: Medaillen-, Pin- & Münzrechner',
    metaDesc: 'Kompaktes einbettbares EXW-Kostenrechner-Widget für Emaille-Pins, 3D-Laufmedaillen und Challenge Coins inkl. Formkosten.',
    creditPrefix: 'Bereitgestellt von',
    openFull: 'Vollrechner & PDF-Angebot →',
    pdfTitle: 'Kalkulierte PDF-Form- & Staffelpreisliste per E-Mail',
    pdfSub: 'Erhalten Sie Ihre aktuelle EXW-Kalkulation (300–2.000+ Stk.) inkl. 2D/3D-Formgebühr.',
    pdfBtn: 'PDF-Kalkulation senden',
    pdfPlaceholder: 'Geschäftliche E-Mail eingeben...',
    pdfSent: 'Gesendet! Ihre PDF-Kalkulation ist unterwegs.',
    iframeBadge: 'Partner-Iframe-Widget',
    iframeTitle: 'Diesen Live-Rechner auf Lauf- & Vereinsportalen einbetten',
    iframeDesc: 'Integrieren Sie unser responsives EXW-Rechner-Widget direkt in Ihren Marathon-Ratgeber oder Vereinsleitfaden.',
    iframeCopyBtn: 'Iframe-Code kopieren',
    iframeCopiedBtn: '✓ Iframe-Code kopiert',
    citationLabel: 'Lieber ein einfacher HTML-Textlink?'
  },
  fr: {
    metaTitle: 'Widget Intégrable: Calculateur Médailles & Pins',
    metaDesc: 'Widget léger intégrable pour estimer le prix usine EXW et les moules de pins émail, médailles 3D et pièces.',
    creditPrefix: 'Propulsé par',
    openFull: 'Calculateur complet & PDF →',
    pdfTitle: 'Recevoir le devis PDF moule et paliers par e-mail',
    pdfSub: 'Recevez votre estimation EXW (300 à 2 000+ pcs) et le détail des moules 2D/3D.',
    pdfBtn: 'Envoyer le PDF',
    pdfPlaceholder: 'Votre e-mail professionnel...',
    pdfSent: 'Envoyé ! Consultez votre boîte mail pour le PDF.',
    iframeBadge: 'Widget Iframe Partenaire',
    iframeTitle: 'Intégrer ce calculateur sur un portail de course ou club',
    iframeDesc: 'Ajoutez ce widget léger et adaptatif à votre guide marathon, blog associatif ou page ressource.',
    iframeCopyBtn: 'Copier le code iframe',
    iframeCopiedBtn: '✓ Code iframe copié',
    citationLabel: 'Vous préférez une citation HTML simple ?'
  },
  nl: {
    metaTitle: 'Embed Widget: Medaille-, Pin- & Muntcalculator',
    metaDesc: 'Compacte insluitbare EXW-kostencalculator voor emaille pins, 3D-medailles en munten inclusief matrijskosten.',
    creditPrefix: 'Mogelijk gemaakt door',
    openFull: 'Volledige tool & PDF →',
    pdfTitle: 'Mail berekende PDF matrijs- & staffelofferte',
    pdfSub: 'Ontvang uw actuele EXW-berekening (300–2.000+ st.) en 2D/3D-matrijsoverzicht.',
    pdfBtn: 'Mail PDF-offerte',
    pdfPlaceholder: 'Zakelijk e-mailadres...',
    pdfSent: 'Verzonden! Controleer uw inbox voor het PDF-overzicht.',
    iframeBadge: 'Partner Iframe-widget',
    iframeTitle: 'Sluit deze live calculator in op uw club- of evenementenportaal',
    iframeDesc: 'Voeg onze snelle, responsieve EXW-rekentool toe aan uw hardloopgids of clubwebsite.',
    iframeCopyBtn: 'Iframe-code kopiëren',
    iframeCopiedBtn: '✓ Iframe-code gekopieerd',
    citationLabel: 'Liever een gewone HTML-bronvermelding?'
  },
  es: {
    metaTitle: 'Widget Embebible: Calculadora Pines y Medallas',
    metaDesc: 'Widget ligero e incrustable de precios EXW y moldes para pines esmaltados, medallas 3D y monedas conmemorativas.',
    creditPrefix: 'Impulsado por',
    openFull: 'Calculadora completa y PDF →',
    pdfTitle: 'Enviar hoja PDF de molde y escalas por correo',
    pdfSub: 'Recibe el desglose EXW calculado (300–2,000+ uds.) y el costo de molde 2D/3D.',
    pdfBtn: 'Enviar PDF por correo',
    pdfPlaceholder: 'Tu correo laboral...',
    pdfSent: '¡Enviado! Revisa tu correo para ver la hoja PDF.',
    iframeBadge: 'Widget Iframe Socio',
    iframeTitle: 'Incrusta esta calculadora en portales de carreras o clubes',
    iframeDesc: 'Añade nuestro estimador ligero y responsivo a tu guía de maratones o portal deportivo.',
    iframeCopyBtn: 'Copiar código iframe',
    iframeCopiedBtn: '✓ Código iframe copiado',
    citationLabel: '¿Prefieres un enlace HTML sencillo?'
  },
  it: {
    metaTitle: 'Widget Embed: Calcolatore Spille e Medaglie',
    metaDesc: 'Widget compatto incorporabile per stimare prezzi EXW e stampi di spille smaltate, medaglie 3D e monete.',
    creditPrefix: 'Offerto da',
    openFull: 'Calcolatore completo e PDF →',
    pdfTitle: 'Invia scheda PDF stampo e scaglioni via email',
    pdfSub: 'Ricevi il preventivo EXW calcolato (300–2.000+ pz.) e il dettaglio stampi 2D/3D.',
    pdfBtn: 'Invia scheda PDF',
    pdfPlaceholder: 'Inserisci email aziendale...',
    pdfSent: 'Inviato! Controlla la posta per la scheda PDF.',
    iframeBadge: 'Widget Iframe Partner',
    iframeTitle: 'Incorpora il calcolatore su portali gara o club sportivi',
    iframeDesc: 'Inserisci il nostro widget EXW responsivo nella tua guida per organizzatori di eventi o società.',
    iframeCopyBtn: 'Copia codice iframe',
    iframeCopiedBtn: '✓ Codice iframe copiato',
    citationLabel: 'Preferisci un link HTML testuale?'
  },
  pt: {
    metaTitle: 'Widget Incorporável: Calculadora Pins e Medalhas',
    metaDesc: 'Widget leve para incorporar em blogs e portais de corrida com preços EXW e moldes de pins, medalhas 3D e moedas.',
    creditPrefix: 'Fornecido por',
    openFull: 'Calculadora completa e PDF →',
    pdfTitle: 'Enviar folha PDF de molde e faixas por e-mail',
    pdfSub: 'Receba seu cálculo EXW (300–2.000+ un.) e a tabela de moldes 2D/3D.',
    pdfBtn: 'Enviar PDF por e-mail',
    pdfPlaceholder: 'Seu e-mail corporativo...',
    pdfSent: 'Enviado! Confira sua caixa de entrada.',
    iframeBadge: 'Widget Iframe Parceiro',
    iframeTitle: 'Incorpore esta calculadora em portais de corrida ou clubes',
    iframeDesc: 'Adicione nosso simulador EXW leve e responsivo ao seu guia de maratonas ou portal de compras.',
    iframeCopyBtn: 'Copiar código iframe',
    iframeCopiedBtn: '✓ Código iframe copiado',
    citationLabel: 'Prefere uma citação HTML simples?'
  },
  sv: {
    metaTitle: 'Embed-widget: Medalj-, Pin- & Myntkalkylator',
    metaDesc: 'Lättviktig inbäddningsbar EXW-kostnadskalkylator för emaljpins, 3D-medaljer och mynt med formavgifter.',
    creditPrefix: 'Drivs av',
    openFull: 'Full kalkylator & PDF →',
    pdfTitle: 'Mejla beräknad PDF-offert med form & stegpriser',
    pdfSub: 'Få din live EXW-kalkyl (300–2 000+ st) inklusive 2D/3D-verktygskostnad.',
    pdfBtn: 'Skicka PDF-kalkyl',
    pdfPlaceholder: 'Ange jobbmejl...',
    pdfSent: 'Skickat! Kontrollera din inkorg för PDF-bladet.',
    iframeBadge: 'Partner Iframe-widget',
    iframeTitle: 'Bädda in kalkylatorn på lopp- eller föreningsportaler',
    iframeDesc: 'Lägg till vår responsiva EXW-widget direkt på din maratonguide eller klubbsida.',
    iframeCopyBtn: 'Kopiera iframe-kod',
    iframeCopiedBtn: '✓ Iframe-kod kopierad',
    citationLabel: 'Föredrar du en enkel HTML-länk?'
  },
  da: {
    metaTitle: 'Embed-widget: Medalje-, Pin- & Møntberegner',
    metaDesc: 'Let indlejringswidget til EXW-fabrikspris og formkostnad for emaljepins, 3D-medaljer og challenge coins.',
    creditPrefix: 'Leveret af',
    openFull: 'Fuld beregner & PDF →',
    pdfTitle: 'Send beregnet PDF-form- & mængdeark pr. mail',
    pdfSub: 'Få din aktuelle EXW-beregning (300–2.000+ stk.) inkl. 2D/3D-formgebyr.',
    pdfBtn: 'Send PDF-tilbudsark',
    pdfPlaceholder: 'Indtast arbejdsmail...',
    pdfSent: 'Sendt! Tjek din indbakke for PDF-arket.',
    iframeBadge: 'Partner Iframe-widget',
    iframeTitle: 'Indlejr beregneren på løbs- eller klubportaler',
    iframeDesc: 'Tilføj vores responsive EXW-beregner til din maratonguide eller foreningsside.',
    iframeCopyBtn: 'Kopiér iframe-kode',
    iframeCopiedBtn: '✓ Iframe-kode kopieret',
    citationLabel: 'Foretrækker du et rent HTML-link?'
  },
  no: {
    metaTitle: 'Embed-widget: Medalje-, Pin- & Myntkalkulator',
    metaDesc: 'Lett innbyggbar EXW-priskalkulator for emaljepins, 3D-medaljer og mynter inkl. støpeformkostnader.',
    creditPrefix: 'Drevet av',
    openFull: 'Full kalkulator & PDF →',
    pdfTitle: 'Send beregnet PDF-form- og prisliste på e-post',
    pdfSub: 'Få din live EXW-oversikt (300–2 000+ stk.) inkl. 2D/3D-formgebyr.',
    pdfBtn: 'Send PDF-tilbud',
    pdfPlaceholder: 'Skriv inn jobb-e-post...',
    pdfSent: 'Sendt! Sjekk innboksen for PDF-arket.',
    iframeBadge: 'Partner Iframe-widget',
    iframeTitle: 'Bygg inn kalkulatoren på løps- eller klubbportaler',
    iframeDesc: 'Legg til vår responsive EXW-widget på din maratonguide eller klubbside.',
    iframeCopyBtn: 'Kopier iframe-kode',
    iframeCopiedBtn: '✓ Iframe-kode kopiert',
    citationLabel: 'Foretrekker du en enkel HTML-lenke?'
  },
  fi: {
    metaTitle: 'Upotettava laskuri: Mitalit, pinssit & kolikot',
    metaDesc: 'Kevyt upotettava EXW-hinta- ja muottilaskuri emalipinsseille, 3D-mitaleille ja haastekolikoille.',
    creditPrefix: 'Palvelun tarjoaa',
    openFull: 'Täysi laskuri & PDF →',
    pdfTitle: 'Lähetä laskettu PDF-muotti- ja porrashinta sähköpostiin',
    pdfSub: 'Saat ajantasaisen EXW-erittelyn (300–2 000+ kpl) ja 2D/3D-muottikulut.',
    pdfBtn: 'Lähetä PDF-tarjous',
    pdfPlaceholder: 'Syötä työsähköposti...',
    pdfSent: 'Lähetetty! Tarkista sähköpostisi PDF-tarjousta varten.',
    iframeBadge: 'Kumppanin Iframe-widget',
    iframeTitle: 'Upota tämä laskuri tapahtuma- tai seuraportaaliin',
    iframeDesc: 'Lisää kevyt EXW-kustannuslaskuri maratonoppaaseen tai seurasi verkkosivuille.',
    iframeCopyBtn: 'Kopioi iframe-koodi',
    iframeCopiedBtn: '✓ Iframe-koodi kopioitu',
    citationLabel: 'Haluatko mieluummin pelkän HTML-linkin?'
  },
  pl: {
    metaTitle: 'Widget Embed: Kalkulator Pinów, Medali i Monet',
    metaDesc: 'Lekki widżet do osadzenia na stronach klubów i biegów z wyceną EXW oraz kosztami form 2D/3D.',
    creditPrefix: 'Dostarczane przez',
    openFull: 'Pełny kalkulator i PDF →',
    pdfTitle: 'Wyślij wyliczoną tabelę PDF form i cen na e-mail',
    pdfSub: 'Otrzymasz bieżącą wycenę EXW (300–2 000+ szt.) oraz opłaty za formy 2D/3D.',
    pdfBtn: 'Wyślij ofertę PDF',
    pdfPlaceholder: 'Wpisz e-mail służbowy...',
    pdfSent: 'Wysłano! Sprawdź skrzynkę odbiorczą.',
    iframeBadge: 'Widżet Iframe Partnera',
    iframeTitle: 'Osadź ten kalkulator na portalu biegowym lub klubowym',
    iframeDesc: 'Dodaj nasz lekki i responsywny estymator EXW do swojego poradnika organizatora.',
    iframeCopyBtn: 'Kopiuj kod iframe',
    iframeCopiedBtn: '✓ Kod iframe skopiowany',
    citationLabel: 'Wolisz zwykły link HTML?'
  },
  cs: {
    metaTitle: 'Embed widget: Kalkulačka odznaků, medailí a mincí',
    metaDesc: 'Lehký vložitelný widget pro odhad cen EXW a nákladů na 2D/3D formy smaltovaných odznaků a medailí.',
    creditPrefix: 'Provozuje',
    openFull: 'Plná kalkulačka a PDF →',
    pdfTitle: 'Odeslat vypočtený PDF ceník forem a sérií e-mailem',
    pdfSub: 'Získejte živý rozpis EXW (300–2 000+ ks) včetně poplatku za 2D/3D formu.',
    pdfBtn: 'Odeslat PDF nabídku',
    pdfPlaceholder: 'Zadejte pracovní e-mail...',
    pdfSent: 'Odesláno! Zkontrolujte svou e-mailovou schránku.',
    iframeBadge: 'Partnerský Iframe widget',
    iframeTitle: 'Vložte kalkulačku na portál závodů nebo klubu',
    iframeDesc: 'Přidejte náš responzivní odhad EXW přímo do průvodce pro pořadatele závodů.',
    iframeCopyBtn: 'Kopírovat iframe kód',
    iframeCopiedBtn: '✓ Iframe kód zkopírován',
    citationLabel: 'Preferujete prostý HTML odkaz?'
  },
  ru: {
    metaTitle: 'Виджет: Калькулятор значков, медалей и монет',
    metaDesc: 'Легкий встраиваемый виджет расчета EXW-цены и стоимости 2D/3D форм для значков, медалей и монет.',
    creditPrefix: 'Работает на базе',
    openFull: 'Полный расчет и PDF →',
    pdfTitle: 'Отправить расчет PDF (формы и тиражи) на почту',
    pdfSub: 'Получите точную раскладку EXW (300–2 000+ шт.) и стоимость форм 2D/3D.',
    pdfBtn: 'Отправить PDF-расчет',
    pdfPlaceholder: 'Введите рабочий email...',
    pdfSent: 'Отправлено! Проверьте почту для получения PDF.',
    iframeBadge: 'Партнерский Iframe-виджет',
    iframeTitle: 'Встройте калькулятор на портал забега или клуба',
    iframeDesc: 'Добавьте адаптивный виджет EXW-расчета в руководство для организаторов соревнований.',
    iframeCopyBtn: 'Копировать iframe-код',
    iframeCopiedBtn: '✓ Код iframe скопирован',
    citationLabel: 'Предпочитаете обычную HTML-ссылку?'
  },
  ja: {
    metaTitle: '埋込ウィジェット：ピン・メダル・コイン価格計算機',
    metaDesc: 'マラソン大会・クラブ運営サイト向けに埋め込めるEXW単価・2D/3D金型費計算ウィジェット。',
    creditPrefix: '提供元：',
    openFull: '詳細計算機・PDF見積 →',
    pdfTitle: '試算結果をPDF金型・単価表としてメール受信',
    pdfSub: '現在の数量・金型条件に基づくEXW単価（300〜2,000個超）と2D/3D型代明細をお送りします。',
    pdfBtn: 'PDF見積表をメール送信',
    pdfPlaceholder: '法人メールアドレスを入力...',
    pdfSent: '送信完了！メールボックスでPDF見積表をご確認ください。',
    iframeBadge: 'パートナー用 Iframe ウィジェット',
    iframeTitle: '大会サイトやクラブポータルに計算機を埋め込む',
    iframeDesc: 'マラソン企画ガイドや団体向けリソースページに、軽量・レスポンシブな計算機ウィジェットを掲載できます。',
    iframeCopyBtn: 'Iframeコードをコピー',
    iframeCopiedBtn: '✓ Iframeコードをコピー済',
    citationLabel: 'シンプルなHTMLリンクをご希望ですか？'
  },
  ko: {
    metaTitle: '임베드 위젯: 핀·메달·코인 원가 계산기',
    metaDesc: '마라톤 대회 및 동호회 포털에 간편 삽입 가능한 맞춤 핀·3D 메달·코인 EXW 단가 및 금형비 위젯.',
    creditPrefix: '제공:',
    openFull: '전체 계산기 및 PDF →',
    pdfTitle: '계산된 PDF 금형·수량별 단가표 이메일 받기',
    pdfSub: '현재 선택한 300~2,000+개 EXW 단가와 2D/3D 금형비 내역을 이메일로 발송해 드립니다.',
    pdfBtn: 'PDF 단가표 보내기',
    pdfPlaceholder: '업무용 이메일 입력...',
    pdfSent: '발송 완료! 메일함에서 PDF 단가표를 확인하세요.',
    iframeBadge: '파트너 Iframe 위젯',
    iframeTitle: '대회·동호회 포털에 실시간 원가 계산기 삽입하기',
    iframeDesc: '가볍고 반응형인 EXW 단가 위젯을 마라톤 준비 가이드나 클럽 페이지에 손쉽게 추가하세요.',
    iframeCopyBtn: 'Iframe 코드 복사',
    iframeCopiedBtn: '✓ Iframe 코드 복사됨',
    citationLabel: '단순 HTML 출처 링크가 필요하신가요?'
  },
  id: {
    metaTitle: 'Widget Semat: Kalkulator Pin, Medali & Koin',
    metaDesc: 'Widget ringan yang dapat disematkan untuk estimasi harga EXW dan cetakan 2D/3D pin, medali 3D, dan koin.',
    creditPrefix: 'Didukung oleh',
    openFull: 'Kalkulator Penuh & PDF →',
    pdfTitle: 'Kirim Lembar PDF Cetakan & Tier Harga ke Email',
    pdfSub: 'Dapatkan rincian EXW (300–2.000+ pcs) dan biaya cetakan 2D/3D langsung ke email.',
    pdfBtn: 'Kirim PDF Harga',
    pdfPlaceholder: 'Masukkan email kerja...',
    pdfSent: 'Terkirim! Cek kotak masuk Anda untuk lembar PDF.',
    iframeBadge: 'Widget Iframe Mitra',
    iframeTitle: 'Sematkan Kalkulator Ini di Portal Lomba atau Klub',
    iframeDesc: 'Tambahkan widget estimasi EXW responsif ini ke panduan maraton atau situs komunitas Anda.',
    iframeCopyBtn: 'Salin Kode Iframe',
    iframeCopiedBtn: '✓ Kode Iframe Disalin',
    citationLabel: 'Lebih suka tautan kutipan HTML biasa?'
  },
  ar: {
    metaTitle: 'أداة مدمجة: حاسبة الدبابيس والميداليات والعملات',
    metaDesc: 'أداة خفيفة قابلة للتضمين لحساب سعر EXW ورسوم قوالب 2D/3D للدبابيس والميداليات ثلاثية الأبعاد والعملات.',
    creditPrefix: 'مدعوم من',
    openFull: 'الحاسبة الكاملة وPDF ←',
    pdfTitle: 'إرسال ورقة عرض PDF للقالب والأسعار بالبريد',
    pdfSub: 'احصل على تفصيل EXW المحسوب (300–2,000+ قطعة) وتكلفة قالب 2D/3D عبر البريد.',
    pdfBtn: 'إرسال ورقة PDF',
    pdfPlaceholder: 'أدخل بريد العمل...',
    pdfSent: 'تم الإرسال! تحقق من بريدك الإلكتروني.',
    iframeBadge: 'أداة Iframe للشركاء',
    iframeTitle: 'ضَمِّن هذه الحاسبة في بوابات السباقات والأندية',
    iframeDesc: 'أضف حاسبة تكلفة المصنع المتجاوبة إلى دليل الماراثون أو بوابة ناديك.',
    iframeCopyBtn: 'نسخ كود Iframe',
    iframeCopiedBtn: '✓ تم نسخ كود Iframe',
    citationLabel: 'هل تفضل رابط نص HTML بسيط؟'
  }
};

const PROOF_COPY: Record<SupportedLanguage, ProofOfFactoryCopy> = {
  en: {
    badge: 'Proof of Factory · Fuzhou Foundry',
    title: 'Direct Stamping, Enamel & QA Floor Verification',
    subtitle: 'Every medal, lapel pin, and challenge coin ships directly from our Fuzhou die-casting and electroplating facility with documented alloy compliance and direct engineer sign-off.',
    videoCaption: 'Fuzhou Die-Casting & QC Workshop — 300T–800T Stamping & Enamel Inspection',
    videoAlt: 'Fuzhou metal craft factory die-casting, stamping, and QC inspection workshop',
    videoBadge: 'Live Floor · Fuzhou QC Line',
    complianceTitle: 'Alloy & Electroplating Lab Compliance',
    complianceItems: [
      'US CPSIA & CA Prop 65: total lead < 90 ppm (virgin Zamak #3 / C26800 brass)',
      'EU EN71-3: phthalate-free, cadmium-free Pantone enamel & epoxy fills',
      'REACH Annex XVII & EN 1811: nickel-safe plating < 0.5 µg/cm²/wk release',
      'Silver-brazed pin spur pull-force verified > 4.5 kg per production lot'
    ],
    complianceLink: 'View Full Compliance Spec →',
    qaTitle: 'Named QA Engineer · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Lead Die-Casting & Enamel QA Engineer · Fuzhou Foundry',
    qaSla: 'Avg. technical response < 12 hours',
    qaBullets: [
      'Reviews 0.20mm minimum enamel line widths before CNC cutting',
      'Approves Pantone delta-E matches & plating bath thickness checks',
      'Sends macro QC lot photos before carton sealing & balance release'
    ],
    fastTrackTitle: '12h Free Digital Proof & 3-Year Mold Vault',
    fastTrackFxNote: 'Transparent USD = RMB / 6.4 factory conversion',
    fastTrackItems: [
      'Free 1:1 Pantone digital proof within 12–24 hours',
      '2D flat stamping die: $120–$180 (RMB 768–1,152) · 3-yr free vault',
      '3D sculpted mold: $280–$420 (RMB 1,792–2,688) · $0 repeat reorder',
      '7–10 day physical sample fast-track via DHL/FedEx DDP'
    ],
    ctaPrimary: 'Request 12h Proof & Sample Quote →',
    ctaSecondary: 'Explore Sample Kit Options'
  },
  de: {
    badge: 'Werksnachweis · Gießerei Fuzhou',
    title: 'Direkte Präge-, Emaille- & Qualitätsprüfungs-Transparenz',
    subtitle: 'Jede Medaille, Anstecknadel und Challenge Coin verlässt unser Werk in Fuzhou mit geprüften Legierungen und direkter Ingenieurfreigabe.',
    videoCaption: 'Werkstatt Fuzhou — 300T–800T Prägelinie & Emaille-Endkontrolle',
    videoAlt: 'Metallwerkstatt in Fuzhou für Druckguss, Prägung und Qualitätskontrolle',
    videoBadge: 'Werkseinblick · QC-Linie',
    complianceTitle: 'Material- & Galvanik-Laborprüfungen',
    complianceItems: [
      'US CPSIA & Prop 65: Gesamtblei < 90 ppm (Zamak #3 / C26800 Messing)',
      'EU EN71-3: phthalatfreie, cadmiumfreie Pantone-Emaille & Epoxid',
      'REACH Annex XVII & EN 1811: nickelfreie Galvanik < 0,5 µg/cm²/Woche',
      'Zugfestigkeit verlöteter Pin-Nadeln geprüft > 4,5 kg je Charge'
    ],
    complianceLink: 'Alle Compliance-Daten →',
    qaTitle: 'Zuständiger QA-Ingenieur · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Leitender QA-Ingenieur Druckguss & Emaille · Werk Fuzhou',
    qaSla: 'Technische Antwortzeit Ø < 12 Std.',
    qaBullets: [
      'Prüft 0,20 mm Mindeststegbreite vor der CNC-Gravur',
      'Überwacht Pantone-Farbabgleich & galvanische Schichtdicke',
      'Sendet Makro-QC-Fotos vor Kartonverschluss & Restzahlung'
    ],
    fastTrackTitle: '12h Gratis-Korrektur & 3 Jahre Form-Depot',
    fastTrackFxNote: 'Feste Werksumrechnung USD = RMB / 6.4',
    fastTrackItems: [
      'Kostenloser 1:1-Pantone-Entwurf in 12–24 Stunden',
      '2D-Stempel: $120–$180 (RMB 768–1.152) · 3 J. kostenlos archiviert',
      '3D-Gussform: $280–$420 (RMB 1.792–2.688) · $0 Nachbestell-Form',
      'Muster-Expressversand in 7–10 Werktagen per DHL/FedEx'
    ],
    ctaPrimary: '12h-Entwurf & Muster anfordern →',
    ctaSecondary: 'Muster-Sets ansehen'
  },
  fr: {
    badge: 'Preuve Usine · Fonderie Fuzhou',
    title: 'Atelier de Frappe, Émail & Contrôle Qualité Direct',
    subtitle: 'Chaque médaille, pin et pièce quitte notre usine de Fuzhou avec des alliages certifiés et une validation directe de nos ingénieurs.',
    videoCaption: 'Atelier Fuzhou — Presses 300T–800T & Inspection Émail',
    videoAlt: 'Atelier de fonderie et de contrôle qualité de pins et médailles à Fuzhou',
    videoBadge: 'Atelier · Ligne QC',
    complianceTitle: 'Conformité Alliages & Galvanoplastie',
    complianceItems: [
      'US CPSIA & Prop 65 : plomb total < 90 ppm (Zamak #3 / laiton C26800)',
      'UE EN71-3 : émaux Pantone sans phtalates ni cadmium',
      'REACH Annex XVII & EN 1811 : placage sans nickel < 0,5 µg/cm²/sem.',
      'Arrachement des tiges brasées vérifié > 4,5 kg par lot'
    ],
    complianceLink: 'Voir les certificats →',
    qaTitle: 'Ingénieur QA Dédié · SLA < 12h',
    qaName: 'Chen Lin',
    qaRole: 'Responsable QA Fonderie & Émail · Usine Fuzhou',
    qaSla: 'Réponse technique moyenne < 12 h',
    qaBullets: [
      'Contrôle les filets métalliques mini de 0,20 mm avant gravure CNC',
      'Valide les teintes Pantone et l’épaisseur des bains',
      'Envoie les photos macro QC avant mise en carton'
    ],
    fastTrackTitle: 'BAT Gratuit 12h & Moule Conservé 3 Ans',
    fastTrackFxNote: 'Conversion usine transparente USD = RMB / 6.4',
    fastTrackItems: [
      'Maquette vectorielle 1:1 gratuite sous 12–24 heures',
      'Matrice 2D : $120–$180 (RMB 768–1 152) · Garde gratuite 3 ans',
      'Moule 3D : $280–$420 (RMB 1 792–2 688) · $0 en réassort',
      'Échantillon physique express 7–10 jours via DHL/FedEx'
    ],
    ctaPrimary: 'Demander BAT 12h & Échantillon →',
    ctaSecondary: 'Voir le coffret échantillons'
  },
  nl: {
    badge: 'Fabrieksbewijs · Gieterij Fuzhou',
    title: 'Directe Stans-, Emaille- & Kwaliteitscontrole in Beeld',
    subtitle: 'Elke medaille, pin en munt verlaat onze fabriek in Fuzhou met gecontroleerde legeringen en directe technische vrijgave.',
    videoCaption: 'Werkplaats Fuzhou — 300T–800T Stanslijn & Emaille-inspectie',
    videoAlt: 'Productiewerkplaats en kwaliteitscontrole in Fuzhou voor pins en medailles',
    videoBadge: 'Fabrieksvloer · QC-lijn',
    complianceTitle: 'Metaal- & Galvanische Testnormen',
    complianceItems: [
      'US CPSIA & Prop 65: totaal lood < 90 ppm (Zamak #3 / C26800 messing)',
      'EU EN71-3: ftalaat- en cadmiumvrije Pantone-emaille',
      'REACH Annex XVII & EN 1811: nikkelvrij < 0,5 µg/cm²/wk',
      'Treksterkte gesoldeerde pinnaald getest > 4,5 kg per batch'
    ],
    complianceLink: 'Bekijk alle normen →',
    qaTitle: 'Vaste QA-Ingenieur · < 12u SLA',
    qaName: 'Chen Lin',
    qaRole: 'Hoofd QA Spuitgieten & Emaille · Fabriek Fuzhou',
    qaSla: 'Gem. technische reactietijd < 12 uur',
    qaBullets: [
      'Controleert 0,20 mm minimale metaallijnen voor CNC-frezen',
      'Valideert Pantone-kleuren en laagdikte van de baden',
      'Stuurt macro QC-foto’s voor verzegeling en verzending'
    ],
    fastTrackTitle: '12u Gratis Proefdruk & 3 Jaar Matrijsopslag',
    fastTrackFxNote: 'Vaste fabriekskoers USD = RMB / 6.4',
    fastTrackItems: [
      'Gratis 1:1 Pantone digitale proef binnen 12–24 uur',
      '2D-matrijs: $120–$180 (RMB 768–1.152) · 3 jr gratis opslag',
      '3D-vorm: $280–$420 (RMB 1.792–2.688) · $0 bij nabestelling',
      'Fysiek proefmonster in 7–10 werkdagen via DHL/FedEx'
    ],
    ctaPrimary: '12u Proef & Monster aanvragen →',
    ctaSecondary: 'Bekijk monsterpakket'
  },
  es: {
    badge: 'Prueba de Fábrica · Fundición Fuzhou',
    title: 'Estampado, Esmalte y Control de Calidad Verificado',
    subtitle: 'Cada medalla, pin y moneda sale directamente de nuestra planta en Fuzhou con aleaciones certificadas y revisión de ingeniería.',
    videoCaption: 'Planta de Fuzhou — Prensas 300T–800T e Inspección de Esmalte',
    videoAlt: 'Taller de fundición, estampado y control de calidad en Fuzhou',
    videoBadge: 'Planta · Línea QC',
    complianceTitle: 'Cumplimiento de Aleación y Galvanoplastia',
    complianceItems: [
      'US CPSIA y Prop 65: plomo total < 90 ppm (Zamak #3 / latón C26800)',
      'UE EN71-3: esmaltes Pantone libres de ftalatos y cadmio',
      'REACH Annex XVII y EN 1811: baño sin níquel < 0,5 µg/cm²/semana',
      'Resistencia de tracción del perno soldado > 4,5 kg por lote'
    ],
    complianceLink: 'Ver normas de cumplimiento →',
    qaTitle: 'Ingeniero QA Asignado · SLA < 12h',
    qaName: 'Chen Lin',
    qaRole: 'Ingeniero Jefe QA de Fundición y Esmalte · Fuzhou',
    qaSla: 'Respuesta técnica media < 12 horas',
    qaBullets: [
      'Verifica grosor mínimo de línea de 0,20 mm antes del corte CNC',
      'Aprueba coincidencias Pantone y espesor del baño metálico',
      'Envía fotos macro QC antes de sellar las cajas'
    ],
    fastTrackTitle: 'Boceto Gratis 12h y Moldes Guardados 3 Años',
    fastTrackFxNote: 'Conversión transparente USD = RMB / 6.4',
    fastTrackItems: [
      'Prueba digital Pantone 1:1 gratis en 12–24 horas',
      'Troquel 2D: $120–$180 (RMB 768–1,152) · Custodia gratis 3 años',
      'Molde 3D: $280–$420 (RMB 1,792–2,688) · $0 en reposición',
      'Muestra física rápida en 7–10 días hábiles vía DHL/FedEx'
    ],
    ctaPrimary: 'Solicitar Boceto 12h y Muestra →',
    ctaSecondary: 'Ver kits de muestras'
  },
  it: {
    badge: 'Prova di Fabbrica · Fonderia Fuzhou',
    title: 'Verifica Diretta Conio, Smalto e Controllo Qualità',
    subtitle: 'Ogni medaglia, spilla e moneta esce dal nostro stabilimento di Fuzhou con leghe certificate e approvazione ingegneristica.',
    videoCaption: 'Stabilimento Fuzhou — Presse 300T–800T e Controllo Smalti',
    videoAlt: 'Officina di pressofusione e controllo qualità spille e medaglie a Fuzhou',
    videoBadge: 'Reparto · Linea QC',
    complianceTitle: 'Conformità Leghe e Galvanica',
    complianceItems: [
      'US CPSIA e Prop 65: piombo totale < 90 ppm (Zama #3 / ottone C26800)',
      'UE EN71-3: smalti Pantone privi di ftalati e cadmio',
      'REACH Annex XVII e EN 1811: nichel-free < 0,5 µg/cm²/settimana',
      'Tenuta a trazione spillo saldato testata > 4,5 kg per lotto'
    ],
    complianceLink: 'Vedi conformità completa →',
    qaTitle: 'Ingegnere QA Dedicato · SLA < 12h',
    qaName: 'Chen Lin',
    qaRole: 'Responsabile QA Pressofusione e Smalti · Fuzhou',
    qaSla: 'Risposta tecnica media < 12 ore',
    qaBullets: [
      'Controlla spessore minimo linee 0,20 mm prima dell’incisione CNC',
      'Verifica corrispondenza Pantone e spessore galvanico',
      'Invia foto macro QC prima della chiusura colli'
    ],
    fastTrackTitle: 'Bozza Gratis 12h e Stampi Custoditi 3 Anni',
    fastTrackFxNote: 'Cambio fisso trasparente USD = RMB / 6.4',
    fastTrackItems: [
      'Bozza vettoriale Pantone 1:1 gratuita entro 12–24 ore',
      'Stampo 2D: $120–$180 (RMB 768–1.152) · Deposito gratis 3 anni',
      'Stampo 3D: $280–$420 (RMB 1.792–2.688) · $0 sui riordini',
      'Campione fisico rapido in 7–10 giorni lavorativi via DHL/FedEx'
    ],
    ctaPrimary: 'Richiedi Bozza 12h e Campione →',
    ctaSecondary: 'Scopri i kit campioni'
  },
  pt: {
    badge: 'Prova de Fábrica · Fundição Fuzhou',
    title: 'Estampagem, Esmalte e Controle de Qualidade Direto',
    subtitle: 'Cada medalha, pin e moeda sai diretamente da nossa fundição em Fuzhou com ligas certificadas e aprovação técnica.',
    videoCaption: 'Fábrica Fuzhou — Prensas 300T–800T e Inspeção de Esmalte',
    videoAlt: 'Oficina de fundição, estampagem e controle de qualidade em Fuzhou',
    videoBadge: 'Chão de Fábrica · QC',
    complianceTitle: 'Conformidade de Ligas e Banho',
    complianceItems: [
      'US CPSIA e Prop 65: chumbo total < 90 ppm (Zamak #3 / latão C26800)',
      'UE EN71-3: esmaltes Pantone sem ftalatos e sem cádmio',
      'REACH Annex XVII e EN 1811: banho sem níquel < 0,5 µg/cm²/semana',
      'Resistência à tração do pino soldado > 4,5 kg por lote'
    ],
    complianceLink: 'Ver conformidade completa →',
    qaTitle: 'Engenheiro QA Dedicado · SLA < 12h',
    qaName: 'Chen Lin',
    qaRole: 'Engenheiro Líder QA Fundição e Esmalte · Fuzhou',
    qaSla: 'Resposta técnica média < 12 horas',
    qaBullets: [
      'Revisa linhas mínimas de 0,20 mm antes da gravação CNC',
      'Aprova fidelidade Pantone e espessura do banho metálico',
      'Envia fotos macro de QC antes do fechamento das caixas'
    ],
    fastTrackTitle: 'Arte Grátis 12h e Moldes Guardados 3 Anos',
    fastTrackFxNote: 'Conversão transparente USD = RMB / 6.4',
    fastTrackItems: [
      'Prova digital Pantone 1:1 grátis em 12–24 horas',
      'Matriz 2D: $120–$180 (RMB 768–1.152) · Arquivo grátis 3 anos',
      'Molde 3D: $280–$420 (RMB 1.792–2.688) · $0 em recompras',
      'Amostra física expressa em 7–10 dias úteis via DHL/FedEx'
    ],
    ctaPrimary: 'Pedir Arte 12h e Amostra →',
    ctaSecondary: 'Ver kit de amostras'
  },
  sv: {
    badge: 'Fabriksbevis · Gjuteri Fuzhou',
    title: 'Direkt Stansning, Emalj & Kvalitetskontroll',
    subtitle: 'Varje medalj, pin och mynt skickas direkt från vår anläggning i Fuzhou med verifierade legeringar och tekniskt godkännande.',
    videoCaption: 'Verkstad Fuzhou — 300T–800T Presslinje & Emaljkontroll',
    videoAlt: 'Metallverkstad för gjutning, stansning och kvalitetskontroll i Fuzhou',
    videoBadge: 'Fabriksgolv · QC-linje',
    complianceTitle: 'Legerings- & Pläteringsstandarder',
    complianceItems: [
      'US CPSIA & Prop 65: totalt bly < 90 ppm (Zamak #3 / C26800 mässing)',
      'EU EN71-3: ftalat- och kadmiumfri Pantone-emalj',
      'REACH Annex XVII & EN 1811: nickelfri plätering < 0,5 µg/cm²/v',
      'Lödning av pin-stift dragtestad > 4,5 kg per batch'
    ],
    complianceLink: 'Se alla krav →',
    qaTitle: 'Namngiven QA-ingenjör · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Chef QA Pressgjutning & Emalj · Fuzhou',
    qaSla: 'Snitt svarstid < 12 timmar',
    qaBullets: [
      'Kontrollerar minsta linjebredd 0,20 mm före CNC-fräsning',
      'Godkänner Pantone-matchning och pläteringstjocklek',
      'Skickar makro-QC-foton före förpackning och leverans'
    ],
    fastTrackTitle: '12h Gratis Korrektur & 3 Års Formlagring',
    fastTrackFxNote: 'Transparent omräkning USD = RMB / 6.4',
    fastTrackItems: [
      'Gratis 1:1 Pantone digitalt korrektur inom 12–24 timmar',
      '2D-stansverktyg: $120–$180 (RMB 768–1 152) · 3 års fri lagring',
      '3D-gjutform: $280–$420 (RMB 1 792–2 688) · $0 vid omtryck',
      'Fysiskt prov på 7–10 arbetsdagar via DHL/FedEx'
    ],
    ctaPrimary: 'Begär 12h korrektur & prov →',
    ctaSecondary: 'Se provlådor'
  },
  da: {
    badge: 'Fabriksbevis · Støberi Fuzhou',
    title: 'Direkte Prægning, Emalje & Kvalitetskontrol',
    subtitle: 'Alle medaljer, pins og mønter sendes direkte fra vores fabrik i Fuzhou med dokumenterede legeringer og ingeniørgodkendelse.',
    videoCaption: 'Værksted Fuzhou — 300T–800T Presselinje & Emaljekontrol',
    videoAlt: 'Metalværksted til trykstøbning og kvalitetskontrol i Fuzhou',
    videoBadge: 'Fabrik · QC-linje',
    complianceTitle: 'Materiale- & Belægningskontrol',
    complianceItems: [
      'US CPSIA & Prop 65: bly < 90 ppm (Zamak #3 / C26800 messing)',
      'EU EN71-3: ftalat- og cadmiumfri Pantone-emalje',
      'REACH Annex XVII & EN 1811: nikkelfri < 0,5 µg/cm²/uge',
      'Træktest af loddet nål > 4,5 kg pr. produktionsbatch'
    ],
    complianceLink: 'Se alle certifikater →',
    qaTitle: 'Fast QA-ingeniør · < 12t SLA',
    qaName: 'Chen Lin',
    qaRole: 'Ledende QA-ingeniør Trykstøbning & Emalje · Fuzhou',
    qaSla: 'Gns. teknisk svar < 12 timer',
    qaBullets: [
      'Tjekker min. linjebredde 0,20 mm før CNC-gravering',
      'Godkender Pantone-farver og belægningstykkelse',
      'Sender makro-QC-fotos før kartonlukning'
    ],
    fastTrackTitle: '12t Gratis Udkast & 3 Års Formdepot',
    fastTrackFxNote: 'Fast omregning USD = RMB / 6.4',
    fastTrackItems: [
      'Gratis 1:1 Pantone digitalt udkast på 12–24 timer',
      '2D-værktøj: $120–$180 (RMB 768–1.152) · 3 års gratis lager',
      '3D-form: $280–$420 (RMB 1.792–2.688) · $0 ved genbestilling',
      'Fysisk prøve på 7–10 hverdage med DHL/FedEx'
    ],
    ctaPrimary: 'Bestil 12t udkast & prøve →',
    ctaSecondary: 'Se prøveæsker'
  },
  no: {
    badge: 'Fabrikkbevis · Støperi Fuzhou',
    title: 'Direkte Preging, Emalje & Kvalitetskontroll',
    subtitle: 'Hver medalje, pin og mynt sendes direkte fra fabrikken i Fuzhou med dokumenterte legeringer og teknisk godkjenning.',
    videoCaption: 'Verksted Fuzhou — 300T–800T Presselinje & Emaljekontroll',
    videoAlt: 'Metallverksted for støping, preging og kvalitetskontroll i Fuzhou',
    videoBadge: 'Fabrikk · QC-linje',
    complianceTitle: 'Legerings- & Pletteringstester',
    complianceItems: [
      'US CPSIA & Prop 65: bly < 90 ppm (Zamak #3 / C26800 messing)',
      'EU EN71-3: ftalat- og kadmiumfri Pantone-emalje',
      'REACH Annex XVII & EN 1811: nikkelfri < 0,5 µg/cm²/uke',
      'Strekktest av loddet nål > 4,5 kg per parti'
    ],
    complianceLink: 'Se full samsvarsoversikt →',
    qaTitle: 'Dedikert QA-ingeniør · < 12t SLA',
    qaName: 'Chen Lin',
    qaRole: 'Ledende QA-ingeniør Støping & Emalje · Fuzhou',
    qaSla: 'Snitt teknisk svar < 12 timer',
    qaBullets: [
      'Kontrollerer min. linjebredde 0,20 mm før CNC-skjæring',
      'Godkjenner Pantone-matcher og pletteringstykkelse',
      'Sender makro-QC-bilder før pakking og utsending'
    ],
    fastTrackTitle: '12t Gratis Korrektur & 3 Års Formlager',
    fastTrackFxNote: 'Fast kurs USD = RMB / 6.4',
    fastTrackItems: [
      'Gratis 1:1 Pantone digital korrektur på 12–24 timer',
      '2D-stempel: $120–$180 (RMB 768–1 152) · 3 års gratis lager',
      '3D-form: $280–$420 (RMB 1 792–2 688) · $0 ved gjenbestilling',
      'Fysisk prøve på 7–10 virkedager via DHL/FedEx'
    ],
    ctaPrimary: 'Be om 12t korrektur & prøve →',
    ctaSecondary: 'Se prøvebokser'
  },
  fi: {
    badge: 'Tehdastodistus · Fuzhoun Valimo',
    title: 'Suora Meistaus, Emali & Laadunvarmistus',
    subtitle: 'Jokainen mitali, pinssi ja kolikko valmistetaan Fuzhoun tehtaallamme sertifioiduista metalliseoksista insinöörihyväksynnällä.',
    videoCaption: 'Fuzhoun tehdas — 300T–800T meistauslinja & emalitarkastus',
    videoAlt: 'Fuzhoun metallitehtaan painevalu- ja laaduntarkastusosasto',
    videoBadge: 'Tehdas · QC-linja',
    complianceTitle: 'Metalliseos- & Pinnoitetestaus',
    complianceItems: [
      'US CPSIA & Prop 65: lyijy < 90 ppm (Zamak #3 / C26800 messinki)',
      'EU EN71-3: ftalaatiton ja kadmiumiton Pantone-emali',
      'REACH Annex XVII & EN 1811: nikkelitön < 0,5 µg/cm²/vko',
      'Juotetun neulan vetolujuus testattu > 4,5 kg per erä'
    ],
    complianceLink: 'Katso kaikki standardit →',
    qaTitle: 'Nimetty QA-insinööri · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Johtava QA-insinööri Valu & Emali · Fuzhou',
    qaSla: 'Keskimääräinen vastausaika < 12 h',
    qaBullets: [
      'Tarkistaa 0,20 mm minimiviivat ennen CNC-kaiverrusta',
      'Vahvistaa Pantone-sävyt ja pinnoitteen paksuuden',
      'Lähettää makro-QC-kuvat ennen laatikoiden sulkemista'
    ],
    fastTrackTitle: '12h Ilmainen Vedos & 3 Vuoden Muottisäilytys',
    fastTrackFxNote: 'Läpinäkyvä muunnos USD = RMB / 6.4',
    fastTrackItems: [
      'Ilmainen 1:1 Pantone digivedos 12–24 tunnissa',
      '2D-meisti: $120–$180 (RMB 768–1 152) · 3 v maksuton säilytys',
      '3D-muotti: $280–$420 (RMB 1 792–2 688) · $0 uusintatilaus',
      'Fyysinen näyte 7–10 arkipäivässä DHL/FedEx-kuljetuksella'
    ],
    ctaPrimary: 'Pyydä 12h vedos & näyte →',
    ctaSecondary: 'Tutustu näytepakkauksiin'
  },
  pl: {
    badge: 'Dowód Fabryki · Odlewnia Fuzhou',
    title: 'Bezpośrednie Tłoczenie, Emalia i Kontrola Jakości',
    subtitle: 'Każdy medal, pin i moneta opuszcza naszą fabrykę w Fuzhou z udokumentowanymi stopami i podpisem inżyniera QA.',
    videoCaption: 'Zakład Fuzhou — Prasy 300T–800T i Inspekcja Emalii',
    videoAlt: 'Hala odlewni i kontroli jakości pinów oraz medali w Fuzhou',
    videoBadge: 'Produkcja · Linia QC',
    complianceTitle: 'Zgodność Stopów i Galwanizacji',
    complianceItems: [
      'US CPSIA i Prop 65: ołów < 90 ppm (Zamak #3 / mosiądz C26800)',
      'UE EN71-3: emalie Pantone bez ftalanów i kadmu',
      'REACH Annex XVII i EN 1811: bez niklu < 0,5 µg/cm²/tydz.',
      'Test wyrywania lutowanej szpilki > 4,5 kg dla każdej partii'
    ],
    complianceLink: 'Pełna zgodność →',
    qaTitle: 'Dedykowany Inżynier QA · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Główny Inżynier QA Odlewnictwa i Emalii · Fuzhou',
    qaSla: 'Średni czas odpowiedzi < 12 godz.',
    qaBullets: [
      'Sprawdza minimalną szerokość linii 0,20 mm przed CNC',
      'Zatwierdza kolory Pantone i grubość powłok',
      'Wysyła zdjęcia makro QC przed zamknięciem kartonów'
    ],
    fastTrackTitle: 'Darmowy Projekt 12h i Przechowanie Form 3 Lata',
    fastTrackFxNote: 'Przejrzysty przelicznik USD = RMB / 6.4',
    fastTrackItems: [
      'Darmowy projekt wektorowy 1:1 w 12–24 godziny',
      'Matryca 2D: $120–$180 (RMB 768–1 152) · 3 lata gratis',
      'Forma 3D: $280–$420 (RMB 1 792–2 688) · $0 przy wznowieniu',
      'Próbka fizyczna w 7–10 dni roboczych przez DHL/FedEx'
    ],
    ctaPrimary: 'Zamów projekt 12h i próbkę →',
    ctaSecondary: 'Zobacz zestawy próbek'
  },
  cs: {
    badge: 'Důkaz Továrny · Slévárna Fu-čou',
    title: 'Přímá Ražba, Smaltování a Kontrola Kvality',
    subtitle: 'Každá medaile, odznak i mince odchází z naší továrny s ověřenými slitinami a přímým schválením inženýra QA.',
    videoCaption: 'Dílna Fu-čou — Lisy 300T–800T a Kontrola Smaltu',
    videoAlt: 'Tovární dílna tlakového lití a kontroly kvality odznaků a medailí',
    videoBadge: 'Výroba · Linka QC',
    complianceTitle: 'Soulad Slitin a Pokovení',
    complianceItems: [
      'US CPSIA a Prop 65: olovo < 90 ppm (Zamak #3 / mosaz C26800)',
      'EU EN71-3: smalty Pantone bez ftalátů a kadmia',
      'REACH Annex XVII a EN 1811: bez niklu < 0,5 µg/cm²/týden',
      'Tahová zkouška pájeného trnu > 4,5 kg na šarži'
    ],
    complianceLink: 'Zobrazit certifikace →',
    qaTitle: 'Přiřazený QA inženýr · < 12h SLA',
    qaName: 'Chen Lin',
    qaRole: 'Vedoucí QA inženýr lití a smaltu · Továrna Fu-čou',
    qaSla: 'Průměrná odpověď < 12 hodin',
    qaBullets: [
      'Kontroluje min. šířku linky 0,20 mm před CNC gravírováním',
      'Schvaluje shodu Pantone a tloušťku galvanických lázní',
      'Zasílá makro QC fotografie před zapečetěním kartonů'
    ],
    fastTrackTitle: '12h Náhled Zdarma a Archiv Formy 3 Roky',
    fastTrackFxNote: 'Transparentní přepočet USD = RMB / 6.4',
    fastTrackItems: [
      'Bezplatný 1:1 Pantone náhled do 12–24 hodin',
      '2D raznice: $120–$180 (RMB 768–1 152) · 3 roky zdarma',
      '3D forma: $280–$420 (RMB 1 792–2 688) · $0 při opakování',
      'Fyzický vzorek za 7–10 pracovních dnů přes DHL/FedEx'
    ],
    ctaPrimary: 'Vyžádat 12h náhled a vzorek →',
    ctaSecondary: 'Prohlédnout sadu vzorků'
  },
  ru: {
    badge: 'Подтверждение Завода · Фучжоу',
    title: 'Прямой контроль штамповки, эмали и ОТК',
    subtitle: 'Каждая медаль, значок и монета отгружается напрямую с завода в Фучжоу с проверенным сплавом и подписью инженера ОТК.',
    videoCaption: 'Цех Фучжоу — Прессы 300T–800T и проверка эмали',
    videoAlt: 'Заводской цех литья под давлением, штамповки и ОТК в Фучжоу',
    videoBadge: 'Цех · Линия ОТК',
    complianceTitle: 'Соответствие сплавов и гальваники',
    complianceItems: [
      'US CPSIA и Prop 65: свинец < 90 ppm (Zamak #3 / латунь C26800)',
      'EU EN71-3: эмали Pantone без фталатов и кадмия',
      'REACH Annex XVII и EN 1811: без никеля < 0,5 мкг/см²/нед',
      'Проверка пайки иглы на отрыв > 4,5 кг для каждой партии'
    ],
    complianceLink: 'Все сертификаты →',
    qaTitle: 'Инженер ОТК · SLA < 12 ч',
    qaName: 'Chen Lin',
    qaRole: 'Ведущий инженер ОТК литья и эмали · Фучжоу',
    qaSla: 'Средний ответ < 12 часов',
    qaBullets: [
      'Проверяет мин. толщину линии 0,20 мм до ЧПУ-гравировки',
      'Утверждает цвета Pantone и толщину гальванопокрытия',
      'Высылает макро-фото ОТК до закрытия коробок'
    ],
    fastTrackTitle: 'Макет за 12 ч и хранение форм 3 года',
    fastTrackFxNote: 'Прозрачный курс завода USD = RMB / 6.4',
    fastTrackItems: [
      'Бесплатный макет 1:1 Pantone за 12–24 часа',
      '2D-штамп: $120–$180 (RMB 768–1 152) · Хранение 3 года бесплатно',
      '3D-форма: $280–$420 (RMB 1 792–2 688) · $0 при повторе',
      'Физический образец за 7–10 рабочих дней DHL/FedEx'
    ],
    ctaPrimary: 'Запросить макет 12 ч и образец →',
    ctaSecondary: 'Посмотреть наборы образцов'
  },
  ja: {
    badge: '工場証明 · 福州鋳造・プレス工場',
    title: '自社プレス・七宝・品質検査ラインの直接公開',
    subtitle: 'すべてのメダル・ピンバッジ・コインは、合金試験と専任エンジニア承認を経て福州工場より直送されます。',
    videoCaption: '福州工場 — 300T–800T プレスライン・エナメル検品',
    videoAlt: '福州金属工芸工場のダイカスト・プレス・品質検査工程',
    videoBadge: '製造現場 · QCライン',
    complianceTitle: '合金・メッキ安全試験基準',
    complianceItems: [
      '米国CPSIA・Prop 65：総鉛量 < 90 ppm（Zamak #3・C26800真鍮）',
      '欧州EN71-3：フタル酸・カドミウムフリーPantone七宝・エポキシ',
      'REACH Annex XVII・EN 1811：ニッケルフリー < 0.5 µg/cm²/週',
      'ピン針の銀ろう付け引張強度 > 4.5 kg をロット毎に検査'
    ],
    complianceLink: '安全基準の詳細 →',
    qaTitle: '専任QAエンジニア · 12時間以内対応',
    qaName: 'Chen Lin',
    qaRole: 'ダイカスト・エナメル品質保証主任（福州工場）',
    qaSla: '平均技術回答 < 12時間',
    qaBullets: [
      'CNC彫金前に0.20mm最小線幅を確認',
      'Pantone色差・メッキ膜厚の抜取検査を承認',
      '梱包封緘前にマクロQC写真を送付'
    ],
    fastTrackTitle: '12時間無料校正 & 金型3年間無料保管',
    fastTrackFxNote: '固定換算レート USD = RMB / 6.4',
    fastTrackItems: [
      '12〜24時間以内の無料1:1 Pantoneデザイン校正',
      '2Dプレス金型：$120–$180（RMB 768–1,152）・3年無料保管',
      '3D彫刻金型：$280–$420（RMB 1,792–2,688）・リピート型代$0',
      'DHL/FedExにて7〜10営業日で実物試作品をお届け'
    ],
    ctaPrimary: '12時間校正・サンプル相談 →',
    ctaSecondary: 'サンプルキットを見る'
  },
  ko: {
    badge: '공장 입증 · 푸저우 주조 공장',
    title: '프레스·에나멜·품질검수 라인 직접 확인',
    subtitle: '모든 메달, 핀, 챌린지 코인은 합금 성분 검증과 전담 엔지니어 승인을 거쳐 푸저우 공장에서 직출고됩니다.',
    videoCaption: '푸저우 현장 — 300T–800T 프레스 & 에나멜 검수',
    videoAlt: '푸저우 금속 공예 공장 다이캐스팅 및 품질 검수 작업장',
    videoBadge: '현장 · QC 라인',
    complianceTitle: '합금·도금 안전 시험 기준',
    complianceItems: [
      '미국 CPSIA & Prop 65: 총 납 함량 < 90 ppm (Zamak #3 / C26800 황동)',
      '유럽 EN71-3: 프탈레이트·카드뮴 프리 Pantone 에나멜',
      'REACH Annex XVII & EN 1811: 무니켈 < 0.5 µg/cm²/주',
      '은납땜 핀 침 인장강도 로트별 > 4.5 kg 검증'
    ],
    complianceLink: '전체 인증 사양 보기 →',
    qaTitle: '전담 QA 엔지니어 · < 12시간 SLA',
    qaName: 'Chen Lin',
    qaRole: '다이캐스팅·에나멜 수석 QA 엔지니어 (푸저우)',
    qaSla: '평균 기술 응답 < 12시간',
    qaBullets: [
      'CNC 가공 전 0.20mm 최소 선폭 사전 점검',
      'Pantone 색상 오차 및 도금 두께 검수 승인',
      '박스 봉인 전 매크로 QC 실사 사진 공유'
    ],
    fastTrackTitle: '12시간 무료 시안 & 금형 3년 무료 보관',
    fastTrackFxNote: '투명한 공장 환율 적용 USD = RMB / 6.4',
    fastTrackItems: [
      '12~24시간 내 무료 1:1 Pantone 디지털 시안 회신',
      '2D 금형: $120–$180 (RMB 768–1,152) · 3년 무료 보관',
      '3D 조각 금형: $280–$420 (RMB 1,792–2,688) · 재주문 $0',
      'DHL/FedEx 특송 7~10영업일 실물 샘플 발송'
    ],
    ctaPrimary: '12시간 시안 & 샘플 요청 →',
    ctaSecondary: '샘플 키트 보기'
  },
  id: {
    badge: 'Bukti Pabrik · Pabrik Fuzhou',
    title: 'Verifikasi Langsung Lini Cetak, Enamel & QC',
    subtitle: 'Setiap medali, pin, dan koin dikirim langsung dari pabrik Fuzhou dengan uji kepatuhan logam dan persetujuan insinyur QA.',
    videoCaption: 'Workshop Fuzhou — Mesin 300T–800T & Inspeksi Enamel',
    videoAlt: 'Workshop die-casting, stamping, dan inspeksi QC pabrik kerajinan logam Fuzhou',
    videoBadge: 'Lantai Pabrik · Lini QC',
    complianceTitle: 'Uji Laboratorium Logam & Pelapisan',
    complianceItems: [
      'US CPSIA & Prop 65: total timbal < 90 ppm (Zamak #3 / kuningan C26800)',
      'EU EN71-3: cat enamel Pantone bebas ftalat & kadmium',
      'REACH Annex XVII & EN 1811: bebas nikel < 0,5 µg/cm²/mgg',
      'Uji tarik jarum pin patri perak > 4,5 kg tiap lot'
    ],
    complianceLink: 'Lihat spesifikasi kepatuhan →',
    qaTitle: 'Insinyur QA Khusus · SLA < 12 Jam',
    qaName: 'Chen Lin',
    qaRole: 'Lead Engineer QA Die-Casting & Enamel · Fuzhou',
    qaSla: 'Rata-rata respon teknis < 12 jam',
    qaBullets: [
      'Cek lebar garis minimum 0,20 mm sebelum CNC',
      'Validasi kecocokan warna Pantone & ketebalan pelapisan',
      'Kirim foto QC makro sebelum segel karton'
    ],
    fastTrackTitle: 'Desain Digital Gratis 12 Jam & Simpan Cetakan 3 Thn',
    fastTrackFxNote: 'Konversi transparan pabrik USD = RMB / 6.4',
    fastTrackItems: [
      'Bukti desain Pantone 1:1 gratis dalam 12–24 jam',
      'Cetakan 2D: $120–$180 (RMB 768–1.152) · Simpan gratis 3 thn',
      'Cetakan 3D: $280–$420 (RMB 1.792–2.688) · $0 order ulang',
      'Sampel fisik cepat 7–10 hari kerja via DHL/FedEx'
    ],
    ctaPrimary: 'Minta Desain 12 Jam & Sampel →',
    ctaSecondary: 'Lihat paket sampel'
  },
  ar: {
    badge: 'إثبات المصنع · مسبك فوتشو',
    title: 'توثيق مباشر لخط الكبس والمينا ومراقبة الجودة',
    subtitle: 'تُشحن كل ميدالية ودبوس وعملة مباشرة من مصنعنا في فوتشو مع شهادات السبائك وموافقة مهندس الجودة.',
    videoCaption: 'ورشة فوتشو — مكابس 300T–800T وفحص المينا',
    videoAlt: 'ورشة الصب والكبس ومراقبة الجودة في مصنع فوتشو',
    videoBadge: 'المصنع · خط الجودة',
    complianceTitle: 'مطابقة السبائك والطلاء الكهربائي',
    complianceItems: [
      'US CPSIA وProp 65: إجمالي الرصاص < 90 جزء بالمليون (Zamak #3 / نحاس C26800)',
      'EU EN71-3: مينا Pantone خالية من الفثالات والكادميوم',
      'REACH Annex XVII وEN 1811: طلاء آمن خالٍ من النيكل < 0.5 µg/cm²/أسبوع',
      'اختبار قوة شد دبوس اللحام الفضي > 4.5 كجم لكل دفعة'
    ],
    complianceLink: 'عرض كامل معايير المطابقة ←',
    qaTitle: 'مهندس جودة مخصص · استجابة < 12 ساعة',
    qaName: 'Chen Lin',
    qaRole: 'كبير مهندسي الجودة للصب والمينا · مصنع فوتشو',
    qaSla: 'متوسط الاستجابة الفنية أقل من 12 ساعة',
    qaBullets: [
      'فحص سماكة الخطوط الأدنى 0.20 مم قبل حفر CNC',
      'اعتماد تطابق ألوان Pantone وسماكة الطلاء',
      'إرسال صور فحص مكبرة قبل إغلاق الكراتين'
    ],
    fastTrackTitle: 'بروفة مجانية خلال 12 ساعة وحفظ القوالب 3 سنوات',
    fastTrackFxNote: 'تحويل مصنعي شفاف USD = RMB / 6.4',
    fastTrackItems: [
      'بروفة رقمية 1:1 Pantone مجانية خلال 12–24 ساعة',
      'قالب 2D: $120–$180 (RMB 768–1,152) · حفظ مجاني 3 سنوات',
      'قالب 3D: $280–$420 (RMB 1,792–2,688) · $0 عند إعادة الطلب',
      'عينة فعلية سريعة خلال 7–10 أيام عمل عبر DHL/FedEx'
    ],
    ctaPrimary: 'اطلب بروفة 12 ساعة وعينة ←',
    ctaSecondary: 'استعرض باقات العينات'
  }
};

export function getEmbedCostCalcCopy(lang: SupportedLanguage): EmbedCostCalcCopy {
  return EMBED_COPY[lang] || EMBED_COPY.en;
}

export function getProofOfFactoryCopy(lang: SupportedLanguage): ProofOfFactoryCopy {
  return PROOF_COPY[lang] || PROOF_COPY.en;
}
