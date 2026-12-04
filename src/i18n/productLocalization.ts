import type { SupportedLanguage } from './config';
import { getLocalizedPath, useTranslations } from './utils';
import { localizeInsightMeta } from './insightAndCollectionLocalization';

export interface LocalizedProductData {
  title: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  material: string;
  magnets: string;
  accessories: string;
  colors: string;
  specs: Array<[string, string]>;
  variants: Array<any>;
  features: string[];
  editorialHtml: string;
  faqs: Array<{ question: string; answer: string }>;
}

const SPEC_KEY_MAP: Record<string, Record<SupportedLanguage, string>> = {
  "Custom Tooling Mode": {
    "en": "Custom Tooling Mode",
    "de": "Sonderanfertigung / Werkzeug",
    "fr": "Mode Outillage Sur Mesure",
    "nl": "Maatwerk Matrijsmodus",
    "es": "Fabricación a Medida",
    "it": "Stampo su Misura",
    "pt": "Molde Sob Medida",
    "sv": "Specialverktyg & Gjutning",
    "da": "Specialfremstillet Form",
    "no": "Spesialtilpasset Form",
    "fi": "Mittatilaustyökalu",
    "pl": "Tryb Produkcji na Zamówienie",
    "cs": "Zakázková Výroba Formy",
    "ru": "Индивидуальная оснастка",
    "ja": "完全オーダーメイド仕様",
    "ko": "100% 고객 맞춤형 금형",
    "id": "Mode Cetakan Kustom",
    "ar": "تصنيع بقالب مخصص بالكامل"
  },
  "Production Category": {
    "en": "Production Category",
    "de": "Produktkategorie",
    "fr": "Catégorie de Production",
    "nl": "Productcategorie",
    "es": "Categoría de Producción",
    "it": "Categoria Produttiva",
    "pt": "Categoria de Produção",
    "sv": "Produktkategori",
    "da": "Produktkategori",
    "no": "Produktkategori",
    "fi": "Tuotekategoria",
    "pl": "Kategoria Produkcji",
    "cs": "Výrobní Kategorie",
    "ru": "Производственная категория",
    "ja": "製造カテゴリー",
    "ko": "생산 카테고리",
    "id": "Kategori Produksi",
    "ar": "فئة التصنيع"
  },
  "Base Material": {
    "en": "Base Material",
    "de": "Grundmaterial & Legierung",
    "fr": "Alliage de Base",
    "nl": "Basismateriaal",
    "es": "Metal / Material Base",
    "it": "Lega Base",
    "pt": "Material Base",
    "sv": "Basmaterial",
    "da": "Basismateriale",
    "no": "Basismateriale",
    "fi": "Perusmateriaali",
    "pl": "Materiał Bazowy",
    "cs": "Základní Materiál",
    "ru": "Основной материал",
    "ja": "本体素材・合金仕様",
    "ko": "기본 소재 및 합금",
    "id": "Material Dasar",
    "ar": "المادة الأساسية والسبيكة"
  },
  "Manufacturing Craft": {
    "en": "Manufacturing Craft",
    "de": "Präge- / Gussverfahren",
    "fr": "Procédé de Fabrication",
    "nl": "Productietechniek",
    "es": "Proceso de Fabricación",
    "it": "Lavorazione Tecnica",
    "pt": "Processo Fabril",
    "sv": "Tillverkningsmetod",
    "da": "Fremstillingsmetode",
    "no": "Produksjonsmetode",
    "fi": "Valmistusmenetelmä",
    "pl": "Technologia Wykonania",
    "cs": "Technologie Výroby",
    "ru": "Технология изготовления",
    "ja": "製造プロセス・仕上げ工法",
    "ko": "제조 공법",
    "id": "Teknik Manufaktur",
    "ar": "الحرفة التصنيعية"
  },
  "Standard Dimensions": {
    "en": "Standard Dimensions",
    "de": "Standardmaße",
    "fr": "Dimensions Standard",
    "nl": "Standaard Afmetingen",
    "es": "Dimensiones Estándar",
    "it": "Dimensioni Standard",
    "pt": "Dimensões Padrão",
    "sv": "Standardmått",
    "da": "Standardmål",
    "no": "Standardmål",
    "fi": "Vakiomitat",
    "pl": "Standardowe Wymiary",
    "cs": "Standardní Rozměry",
    "ru": "Стандартные размеры",
    "ja": "標準サイズ寸法",
    "ko": "표준 규격 치수",
    "id": "Dimensi Standar",
    "ar": "الأبعاد القياسية"
  },
  "Unit Net Weight": {
    "en": "Unit Net Weight",
    "de": "Stückgewicht",
    "fr": "Poids Unitaire Net",
    "nl": "Netto Stukgewicht",
    "es": "Peso Neto Unitario",
    "it": "Peso Netto Unitario",
    "pt": "Peso Líquido Unitário",
    "sv": "Nettovikt per St",
    "da": "Nettovægt pr. Stk",
    "no": "Nettovekt per Stk",
    "fi": "Nettopaino / Kpl",
    "pl": "Masa Netto Szt.",
    "cs": "Čistá Hmotnost Kusu",
    "ru": "Чистый вес изделия",
    "ja": "単体重量",
    "ko": "개당 순중량",
    "id": "Berat Bersih per Unit",
    "ar": "الوزن الصافي للقطعة"
  },
  "Electroplating & Finishes": {
    "en": "Electroplating & Finishes",
    "de": "Galvanik & Oberflächen",
    "fr": "Placages & Finitions",
    "nl": "Galvanisatie & Finishes",
    "es": "Acabados y Baños Metálicos",
    "it": "Finiture Galvaniche",
    "pt": "Banhos e Acabamentos",
    "sv": "Plätering & Ytbehandling",
    "da": "Plettering & Finish",
    "no": "Plettering & Finish",
    "fi": "Pinnoitus & Viimeistely",
    "pl": "Galwanizacja i Wykończenie",
    "cs": "Pokovení a Povrch",
    "ru": "Гальваника и отделка",
    "ja": "表面メッキ・仕上げ仕様",
    "ko": "표면 도금 및 마감",
    "id": "Elektroplating & Finishing",
    "ar": "الطلاء المعدني والتشطيبات"
  },
  "Attachment & Hardware": {
    "en": "Attachment & Hardware",
    "de": "Verschluss & Zubehör",
    "fr": "Attache & Accessoires",
    "nl": "Sluiting & Beslag",
    "es": "Enganches y Herrajes",
    "it": "Chiusura e Accessori",
    "pt": "Fecho e Ferragens",
    "sv": "Fäste & Beslag",
    "da": "Lukning & Beslag",
    "no": "Feste & Beslag",
    "fi": "Kiinnitys & Tarvikkeet",
    "pl": "Zapięcie i Osprzęt",
    "cs": "Zapínání a Kování",
    "ru": "Крепление и фурнитура",
    "ja": "付属留め具・パーツ",
    "ko": "뒷면 부자재 및 부속",
    "id": "Pengait & Perangkat Keras",
    "ar": "التثبيت والمرفقات"
  },
  "Tooling / Mold Policy": {
    "en": "Tooling / Mold Policy",
    "de": "Werkzeug- & Formrichtlinie",
    "fr": "Politique d’Outillage",
    "nl": "Matrijs- & Stempelbeleid",
    "es": "Política de Troqueles",
    "it": "Politica Stampi e Conii",
    "pt": "Política de Moldes",
    "sv": "Verktygs- & Formpolicy",
    "da": "Form- & Værktøjspolitik",
    "no": "Form- & Verktøypolicy",
    "fi": "Muottikäytäntö",
    "pl": "Zasady Dotyczące Matryc",
    "cs": "Pravidla pro Raznice",
    "ru": "Политика по штампам",
    "ja": "金型費用・保管ポリシー",
    "ko": "금형비 및 보관 정책",
    "id": "Kebijakan Biaya Matras",
    "ar": "سياسة القوالب الهندسية"
  },
  "Wholesale MOQ": {
    "en": "Wholesale MOQ",
    "de": "Mindestbestellmenge (MOQ)",
    "fr": "Quantité Min. (MOQ)",
    "nl": "Minimumafname (MOQ)",
    "es": "Pedido Mínimo (MOQ)",
    "it": "Minimo d’Ordine (MOQ)",
    "pt": "Qtd. Mínima (MOQ)",
    "sv": "Minsta Antal (MOQ)",
    "da": "Mindste Antal (MOQ)",
    "no": "Minste Antall (MOQ)",
    "fi": "Vähimmäismäärä (MOQ)",
    "pl": "Minimalne Zamówienie",
    "cs": "Minimální Odběr (MOQ)",
    "ru": "Мин. партия (MOQ)",
    "ja": "最小注文数量 (MOQ)",
    "ko": "최소 주문 수량 (MOQ)",
    "id": "Pesanan Minimum (MOQ)",
    "ar": "الحد الأدنى للطلب"
  },
  "Digital Artwork Proof": {
    "en": "Digital Artwork Proof",
    "de": "Digitaler Korrekturabzug",
    "fr": "BAT Numérique",
    "nl": "Digitale Proefdruk",
    "es": "Prueba Digital",
    "it": "Bozza Grafica Digitale",
    "pt": "Prova Digital",
    "sv": "Digital Korrekturskiss",
    "da": "Digitalt Udkast",
    "no": "Digital Skisse",
    "fi": "Digitaalinen Vedos",
    "pl": "Projekt Graficzny",
    "cs": "Grafický Náhled",
    "ru": "Цифровой макет",
    "ja": "デザインデジタル校正",
    "ko": "디지털 시안 교정",
    "id": "Proof Desain Digital",
    "ar": "البروفة الرقمية المجانية"
  },
  "Pre-Production Sample": {
    "en": "Pre-Production Sample",
    "de": "Vorab-Musterfertigung",
    "fr": "Échantillon Pré-Série",
    "nl": "Voorproductie Monster",
    "es": "Muestra Preproducción",
    "it": "Campione Pre-Produzione",
    "pt": "Amostra Pré-Produção",
    "sv": "Förproduktionsprov",
    "da": "Før-Produktionsprøve",
    "no": "Før-Produksjonsprøve",
    "fi": "Esituotantomalli",
    "pl": "Próbka Przedprodukcyjna",
    "cs": "Předvýrobní Vzorek",
    "ru": "Предсерийный образец",
    "ja": "量産前サンプル製作",
    "ko": "양산 전 실물 샘플",
    "id": "Sampel Pra-Produksi",
    "ar": "عينة ما قبل الإنتاج"
  },
  "Compliance & Safety": {
    "en": "Compliance & Safety",
    "de": "Normen & Produktsicherheit",
    "fr": "Normes & Conformité",
    "nl": "Veiligheid & Compliance",
    "es": "Normativa y Seguridad",
    "it": "Sicurezza e Conformità",
    "pt": "Normas e Segurança",
    "sv": "Säkerhet & Efterlevnad",
    "da": "Sikkerhed & Lovkrav",
    "no": "Sikkerhet & Samsvar",
    "fi": "Turvallisuusstandardit",
    "pl": "Zgodność i Bezpieczeństwo",
    "cs": "Bezpečnostní Normy",
    "ru": "Стандарты безопасности",
    "ja": "安全基準コンプライアンス",
    "ko": "안전 인증 및 규제 준수",
    "id": "Keamanan & Kepatuhan",
    "ar": "معايير السلامة الدولية"
  },
  "Production Lead Time": {
    "en": "Production Lead Time",
    "de": "Produktionszeit",
    "fr": "Délai de Production",
    "nl": "Productietijd",
    "es": "Plazo de Producción",
    "it": "Tempi di Produzione",
    "pt": "Prazo de Produção",
    "sv": "Produktionstid",
    "da": "Produktionstid",
    "no": "Produksjonstid",
    "fi": "Tuotantoaika",
    "pl": "Czas Produkcji",
    "cs": "Doba Výroby",
    "ru": "Срок производства",
    "ja": "量産納期",
    "ko": "양산 납기",
    "id": "Waktu Produksi",
    "ar": "مدة الإنتاج"
  }
};

const PHRASE_TRANSLATIONS: Array<[string, Record<SupportedLanguage, string>]> = [
  [
    "Academic & Graduation",
    {
      "en": "Academic & Graduation",
      "de": "Akademische & Abschluss-",
      "fr": "Académiques & Remise de Diplômes",
      "nl": "Academische & Afstudeer-",
      "es": "Académicas y de Graduación",
      "it": "Accademiche e di Laurea",
      "pt": "Acadêmicas e de Formatura",
      "sv": "Akademiska & Examens-",
      "da": "Akademiske & Dimissions-",
      "no": "Akademiske & Eksamens-",
      "fi": "Akateemiset & Valmistujais-",
      "pl": "Akademickie i Absolwenckie",
      "cs": "Akademické a Absolventské",
      "ru": "Академические и выпускные",
      "ja": "卒業・学術記念",
      "ko": "학위·졸업 기념",
      "id": "Akademik & Wisuda",
      "ar": "الأكاديمية والتخرج"
    }
  ],
  [
    "Glow-in-the-Dark",
    {
      "en": "Glow-in-the-Dark",
      "de": "Nachleuchtend",
      "fr": "Phosphorescent",
      "nl": "Glow-in-the-Dark",
      "es": "Fluorescente",
      "it": "Fosforescente",
      "pt": "Brilha no Escuro",
      "sv": "Självlysande",
      "da": "Selvlysende",
      "no": "Selvlysende",
      "fi": "Pimeässä Hohtava",
      "pl": "Świecący w Ciemności",
      "cs": "Svítící ve Tmě",
      "ru": "Светящийся в темноте",
      "ja": "蓄光発光",
      "ko": "야광 발광",
      "id": "Menyala dalam Gelap",
      "ar": "مضيء في الظلام"
    }
  ],
  [
    "Golf Ball Markers",
    {
      "en": "Golf Ball Markers",
      "de": "Golfballmarker",
      "fr": "Marque-Balles de Golf",
      "nl": "Golfbalmarkers",
      "es": "Marcadores de Bola de Golf",
      "it": "Marcapalla da Golf",
      "pt": "Marcadores de Bola de Golfe",
      "sv": "Golfbollmarkörer",
      "da": "Golfboldmarkører",
      "no": "Golfballmarkører",
      "fi": "Golfpallomerkit",
      "pl": "Znaczniki Piłek Golfowych",
      "cs": "Golfové Markery",
      "ru": "Маркеры для гольфа",
      "ja": "ゴルフボールマーカー",
      "ko": "골프 볼마커",
      "id": "Penanda Bola Golf",
      "ar": "علامات كرات الجولف"
    }
  ],
  [
    "Golf Divot Tools",
    {
      "en": "Golf Divot Tools",
      "de": "Golf-Pitchgabeln",
      "fr": "Relève-Pitchs de Golf",
      "nl": "Golf Pitchvorken",
      "es": "Arreglapiques de Golf",
      "it": "Alzapitch da Golf",
      "pt": "Reparadores de Divot de Golfe",
      "sv": "Golfgreengafflar",
      "da": "Golf Pitchforks",
      "no": "Golf Greengaffel",
      "fi": "Golf-haarukat",
      "pl": "Widełki Golfowe Divot",
      "cs": "Vypichovátka na Golf",
      "ru": "Гольф-вилки (Дивот-тулы)",
      "ja": "ゴルフディボットツール",
      "ko": "골프 디봇 툴",
      "id": "Alat Divot Golf",
      "ar": "أدوات إصلاح عشب الجولف"
    }
  ],
  [
    "Rotating Spinner",
    {
      "en": "Rotating Spinner",
      "de": "Drehbarer Spinner",
      "fr": "Pivotant Rotatif",
      "nl": "Draaiende Spinner",
      "es": "Giratorio",
      "it": "Rotante Spinner",
      "pt": "Giratório",
      "sv": "Roterande Spinner",
      "da": "Roterende Spinner",
      "no": "Roterende Spinner",
      "fi": "Pyörivä Spinner",
      "pl": "Obrotowy Spinner",
      "cs": "Otočný Spinner",
      "ru": "Вращающийся спиннер",
      "ja": "360°回転スピナー",
      "ko": "회전 스피너",
      "id": "Spinner Putar",
      "ar": "دوار دوّار"
    }
  ],
  [
    "Laser-Engraved",
    {
      "en": "Laser-Engraved",
      "de": "Lasergraviert",
      "fr": "Gravé au Laser",
      "nl": "Lasergegraveerd",
      "es": "Grabado Láser",
      "it": "Inciso al Laser",
      "pt": "Gravado a Laser",
      "sv": "Lasergraverad",
      "da": "Lasergraveret",
      "no": "Lasergravert",
      "fi": "Laserkaiverrettu",
      "pl": "Grawerowany Laserowo",
      "cs": "Laserem Gravírovaný",
      "ru": "Лазерная гравировка",
      "ja": "レーザー刻印",
      "ko": "레이저 각인",
      "id": "Ukir Laser",
      "ar": "محفور بالليزر"
    }
  ],
  [
    "Laser Engraved",
    {
      "en": "Laser Engraved",
      "de": "Lasergraviert",
      "fr": "Gravé au Laser",
      "nl": "Lasergegraveerd",
      "es": "Grabado Láser",
      "it": "Inciso al Laser",
      "pt": "Gravado a Laser",
      "sv": "Lasergraverad",
      "da": "Lasergraveret",
      "no": "Lasergravert",
      "fi": "Laserkaiverrettu",
      "pl": "Grawerowany Laserowo",
      "cs": "Laserem Gravírovaný",
      "ru": "Лазерная гравировка",
      "ja": "レーザー刻印",
      "ko": "레이저 각인",
      "id": "Ukir Laser",
      "ar": "محفور بالليزر"
    }
  ],
  [
    "Epoxy-Dome",
    {
      "en": "Epoxy-Dome",
      "de": "Epoxidharz-Kuppel",
      "fr": "Dôme Époxy",
      "nl": "Epoxy-Doming",
      "es": "Domo Epoxi",
      "it": "Cupola Epossidica",
      "pt": "Domo Epóxi",
      "sv": "Epoxikupol",
      "da": "Epoxy-Kuppel",
      "no": "Epoksy-Kuppel",
      "fi": "Epoksikupu",
      "pl": "Kopuła Epoksydowa",
      "cs": "Epoxidová Čočka",
      "ru": "Эпоксидная смола",
      "ja": "クリアエポキシ盛り",
      "ko": "투명 에폭시 돔",
      "id": "Kubah Epoksi",
      "ar": "قبة إيبوكسي"
    }
  ],
  [
    "Heavy Twill",
    {
      "en": "Heavy Twill",
      "de": "Schwerer Köperstoff",
      "fr": "Sergé Épais",
      "nl": "Zware Keperstof",
      "es": "Sarga Pesada",
      "it": "Twill Pesante",
      "pt": "Sarja Pesada",
      "sv": "Kraftig Twill",
      "da": "Kraftig Twill",
      "no": "Kraftig Twill",
      "fi": "Paksu Twill-kangas",
      "pl": "Gruby Twill",
      "cs": "Silný Kepr",
      "ru": "Плотный твил",
      "ja": "厚手ツイル生地",
      "ko": "고밀도 트윌 원단",
      "id": "Twill Tebal",
      "ar": "قماش تويل ثقيل"
    }
  ],
  [
    "Rayon Thread",
    {
      "en": "Rayon Thread",
      "de": "Viskose-Stickgarn",
      "fr": "Fil de Rayonne",
      "nl": "Rayon Borduurgaren",
      "es": "Hilo de Rayón",
      "it": "Filato Rayon",
      "pt": "Fio de Raiom",
      "sv": "Rayongarn",
      "da": "Rayon-tråd",
      "no": "Rayon-tråd",
      "fi": "Viskoosilanka",
      "pl": "Nić Wiskozowa",
      "cs": "Viskózová Nit",
      "ru": "Вискозная нить",
      "ja": "レーヨン刺繍糸",
      "ko": "레이온 자수사",
      "id": "Benang Rayon",
      "ar": "خيط رايون"
    }
  ],
  [
    "Iron-On",
    {
      "en": "Iron-On",
      "de": "Aufbügelbar",
      "fr": "Thermocollant",
      "nl": "Opstrijkbaar",
      "es": "Termoadhesivo",
      "it": "Termoadesivo",
      "pt": "Termocolante",
      "sv": "Påstrykningsbar",
      "da": "Stryge-på",
      "no": "Stryke-på",
      "fi": "Silitettävä",
      "pl": "Termoprzylepny",
      "cs": "Nažehlovací",
      "ru": "Термоклеевая основа",
      "ja": "アイロン熱圧着",
      "ko": "열접착(다림질)",
      "id": "Setrika (Iron-On)",
      "ar": "تثبيت بالكي الحراري"
    }
  ],
  [
    "Sew-On",
    {
      "en": "Sew-On",
      "de": "Aufnähbar",
      "fr": "À Coudre",
      "nl": "Opnaaibaar",
      "es": "Para Coser",
      "it": "Da Cucire",
      "pt": "Para Costurar",
      "sv": "Sys på",
      "da": "Sy-på",
      "no": "Sy-på",
      "fi": "Ommeltava",
      "pl": "Do Naszycia",
      "cs": "K Přišití",
      "ru": "Пришивная основа",
      "ja": "縫い付け仕様",
      "ko": "재봉(바느질)용",
      "id": "Jahit",
      "ar": "تثبيت بالخياطة"
    }
  ],
  [
    "Bag Tags",
    {
      "en": "Bag Tags",
      "de": "Taschenanhänger",
      "fr": "Étiquettes de Sac",
      "nl": "Taslabels",
      "es": "Etiquetas para Bolsa",
      "it": "Targhette per Borsa",
      "pt": "Tags de Mala",
      "sv": "Väskbrickor",
      "da": "Taskemærker",
      "no": "Bagasjelapper",
      "fi": "Laukkumerkit",
      "pl": "Zawieszki do Torby",
      "cs": "Štítky na Tašku",
      "ru": "Бирки на сумку",
      "ja": "バッグタグ",
      "ko": "백 태그",
      "id": "Tag Tas",
      "ar": "بطاقات الحقائب"
    }
  ],
  [
    "Key Tags",
    {
      "en": "Key Tags",
      "de": "Schlüsselanhänger-Tags",
      "fr": "Porte-Clés Plaques",
      "nl": "Sleutelhangers",
      "es": "Llaveros de Placa",
      "it": "Portachiavi Targhetta",
      "pt": "Tags de Chave",
      "sv": "Nyckelbrickor",
      "da": "Nøglebrikker",
      "no": "Nøkkelbrikker",
      "fi": "Avainmerkit",
      "pl": "Zawieszki do Kluczy",
      "cs": "Klíčenkové Štítky",
      "ru": "Бирки для ключей",
      "ja": "キータグ",
      "ko": "키 태그",
      "id": "Tag Kunci",
      "ar": "بطاقات المفاتيح"
    }
  ],
  [
    "Marathon Finisher Medals",
    {
      "en": "Marathon Finisher Medals",
      "de": "Marathon-Finisher-Medaillen",
      "fr": "Médailles Finisher Marathon",
      "nl": "Marathon Finisher Medailles",
      "es": "Medallas Finisher Maratón",
      "it": "Medaglie Finisher Maratona",
      "pt": "Medalhas Finisher Maratona",
      "sv": "Maratonmedaljer",
      "da": "Maratonmedaljer",
      "no": "Maratonmedaljer",
      "fi": "Maratonmitalit",
      "pl": "Medale Maratońskie",
      "cs": "Maratonské Medaile",
      "ru": "Марафонские медали финишёра",
      "ja": "マラソン完走メダル",
      "ko": "마라톤 완주 메달",
      "id": "Medali Finisher Maraton",
      "ar": "ميداليات إنهاء الماراثون"
    }
  ],
  [
    "Finisher Medals",
    {
      "en": "Finisher Medals",
      "de": "Finisher-Medaillen",
      "fr": "Médailles Finisher",
      "nl": "Finisher Medailles",
      "es": "Medallas Finisher",
      "it": "Medaglie Finisher",
      "pt": "Medalhas Finisher",
      "sv": "Finishermedaljer",
      "da": "Finishermedaljer",
      "no": "Finishermedaljer",
      "fi": "Maaliintulomitalit",
      "pl": "Medale dla Uczestników",
      "cs": "Cílové Medaile",
      "ru": "Медали финишёра",
      "ja": "完走メダル",
      "ko": "완주 메달",
      "id": "Medali Finisher",
      "ar": "ميداليات الإنهاء"
    }
  ],
  [
    "Race Medals",
    {
      "en": "Race Medals",
      "de": "Lauf-Medaillen",
      "fr": "Médailles de Course",
      "nl": "Hardloopmedailles",
      "es": "Medallas de Carrera",
      "it": "Medaglie da Corsa",
      "pt": "Medalhas de Corrida",
      "sv": "Loppmedaljer",
      "da": "Løbsmedaljer",
      "no": "Løpsmedaljer",
      "fi": "Juoksumitalit",
      "pl": "Medale Biegowe",
      "cs": "Běžecké Medaile",
      "ru": "Медали для забегов",
      "ja": "レースメダル",
      "ko": "레이스 메달",
      "id": "Medali Lomba Lari",
      "ar": "ميداليات السباقات"
    }
  ],
  [
    "Sports Medals",
    {
      "en": "Sports Medals",
      "de": "Sportmedaillen",
      "fr": "Médailles Sportives",
      "nl": "Sportmedailles",
      "es": "Medallas Deportivas",
      "it": "Medaglie Sportive",
      "pt": "Medalhas Desportivas",
      "sv": "Idrottsmedaljer",
      "da": "Sportsmedaljer",
      "no": "Idrettsmedaljer",
      "fi": "Urheilumitalit",
      "pl": "Medale Sportowe",
      "cs": "Sportovní Medaile",
      "ru": "Спортивные медали",
      "ja": "スポーツメダル",
      "ko": "스포츠 메달",
      "id": "Medali Olahraga",
      "ar": "ميداليات رياضية"
    }
  ],
  [
    "Award Medals",
    {
      "en": "Award Medals",
      "de": "Auszeichnungsmedaillen",
      "fr": "Médailles de Récompense",
      "nl": "Prijsmedailles",
      "es": "Medallas de Premio",
      "it": "Medaglie Premio",
      "pt": "Medalhas de Prémio",
      "sv": "Prismedaljer",
      "da": "Prismedaljer",
      "no": "Premiemedaljer",
      "fi": "Palkintomitalit",
      "pl": "Medale Okolicznościowe",
      "cs": "Ocenění a Medaile",
      "ru": "Наградные медали",
      "ja": "表彰メダル",
      "ko": "시상용 메달",
      "id": "Medali Penghargaan",
      "ar": "ميداليات التكريم"
    }
  ],
  [
    "Challenge Coins",
    {
      "en": "Challenge Coins",
      "de": "Challenge Coins",
      "fr": "Pièces Challenge",
      "nl": "Challenge Munten",
      "es": "Monedas Challenge",
      "it": "Monete Challenge",
      "pt": "Moedas Challenge",
      "sv": "Challenge Coins",
      "da": "Challenge Coins",
      "no": "Challenge Coins",
      "fi": "Haastekolikot",
      "pl": "Monety Challenge",
      "cs": "Challenge Mince",
      "ru": "Монеты Challenge",
      "ja": "チャレンジコイン",
      "ko": "챌린지 코인",
      "id": "Koin Challenge",
      "ar": "عملات التحدي"
    }
  ],
  [
    "Trolley Coins",
    {
      "en": "Trolley Coins",
      "de": "Einkaufswagenchips",
      "fr": "Jetons de Caddie",
      "nl": "Winkelwagenmunten",
      "es": "Fichas de Carro",
      "it": "Gettoni Carrello",
      "pt": "Fichas de Carrinho",
      "sv": "Kundvagnspolletter",
      "da": "Indkøbsvognspoletter",
      "no": "Handlevognmynter",
      "fi": "Ostoskärrypoletit",
      "pl": "Żetony do Wózków",
      "cs": "Žetony do Vozíku",
      "ru": "Жетоны для тележек",
      "ja": "トロリーコイン",
      "ko": "트롤리 코인",
      "id": "Koin Troli",
      "ar": "عملات عربات التسوق"
    }
  ],
  [
    "Lapel Pins",
    {
      "en": "Lapel Pins",
      "de": "Anstecknadeln",
      "fr": "Épinglettes & Pins",
      "nl": "Reversspelden",
      "es": "Pines de Solapa",
      "it": "Spille da Bavero",
      "pt": "Pins de Lapela",
      "sv": "Kavajnålar",
      "da": "Jakkenåle",
      "no": "Jakkenåler",
      "fi": "Rintamerkit",
      "pl": "Przypinki",
      "cs": "Klopové Odznaky",
      "ru": "Значки на лацкан",
      "ja": "ラペルピン",
      "ko": "라펠 핀",
      "id": "Pin Kerah",
      "ar": "دبابيس طية صدر"
    }
  ],
  [
    "Police Badges",
    {
      "en": "Police Badges",
      "de": "Polizeiabzeichen",
      "fr": "Insignes de Police",
      "nl": "Politie-insignes",
      "es": "Placas de Policía",
      "it": "Distintivi di Polizia",
      "pt": "Distintivos Policiais",
      "sv": "Polisbrickor",
      "da": "Politiskilte",
      "no": "Politimerker",
      "fi": "Poliisimerkit",
      "pl": "Odznaki Policyjne",
      "cs": "Policejní Odznaky",
      "ru": "Полицейские жетоны",
      "ja": "警察バッジ",
      "ko": "경찰 배지",
      "id": "Lencana Polisi",
      "ar": "شارات الشرطة"
    }
  ],
  [
    "Security Badges",
    {
      "en": "Security Badges",
      "de": "Sicherheitsabzeichen",
      "fr": "Insignes de Sécurité",
      "nl": "Beveiligingsinsignes",
      "es": "Placas de Seguridad",
      "it": "Distintivi Sicurezza",
      "pt": "Crachás de Segurança",
      "sv": "Väktarbrickor",
      "da": "Sikkerhedsskilte",
      "no": "Vektermerker",
      "fi": "Turvamerkit",
      "pl": "Odznaki Ochrony",
      "cs": "Bezpečnostní Odznaky",
      "ru": "Жетоны охраны",
      "ja": "警備バッジ",
      "ko": "보안 배지",
      "id": "Lencana Keamanan",
      "ar": "شارات الأمن"
    }
  ],
  [
    "Law Enforcement",
    {
      "en": "Law Enforcement",
      "de": "Behörden & Polizei",
      "fr": "Forces de l’Ordre",
      "nl": "Handhaving",
      "es": "Fuerzas del Orden",
      "it": "Forze dell’Ordine",
      "pt": "Forças Policiais",
      "sv": "Polis & Myndighet",
      "da": "Politi & Myndighed",
      "no": "Politi & Etater",
      "fi": "Viranomaiset",
      "pl": "Służby Mundurowe",
      "cs": "Bezpečnostní Sbory",
      "ru": "Силовые ведомства",
      "ja": "警察・法執行機関",
      "ko": "법 집행 기관",
      "id": "Aparat Keamanan",
      "ar": "إنفاذ القانون"
    }
  ],
  [
    "Flat Split Keyrings",
    {
      "en": "Flat Split Keyrings",
      "de": "Flache Schlüsselringe",
      "fr": "Anneaux Plats Brisés",
      "nl": "Platte Sleutelringen",
      "es": "Anillas Planas Llavero",
      "it": "Anelli Piatti Portachiavi",
      "pt": "Argolas Chatas",
      "sv": "Platta Nyckelringar",
      "da": "Flade Nøgleringe",
      "no": "Flate Nøkkelringer",
      "fi": "Litteät Avainrenkaat",
      "pl": "Płaskie Kółka Kluczowe",
      "cs": "Ploché Kroužky na Klíče",
      "ru": "Плоские кольца для ключей",
      "ja": "平打ち二重リング",
      "ko": "플랫 스플릿 키링",
      "id": "Ring Gantungan Kunci Pipih",
      "ar": "حلقات مفاتيح مسطحة"
    }
  ],
  [
    "Custom-Stamped",
    {
      "en": "Custom-Stamped",
      "de": "Sondergeprägt",
      "fr": "Estampé Sur Mesure",
      "nl": "Op Maat Gestanst",
      "es": "Estampado a Medida",
      "it": "Coniato su Misura",
      "pt": "Estampado Sob Medida",
      "sv": "Specialpräglad",
      "da": "Specialpræget",
      "no": "Spesialpreget",
      "fi": "Mittatilausprässätty",
      "pl": "Tłoczone na Zamówienie",
      "cs": "Zakázkově Ražené",
      "ru": "Индивидуальная штамповка",
      "ja": "特注刻印",
      "ko": "맞춤 스탬핑",
      "id": "Tempa Kustom",
      "ar": "مختوم حسب الطلب"
    }
  ],
  [
    "Bottle Openers",
    {
      "en": "Bottle Openers",
      "de": "Flaschenöffner",
      "fr": "Décapsuleurs",
      "nl": "Flesopeners",
      "es": "Abridores de Botellas",
      "it": "Apribottiglie",
      "pt": "Abridores de Garrafa",
      "sv": "Flasköppnare",
      "da": "Oplukkere",
      "no": "Flaskeåpnere",
      "fi": "Pullonavaajat",
      "pl": "Otwieracze do Butelek",
      "cs": "Otvíráky na Lahve",
      "ru": "Открывалки",
      "ja": "栓抜き・オープナー",
      "ko": "병따개",
      "id": "Pembuka Botol",
      "ar": "فتاحات زجاجات"
    }
  ],
  [
    "Belt Buckles",
    {
      "en": "Belt Buckles",
      "de": "Gürtelschnallen",
      "fr": "Boucles de Ceinture",
      "nl": "Riemgespen",
      "es": "Hebillas de Cinturón",
      "it": "Fibbie per Cinture",
      "pt": "Fivelas de Cinto",
      "sv": "Bältesspännen",
      "da": "Bæltespænder",
      "no": "Beltespenner",
      "fi": "Vyönsoljet",
      "pl": "Klamry do Paska",
      "cs": "Přezky na Opasek",
      "ru": "Пряжки для ремня",
      "ja": "ベルトバックル",
      "ko": "벨트 버클",
      "id": "Gesper Sabuk",
      "ar": "أبزيم حزام"
    }
  ],
  [
    "Divot Tools",
    {
      "en": "Divot Tools",
      "de": "Pitchgabeln",
      "fr": "Relève-Pitches",
      "nl": "Pitchforks",
      "es": "Arreglapiques",
      "it": "Alzapitch",
      "pt": "Reparadores Divot",
      "sv": "Greengafflar",
      "da": "Pitchforks",
      "no": "Greengafler",
      "fi": "Griinihaarukat",
      "pl": "Widełki Golfowe",
      "cs": "Golfové Vypichováky",
      "ru": "Вилки для гольфа",
      "ja": "ディボットフォーク",
      "ko": "디봇 툴",
      "id": "Alat Divot Golf",
      "ar": "أدوات إصلاح الجولف"
    }
  ],
  [
    "Ball Markers",
    {
      "en": "Ball Markers",
      "de": "Ballmarker",
      "fr": "Marqueurs de Balle",
      "nl": "Balmarkers",
      "es": "Marcadores de Bola",
      "it": "Marcatori Palla",
      "pt": "Marcadores de Bola",
      "sv": "Bollmarkörer",
      "da": "Boldmarkører",
      "no": "Ballmarkører",
      "fi": "Pallomerkit",
      "pl": "Markery do Piłek",
      "cs": "Značkovače Míčků",
      "ru": "Маркеры для гольфа",
      "ja": "ゴルフマーカー",
      "ko": "볼 마커",
      "id": "Penanda Bola Golf",
      "ar": "محددات كرات الجولف"
    }
  ],
  [
    "Tie Bars",
    {
      "en": "Tie Bars",
      "de": "Krawattenklammern",
      "fr": "Pinces à Cravate",
      "nl": "Dasklemmen",
      "es": "Pisacorbatas",
      "it": "Fermacravatte",
      "pt": "Prendedores de Gravata",
      "sv": "Slipsklämmor",
      "da": "Slipseklemmer",
      "no": "Slipsklemmer",
      "fi": "Solmioneulat",
      "pl": "Spinki do Krawata",
      "cs": "Kravatové Spony",
      "ru": "Зажимы для галстука",
      "ja": "タイバー・ネクタイピン",
      "ko": "타이바",
      "id": "Jepit Dasi",
      "ar": "مشابك ربطة عنق"
    }
  ],
  [
    "Tie Clips",
    {
      "en": "Tie Clips",
      "de": "Krawattenspangen",
      "fr": "Pinces à Cravate",
      "nl": "Dasklemmen",
      "es": "Pasadores Corbata",
      "it": "Fermacravatte",
      "pt": "Prendedores de Gravata",
      "sv": "Slipsnålar",
      "da": "Slipseklemmer",
      "no": "Slipsnåler",
      "fi": "Solmiopidikkeet",
      "pl": "Klipsy do Krawata",
      "cs": "Spony na Kravatu",
      "ru": "Зажимы для галстука",
      "ja": "タイクリップ",
      "ko": "타이 클립",
      "id": "Klip Dasi",
      "ar": "مشابك ربطة عنق"
    }
  ],
  [
    "Money Clips",
    {
      "en": "Money Clips",
      "de": "Geldscheinklammern",
      "fr": "Pinces à Billets",
      "nl": "Geldclips",
      "es": "Clips para Billetes",
      "it": "Fermabanconote",
      "pt": "Prendedores de Notas",
      "sv": "Sedelklämmor",
      "da": "Pengeclips",
      "no": "Pengeklips",
      "fi": "Setelipidikkeet",
      "pl": "Klipsy do Banknotów",
      "cs": "Klipy na Bankovky",
      "ru": "Зажимы для денег",
      "ja": "マネークリップ",
      "ko": "머니 클립",
      "id": "Klip Uang",
      "ar": "مشابك نقود"
    }
  ],
  [
    "Keychains",
    {
      "en": "Keychains",
      "de": "Schlüsselanhänger",
      "fr": "Porte-Clés",
      "nl": "Sleutelhangers",
      "es": "Llaveros",
      "it": "Portachiavi",
      "pt": "Chaveiros",
      "sv": "Nyckelringar",
      "da": "Nøgleringe",
      "no": "Nøkkelringer",
      "fi": "Avaimenperät",
      "pl": "Breloki",
      "cs": "Klíčenky",
      "ru": "Брелоки",
      "ja": "キーホルダー",
      "ko": "키링",
      "id": "Gantungan Kunci",
      "ar": "ميداليات مفاتيح"
    }
  ],
  [
    "Keyrings",
    {
      "en": "Keyrings",
      "de": "Schlüsselringe",
      "fr": "Porte-Clés",
      "nl": "Sleutelringen",
      "es": "Llaveros",
      "it": "Portachiavi",
      "pt": "Porta-Chaves",
      "sv": "Nyckelringar",
      "da": "Nøgleringe",
      "no": "Nøkkelringer",
      "fi": "Avainrenkaat",
      "pl": "Breloki do Kluczy",
      "cs": "Přívěsky na Klíče",
      "ru": "Кольца-брелоки",
      "ja": "キーリング",
      "ko": "키링",
      "id": "Gantungan Kunci",
      "ar": "حلقات مفاتيح"
    }
  ],
  [
    "Dog Tags",
    {
      "en": "Dog Tags",
      "de": "Erkennungsmarken",
      "fr": "Plaques Militaires",
      "nl": "Dog Tags",
      "es": "Placas Militares",
      "it": "Piastrine Militari",
      "pt": "Placas Militares",
      "sv": "Id-Brickor",
      "da": "Hundetegn",
      "no": "Identitetsmerker",
      "fi": "Tunnistuslevyt",
      "pl": "Nieśmiertelniki",
      "cs": "Vojenské Známky",
      "ru": "Армейские жетоны",
      "ja": "ドッグタグ",
      "ko": "군번줄 태그",
      "id": "Tag Militer",
      "ar": "أطواق تعريف عسكرية"
    }
  ],
  [
    "Name Plates",
    {
      "en": "Name Plates",
      "de": "Namensschilder",
      "fr": "Badges Nominatifs",
      "nl": "Naamplaatjes",
      "es": "Placas de Nombre",
      "it": "Targhette Nome",
      "pt": "Crachás de Nome",
      "sv": "Namnbrickor",
      "da": "Navneskilte",
      "no": "Navneskilt",
      "fi": "Nimikyltit",
      "pl": "Identyfikatory",
      "cs": "Jmenovky",
      "ru": "Именные бейджи",
      "ja": "ネームプレート",
      "ko": "명찰 플레이트",
      "id": "Papan Nama",
      "ar": "لوحات الأسماء"
    }
  ],
  [
    "Backing Cards",
    {
      "en": "Backing Cards",
      "de": "Trägerkarten",
      "fr": "Cartes Support",
      "nl": "Displaykaarten",
      "es": "Tarjetas de Cartón",
      "it": "Cartoncini Supporto",
      "pt": "Cartelas Expositoras",
      "sv": "Pin-Kort",
      "da": "Displaykort",
      "no": "Visningskort",
      "fi": "Taustakortit",
      "pl": "Karty Ekspozycyjne",
      "cs": "Podkladové Karty",
      "ru": "Подложки-карточки",
      "ja": "ピン台紙カード",
      "ko": "배지 배경 카드",
      "id": "Kartu Display",
      "ar": "بطاقات العرض"
    }
  ],
  [
    "Presentation Boxes",
    {
      "en": "Presentation Boxes",
      "de": "Geschenkboxen",
      "fr": "Coffrets Présentation",
      "nl": "Presentatiedozen",
      "es": "Estuches Regalo",
      "it": "Cofani Espositivi",
      "pt": "Estojos Presente",
      "sv": "Presentaskar",
      "da": "Præsentationsæsker",
      "no": "Presentasjonsesker",
      "fi": "Lahjakotelot",
      "pl": "Pudełka Prezentowe",
      "cs": "Dárkové Krabičky",
      "ru": "Подарочные футляры",
      "ja": "ギフト化粧箱",
      "ko": "고급 선물 케이스",
      "id": "Kotak Presentasi",
      "ar": "علب العرض الفاخرة"
    }
  ],
  [
    "Coin Capsules",
    {
      "en": "Coin Capsules",
      "de": "Münzkapseln",
      "fr": "Capsules à Pièces",
      "nl": "Muntcapsules",
      "es": "Cápsulas para Monedas",
      "it": "Capsule per Monete",
      "pt": "Cápsulas para Moedas",
      "sv": "Myntkapslar",
      "da": "Møntkapsler",
      "no": "Myntkapsler",
      "fi": "Kolikkokapselit",
      "pl": "Kapsuły na Monety",
      "cs": "Kapsle na Mince",
      "ru": "Капсулы для монет",
      "ja": "コインカプセル",
      "ko": "코인 캡슐",
      "id": "Kapsul Koin",
      "ar": "كبسولات العملات"
    }
  ],
  [
    "Morale Patches",
    {
      "en": "Morale Patches",
      "de": "Klett-Patches",
      "fr": "Écussons Tactiques",
      "nl": "Morale Patches",
      "es": "Parches Tácticos",
      "it": "Patch Tattiche",
      "pt": "Patches Táticos",
      "sv": "Taktiska Märken",
      "da": "Morale Mærker",
      "no": "Taktiske Merker",
      "fi": "Tarrapätsit",
      "pl": "Naszywki Taktyczne",
      "cs": "Nášivky na Suchý Zip",
      "ru": "Тактические шевроны",
      "ja": "モラールパッチ",
      "ko": "모랄 패치",
      "id": "Patch Taktis",
      "ar": "رقعة تكتيكية"
    }
  ],
  [
    "Bookmarks",
    {
      "en": "Bookmarks",
      "de": "Lesezeichen",
      "fr": "Marque-Pages",
      "nl": "Boekenleggers",
      "es": "Marcapáginas",
      "it": "Segnalibri",
      "pt": "Marcadores de Livro",
      "sv": "Bokmärken",
      "da": "Bogmærker",
      "no": "Bokmerker",
      "fi": "Kirjanmerkit",
      "pl": "Zakładki do Książek",
      "cs": "Záložky do Knih",
      "ru": "Закладки для книг",
      "ja": "ブックマーク・しおり",
      "ko": "금속 책갈피",
      "id": "Pembatas Buku",
      "ar": "فواصل كتب"
    }
  ],
  [
    "Patches",
    {
      "en": "Patches",
      "de": "Aufnäher & Patches",
      "fr": "Écussons Brodés",
      "nl": "Badges & Patches",
      "es": "Parches",
      "it": "Toppe e Patch",
      "pt": "Patches Bordados",
      "sv": "Tygmärken",
      "da": "Stofmærker",
      "no": "Tøymerker",
      "fi": "Kangasmekit",
      "pl": "Naszywki",
      "cs": "Nášivky",
      "ru": "Шевроны и нашивки",
      "ja": "刺繍・PVCパッチ",
      "ko": "자수·PVC 패치",
      "id": "Patch Bordir",
      "ar": "رقع مطرزة"
    }
  ],
  [
    "Photo-Etched",
    {
      "en": "Photo-Etched",
      "de": "Fotogeätzt",
      "fr": "Photogravé",
      "nl": "Fotogeëtst",
      "es": "Fotograbado",
      "it": "Fotoinciso",
      "pt": "Fotogravado",
      "sv": "Fotoetsad",
      "da": "Fotoætset",
      "no": "Fotoetset",
      "fi": "Syövytetty",
      "pl": "Fototrawiony",
      "cs": "Fotoleptaný",
      "ru": "Фототравление",
      "ja": "フォトエッチング",
      "ko": "부식 인쇄",
      "id": "Etching Foto",
      "ar": "محفور ضوئياً"
    }
  ],
  [
    "Offset Printed",
    {
      "en": "Offset Printed",
      "de": "Offsetdruck",
      "fr": "Impression Offset",
      "nl": "Offset Bedrukt",
      "es": "Impresión Offset",
      "it": "Stampa Offset",
      "pt": "Impressão Offset",
      "sv": "Offsettryckt",
      "da": "Offsettrykt",
      "no": "Offsettrykt",
      "fi": "Offset-painettu",
      "pl": "Druk Offsetowy",
      "cs": "Ofsetový Tisk",
      "ru": "Офсетная печать",
      "ja": "オフセット印刷",
      "ko": "오프셋 인쇄",
      "id": "Cetak Offset",
      "ar": "طباعة أوفست"
    }
  ],
  [
    "Silk-Screen Printed",
    {
      "en": "Silk-Screen Printed",
      "de": "Siebdruck",
      "fr": "Sérigraphié",
      "nl": "Zeefdruk",
      "es": "Serigrafiado",
      "it": "Serigrafato",
      "pt": "Serigrafado",
      "sv": "Screentryckt",
      "da": "Silketrykt",
      "no": "Silketrykt",
      "fi": "Silkkipainettu",
      "pl": "Sitodruk",
      "cs": "Sítotisk",
      "ru": "Шелкография",
      "ja": "シルクスクリーン印刷",
      "ko": "실크스크린 인쇄",
      "id": "Cetak Sablon",
      "ar": "طباعة سلك سكرين"
    }
  ],
  [
    "Stamped",
    {
      "en": "Stamped",
      "de": "Geprägt",
      "fr": "Estampé",
      "nl": "Gestanst",
      "es": "Troquelado",
      "it": "Coniato",
      "pt": "Estampado",
      "sv": "Stansad",
      "da": "Præget",
      "no": "Preget",
      "fi": "Meistetty",
      "pl": "Tłoczony",
      "cs": "Ražený",
      "ru": "Штампованный",
      "ja": "プレス打抜",
      "ko": "스탬핑",
      "id": "Cetak Tekan",
      "ar": "مختوم"
    }
  ],
  [
    "Double-Sided",
    {
      "en": "Double-Sided",
      "de": "Zweiseitig",
      "fr": "Double Face",
      "nl": "Dubbelzijdig",
      "es": "Doble Cara",
      "it": "Doppia Faccia",
      "pt": "Dupla Face",
      "sv": "Dubbelsidig",
      "da": "Dobbeltsidet",
      "no": "Dobbeltsidig",
      "fi": "Kaksipuolinen",
      "pl": "Dwustronny",
      "cs": "Oboustranný",
      "ru": "Двусторонний",
      "ja": "両面",
      "ko": "양면",
      "id": "Dua Sisi",
      "ar": "مزدوج الوجه"
    }
  ],
  [
    "Epoxy Dome",
    {
      "en": "Epoxy Dome",
      "de": "Epoxidharz-Überzug",
      "fr": "Dôme Époxy",
      "nl": "Epoxy Dome",
      "es": "Cúpula Epoxi",
      "it": "Cupola Resina Epossidica",
      "pt": "Resina Epóxi",
      "sv": "Epoxikupol",
      "da": "Epoxy-Kuppel",
      "no": "Epoksykuppel",
      "fi": "Epoksipinnoite",
      "pl": "Żywica Epoksydowa",
      "cs": "Epoxidová Pryskyřice",
      "ru": "Эпоксидная смола",
      "ja": "クリアエポキシ盛り",
      "ko": "에폭시 돔 코팅",
      "id": "Lapisan Epoksi",
      "ar": "طلاء إيبوكسي"
    }
  ],
  [
    "Full-Color",
    {
      "en": "Full-Color",
      "de": "Vollfarbig",
      "fr": "Pleine Couleur",
      "nl": "Full-Color",
      "es": "A Todo Color",
      "it": "Quadricromia",
      "pt": "Colorido CMYK",
      "sv": "Fyrfärg",
      "da": "Fuld Farve",
      "no": "Fullfarge",
      "fi": "Nelivärinen",
      "pl": "Pełnokolorowy",
      "cs": "Plnobarevný",
      "ru": "Полноцветный",
      "ja": "フルカラー",
      "ko": "풀컬러",
      "id": "Penuh Warna",
      "ar": "ألوان كاملة"
    }
  ],
  [
    "Cut-Out",
    {
      "en": "Cut-Out",
      "de": "Ausgestanzt",
      "fr": "Découpé",
      "nl": "Uitgesneden",
      "es": "Calado",
      "it": "Traforato",
      "pt": "Vazado",
      "sv": "Utskuren",
      "da": "Udskåret",
      "no": "Utskåret",
      "fi": "Läpileikattu",
      "pl": "Ażurowy",
      "cs": "Prořezávaný",
      "ru": "Сквозная резка",
      "ja": "中抜き加工",
      "ko": "컷아웃 타공",
      "id": "Potong Berlubang",
      "ar": "مفرغ"
    }
  ],
  [
    "Dual-Plated",
    {
      "en": "Dual-Plated",
      "de": "Bicolor-Plattiert",
      "fr": "Double Placage",
      "nl": "Tweekleurig Verguld",
      "es": "Doble Baño",
      "it": "Doppia Placcatura",
      "pt": "Banho Duplo",
      "sv": "Tvåtonspläterad",
      "da": "To-Tone Belagt",
      "no": "To-Tonet Plettert",
      "fi": "Kaksiväripinnoitettu",
      "pl": "Podwójnie Platerowany",
      "cs": "Dvoubarevně Pokovený",
      "ru": "Двухцветное покрытие",
      "ja": "二色コンビメッキ",
      "ko": "투톤 도금",
      "id": "Lapisan Ganda",
      "ar": "طلاء مزدوج"
    }
  ],
  [
    "Die-Struck",
    {
      "en": "Die-Struck",
      "de": "Prägedruck",
      "fr": "Frappé",
      "nl": "Gestanst",
      "es": "Acuñado",
      "it": "Coniato",
      "pt": "Estampado",
      "sv": "Präglad",
      "da": "Præget",
      "no": "Preget",
      "fi": "Prässätty",
      "pl": "Tłoczony",
      "cs": "Ražený",
      "ru": "Штампованный",
      "ja": "プレス打ち",
      "ko": "프레스 금형",
      "id": "Stamping",
      "ar": "مضروب بالقالب"
    }
  ],
  [
    "Die-Cast",
    {
      "en": "Die-Cast",
      "de": "Druckguss",
      "fr": "Moulé",
      "nl": "Spuitgiet",
      "es": "Moldeado",
      "it": "Pressofuso",
      "pt": "Fundido",
      "sv": "Formgjuten",
      "da": "Trykstøbt",
      "no": "Trykkstøpt",
      "fi": "Painevalettu",
      "pl": "Odlewany",
      "cs": "Tlakově Litý",
      "ru": "Литой",
      "ja": "ダイキャスト",
      "ko": "다이캐스팅",
      "id": "Cetak Cor",
      "ar": "مصبوب"
    }
  ],
  [
    "Die-Struck Iron / Brass",
    {
      "en": "Die-Struck Iron / Brass",
      "de": "Geprägtes Eisen / Messing",
      "fr": "Fer / Laiton Frappé",
      "nl": "Gestanst IJzer / Messing",
      "es": "Hierro / Latón Acuñado",
      "it": "Ferro / Ottone Coniato",
      "pt": "Ferro / Latão Estampado",
      "sv": "Präglat Järn / Mässing",
      "da": "Præget Jern / Messing",
      "no": "Preget Jern / Messing",
      "fi": "Prässätty Rauta / Messinki",
      "pl": "Tłoczone Żelazo / Mosiądz",
      "cs": "Ražené Železo / Mosaz",
      "ru": "Штампованное железо / латунь",
      "ja": "鉄・真鍮プレス",
      "ko": "프레스 철재 / 황동",
      "id": "Besi / Kuningan Stamping",
      "ar": "حديد / نحاس مطروق"
    }
  ],
  [
    "Zamak #3 Zinc Alloy",
    {
      "en": "Zamak #3 Zinc Alloy",
      "de": "Zamak #3 Zinkdruckguss",
      "fr": "Alliage Zinc Zamak #3",
      "nl": "Zamak #3 Zinklegering",
      "es": "Aleación Zinc Zamak #3",
      "it": "Lega di Zinco Zamak #3",
      "pt": "Liga de Zinco Zamak #3",
      "sv": "Zamak #3 Zinklegering",
      "da": "Zamak #3 Zinklegering",
      "no": "Zamak #3 Sinklegering",
      "fi": "Zamak #3 Sinkkiseos",
      "pl": "Stop Cynku Zamak #3",
      "cs": "Slitina Zinku Zamak #3",
      "ru": "Цинковый сплав Zamak #3",
      "ja": "Zamak #3 亜鉛合金",
      "ko": "Zamak #3 아연 합금",
      "id": "Paduan Seng Zamak #3",
      "ar": "سبيكة الزنك Zamak #3"
    }
  ],
  [
    "Solid Mint Brass",
    {
      "en": "Solid Mint Brass",
      "de": "Massives Münzmessing",
      "fr": "Laiton Massif Frappé",
      "nl": "Massief Muntmessing",
      "es": "Latón Macizo Acuñado",
      "it": "Ottone Massiccio Coniato",
      "pt": "Latão Maciço Estampado",
      "sv": "Massiv Myntmässing",
      "da": "Massiv Møntmessing",
      "no": "Massiv Myntmessing",
      "fi": "Täysmessinki",
      "pl": "Masywny Mosiądz Menniczy",
      "cs": "Masivní Mincovní Mosaz",
      "ru": "Цельная чеканная латунь",
      "ja": "純真鍮コイン材",
      "ko": "순수 민트 황동",
      "id": "Kuningan Solid Stamping",
      "ar": "نحاس صلب مسكوك"
    }
  ],
  [
    "304 Stainless Steel",
    {
      "en": "304 Stainless Steel",
      "de": "Edelstahl 304",
      "fr": "Acier Inoxydable 304",
      "nl": "304 Roestvrij Staal",
      "es": "Acero Inoxidable 304",
      "it": "Acciaio Inox 304",
      "pt": "Aço Inox 304",
      "sv": "304 Rostfritt Stål",
      "da": "304 Rustfrit Stål",
      "no": "304 Rustfritt Stål",
      "fi": "304 Ruostumaton Teräs",
      "pl": "Stal Nierdzewna 304",
      "cs": "Nerezová Ocel 304",
      "ru": "Нержавеющая сталь 304",
      "ja": "304ステンレス鋼",
      "ko": "304 스테인리스 스틸",
      "id": "Baja Tahan Karat 304",
      "ar": "فولاذ مقاوم للصدأ 304"
    }
  ],
  [
    "Lead-Free Fine Pewter Alloy",
    {
      "en": "Lead-Free Fine Pewter Alloy",
      "de": "Bleifreie Zinnlegierung",
      "fr": "Étain Fin Sans Plomb",
      "nl": "Loodvrije Tinlegering",
      "es": "Peltre Fino Sin Plomo",
      "it": "Peltro Fine Senza Piombo",
      "pt": "Estanho Fino Sem Chumbo",
      "sv": "Blyfri Tennlegering",
      "da": "Blyfri Tinlegering",
      "no": "Blyfri Tinnlegering",
      "fi": "Lyijytön Tinaseos",
      "pl": "Bezołowiowy Stop Cyny",
      "cs": "Bezolovnatý Cín",
      "ru": "Бессвинцовый пьютер",
      "ja": "無鉛ピューター合金",
      "ko": "무납 주석 백납 합금",
      "id": "Logam Pewter Bebas Timbal",
      "ar": "سبيكة بيوتر خالية من الرصاص"
    }
  ],
  [
    "Eco Non-Phthalate Soft PVC",
    {
      "en": "Eco Non-Phthalate Soft PVC",
      "de": "Phthalatfreies Weich-PVC",
      "fr": "PVC Souple Sans Phtalates",
      "nl": "Ftalaatvrij Zacht PVC",
      "es": "PVC Blando Sin Ftalatos",
      "it": "PVC Morbido Senza Ftalati",
      "pt": "PVC Macio Sem Ftalatos",
      "sv": "Ftalatfri Mjuk PVC",
      "da": "Ftalatfri Blød PVC",
      "no": "Ftalatfri Myk PVC",
      "fi": "Ftalaatiton Pehmeä PVC",
      "pl": "Bezftalanowe Miękkie PVC",
      "cs": "Bezftalátové Měkké PVC",
      "ru": "Эко-ПВХ без фталатов",
      "ja": "フタル酸フリー軟質PVC",
      "ko": "무프탈레이트 친환경 연질 PVC",
      "id": "PVC Lunak Ramah Lingkungan",
      "ar": "PVC مرن خالٍ من الفثالات"
    }
  ],
  [
    "Zinc Alloy",
    {
      "en": "Zinc Alloy",
      "de": "Zinklegierung",
      "fr": "Alliage de Zinc",
      "nl": "Zinklegering",
      "es": "Aleación de Zinc",
      "it": "Lega di Zinco",
      "pt": "Liga de Zinco",
      "sv": "Zinklegering",
      "da": "Zinklegering",
      "no": "Sinklegering",
      "fi": "Sinkkiseos",
      "pl": "Stop Cynku",
      "cs": "Slitina Zinku",
      "ru": "Цинковый сплав",
      "ja": "亜鉛合金",
      "ko": "아연 합금",
      "id": "Paduan Seng",
      "ar": "سبيكة الزنك"
    }
  ],
  [
    "Solid Brass",
    {
      "en": "Solid Brass",
      "de": "Massivmessing",
      "fr": "Laiton Massif",
      "nl": "Massief Messing",
      "es": "Latón Macizo",
      "it": "Ottone Massiccio",
      "pt": "Latão Maciço",
      "sv": "Massiv Mässing",
      "da": "Massiv Messing",
      "no": "Massiv Messing",
      "fi": "Täysmessinki",
      "pl": "Masywny Mosiądz",
      "cs": "Masivní Mosaz",
      "ru": "Цельная латунь",
      "ja": "無垢真鍮",
      "ko": "순황동",
      "id": "Kuningan Solid",
      "ar": "نحاس أصفر صلب"
    }
  ],
  [
    "Stainless Steel",
    {
      "en": "Stainless Steel",
      "de": "Edelstahl",
      "fr": "Acier Inoxydable",
      "nl": "Roestvrij Staal",
      "es": "Acero Inoxidable",
      "it": "Acciaio Inossidabile",
      "pt": "Aço Inoxidável",
      "sv": "Rostfritt Stål",
      "da": "Rustfrit Stål",
      "no": "Rustfritt Stål",
      "fi": "Ruostumaton Teräs",
      "pl": "Stal Nierdzewna",
      "cs": "Nerezová Ocel",
      "ru": "Нержавеющая сталь",
      "ja": "ステンレス鋼",
      "ko": "스테인리스 스틸",
      "id": "Baja Tahan Karat",
      "ar": "فولاذ مقاوم للصدأ"
    }
  ],
  [
    "Aluminum Alloy",
    {
      "en": "Aluminum Alloy",
      "de": "Aluminiumlegierung",
      "fr": "Alliage d’Aluminium",
      "nl": "Aluminiumlegering",
      "es": "Aleación de Aluminio",
      "it": "Lega di Alluminio",
      "pt": "Liga de Alumínio",
      "sv": "Aluminiumlegering",
      "da": "Aluminiumslegering",
      "no": "Aluminiumslegering",
      "fi": "Alumiiniseos",
      "pl": "Stop Aluminium",
      "cs": "Slitina Hliníku",
      "ru": "Алюминиевый сплав",
      "ja": "アルミニウム合金",
      "ko": "알루미늄 합금",
      "id": "Paduan Aluminium",
      "ar": "سبيكة الألومنيوم"
    }
  ],
  [
    "Genuine Leather",
    {
      "en": "Genuine Leather",
      "de": "Echtleder",
      "fr": "Cuir Véritable",
      "nl": "Echt Leer",
      "es": "Cuero Genuino",
      "it": "Vera Pelle",
      "pt": "Couro Legítimo",
      "sv": "Äkta Läder",
      "da": "Ægte Læder",
      "no": "Ekte Skinn",
      "fi": "Aito Nahka",
      "pl": "Skóra Naturalna",
      "cs": "Pravá Kůže",
      "ru": "Натуральная кожа",
      "ja": "本革（牛革）",
      "ko": "천연 소가죽",
      "id": "Kulit Asli",
      "ar": "جلد طبيعي"
    }
  ],
  [
    "Butterfly Clutch",
    {
      "en": "Butterfly Clutch",
      "de": "Schmetterlingsverschluss",
      "fr": "Attache Papillon",
      "nl": "Vlindersluiting",
      "es": "Cierre Mariposa",
      "it": "Chiusura a Farfalla",
      "pt": "Fecho Borboleta",
      "sv": "Fjärilslås",
      "da": "Sommerfuglelås",
      "no": "Sommerfugllås",
      "fi": "Perhoslukko",
      "pl": "Zapięcie Motylkowe",
      "cs": "Zapínání Motýlek",
      "ru": "Застёжка-баттерфляй",
      "ja": "バタフライクラッチ",
      "ko": "버터플라이 클러치",
      "id": "Pengait Kupu-Kupu",
      "ar": "مشبك فراشة"
    }
  ],
  [
    "Lobster Clasp",
    {
      "en": "Lobster Clasp",
      "de": "Karabinerhaken",
      "fr": "Mousqueton Pivotant",
      "nl": "Karabijnhaak",
      "es": "Mosquetón Giratorio",
      "it": "Moschettone Girevole",
      "pt": "Mosquetão Giratório",
      "sv": "Karbinhake",
      "da": "Karabinhage",
      "no": "Karabinkrok",
      "fi": "Pistoolilukko",
      "pl": "Karabińczyk",
      "cs": "Karabinka",
      "ru": "Карабин",
      "ja": "ナスカン金具",
      "ko": "랍스터 고리",
      "id": "Kait Lobster",
      "ar": "خطاف قفل"
    }
  ],
  [
    "Split Ring",
    {
      "en": "Split Ring",
      "de": "Schlüsselring",
      "fr": "Anneau Brisé",
      "nl": "Sleutelring",
      "es": "Anilla Metálica",
      "it": "Anello Portachiavi",
      "pt": "Argola Metálica",
      "sv": "Nyckelring",
      "da": "Nøglering",
      "no": "Nøkkelring",
      "fi": "Avainrengas",
      "pl": "Kółko do Kluczy",
      "cs": "Kroužek na Klíče",
      "ru": "Заводное кольцо",
      "ja": "二重リング",
      "ko": "이중 분할 링",
      "id": "Cincin Gantungan",
      "ar": "حلقة مفاتيح"
    }
  ],
  [
    "Sublimated Ribbon",
    {
      "en": "Sublimated Ribbon",
      "de": "Sublimiertes Band",
      "fr": "Ruban Sublimé",
      "nl": "Gesublimeerd Lint",
      "es": "Cinta Sublimada",
      "it": "Nastro Sublimato",
      "pt": "Fita Sublimada",
      "sv": "Sublimerat Band",
      "da": "Sublimeret Bånd",
      "no": "Sublimert Bånd",
      "fi": "Sublimoitu Nauha",
      "pl": "Wstążka Sublimowana",
      "cs": "Sublimovaná Stuha",
      "ru": "Сублимационная лента",
      "ja": "昇華転写リボン",
      "ko": "풀컬러 전사 리본",
      "id": "Pita Sublimasi",
      "ar": "شريط مطبوع بالتسامي"
    }
  ],
  [
    "Acrylic Capsule",
    {
      "en": "Acrylic Capsule",
      "de": "Acrylkapsel",
      "fr": "Capsule Acrylique",
      "nl": "Acryl Muntcapsule",
      "es": "Cápsula Acrílica",
      "it": "Capsula Acrilica",
      "pt": "Cápsula Acrílica",
      "sv": "Akrylkapsel",
      "da": "Akrylkapsel",
      "no": "Akrylkapsel",
      "fi": "Akryylikapseli",
      "pl": "Kapsuła Akrylowa",
      "cs": "Akrylová Kapsle",
      "ru": "Акриловая капсула",
      "ja": "アクリルカプセル",
      "ko": "아크릴 캡슐",
      "id": "Kapsul Akrilik",
      "ar": "كبسولة أكريليك"
    }
  ],
  [
    "Velvet Gift Box",
    {
      "en": "Velvet Gift Box",
      "de": "Samt-Geschenkbox",
      "fr": "Écrin Velours",
      "nl": "Fluwelen Doosje",
      "es": "Estuche Terciopelo",
      "it": "Cofanetto Velluto",
      "pt": "Estojo Veludo",
      "sv": "Sammetsask",
      "da": "Fløjlsæske",
      "no": "Fløyelseske",
      "fi": "Samettirasia",
      "pl": "Etui Welurowe",
      "cs": "Sametová Krabička",
      "ru": "Бархатный футляр",
      "ja": "ベルベット化粧箱",
      "ko": "벨벳 선물 박스",
      "id": "Kotak Beludru",
      "ar": "علبة مخملية"
    }
  ],
  [
    "Magnetic",
    {
      "en": "Magnetic",
      "de": "Magnetisch",
      "fr": "Aimanté",
      "nl": "Magnetisch",
      "es": "Magnético",
      "it": "Magnetico",
      "pt": "Magnético",
      "sv": "Magnetisk",
      "da": "Magnetisk",
      "no": "Magnetisk",
      "fi": "Magneettinen",
      "pl": "Magnetyczny",
      "cs": "Magnetický",
      "ru": "Магнитный",
      "ja": "マグネット式",
      "ko": "마그네틱",
      "id": "Magnetik",
      "ar": "مغناطيسي"
    }
  ],
  [
    "Gold",
    {
      "en": "Gold",
      "de": "Gold",
      "fr": "Or",
      "nl": "Goud",
      "es": "Oro",
      "it": "Oro",
      "pt": "Ouro",
      "sv": "Guld",
      "da": "Guld",
      "no": "Gull",
      "fi": "Kulta",
      "pl": "Złoto",
      "cs": "Zlato",
      "ru": "Золото",
      "ja": "ゴールド",
      "ko": "금도금",
      "id": "Emas",
      "ar": "ذهبي"
    }
  ],
  [
    "Silver",
    {
      "en": "Silver",
      "de": "Silber",
      "fr": "Argent",
      "nl": "Zilver",
      "es": "Plata",
      "it": "Argento",
      "pt": "Prata",
      "sv": "Silver",
      "da": "Sølv",
      "no": "Sølv",
      "fi": "Hopea",
      "pl": "Srebro",
      "cs": "Stříbro",
      "ru": "Серебро",
      "ja": "シルバー",
      "ko": "은도금",
      "id": "Perak",
      "ar": "فضي"
    }
  ],
  [
    "Nickel",
    {
      "en": "Nickel",
      "de": "Nickel",
      "fr": "Nickel",
      "nl": "Nikkel",
      "es": "Níquel",
      "it": "Nichel",
      "pt": "Níquel",
      "sv": "Nickel",
      "da": "Nikkel",
      "no": "Nikkel",
      "fi": "Nikkeli",
      "pl": "Nikiel",
      "cs": "Nikl",
      "ru": "Никель",
      "ja": "ニッケル",
      "ko": "니켈",
      "id": "Nikel",
      "ar": "نيكل"
    }
  ],
  [
    "Antique Bronze",
    {
      "en": "Antique Bronze",
      "de": "Antikbronze",
      "fr": "Bronze Antique",
      "nl": "Antiek Brons",
      "es": "Bronce Antiguo",
      "it": "Bronzo Antico",
      "pt": "Bronze Antigo",
      "sv": "Antikbrons",
      "da": "Antik Bronze",
      "no": "Antikk Bronse",
      "fi": "Antiikkipronssi",
      "pl": "Antyczny Brąz",
      "cs": "Starobronz",
      "ru": "Античная бронза",
      "ja": "アンティークブロンズ",
      "ko": "엔틱 브론즈",
      "id": "Perunggu Antik",
      "ar": "برونز عتيق"
    }
  ],
  [
    "Antique Brass",
    {
      "en": "Antique Brass",
      "de": "Antikmessing",
      "fr": "Laiton Antique",
      "nl": "Antiek Messing",
      "es": "Latón Antiguo",
      "it": "Ottone Antico",
      "pt": "Latão Antigo",
      "sv": "Antikmässing",
      "da": "Antik Messing",
      "no": "Antikk Messing",
      "fi": "Antiikkimessinki",
      "pl": "Antyczny Mosiądz",
      "cs": "Staromosaz",
      "ru": "Античная латунь",
      "ja": "アンティーク真鍮",
      "ko": "엔틱 황동",
      "id": "Kuningan Antik",
      "ar": "نحاس عتيق"
    }
  ],
  [
    "Black Nickel",
    {
      "en": "Black Nickel",
      "de": "Schwarznickel",
      "fr": "Nickel Noir",
      "nl": "Zwart Nikkel",
      "es": "Níquel Negro",
      "it": "Nichel Nero",
      "pt": "Níquel Preto",
      "sv": "Svartnickel",
      "da": "Sort Nikkel",
      "no": "Svart Nikkel",
      "fi": "Musta Nikkeli",
      "pl": "Czarny Nikiel",
      "cs": "Černý Nikl",
      "ru": "Чёрный никель",
      "ja": "ブラックニッケル",
      "ko": "블랙 니켈",
      "id": "Nikel Hitam",
      "ar": "نيكل أسود"
    }
  ],
  [
    "Hard Enamel",
    {
      "en": "Hard Enamel",
      "de": "Hartemaille",
      "fr": "Émail Dur",
      "nl": "Harde Emaille",
      "es": "Esmalte Duro",
      "it": "Smalto Duro",
      "pt": "Esmalte Duro",
      "sv": "Hård Emalj",
      "da": "Hård Emalje",
      "no": "Hard Emalje",
      "fi": "Kova Emali",
      "pl": "Twarda Emalia",
      "cs": "Tvrdý Smalt",
      "ru": "Твёрдая эмаль",
      "ja": "本七宝・ハードエナメル",
      "ko": "하드 에나멜",
      "id": "Enamel Keras",
      "ar": "مينا صلبة"
    }
  ],
  [
    "Soft Enamel",
    {
      "en": "Soft Enamel",
      "de": "Weichemaille",
      "fr": "Émail Doux",
      "nl": "Zachte Emaille",
      "es": "Esmalte Blando",
      "it": "Smalto Morbido",
      "pt": "Esmalte Macio",
      "sv": "Mjuk Emalj",
      "da": "Blød Emalje",
      "no": "Myk Emalje",
      "fi": "Pehmeä Emali",
      "pl": "Miękka Emalia",
      "cs": "Měkký Smalt",
      "ru": "Мягкая эмаль",
      "ja": "ソフトエナメル",
      "ko": "소프트 에나멜",
      "id": "Enamel Lunak",
      "ar": "مينا ناعمة"
    }
  ],
  [
    "Enamel",
    {
      "en": "Enamel",
      "de": "Emaille",
      "fr": "Émail",
      "nl": "Emaille",
      "es": "Esmalte",
      "it": "Smalto",
      "pt": "Esmalte",
      "sv": "Emalj",
      "da": "Emalje",
      "no": "Emalje",
      "fi": "Emali",
      "pl": "Emalia",
      "cs": "Smalt",
      "ru": "Эмаль",
      "ja": "エナメル",
      "ko": "에나멜",
      "id": "Enamel",
      "ar": "مينا"
    }
  ],
  [
    "Lapel Pin",
    {
      "en": "Lapel Pin",
      "de": "Anstecknadel / Pin",
      "fr": "Pin’s de Revers",
      "nl": "Reversspeld",
      "es": "Pin de Solapa",
      "it": "Spilla da Bavero",
      "pt": "Broche de Lapela",
      "sv": "Kavajslagsnål",
      "da": "Reversnål",
      "no": "Jakkemerke",
      "fi": "Rintaneula",
      "pl": "Przypinka",
      "cs": "Klopový Odznak",
      "ru": "Нагрудный значок",
      "ja": "ラペルピン",
      "ko": "라펠 핀",
      "id": "Pin Kerah",
      "ar": "دبوس طية"
    }
  ],
  [
    "Marathon Finisher Medal",
    {
      "en": "Marathon Finisher Medal",
      "de": "Marathon-Finisher-Medaille",
      "fr": "Médaille Finisher Marathon",
      "nl": "Marathon Finisher Medaille",
      "es": "Medalla Finisher Maratón",
      "it": "Medaglia Finisher Maratona",
      "pt": "Medalha Finisher Maratona",
      "sv": "Maraton Finisher-Medalj",
      "da": "Maraton Finisher-Medalje",
      "no": "Maraton Finisher-Medalje",
      "fi": "Maraton Maaliinjuoksumitali",
      "pl": "Medal Finisher Maratonu",
      "cs": "Maratonská Finisher Medaile",
      "ru": "Медаль финишёра марафона",
      "ja": "マラソン完走メダル",
      "ko": "마라톤 완주 메달",
      "id": "Medali Finisher Maraton",
      "ar": "ميدالية إنهاء الماراثون"
    }
  ],
  [
    "Challenge Coin",
    {
      "en": "Challenge Coin",
      "de": "Challenge Coin",
      "fr": "Pièce Challenge",
      "nl": "Challenge Coin",
      "es": "Moneda Challenge",
      "it": "Moneta Challenge",
      "pt": "Moeda Challenge",
      "sv": "Challenge Coin",
      "da": "Challenge Coin",
      "no": "Challenge Coin",
      "fi": "Challenge-kolikko",
      "pl": "Moneta Challenge",
      "cs": "Challenge Mince",
      "ru": "Монета Challenge",
      "ja": "チャレンジコイン",
      "ko": "챌린지 코인",
      "id": "Koin Challenge",
      "ar": "عملة التحدي"
    }
  ],
  [
    "Trolley Coin",
    {
      "en": "Trolley Coin",
      "de": "Einkaufswagenchip",
      "fr": "Jeton Caddie",
      "nl": "Winkelwagenmunt",
      "es": "Ficha de Carro",
      "it": "Gettone Carrello",
      "pt": "Ficha de Carrinho",
      "sv": "Kundvagnspollett",
      "da": "Indkøbsvognspolet",
      "no": "Handlevognmynt",
      "fi": "Ostoskärrypoletti",
      "pl": "Żeton do Wózka",
      "cs": "Žeton do Vozíku",
      "ru": "Жетон для тележки",
      "ja": "トロリーコイン",
      "ko": "트롤리 코인",
      "id": "Koin Troli",
      "ar": "عملة عربة التسوق"
    }
  ],
  [
    "Police Badge",
    {
      "en": "Police Badge",
      "de": "Polizeiabzeichen",
      "fr": "Insigne de Police",
      "nl": "Politie-insigne",
      "es": "Placa Policial",
      "it": "Distintivo Polizia",
      "pt": "Distintivo Policial",
      "sv": "Polisbricka",
      "da": "Politiskilt",
      "no": "Politiskilt",
      "fi": "Poliisimerkki",
      "pl": "Odznaka Policyjna",
      "cs": "Policejní Odznak",
      "ru": "Полицейский жетон",
      "ja": "警察バッジ",
      "ko": "경찰 배지",
      "id": "Lencana Polisi",
      "ar": "شارة الشرطة"
    }
  ],
  [
    "Divot Tool",
    {
      "en": "Divot Tool",
      "de": "Golf-Pitchgabel",
      "fr": "Relève-Pitch Golf",
      "nl": "Golf Divot Tool",
      "es": "Arreglapiques Golf",
      "it": "Alzapitch Golf",
      "pt": "Reparador Divot",
      "sv": "Golflagare",
      "da": "Golf Divot Tool",
      "no": "Greengaffel",
      "fi": "Griinihaarukka",
      "pl": "Widełki Golfowe",
      "cs": "Vypichovátko",
      "ru": "Вилка для гольфа",
      "ja": "ディボットツール",
      "ko": "골프 디봇 툴",
      "id": "Alat Divot Golf",
      "ar": "أداة الجولف"
    }
  ],
  [
    "Ball Marker",
    {
      "en": "Ball Marker",
      "de": "Ballmarker",
      "fr": "Marque-Balle",
      "nl": "Balmarker",
      "es": "Marcador de Bola",
      "it": "Marcapallina",
      "pt": "Marcador de Bola",
      "sv": "Bollmarkör",
      "da": "Boldmarkør",
      "no": "Ballmarkør",
      "fi": "Pallomerkki",
      "pl": "Marker Piłki",
      "cs": "Markér Míčku",
      "ru": "Маркер мяча",
      "ja": "ボールマーカー",
      "ko": "골프 볼마커",
      "id": "Penanda Bola",
      "ar": "علامة الكرة"
    }
  ],
  [
    "Belt Buckle",
    {
      "en": "Belt Buckle",
      "de": "Gürtelschnalle",
      "fr": "Boucle de Ceinture",
      "nl": "Riemgesp",
      "es": "Hebilla de Cinturón",
      "it": "Fibbia Cintura",
      "pt": "Fivela de Cinto",
      "sv": "Bältesspänne",
      "da": "Bæltespænde",
      "no": "Beltespenne",
      "fi": "Vyönsolki",
      "pl": "Klamra Pasa",
      "cs": "Přezka Opasku",
      "ru": "Пряжка ремня",
      "ja": "ベルトバックル",
      "ko": "벨트 버클",
      "id": "Gesper Sabuk",
      "ar": "إبزيم الحزام"
    }
  ],
  [
    "Bookmark",
    {
      "en": "Bookmark",
      "de": "Lesezeichen",
      "fr": "Marque-Page",
      "nl": "Bladwijzer",
      "es": "Marcapáginas",
      "it": "Segnalibro",
      "pt": "Marcador de Livro",
      "sv": "Bokmärke",
      "da": "Bogmærke",
      "no": "Bokmerke",
      "fi": "Kirjanmerkki",
      "pl": "Zakładka",
      "cs": "Záložka",
      "ru": "Закладка",
      "ja": "しおり",
      "ko": "책갈피",
      "id": "Pembatas Buku",
      "ar": "فاصل كتاب"
    }
  ],
  [
    "Bottle Opener",
    {
      "en": "Bottle Opener",
      "de": "Flaschenöffner",
      "fr": "Décapsuleur",
      "nl": "Flesopener",
      "es": "Abridor de Botellas",
      "it": "Apribottiglie",
      "pt": "Abridor de Garrafas",
      "sv": "Flasköppnare",
      "da": "Oplukker",
      "no": "Flaskeåpner",
      "fi": "Pullonavaaja",
      "pl": "Otwieracz",
      "cs": "Otvírák",
      "ru": "Открывалка",
      "ja": "ボトルオープナー",
      "ko": "병따개",
      "id": "Pembuka Botol",
      "ar": "فتاحة زجاجات"
    }
  ],
  [
    "Keychain",
    {
      "en": "Keychain",
      "de": "Schlüsselanhänger",
      "fr": "Porte-Clés",
      "nl": "Sleutelhanger",
      "es": "Llavero",
      "it": "Portachiavi",
      "pt": "Porta-Chaves",
      "sv": "Nyckelring",
      "da": "Nøglering",
      "no": "Nøkkelring",
      "fi": "Avaimenperä",
      "pl": "Brelok",
      "cs": "Klíčenka",
      "ru": "Брелок",
      "ja": "キーホルダー",
      "ko": "키링",
      "id": "Gantungan Kunci",
      "ar": "ميدالية مفاتيح"
    }
  ],
  [
    "Cufflinks",
    {
      "en": "Cufflinks",
      "de": "Manschettenknöpfe",
      "fr": "Boutons de Manchette",
      "nl": "Manchetknopen",
      "es": "Gemelos",
      "it": "Gemelli",
      "pt": "Abotoaduras",
      "sv": "Manschettknappar",
      "da": "Manchetknapper",
      "no": "Mansjettknapper",
      "fi": "Kalvosinnapit",
      "pl": "Spinki Mankietowe",
      "cs": "Manžetové Knoflíčky",
      "ru": "Запонки",
      "ja": "カフスボタン",
      "ko": "커프스링크",
      "id": "Manset Kemeja",
      "ar": "أزرار الأكمام"
    }
  ],
  [
    "Tie Bar",
    {
      "en": "Tie Bar",
      "de": "Krawattenklammer",
      "fr": "Pince à Cravate",
      "nl": "Dasklem",
      "es": "Pisacorbatas",
      "it": "Fermacravatta",
      "pt": "Prendedor Gravata",
      "sv": "Slipsnål",
      "da": "Slipsenål",
      "no": "Slipsnål",
      "fi": "Solmioneula",
      "pl": "Spinka Krawata",
      "cs": "Spona na Kravatu",
      "ru": "Зажим для галстука",
      "ja": "ネクタイピン",
      "ko": "넥타이핀",
      "id": "Penjepit Dasi",
      "ar": "مشبك ربطة العنق"
    }
  ],
  [
    "Medal",
    {
      "en": "Medal",
      "de": "Medaille",
      "fr": "Médaille",
      "nl": "Medaille",
      "es": "Medalla",
      "it": "Medaglia",
      "pt": "Medalha",
      "sv": "Medalj",
      "da": "Medalje",
      "no": "Medalje",
      "fi": "Mitali",
      "pl": "Medal",
      "cs": "Medaile",
      "ru": "Медаль",
      "ja": "メダル",
      "ko": "메달",
      "id": "Medali",
      "ar": "ميدالية"
    }
  ],
  [
    "Pin",
    {
      "en": "Pin",
      "de": "Pin",
      "fr": "Pin’s",
      "nl": "Pin",
      "es": "Pin",
      "it": "Spilla",
      "pt": "Broche",
      "sv": "Pin",
      "da": "Pin",
      "no": "Pin",
      "fi": "Pinssi",
      "pl": "Przypinka",
      "cs": "Odznak",
      "ru": "Значок",
      "ja": "ピンバッジ",
      "ko": "핀",
      "id": "Pin",
      "ar": "دبوس"
    }
  ],
  [
    "Fridge Magnets",
    {
      "en": "Fridge Magnets",
      "de": "Kühlschrankmagnete",
      "fr": "Magnets Frigo",
      "nl": "Koelkastmagneten",
      "es": "Imanes de Nevera",
      "it": "Magneti da Frigo",
      "pt": "Ímãs de Geladeira",
      "sv": "Kylskåpsmagneter",
      "da": "Køleskabsmagneter",
      "no": "Kjøleskapsmagneter",
      "fi": "Jääkaappimagneetit",
      "pl": "Magnesy na Lodówkę",
      "cs": "Magnetky na Lednici",
      "ru": "Магниты на холодильник",
      "ja": "冷蔵庫マグネット",
      "ko": "냉장고 자석",
      "id": "Magnet Kulkas",
      "ar": "مغناطيس الثلاجة"
    }
  ],
  [
    "Fridge Magnet",
    {
      "en": "Fridge Magnet",
      "de": "Kühlschrankmagnet",
      "fr": "Magnet Frigo",
      "nl": "Koelkastmagneet",
      "es": "Imán de Nevera",
      "it": "Magnete da Frigo",
      "pt": "Ímã de Geladeira",
      "sv": "Kylskåpsmagnet",
      "da": "Køleskabsmagnet",
      "no": "Kjøleskapsmagnet",
      "fi": "Jääkaappimagneetti",
      "pl": "Magnes na Lodówkę",
      "cs": "Magnetka na Lednici",
      "ru": "Магнит на холодильник",
      "ja": "冷蔵庫マグネット",
      "ko": "냉장고 자석",
      "id": "Magnet Kulkas",
      "ar": "مغناطيس ثلاجة"
    }
  ],
  [
    "N45 Magnet",
    {
      "en": "N45 Magnet",
      "de": "N45-Magnet",
      "fr": "Aimant N45",
      "nl": "N45-Magneet",
      "es": "Imán N45",
      "it": "Magnete N45",
      "pt": "Ímã N45",
      "sv": "N45-Magnet",
      "da": "N45-Magnet",
      "no": "N45-Magnet",
      "fi": "N45-Magneetti",
      "pl": "Magnes N45",
      "cs": "Magnet N45",
      "ru": "Магнит N45",
      "ja": "N45ネオジム磁石",
      "ko": "N45 네오디뮴 자석",
      "id": "Magnet N45",
      "ar": "مغناطيس N45"
    }
  ],
  [
    "Iron",
    {
      "en": "Iron",
      "de": "Eisen",
      "fr": "Fer",
      "nl": "IJzer",
      "es": "Hierro",
      "it": "Ferro",
      "pt": "Ferro",
      "sv": "Järn",
      "da": "Jern",
      "no": "Jern",
      "fi": "Rauta",
      "pl": "Żelazo",
      "cs": "Železo",
      "ru": "Железо",
      "ja": "鉄",
      "ko": "철",
      "id": "Besi",
      "ar": "حديد"
    }
  ],
  [
    "Metal",
    {
      "en": "Metal",
      "de": "Metall",
      "fr": "Métal",
      "nl": "Metaal",
      "es": "Metal",
      "it": "Metallo",
      "pt": "Metal",
      "sv": "Metall",
      "da": "Metal",
      "no": "Metall",
      "fi": "Metalli",
      "pl": "Metal",
      "cs": "Kovový",
      "ru": "Металл",
      "ja": "金属製",
      "ko": "금속",
      "id": "Logam",
      "ar": "معدني"
    }
  ],
  [
    "Medals",
    {
      "en": "Medals",
      "de": "Medaillen",
      "fr": "Médailles",
      "nl": "Medailles",
      "es": "Medallas",
      "it": "Medaglie",
      "pt": "Medalhas",
      "sv": "Medaljer",
      "da": "Medaljer",
      "no": "Medaljer",
      "fi": "Mitalit",
      "pl": "Medale",
      "cs": "Medaile",
      "ru": "Медали",
      "ja": "メダル",
      "ko": "메달",
      "id": "Medali",
      "ar": "ميداليات"
    }
  ],
  [
    "Badges",
    {
      "en": "Badges",
      "de": "Abzeichen",
      "fr": "Insignes",
      "nl": "Emblemen",
      "es": "Insignias",
      "it": "Distintivi",
      "pt": "Distintivos",
      "sv": "Märken",
      "da": "Emblemer",
      "no": "Merker",
      "fi": "Merkit",
      "pl": "Odznaki",
      "cs": "Odznaky",
      "ru": "Значки",
      "ja": "バッジ",
      "ko": "배지",
      "id": "Lencana",
      "ar": "شارات"
    }
  ],
  [
    "Coins",
    {
      "en": "Coins",
      "de": "Münzen",
      "fr": "Pièces",
      "nl": "Munten",
      "es": "Monedas",
      "it": "Monete",
      "pt": "Moedas",
      "sv": "Mynt",
      "da": "Mønter",
      "no": "Mynter",
      "fi": "Kolikot",
      "pl": "Monety",
      "cs": "Mince",
      "ru": "Монеты",
      "ja": "コイン",
      "ko": "코인",
      "id": "Koin",
      "ar": "عملات"
    }
  ],
  [
    "Pins",
    {
      "en": "Pins",
      "de": "Pins",
      "fr": "Pins",
      "nl": "Spelden",
      "es": "Pines",
      "it": "Spille",
      "pt": "Pins",
      "sv": "Pins",
      "da": "Pins",
      "no": "Pins",
      "fi": "Pinssit",
      "pl": "Pinsy",
      "cs": "Odznaky",
      "ru": "Значки",
      "ja": "ピンズ",
      "ko": "핀",
      "id": "Pin",
      "ar": "دبابيس"
    }
  ],
  [
    "Rings",
    {
      "en": "Rings",
      "de": "Ringe",
      "fr": "Anneaux",
      "nl": "Ringen",
      "es": "Anillos",
      "it": "Anelli",
      "pt": "Anéis",
      "sv": "Ringar",
      "da": "Ringe",
      "no": "Ringer",
      "fi": "Sormukset",
      "pl": "Pierścienie",
      "cs": "Prsteny",
      "ru": "Кольца",
      "ja": "リング",
      "ko": "반지",
      "id": "Cincin",
      "ar": "خواتم"
    }
  ],
  [
    "Military",
    {
      "en": "Military",
      "de": "Militär",
      "fr": "Militaire",
      "nl": "Militair",
      "es": "Militar",
      "it": "Militare",
      "pt": "Militar",
      "sv": "Militär",
      "da": "Militær",
      "no": "Militær",
      "fi": "Sotilas",
      "pl": "Wojskowy",
      "cs": "Vojenský",
      "ru": "Военный",
      "ja": "ミリタリー",
      "ko": "밀리터리",
      "id": "Militer",
      "ar": "عسكري"
    }
  ],
  [
    "Firefighter",
    {
      "en": "Firefighter",
      "de": "Feuerwehr",
      "fr": "Pompier",
      "nl": "Brandweer",
      "es": "Bomberos",
      "it": "Vigili del Fuoco",
      "pt": "Bombeiros",
      "sv": "Brandkår",
      "da": "Brandvæsen",
      "no": "Brannvesen",
      "fi": "Palokunta",
      "pl": "Straż Pożarna",
      "cs": "Hasiči",
      "ru": "Пожарная служба",
      "ja": "消防",
      "ko": "소방",
      "id": "Pemadam",
      "ar": "الإطفاء"
    }
  ],
  [
    "Corporate",
    {
      "en": "Corporate",
      "de": "Firmen",
      "fr": "Entreprise",
      "nl": "Zakelijk",
      "es": "Corporativo",
      "it": "Aziendale",
      "pt": "Corporativo",
      "sv": "Företag",
      "da": "Firma",
      "no": "Bedrift",
      "fi": "Yritys",
      "pl": "Firmowy",
      "cs": "Firemní",
      "ru": "Корпоративный",
      "ja": "企業向け",
      "ko": "기업용",
      "id": "Korporat",
      "ar": "الشركات"
    }
  ],
  [
    "Commemorative",
    {
      "en": "Commemorative",
      "de": "Gedenk",
      "fr": "Commémoratif",
      "nl": "Herdenkings",
      "es": "Conmemorativo",
      "it": "Commemorativo",
      "pt": "Comemorativo",
      "sv": "Minnes",
      "da": "Minde",
      "no": "Minne",
      "fi": "Muisto",
      "pl": "Okolicznościowy",
      "cs": "Pamětní",
      "ru": "Памятный",
      "ja": "記念",
      "ko": "기념",
      "id": "Peringatan",
      "ar": "تذكاري"
    }
  ],
  [
    "Antique",
    {
      "en": "Antique",
      "de": "Antik",
      "fr": "Vieilli",
      "nl": "Antiek",
      "es": "Envejecido",
      "it": "Anticato",
      "pt": "Envelhecido",
      "sv": "Antik",
      "da": "Antik",
      "no": "Antikk",
      "fi": "Antiikki",
      "pl": "Antyczny",
      "cs": "Starožitný",
      "ru": "Антик",
      "ja": "アンティーク",
      "ko": "엔틱",
      "id": "Antik",
      "ar": "عتيق"
    }
  ],
  [
    "Spinner",
    {
      "en": "Spinner",
      "de": "Drehbar",
      "fr": "Tournant",
      "nl": "Draaiend",
      "es": "Giratorio",
      "it": "Girevole",
      "pt": "Giratório",
      "sv": "Snurrande",
      "da": "Drejelig",
      "no": "Roterende",
      "fi": "Pyörivä",
      "pl": "Obrotowy",
      "cs": "Otočný",
      "ru": "Вращающийся",
      "ja": "回転",
      "ko": "회전형",
      "id": "Putar",
      "ar": "دوار"
    }
  ],
  [
    "Glitter",
    {
      "en": "Glitter",
      "de": "Glitzer",
      "fr": "Pailleté",
      "nl": "Glitter",
      "es": "Brillantina",
      "it": "Glitter",
      "pt": "Glitter",
      "sv": "Glitter",
      "da": "Glitter",
      "no": "Glitter",
      "fi": "Glitter",
      "pl": "Brokatowy",
      "cs": "Třpytivý",
      "ru": "Глиттер",
      "ja": "ラメ入り",
      "ko": "글리터",
      "id": "Gliter",
      "ar": "لامع"
    }
  ],
  [
    "Brass",
    {
      "en": "Brass",
      "de": "Messing",
      "fr": "Laiton",
      "nl": "Messing",
      "es": "Latón",
      "it": "Ottone",
      "pt": "Latão",
      "sv": "Mässing",
      "da": "Messing",
      "no": "Messing",
      "fi": "Messinki",
      "pl": "Mosiądz",
      "cs": "Mosaz",
      "ru": "Латунь",
      "ja": "真鍮",
      "ko": "황동",
      "id": "Kuningan",
      "ar": "نحاس أصفر"
    }
  ],
  [
    "Copper",
    {
      "en": "Copper",
      "de": "Kupfer",
      "fr": "Cuivre",
      "nl": "Koper",
      "es": "Cobre",
      "it": "Rame",
      "pt": "Cobre",
      "sv": "Koppar",
      "da": "Kobber",
      "no": "Kobber",
      "fi": "Kupari",
      "pl": "Miedź",
      "cs": "Měď",
      "ru": "Медь",
      "ja": "銅製",
      "ko": "구리",
      "id": "Tembaga",
      "ar": "نحاس أحمر"
    }
  ],
  [
    "Pewter",
    {
      "en": "Pewter",
      "de": "Zinn",
      "fr": "Étain",
      "nl": "Tin",
      "es": "Peltre",
      "it": "Peltro",
      "pt": "Estanho",
      "sv": "Tenn",
      "da": "Tin",
      "no": "Tinn",
      "fi": "Tina",
      "pl": "Cyna",
      "cs": "Cín",
      "ru": "Олово",
      "ja": "ピューター",
      "ko": "퓨터 주석",
      "id": "Pewter",
      "ar": "بيوتر"
    }
  ],
  [
    "Custom",
    {
      "en": "Custom",
      "de": "Spezial",
      "fr": "Sur Mesure",
      "nl": "Maatwerk",
      "es": "A Medida",
      "it": "Su Misura",
      "pt": "Sob Medida",
      "sv": "Special",
      "da": "Special",
      "no": "Spesial",
      "fi": "Mittatilaus",
      "pl": "Na Zamówienie",
      "cs": "Zakázkové",
      "ru": "На заказ",
      "ja": "特注",
      "ko": "맞춤 제작",
      "id": "Kustom",
      "ar": "مخصص"
    }
  ],
  [
    "Embroidered",
    {
      "en": "Embroidered",
      "de": "Bestickt",
      "fr": "Brodé",
      "nl": "Geborduurd",
      "es": "Bordado",
      "it": "Ricamato",
      "pt": "Bordado",
      "sv": "Broderad",
      "da": "Broderet",
      "no": "Brodert",
      "fi": "Kirjailtu",
      "pl": "Haftowany",
      "cs": "Vyšívaný",
      "ru": "Вышитые",
      "ja": "刺繍",
      "ko": "자수",
      "id": "Bordir",
      "ar": "مطرز"
    }
  ],
  [
    "Translucent",
    {
      "en": "Translucent",
      "de": "Transluzent",
      "fr": "Translucide",
      "nl": "Transparant",
      "es": "Translúcido",
      "it": "Traslucido",
      "pt": "Translúcido",
      "sv": "Halvtransparent",
      "da": "Gennemsigtig",
      "no": "Gjennomsiktig",
      "fi": "Läpikuultava",
      "pl": "Półprzezroczysta",
      "cs": "Průsvitný",
      "ru": "Полупрозрачная",
      "ja": "ステンドグラス透かし",
      "ko": "반투명 스테인드",
      "id": "Transparan",
      "ar": "شبه شفاف"
    }
  ],
  [
    "Rotating",
    {
      "en": "Rotating",
      "de": "Drehbar",
      "fr": "Rotatif",
      "nl": "Draaiend",
      "es": "Giratorio",
      "it": "Rotante",
      "pt": "Giratório",
      "sv": "Roterande",
      "da": "Roterende",
      "no": "Roterende",
      "fi": "Pyörivä",
      "pl": "Obrotowy",
      "cs": "Otočný",
      "ru": "Вращающийся",
      "ja": "回転式",
      "ko": "회전형",
      "id": "Berputar",
      "ar": "دوار"
    }
  ],
  [
    "Velcro",
    {
      "en": "Velcro",
      "de": "Klettverschluss",
      "fr": "Velcro",
      "nl": "Klittenband",
      "es": "Velcro",
      "it": "Velcro",
      "pt": "Velcro",
      "sv": "Kardborre",
      "da": "Velcro",
      "no": "Borrelås",
      "fi": "Tarrakiinnitys",
      "pl": "Rzep",
      "cs": "Suchý Zip",
      "ru": "Липучка (Велкро)",
      "ja": "面ファスナー(ベルクロ)",
      "ko": "벨크로(찍찍이)",
      "id": "Velcro",
      "ar": "فيلكرو لاصق"
    }
  ],
  [
    "Printed",
    {
      "en": "Printed",
      "de": "Bedruckt",
      "fr": "Imprimé",
      "nl": "Bedrukt",
      "es": "Impreso",
      "it": "Stampato",
      "pt": "Impresso",
      "sv": "Tryckt",
      "da": "Trykt",
      "no": "Trykket",
      "fi": "Painettu",
      "pl": "Drukowany",
      "cs": "Tištěný",
      "ru": "С печатью",
      "ja": "フルカラー印刷",
      "ko": "인쇄",
      "id": "Cetak",
      "ar": "مطبوع"
    }
  ],
  [
    "Epoxy",
    {
      "en": "Epoxy",
      "de": "Epoxidharz",
      "fr": "Époxy",
      "nl": "Epoxy",
      "es": "Epoxi",
      "it": "Epossidica",
      "pt": "Epóxi",
      "sv": "Epoxi",
      "da": "Epoxy",
      "no": "Epoksy",
      "fi": "Epoksi",
      "pl": "Epoksydowa",
      "cs": "Epoxid",
      "ru": "Эпоксидка",
      "ja": "エポキシ",
      "ko": "에폭시",
      "id": "Epoksi",
      "ar": "إيبوكسي"
    }
  ],
  [
    "Souvenir",
    {
      "en": "Souvenir",
      "de": "Souvenir",
      "fr": "Souvenir",
      "nl": "Souvenir",
      "es": "Recuerdo / Souvenir",
      "it": "Souvenir",
      "pt": "Lembrança / Souvenir",
      "sv": "Souvenir",
      "da": "Souvenir",
      "no": "Suvenir",
      "fi": "Matkamuisto",
      "pl": "Pamiątkowe",
      "cs": "Suvenýr",
      "ru": "Сувенирные",
      "ja": "お土産・観光記念",
      "ko": "기념품",
      "id": "Suvenir",
      "ar": "تذكارية"
    }
  ],
  [
    "Dome",
    {
      "en": "Dome",
      "de": "Kuppel",
      "fr": "Dôme",
      "nl": "Doming",
      "es": "Domo",
      "it": "Cupola",
      "pt": "Domo",
      "sv": "Kupol",
      "da": "Kuppel",
      "no": "Kuppel",
      "fi": "Kupu",
      "pl": "Kopuła",
      "cs": "Čočka",
      "ru": "Смола",
      "ja": "ドーム盛り",
      "ko": "돔 코팅",
      "id": "Kubah",
      "ar": "قبة"
    }
  ],
  [
    "Golf",
    {
      "en": "Golf",
      "de": "Golf",
      "fr": "Golf",
      "nl": "Golf",
      "es": "Golf",
      "it": "Golf",
      "pt": "Golfe",
      "sv": "Golf",
      "da": "Golf",
      "no": "Golf",
      "fi": "Golf",
      "pl": "Golfowe",
      "cs": "Golfové",
      "ru": "Гольф",
      "ja": "ゴルフ",
      "ko": "골프",
      "id": "Golf",
      "ar": "الجولف"
    }
  ],
  [
    "with",
    {
      "en": "with",
      "de": "mit",
      "fr": "avec",
      "nl": "met",
      "es": "con",
      "it": "con",
      "pt": "com",
      "sv": "med",
      "da": "med",
      "no": "med",
      "fi": "ja",
      "pl": "z",
      "cs": "s",
      "ru": "с",
      "ja": "・",
      "ko": "·",
      "id": "dengan",
      "ar": "مع"
    }
  ],
  [
    "One-Time 2D Stamping Die",
    {
      "en": "One-Time 2D Stamping Die",
      "de": "Einmalige 2D-Prägeform",
      "fr": "Moule d'Estampage 2D Unique",
      "nl": "Eenmalige 2D Stansmatrijs",
      "es": "Troquel de Estampado 2D Único",
      "it": "Stampo 2D Una Tantum",
      "pt": "Molde de Estampagem 2D Único",
      "sv": "Engångs 2D-Präglingsverktyg",
      "da": "Engangs 2D-Prægeform",
      "no": "Engangs 2D-Pregeform",
      "fi": "Kertaluonteinen 2D-Meistimuotti",
      "pl": "Jednorazowa Matryca 2D",
      "cs": "Jednorázová Raznice 2D",
      "ru": "Разовый 2D-штамп",
      "ja": "初回のみ 2D金型代",
      "ko": "1회성 2D 스탬핑 금형비",
      "id": "Cetakan Stamping 2D Sekali Pakai",
      "ar": "قالب ختم 2D لمرة واحدة"
    }
  ],
  [
    "One-Time 3D Mold",
    {
      "en": "One-Time 3D Mold",
      "de": "Einmalige 3D-Gussform",
      "fr": "Moule 3D Unique",
      "nl": "Eenmalige 3D Gietmatrijs",
      "es": "Molde 3D de Fundición Único",
      "it": "Stampo 3D Una Tantum",
      "pt": "Molde 3D de Fundição Único",
      "sv": "Engångs 3D-Gjutform",
      "da": "Engangs 3D-Støbeform",
      "no": "Engangs 3D-Støpeform",
      "fi": "Kertaluonteinen 3D-Valumuotti",
      "pl": "Jednorazowa Forma 3D",
      "cs": "Jednorázová Forma 3D",
      "ru": "Разовая 3D-пресс-форма",
      "ja": "初回のみ 3D金型代",
      "ko": "1회성 3D 입체 금형비",
      "id": "Cetakan 3D Sekali Pakai",
      "ar": "قالب صب 3D لمرة واحدة"
    }
  ],
  [
    "One-Time Setup Die",
    {
      "en": "One-Time Setup Die",
      "de": "Einmalige Werkzeugkosten",
      "fr": "Frais de Matrice Uniques",
      "nl": "Eenmalige Instelmatrijs",
      "es": "Troquel de Configuración Único",
      "it": "Stampo di Avvio Una Tantum",
      "pt": "Matriz de Configuração Única",
      "sv": "Engångs Startverktyg",
      "da": "Engangs Opsætningsform",
      "no": "Engangs Oppsettsform",
      "fi": "Kertaluonteinen Aloitusmuotti",
      "pl": "Jednorazowa Matryca Startowa",
      "cs": "Jednorázová Startovací Forma",
      "ru": "Разовая оснастка штампа",
      "ja": "初回のみ版代・セットアップ",
      "ko": "1회성 초기 세팅 금형비",
      "id": "Biaya Cetakan Awal Sekali Bayar",
      "ar": "رسوم قالب تأسيس لمرة واحدة"
    }
  ],
  [
    "One-Time 2D Die",
    {
      "en": "One-Time 2D Die",
      "de": "Einmalige 2D-Form",
      "fr": "Moule 2D Unique",
      "nl": "Eenmalige 2D Matrijs",
      "es": "Troquel 2D Único",
      "it": "Stampo 2D Una Tantum",
      "pt": "Matriz 2D Única",
      "sv": "Engångs 2D-Form",
      "da": "Engangs 2D-Form",
      "no": "Engangs 2D-Form",
      "fi": "Kertaluonteinen 2D-Muotti",
      "pl": "Jednorazowa Matryca 2D",
      "cs": "Jednorázová Forma 2D",
      "ru": "Разовый 2D-штамп",
      "ja": "初回のみ 2D金型代",
      "ko": "1회성 2D 금형비",
      "id": "Cetakan 2D Sekali Pakai",
      "ar": "قالب 2D لمرة واحدة"
    }
  ],
  [
    "One-Time Mold",
    {
      "en": "One-Time Mold",
      "de": "Einmalige Werkzeugform",
      "fr": "Moule Unique",
      "nl": "Eenmalige Matrijs",
      "es": "Molde Único",
      "it": "Stampo Una Tantum",
      "pt": "Molde Único",
      "sv": "Engångsform",
      "da": "Engangsform",
      "no": "Engangsform",
      "fi": "Kertaluonteinen Muotti",
      "pl": "Jednorazowa Forma",
      "cs": "Jednorázová Forma",
      "ru": "Разовая пресс-форма",
      "ja": "初回のみ金型代",
      "ko": "1회성 금형비",
      "id": "Cetakan Sekali Bayar",
      "ar": "قالب لمرة واحدة"
    }
  ],
  [
    "One-Time",
    {
      "en": "One-Time",
      "de": "Einmalig",
      "fr": "Frais Uniques",
      "nl": "Eenmalig",
      "es": "Pago Único",
      "it": "Una Tantum",
      "pt": "Pagamento Único",
      "sv": "Engångsavgift",
      "da": "Engangsgebyr",
      "no": "Engangsgebyr",
      "fi": "Kertaluonteinen",
      "pl": "Jednorazowa",
      "cs": "Jednorázová",
      "ru": "Разовая",
      "ja": "初回のみ",
      "ko": "1회성",
      "id": "Sekali Bayar",
      "ar": "لمرة واحدة"
    }
  ],
  [
    "Stamping Die",
    {
      "en": "Stamping Die",
      "de": "Prägeform",
      "fr": "Matrice d'Estampage",
      "nl": "Stansmatrijs",
      "es": "Troquel de Estampado",
      "it": "Stampo di Coniatura",
      "pt": "Matriz de Estampagem",
      "sv": "Präglingsverktyg",
      "da": "Prægeværktøj",
      "no": "Pregeverktøy",
      "fi": "Meistimuotti",
      "pl": "Matryca Tłocząca",
      "cs": "Razící Forma",
      "ru": "Штамповочная матрица",
      "ja": "プレス金型",
      "ko": "스탬핑 금형",
      "id": "Cetakan Stamping",
      "ar": "قالب ختم"
    }
  ],
  [
    "Setup Die",
    {
      "en": "Setup Die",
      "de": "Werkzeugkosten",
      "fr": "Frais de Matrice",
      "nl": "Instelmatrijs",
      "es": "Matriz de Ajuste",
      "it": "Stampo di Avvio",
      "pt": "Matriz de Ajuste",
      "sv": "Startverktyg",
      "da": "Opsætningsform",
      "no": "Oppsettsform",
      "fi": "Aloitusmuotti",
      "pl": "Matryca Startowa",
      "cs": "Přípravná Forma",
      "ru": "Оснастка",
      "ja": "初期金型",
      "ko": "세팅 금형",
      "id": "Cetakan Awal",
      "ar": "قالب تأسيس"
    }
  ],
  [
    "Mold",
    {
      "en": "Mold",
      "de": "Form",
      "fr": "Moule",
      "nl": "Matrijs",
      "es": "Molde",
      "it": "Stampo",
      "pt": "Molde",
      "sv": "Form",
      "da": "Form",
      "no": "Form",
      "fi": "Muotti",
      "pl": "Forma",
      "cs": "Forma",
      "ru": "Пресс-форма",
      "ja": "金型",
      "ko": "금형",
      "id": "Cetakan",
      "ar": "قالب"
    }
  ],
  [
    "Days",
    {
      "en": "Days",
      "de": "Tage",
      "fr": "Jours",
      "nl": "Dagen",
      "es": "Días",
      "it": "Giorni",
      "pt": "Dias",
      "sv": "Dagar",
      "da": "Dage",
      "no": "Dager",
      "fi": "Päivää",
      "pl": "Dni",
      "cs": "Dní",
      "ru": "дн.",
      "ja": "日",
      "ko": "일",
      "id": "Hari",
      "ar": "أيام"
    }
  ],
  [
    "Challenge",
    {
      "en": "Challenge",
      "de": "Challenge",
      "fr": "Challenge",
      "nl": "Challenge",
      "es": "Conmemorativa",
      "it": "Celebrativa",
      "pt": "Comemorativa",
      "sv": "Minnes-",
      "da": "Minde-",
      "no": "Minne-",
      "fi": "Haaste-",
      "pl": "Okolicznościowa",
      "cs": "Pamětní",
      "ru": "Памятный",
      "ja": "記念",
      "ko": "기념",
      "id": "Peringatan",
      "ar": "تذكارية"
    }
  ],
  [
    "Stained-Glass",
    {
      "en": "Stained-Glass",
      "de": "Buntglas-Optik",
      "fr": "Effet Vitrail",
      "nl": "Glas-in-Lood",
      "es": "Efecto Vitral",
      "it": "Effetto Vetrata",
      "pt": "Efeito Vitral",
      "sv": "Glasmålningseffekt",
      "da": "Glasmalerieffekt",
      "no": "Glassmalerieffekt",
      "fi": "Lasimaalausefekti",
      "pl": "Efekt Witrażu",
      "cs": "Vitrážový Efekt",
      "ru": "Витражная эмаль",
      "ja": "ステンドグラス風",
      "ko": "스테인드글라스",
      "id": "Kaca Patri",
      "ar": "زجاج ملون"
    }
  ],
  [
    "Hollow",
    {
      "en": "Hollow",
      "de": "Durchbrochen",
      "fr": "Ajouré",
      "nl": "Opengewerkt",
      "es": "Calado",
      "it": "Traforato",
      "pt": "Vazado",
      "sv": "Utstansad",
      "da": "Udskåret",
      "no": "Utstanset",
      "fi": "Lävistetty",
      "pl": "Ażurowy",
      "cs": "Prořezávaný",
      "ru": "Ажурный",
      "ja": "透かし彫り",
      "ko": "투각 컷아웃",
      "id": "Berongga",
      "ar": "مفرغ"
    }
  ],
  [
    "Interactive",
    {
      "en": "Interactive",
      "de": "Interaktiv",
      "fr": "Interactif",
      "nl": "Interactief",
      "es": "Interactivo",
      "it": "Interattivo",
      "pt": "Interativo",
      "sv": "Interaktiv",
      "da": "Interaktiv",
      "no": "Interaktiv",
      "fi": "Interaktiivinen",
      "pl": "Interaktywny",
      "cs": "Interaktivní",
      "ru": "Интерактивный",
      "ja": "可動ギミック付き",
      "ko": "회전·슬라이드형",
      "id": "Interaktif",
      "ar": "تفاعلي"
    }
  ],
  [
    "Luxury",
    {
      "en": "Luxury",
      "de": "Luxus",
      "fr": "Luxe",
      "nl": "Luxe",
      "es": "Lujo",
      "it": "Lusso",
      "pt": "Luxo",
      "sv": "Lyx",
      "da": "Luksus",
      "no": "Luksus",
      "fi": "Luksus",
      "pl": "Luksusowy",
      "cs": "Luxusní",
      "ru": "Премиум",
      "ja": "高級",
      "ko": "프리미엄",
      "id": "Mewah",
      "ar": "فاخر"
    }
  ],
  [
    "Reinforced",
    {
      "en": "Reinforced",
      "de": "Verstärkt",
      "fr": "Renforcé",
      "nl": "Versterkt",
      "es": "Reforzado",
      "it": "Rinforzato",
      "pt": "Reforçado",
      "sv": "Förstärkt",
      "da": "Forstærket",
      "no": "Forsterket",
      "fi": "Vahvistettu",
      "pl": "Wzmocniony",
      "cs": "Zesílený",
      "ru": "Усиленный",
      "ja": "高強度",
      "ko": "고강도 보강",
      "id": "Diperkuat",
      "ar": "مقوى"
    }
  ],
  [
    "Removable",
    {
      "en": "Removable",
      "de": "Abnehmbar",
      "fr": "Amovible",
      "nl": "Afneembaar",
      "es": "Extraíble",
      "it": "Rimovibile",
      "pt": "Removível",
      "sv": "Avtagbar",
      "da": "Aftagelig",
      "no": "Avtakbar",
      "fi": "Irrotettava",
      "pl": "Wyjmowany",
      "cs": "Odnímatelný",
      "ru": "Съёмный",
      "ja": "着脱式",
      "ko": "탈착식",
      "id": "Dapat Dilepas",
      "ar": "قابل للإزالة"
    }
  ],
  [
    "Recessed",
    {
      "en": "Recessed",
      "de": "Vertieft",
      "fr": "En Creux",
      "nl": "Verdiept",
      "es": "En Bajorrelieve",
      "it": "Ribassato",
      "pt": "Em Baixo-Relevo",
      "sv": "Försänkt",
      "da": "Forsænket",
      "no": "Nedsenket",
      "fi": "Upotettu",
      "pl": "Wgłębiony",
      "cs": "Zapuštený",
      "ru": "Углублённый",
      "ja": "凹部加工",
      "ko": "음각 오목",
      "id": "Terbenam",
      "ar": "غائر"
    }
  ],
  [
    "Heavy",
    {
      "en": "Heavy",
      "de": "Schwer",
      "fr": "Épais",
      "nl": "Zwaar",
      "es": "Pesado",
      "it": "Pesante",
      "pt": "Pesado",
      "sv": "Kraftig",
      "da": "Kraftig",
      "no": "Kraftig",
      "fi": "Raskas",
      "pl": "Masywny",
      "cs": "Těžký",
      "ru": "Массивный",
      "ja": "重厚",
      "ko": "중량감 있는",
      "id": "Tebal",
      "ar": "ثقيل"
    }
  ],
  [
    "Emblem",
    {
      "en": "Emblem",
      "de": "Emblem",
      "fr": "Emblème",
      "nl": "Embleem",
      "es": "Emblema",
      "it": "Emblema",
      "pt": "Emblema",
      "sv": "Emblem",
      "da": "Emblem",
      "no": "Emblem",
      "fi": "Tunnus",
      "pl": "Emblemat",
      "cs": "Emblém",
      "ru": "Эмблема",
      "ja": "エンブレム",
      "ko": "엠블럼",
      "id": "Emblem",
      "ar": "شعار"
    }
  ],
  [
    "Marker",
    {
      "en": "Marker",
      "de": "Marker",
      "fr": "Marqueur",
      "nl": "Marker",
      "es": "Marcador",
      "it": "Marcatore",
      "pt": "Marcador",
      "sv": "Markör",
      "da": "Markør",
      "no": "Markør",
      "fi": "Merkki",
      "pl": "Znacznik",
      "cs": "Značkovač",
      "ru": "Маркер",
      "ja": "マーカー",
      "ko": "마커",
      "id": "Penanda",
      "ar": "علامة"
    }
  ],
  [
    "Holder",
    {
      "en": "Holder",
      "de": "Halter",
      "fr": "Support",
      "nl": "Houder",
      "es": "Soporte",
      "it": "Supporto",
      "pt": "Suporte",
      "sv": "Hållare",
      "da": "Holder",
      "no": "Holder",
      "fi": "Pidike",
      "pl": "Uchwyt",
      "cs": "Držák",
      "ru": "Держатель",
      "ja": "ホルダー",
      "ko": "홀더",
      "id": "Penahan",
      "ar": "حامل"
    }
  ],
  [
    "Charm",
    {
      "en": "Charm",
      "de": "Anhänger",
      "fr": "Breloque",
      "nl": "Bedel",
      "es": "Colgante",
      "it": "Ciondolo",
      "pt": "Berloque",
      "sv": "Berlock",
      "da": "Vedhæng",
      "no": "Anheng",
      "fi": "Riipus",
      "pl": "Zawieszka",
      "cs": "Přívěsek",
      "ru": "Подвеска",
      "ja": "チャーム",
      "ko": "참 장식",
      "id": "Liontin",
      "ar": "حلية"
    }
  ],
  [
    "Shape",
    {
      "en": "Shape",
      "de": "Form",
      "fr": "Forme",
      "nl": "Vorm",
      "es": "Forma",
      "it": "Forma",
      "pt": "Formato",
      "sv": "Form",
      "da": "Form",
      "no": "Form",
      "fi": "Muoto",
      "pl": "Kształt",
      "cs": "Tvar",
      "ru": "Форма",
      "ja": "形状",
      "ko": "모양",
      "id": "Bentuk",
      "ar": "شكل"
    }
  ],
  [
    "Point",
    {
      "en": "Point",
      "de": "Zackig",
      "fr": "Branches",
      "nl": "Punten",
      "es": "Puntas",
      "it": "Punte",
      "pt": "Pontas",
      "sv": "Uddar",
      "da": "Takker",
      "no": "Takker",
      "fi": "Sakarainen",
      "pl": "Ramion",
      "cs": "Cípý",
      "ru": "Лучей",
      "ja": "角星",
      "ko": "각",
      "id": "Sudut",
      "ar": "رؤوس"
    }
  ],
  [
    "Baseball",
    {
      "en": "Baseball",
      "de": "Baseball",
      "fr": "Baseball",
      "nl": "Honkbal",
      "es": "Béisbol",
      "it": "Baseball",
      "pt": "Beisebol",
      "sv": "Baseboll",
      "da": "Baseball",
      "no": "Baseball",
      "fi": "Baseball",
      "pl": "Baseball",
      "cs": "Baseball",
      "ru": "Бейсбол",
      "ja": "野球・ベースボール",
      "ko": "야구",
      "id": "Bisbol",
      "ar": "البيسبول"
    }
  ],
  [
    "Logo",
    {
      "en": "Logo",
      "de": "Logo",
      "fr": "Logo",
      "nl": "Logo",
      "es": "Logotipo",
      "it": "Logo",
      "pt": "Logotipo",
      "sv": "Logotyp",
      "da": "Logo",
      "no": "Logo",
      "fi": "Logo",
      "pl": "Logo",
      "cs": "Logo",
      "ru": "Логотип",
      "ja": "ロゴ",
      "ko": "로고",
      "id": "Logo",
      "ar": "الشعار"
    }
  ],
  [
    "Piece",
    {
      "en": "Piece",
      "de": "Teilig",
      "fr": "Pièces",
      "nl": "Delig",
      "es": "Piezas",
      "it": "Pezzi",
      "pt": "Peças",
      "sv": "Delar",
      "da": "Dele",
      "no": "Deler",
      "fi": "Osainen",
      "pl": "Części",
      "cs": "Dílů",
      "ru": "Составной",
      "ja": "ピース",
      "ko": "피스",
      "id": "Bagian",
      "ar": "قطعة"
    }
  ],
  [
    "Pair",
    {
      "en": "Pair",
      "de": "Paar",
      "fr": "Paire",
      "nl": "Paar",
      "es": "Par",
      "it": "Paio",
      "pt": "Par",
      "sv": "Par",
      "da": "Par",
      "no": "Par",
      "fi": "Pari",
      "pl": "Para",
      "cs": "Pár",
      "ru": "Пара",
      "ja": "ペア",
      "ko": "쌍",
      "id": "Pasang",
      "ar": "زوج"
    }
  ],
  [
    "Back",
    {
      "en": "Back",
      "de": "Rückseite",
      "fr": "Attache Arrière",
      "nl": "Achterzijde",
      "es": "Parte Trasera",
      "it": "Retro",
      "pt": "Verso",
      "sv": "Baksida",
      "da": "Bagside",
      "no": "Bakside",
      "fi": "Taustapuoli",
      "pl": "Tył",
      "cs": "Zadní Strana",
      "ru": "Оборотная сторона",
      "ja": "裏面",
      "ko": "후면",
      "id": "Bagian Belakang",
      "ar": "الجهة الخلفية"
    }
  ],
  [
    "Coin",
    {
      "en": "Coin",
      "de": "Münze",
      "fr": "Pièce",
      "nl": "Munt",
      "es": "Moneda",
      "it": "Moneta",
      "pt": "Moeda",
      "sv": "Mynt",
      "da": "Mønt",
      "no": "Mynt",
      "fi": "Kolikko",
      "pl": "Moneta",
      "cs": "Mince",
      "ru": "Монета",
      "ja": "コイン",
      "ko": "코인",
      "id": "Koin",
      "ar": "عملة"
    }
  ],
  [
    "Individual Polybag",
    {
      "en": "Individual Polybag",
      "de": "Einzel-Polybeutel",
      "fr": "Sachet OPP Individuel",
      "nl": "Individueel Polybag-Zakje",
      "es": "Bolsa OPP Individual",
      "it": "Busta OPP Singola",
      "pt": "Saquinho OPP Individual",
      "sv": "Individuell OPP-Påse",
      "da": "Individuel OPP-Pose",
      "no": "Individuell OPP-Pose",
      "fi": "Yksittäinen OPP-Pussi",
      "pl": "Indywidualny Woreczek OPP",
      "cs": "Samostatný OPP Sáček",
      "ru": "Индивидуальный OPP-пакет",
      "ja": "個別OPP袋包装",
      "ko": "개별 OPP 폴리백 포장",
      "id": "Plastik OPP Satuan",
      "ar": "كيس OPP فردي"
    }
  ],
  [
    "Velvet Pouch Opt.",
    {
      "en": "Velvet Pouch Opt.",
      "de": "Samtbeutel Optional",
      "fr": "Pochette Velours en Option",
      "nl": "Fluwelen Zakje Optioneel",
      "es": "Bolsa de Terciopelo Opc.",
      "it": "Sacchetto Velluto Opz.",
      "pt": "Saquinho Veludo Opc.",
      "sv": "Sammetspåse Valfritt",
      "da": "Fløjlsposen Valgfri",
      "no": "Fløyelsposen Valgfri",
      "fi": "Samettipussi Valinnainen",
      "pl": "Woreczek Welurowy Opc.",
      "cs": "Sametový Sáček Volit.",
      "ru": "Бархатный мешочек (опция)",
      "ja": "ベルベット巾着(選択可)",
      "ko": "벨벳 파우치(선택)",
      "id": "Kantong Beludru Opsional",
      "ar": "كيس مخملي (اختياري)"
    }
  ],
  [
    "Velvet Box Opt.",
    {
      "en": "Velvet Box Opt.",
      "de": "Samtetui Optional",
      "fr": "Coffret Velours en Option",
      "nl": "Fluwelen Doosje Optioneel",
      "es": "Estuche Terciopelo Opc.",
      "it": "Cofanetto Velluto Opz.",
      "pt": "Estojo Veludo Opc.",
      "sv": "Sammetsask Valfritt",
      "da": "Fløjlsæske Valgfri",
      "no": "Fløyelsboks Valgfri",
      "fi": "Samettirasia Valinnainen",
      "pl": "Pudełko Welurowe Opc.",
      "cs": "Sametová Krabička Volit.",
      "ru": "Бархатный футляр (опция)",
      "ja": "ベルベット化粧箱(選択可)",
      "ko": "벨벳 케이스(선택)",
      "id": "Kotak Beludru Opsional",
      "ar": "علبة مخملية (اختياري)"
    }
  ],
  [
    "Velvet Pouch",
    {
      "en": "Velvet Pouch",
      "de": "Samtbeutel",
      "fr": "Pochette Velours",
      "nl": "Fluwelen Zakje",
      "es": "Bolsa de Terciopelo",
      "it": "Sacchetto in Velluto",
      "pt": "Saquinho de Veludo",
      "sv": "Sammetspåse",
      "da": "Fløjlspose",
      "no": "Fløyelspose",
      "fi": "Samettipussi",
      "pl": "Woreczek Welurowy",
      "cs": "Sametový Sáček",
      "ru": "Бархатный мешочек",
      "ja": "ベルベット巾着",
      "ko": "벨벳 파우치",
      "id": "Kantong Beludru",
      "ar": "كيس مخملي"
    }
  ],
  [
    "PVC Sleeve",
    {
      "en": "PVC Sleeve",
      "de": "PVC-Schutzhülle",
      "fr": "Pochette PVC",
      "nl": "PVC-Beschermhoes",
      "es": "Funda de PVC",
      "it": "Bustina in PVC",
      "pt": "Capa de PVC",
      "sv": "PVC-Ficka",
      "da": "PVC-Lomme",
      "no": "PVC-Lomme",
      "fi": "PVC-Tasku",
      "pl": "Etui PVC",
      "cs": "PVC Obal",
      "ru": "ПВХ-конверт",
      "ja": "PVC透明スリーブ",
      "ko": "PVC 보호 슬리브",
      "id": "Sarung PVC",
      "ar": "غلاف PVC واقٍ"
    }
  ],
  [
    "PVC Pouch",
    {
      "en": "PVC Pouch",
      "de": "PVC-Beutel",
      "fr": "Pochette PVC",
      "nl": "PVC-Zakje",
      "es": "Bolsa de PVC",
      "it": "Bustina in PVC",
      "pt": "Saquinho de PVC",
      "sv": "PVC-Ficka",
      "da": "PVC-Pose",
      "no": "PVC-Pose",
      "fi": "PVC-Pussi",
      "pl": "Saszetka PVC",
      "cs": "PVC Pouzdro",
      "ru": "ПВХ-чехол",
      "ja": "PVCポーチ",
      "ko": "PVC 파우치",
      "id": "Kantong PVC",
      "ar": "حافظة PVC"
    }
  ],
  [
    "Polybag",
    {
      "en": "Polybag",
      "de": "Polybeutel",
      "fr": "Sachet OPP",
      "nl": "Polybag-Zakje",
      "es": "Bolsa OPP",
      "it": "Busta OPP",
      "pt": "Saquinho OPP",
      "sv": "OPP-Påse",
      "da": "OPP-Pose",
      "no": "OPP-Pose",
      "fi": "OPP-Pussi",
      "pl": "Woreczek OPP",
      "cs": "OPP Sáček",
      "ru": "OPP-пакет",
      "ja": "OPP袋",
      "ko": "OPP 폴리백",
      "id": "Plastik OPP",
      "ar": "كيس OPP"
    }
  ],
  [
    "Rubber Clutch",
    {
      "en": "Rubber Clutch",
      "de": "Gummi-Pinverschluss",
      "fr": "Fermoir Caoutchouc",
      "nl": "Rubberen Vlindersluiting",
      "es": "Cierre de Goma",
      "it": "Chiusura in Gomma",
      "pt": "Tarraxa de Borracha",
      "sv": "Gummifäste",
      "da": "Gummilås",
      "no": "Gummilås",
      "fi": "Kumikiinnike",
      "pl": "Zapinka Gumowa",
      "cs": "Gumová Zapínací Krytka",
      "ru": "Резиновый фиксатор",
      "ja": "ラバークラッチ",
      "ko": "고무 클러치",
      "id": "Pengunci Karet",
      "ar": "قفل مطاطي"
    }
  ],
  [
    "Split Keyring",
    {
      "en": "Split Keyring",
      "de": "Spaltring-Schlüsselring",
      "fr": "Anneau Brisé Porte-Clés",
      "nl": "Stevige Sleutelring",
      "es": "Anilla Partida para Llaves",
      "it": "Anello Portachiavi Aperto",
      "pt": "Argola de Chaveiro Reforçada",
      "sv": "Nyckelring (Spaltring)",
      "da": "Nøglering (Splitring)",
      "no": "Nøkkelring (Splittring)",
      "fi": "Avainrengas",
      "pl": "Kółko do Kluczy",
      "cs": "Kroužek na Klíče",
      "ru": "Заводное кольцо для ключей",
      "ja": "二重カン付きキーリング",
      "ko": "이중 키링",
      "id": "Ring Gantungan Kunci",
      "ar": "حلقة مفاتيح مشقوقة"
    }
  ],
  [
    "Ball Chain",
    {
      "en": "Ball Chain",
      "de": "Kugelkette",
      "fr": "Chaînette à Boules",
      "nl": "Kogeltjesketting",
      "es": "Cadena de Bolas",
      "it": "Catenina a Sfere",
      "pt": "Corrente de Bolinha",
      "sv": "Kulkedja",
      "da": "Kuglekæde",
      "no": "Kulekjede",
      "fi": "Kuulaketju",
      "pl": "Łańcuszek Kulkowy",
      "cs": "Kuličkový Řetízek",
      "ru": "Шариковая цепочка",
      "ja": "ボールチェーン",
      "ko": "군번줄 볼체인",
      "id": "Rantai Biji Lada",
      "ar": "سلسلة خرزية"
    }
  ],
  [
    "Swivel Hook",
    {
      "en": "Swivel Hook",
      "de": "Drehkarabiner",
      "fr": "Mousqueton Pivotant",
      "nl": "Draaibare Karabijnhaak",
      "es": "Mosquetón Giratorio",
      "it": "Moschettone Girevole",
      "pt": "Mosquetão Giratório",
      "sv": "Svivelhake",
      "da": "Drejelig Karabin",
      "no": "Svingbar Krok",
      "fi": "Kääntyvä Lukko",
      "pl": "Karabińczyk Obrotowy",
      "cs": "Otočná Karabinka",
      "ru": "Поворотный карабин",
      "ja": "回転ナスカン",
      "ko": "회전 고리 카라비너",
      "id": "Pengait Putar",
      "ar": "خطاف دوار"
    }
  ],
  [
    "Lobster Clip",
    {
      "en": "Lobster Clip",
      "de": "Karabinerhaken",
      "fr": "Mousqueton Homard",
      "nl": "Karabijnsluiting",
      "es": "Mosquetón Pinza",
      "it": "Moschettone a Pinza",
      "pt": "Fecho Mosquetão",
      "sv": "Karbinhake",
      "da": "Karabinhage",
      "no": "Karabinkrok",
      "fi": "Rapulukko",
      "pl": "Zapięcie Karabińczykowe",
      "cs": "Karabinka na Klíče",
      "ru": "Карабин-лобстер",
      "ja": "カニカン・ナスカン",
      "ko": "랍스터 클립",
      "id": "Kait Lobster",
      "ar": "مشبك كركند"
    }
  ],
  [
    "Screw Lock",
    {
      "en": "Screw Lock",
      "de": "Schraubverschluss",
      "fr": "Fermoir à Vis",
      "nl": "Schroefsluiting",
      "es": "Cierre de Rosca",
      "it": "Chiusura a Vite",
      "pt": "Trava de Rosca",
      "sv": "Skruvlås",
      "da": "Skruelås",
      "no": "Skruelås",
      "fi": "Kierrerengaslukko",
      "pl": "Zapięcie Śrubowe",
      "cs": "Šroubovací Pojistka",
      "ru": "Винтовой замок",
      "ja": "スクリューロック式",
      "ko": "나사 잠금 고리",
      "id": "Kunci Sekrup",
      "ar": "قفل لولبي"
    }
  ],
  [
    "Alligator Clip",
    {
      "en": "Alligator Clip",
      "de": "Krokodilklemme",
      "fr": "Pince Crocodile",
      "nl": "Krokodillenklem",
      "es": "Pinza Cocodrilo",
      "it": "Pinza Coccodrillo",
      "pt": "Presilha Jacaré",
      "sv": "Krokodilklämma",
      "da": "Krokodillenæb",
      "no": "Krokodilleklemme",
      "fi": "Hauenleuka-klipsi",
      "pl": "Klips Krokodylek",
      "cs": "Krokodýlí Klip",
      "ru": "Зажим-крокодил",
      "ja": "ワニ口クリップ",
      "ko": "악어 클립",
      "id": "Penjepit Buaya",
      "ar": "مشبك تمساح"
    }
  ],
  [
    "Swivel Toggle",
    {
      "en": "Swivel Toggle",
      "de": "Schwenkmechanik",
      "fr": "Fermoir Basculant",
      "nl": "Kantelbare Sluiting",
      "es": "Cierre Basculante",
      "it": "Chiusura Basculante",
      "pt": "Fecho Giratório",
      "sv": "Svänglås",
      "da": "Drejbar Lås",
      "no": "Svinglås",
      "fi": "Kääntölukko",
      "pl": "Zapięcie Obrotowe",
      "cs": "Otočné Zapínání",
      "ru": "Поворотная застёжка",
      "ja": "回転式留め具",
      "ko": "회전 토글 잠금",
      "id": "Pengunci Putar",
      "ar": "مفصل دوار"
    }
  ],
  [
    "Belt Loop",
    {
      "en": "Belt Loop",
      "de": "Gürtelschlaufe",
      "fr": "Passant de Ceinture",
      "nl": "Riemlus",
      "es": "Trabilla de Cinturón",
      "it": "Passante per Cintura",
      "pt": "Passador de Cinto",
      "sv": "Bälteshälla",
      "da": "Bælteløkke",
      "no": "Belteløkke",
      "fi": "Vyölenkki",
      "pl": "Szlufka na Pasek",
      "cs": "Poutko na Opasek",
      "ru": "Петля на ремень",
      "ja": "ベルトループ",
      "ko": "벨트 루프",
      "id": "Lubang Sabuk",
      "ar": "حلقة حزام"
    }
  ],
  [
    "Leather Strap",
    {
      "en": "Leather Strap",
      "de": "Lederband",
      "fr": "Lanière en Cuir",
      "nl": "Leren Bandje",
      "es": "Correa de Cuero",
      "it": "Cinturino in Pelle",
      "pt": "Alça de Couro",
      "sv": "Läderrem",
      "da": "Læderrem",
      "no": "Lærrem",
      "fi": "Nahkahihna",
      "pl": "Pasek Skórzany",
      "cs": "Kožený Řemínek",
      "ru": "Кожаный ремешок",
      "ja": "本革ストラップ",
      "ko": "가죽 스트랩",
      "id": "Tali Kulit",
      "ar": "حزام جلدي"
    }
  ],
  [
    "Top-Grain Cowhide",
    {
      "en": "Top-Grain Cowhide",
      "de": "Vollrindleder",
      "fr": "Cuir de Vachette Pleine Fleur",
      "nl": "Volnerf Rundleer",
      "es": "Cuero Vacuno Flor",
      "it": "Pelle Bovina Pieno Fiore",
      "pt": "Couro Bovino Legítimo",
      "sv": "Narvat Nötläder",
      "da": "Ægte Okselæder",
      "no": "Ekte Okseskinn",
      "fi": "Aito Naudannahka",
      "pl": "Naturalna Skóra Bydlęca",
      "cs": "Pravá Hovězí Kůže",
      "ru": "Натуральная телячья кожа",
      "ja": "トップグレイン牛革",
      "ko": "천연 소가죽",
      "id": "Kulit Sapi Asli",
      "ar": "جلد بقر طبيعي فاخر"
    }
  ],
  [
    "Chain",
    {
      "en": "Chain",
      "de": "Kette",
      "fr": "Chaînette",
      "nl": "Ketting",
      "es": "Cadena",
      "it": "Catena",
      "pt": "Corrente",
      "sv": "Kedja",
      "da": "Kæde",
      "no": "Kjede",
      "fi": "Ketju",
      "pl": "Łańcuszek",
      "cs": "Řetízek",
      "ru": "Цепочка",
      "ja": "チェーン",
      "ko": "체인",
      "id": "Rantai",
      "ar": "سلسلة"
    }
  ],
  [
    "Spring",
    {
      "en": "Spring",
      "de": "Federstahl",
      "fr": "Ressort",
      "nl": "Veerstaal",
      "es": "Resorte",
      "it": "Molla",
      "pt": "Mola",
      "sv": "Fjäder",
      "da": "Fjeder",
      "no": "Fjær",
      "fi": "Jousi",
      "pl": "Sprężyna",
      "cs": "Pružina",
      "ru": "Пружинный",
      "ja": "スプリング式",
      "ko": "스프링",
      "id": "Pegas",
      "ar": "زنبرك"
    }
  ],
  [
    "Solid C26000",
    {
      "en": "Solid C26000",
      "de": "Massives C26000",
      "fr": "Laiton Massif C26000",
      "nl": "Massief C26000",
      "es": "Latón Macizo C26000",
      "it": "Ottone Massiccio C26000",
      "pt": "Latão Maciço C26000",
      "sv": "Massiv C26000",
      "da": "Massiv C26000",
      "no": "Massiv C26000",
      "fi": "Täysi C26000",
      "pl": "Lity C26000",
      "cs": "Masivní C26000",
      "ru": "Сплошная латунь C26000",
      "ja": "無垢 C26000",
      "ko": "솔리드 C26000",
      "id": "Kuningan Padat C26000",
      "ar": "نحاس صلب C26000"
    }
  ],
  [
    "Matte Black",
    {
      "en": "Matte Black",
      "de": "Mattschwarz",
      "fr": "Noir Mat",
      "nl": "Mat Zwart",
      "es": "Negro Mate",
      "it": "Nero Opaco",
      "pt": "Preto Fosco",
      "sv": "Mattsvart",
      "da": "Mat Sort",
      "no": "Matt Svart",
      "fi": "Mattamusta",
      "pl": "Matowa Czerń",
      "cs": "Matně Černá",
      "ru": "Матовый чёрный",
      "ja": "マットブラック",
      "ko": "매트 블랙",
      "id": "Hitam Matte",
      "ar": "أسود مطفي"
    }
  ],
  [
    "Shiny Chrome",
    {
      "en": "Shiny Chrome",
      "de": "Glanzchrom",
      "fr": "Chrome Brillant",
      "nl": "Glanzend Chroom",
      "es": "Cromo Brillante",
      "it": "Cromo Lucido",
      "pt": "Cromo Brilhante",
      "sv": "Blank Krom",
      "da": "Blank Krom",
      "no": "Blank Krom",
      "fi": "Kiiltävä Kromi",
      "pl": "Błyszczący Chrom",
      "cs": "Lesklý Chrom",
      "ru": "Глянцевый хром",
      "ja": "鏡面クローム",
      "ko": "유광 크롬",
      "id": "Krom Mengkilap",
      "ar": "كروم لامع"
    }
  ],
  [
    "Brushed Stainless",
    {
      "en": "Brushed Stainless",
      "de": "Gebürsteter Edelstahl",
      "fr": "Acier Inoxydable Brossé",
      "nl": "Geborsteld RVS",
      "es": "Acero Inoxidable Cepillado",
      "it": "Acciaio Inox Spazzolato",
      "pt": "Aço Inox Escovado",
      "sv": "Borstat Rostfritt",
      "da": "Børstet Rustfrit Stål",
      "no": "Børstet Rustfritt",
      "fi": "Harjattu Teräs",
      "pl": "Szczotkowana Stal",
      "cs": "Kartáčovaná Nerez",
      "ru": "Шлифованная сталь",
      "ja": "ヘアラインステンレス",
      "ko": "브러쉬드 스테인리스",
      "id": "Baja Tahan Karat Brushed",
      "ar": "فولاذ مقاوم للصدأ مصقول"
    }
  ],
  [
    "Gunmetal",
    {
      "en": "Gunmetal",
      "de": "Gunmetal-Grau",
      "fr": "Canon de Fusil",
      "nl": "Gunmetal Grijs",
      "es": "Gris Gunmetal",
      "it": "Canna di Fucile",
      "pt": "Grafite Gunmetal",
      "sv": "Gunmetal",
      "da": "Gunmetal",
      "no": "Gunmetal",
      "fi": "Tumma Metalli",
      "pl": "Grafitowy Gunmetal",
      "cs": "Tmavý Nikl Gunmetal",
      "ru": "Тёмный графит",
      "ja": "ガンメタル",
      "ko": "건메탈 흑니켈",
      "id": "Abu Gunmetal",
      "ar": "رمادي داكن معدني"
    }
  ],
  [
    "Chrome",
    {
      "en": "Chrome",
      "de": "Chrom",
      "fr": "Chrome",
      "nl": "Chroom",
      "es": "Cromo",
      "it": "Cromo",
      "pt": "Cromo",
      "sv": "Krom",
      "da": "Krom",
      "no": "Krom",
      "fi": "Kromi",
      "pl": "Chrom",
      "cs": "Chrom",
      "ru": "Хром",
      "ja": "クローム",
      "ko": "크롬",
      "id": "Krom",
      "ar": "كروم"
    }
  ],
  [
    "Stainless",
    {
      "en": "Stainless",
      "de": "Edelstahl",
      "fr": "Acier Inox",
      "nl": "RVS",
      "es": "Acero Inox",
      "it": "Acciaio Inox",
      "pt": "Aço Inox",
      "sv": "Rostfritt",
      "da": "Rustfrit",
      "no": "Rustfritt",
      "fi": "Ruostumaton",
      "pl": "Stal Nierdzewna",
      "cs": "Nerez",
      "ru": "Нержавеющая сталь",
      "ja": "ステンレス",
      "ko": "스테인리스",
      "id": "Baja Tahan Karat",
      "ar": "فولاذ مقاوم للصدأ"
    }
  ],
  [
    "Bronze",
    {
      "en": "Bronze",
      "de": "Bronze",
      "fr": "Bronze",
      "nl": "Brons",
      "es": "Bronce",
      "it": "Bronzo",
      "pt": "Bronze",
      "sv": "Brons",
      "da": "Bronze",
      "no": "Bronse",
      "fi": "Pronssi",
      "pl": "Brąz",
      "cs": "Bronz",
      "ru": "Бронза",
      "ja": "ブロンズ",
      "ko": "브론즈",
      "id": "Perunggu",
      "ar": "برونز"
    }
  ],
  [
    "Zinc",
    {
      "en": "Zinc",
      "de": "Zink",
      "fr": "Zamak",
      "nl": "Zink",
      "es": "Zinc",
      "it": "Zama",
      "pt": "Zinco",
      "sv": "Zink",
      "da": "Zink",
      "no": "Sink",
      "fi": "Sinkki",
      "pl": "Cynk",
      "cs": "Zinek",
      "ru": "Цинк",
      "ja": "亜鉛",
      "ko": "아연",
      "id": "Seng",
      "ar": "الزنك"
    }
  ],
  [
    "Shiny",
    {
      "en": "Shiny",
      "de": "Glänzend",
      "fr": "Brillant",
      "nl": "Glanzend",
      "es": "Brillante",
      "it": "Lucido",
      "pt": "Brilhante",
      "sv": "Blank",
      "da": "Blank",
      "no": "Blank",
      "fi": "Kiiltävä",
      "pl": "Błyszczący",
      "cs": "Lesklý",
      "ru": "Глянцевый",
      "ja": "鏡面仕上げ",
      "ko": "유광",
      "id": "Mengkilap",
      "ar": "لامع"
    }
  ],
  [
    "Clear",
    {
      "en": "Clear",
      "de": "Transparent",
      "fr": "Transparent",
      "nl": "Transparant",
      "es": "Transparente",
      "it": "Trasparente",
      "pt": "Transparente",
      "sv": "Klar",
      "da": "Klar",
      "no": "Klar",
      "fi": "Kirkas",
      "pl": "Przezroczysty",
      "cs": "Čirý",
      "ru": "Прозрачный",
      "ja": "透明クリア",
      "ko": "투명",
      "id": "Bening",
      "ar": "شفاف"
    }
  ],
  [
    "Black",
    {
      "en": "Black",
      "de": "Schwarz",
      "fr": "Noir",
      "nl": "Zwart",
      "es": "Negro",
      "it": "Nero",
      "pt": "Preto",
      "sv": "Svart",
      "da": "Sort",
      "no": "Svart",
      "fi": "Musta",
      "pl": "Czarny",
      "cs": "Černá",
      "ru": "Чёрный",
      "ja": "ブラック",
      "ko": "블랙",
      "id": "Hitam",
      "ar": "أسود"
    }
  ],
  [
    "Brushed",
    {
      "en": "Brushed",
      "de": "Gebürstet",
      "fr": "Brossé",
      "nl": "Geborsteld",
      "es": "Cepillado",
      "it": "Spazzolato",
      "pt": "Escovado",
      "sv": "Borstad",
      "da": "Børstet",
      "no": "Børstet",
      "fi": "Harjattu",
      "pl": "Szczotkowany",
      "cs": "Kartáčovaný",
      "ru": "Матовый шлифованный",
      "ja": "ヘアライン",
      "ko": "브러쉬드 무광",
      "id": "Brushed",
      "ar": "مصقول"
    }
  ],
  [
    "Resin",
    {
      "en": "Resin",
      "de": "Kunstharz",
      "fr": "Résine",
      "nl": "Hars",
      "es": "Resina",
      "it": "Resina",
      "pt": "Resina",
      "sv": "Harts",
      "da": "Harpiks",
      "no": "Harpiks",
      "fi": "Hartsi",
      "pl": "Żywica",
      "cs": "Pryskyřice",
      "ru": "Смола",
      "ja": "樹脂レジン",
      "ko": "레진 수지",
      "id": "Resin",
      "ar": "راتينج"
    }
  ],
  [
    "Sublimated Neck Ribbon",
    {
      "en": "Sublimated Neck Ribbon",
      "de": "Sublimations-Halsband",
      "fr": "Ruban Sublimé Tour de Cou",
      "nl": "Gesublimeerd Halslint",
      "es": "Cinta Sublimada de Cuello",
      "it": "Nastro Sublimato da Collo",
      "pt": "Fita Sublimada para Pescoço",
      "sv": "Sublimerat Nackband",
      "da": "Sublimeret Halsbånd",
      "no": "Sublimert Nakkebånd",
      "fi": "Sublimoitu Kaulanauha",
      "pl": "Smycz Sublimowana na Szyję",
      "cs": "Sublimovaná Stuha na Krk",
      "ru": "Сублимационная лента на шею",
      "ja": "昇華転写ネックリボン",
      "ko": "승화전사 넥 리본",
      "id": "Pita Leher Sublimasi",
      "ar": "شريط رقبة مطبوع حرارياً"
    }
  ],
  [
    "N45 NdFeB Magnets",
    {
      "en": "N45 NdFeB Magnets",
      "de": "N45 Neodym-Magnete",
      "fr": "Aimants Néodyme N45",
      "nl": "N45 Neodymium Magneten",
      "es": "Imanes de Neodimio N45",
      "it": "Magneti al Neodimio N45",
      "pt": "Ímãs de Neodímio N45",
      "sv": "N45 Neodymmagneter",
      "da": "N45 Neodymmagneter",
      "no": "N45 Neodymmagneter",
      "fi": "N45 Neodyymimagneetit",
      "pl": "Magnesy Neodymowe N45",
      "cs": "Neodymové Magnety N45",
      "ru": "Неодимовые магниты N45",
      "ja": "N45 強力ネオジム磁石",
      "ko": "N45 네오디뮴 자석",
      "id": "Magnet Neodymium N45",
      "ar": "مغناطيس نيوديميوم N45"
    }
  ],
  [
    "Presentation Box",
    {
      "en": "Presentation Box",
      "de": "Präsentationsbox",
      "fr": "Coffret de Présentation",
      "nl": "Presentatiedoos",
      "es": "Estuche de Presentación",
      "it": "Cofanetto Espositivo",
      "pt": "Estojo de Apresentação",
      "sv": "Presentationsask",
      "da": "Præsentationsæske",
      "no": "Presentasjonseske",
      "fi": "Esittelyrasia",
      "pl": "Pudełko Prezentacyjne",
      "cs": "Prezentační Krabička",
      "ru": "Подарочный футляр",
      "ja": "高級化粧箱",
      "ko": "고급 프레젠테이션 케이스",
      "id": "Kotak Presentasi",
      "ar": "علبة عرض فاخرة"
    }
  ],
  [
    "304 Stainless",
    {
      "en": "304 Stainless",
      "de": "Edelstahl 304",
      "fr": "Acier Inox 304",
      "nl": "RVS 304",
      "es": "Acero Inox 304",
      "it": "Acciaio Inox 304",
      "pt": "Aço Inox 304",
      "sv": "Rostfritt Stål 304",
      "da": "Rustfrit Stål 304",
      "no": "Rustfritt Stål 304",
      "fi": "Ruostumaton Teräs 304",
      "pl": "Stal Nierdzewna 304",
      "cs": "Nerez Ocel 304",
      "ru": "Нержавеющая сталь 304",
      "ja": "304ステンレス鋼",
      "ko": "304 스테인리스 스틸",
      "id": "Baja Tahan Karat 304",
      "ar": "فولاذ مقاوم للصدأ 304"
    }
  ],
  [
    "Rubber Clutches",
    {
      "en": "Rubber Clutches",
      "de": "Gummi-Verschlüsse",
      "fr": "Fermoirs Caoutchouc",
      "nl": "Rubberen Sluitingen",
      "es": "Cierres de Goma",
      "it": "Chiusure in Gomma",
      "pt": "Tarraxas de Borracha",
      "sv": "Gummifästen",
      "da": "Gummilåse",
      "no": "Gummilåser",
      "fi": "Kumikiinnikkeet",
      "pl": "Zapinki Gumowe",
      "cs": "Gumové Zapínání",
      "ru": "Резиновые застёжки",
      "ja": "ラバークラッチ留め具",
      "ko": "고무 클러치 뒷핀",
      "id": "Pengunci Karet",
      "ar": "أقفال مطاطية"
    }
  ],
  [
    "Single-Sided",
    {
      "en": "Single-Sided",
      "de": "Einseitig",
      "fr": "Simple Face",
      "nl": "Enkelzijdig",
      "es": "Una Cara",
      "it": "Monofacciale",
      "pt": "Face Única",
      "sv": "Enkelsidig",
      "da": "Enkeltsidet",
      "no": "Enkeltsidig",
      "fi": "Yksipuolinen",
      "pl": "Jednostronny",
      "cs": "Jednostranný",
      "ru": "Односторонний",
      "ja": "片面仕様",
      "ko": "단면 가공",
      "id": "Satu Sisi",
      "ar": "وجه واحد"
    }
  ],
  [
    "Neck Ribbon",
    {
      "en": "Neck Ribbon",
      "de": "Umhängeband",
      "fr": "Ruban Tour de Cou",
      "nl": "Halslint",
      "es": "Cinta de Cuello",
      "it": "Nastro da Collo",
      "pt": "Fita de Pescoço",
      "sv": "Nackband",
      "da": "Halsbånd",
      "no": "Nakkebånd",
      "fi": "Kaulanauha",
      "pl": "Wstążka na Szyję",
      "cs": "Stuha na Krk",
      "ru": "Шейная лента",
      "ja": "ネックリボン",
      "ko": "넥 리본",
      "id": "Pita Leher",
      "ar": "شريط الرقبة"
    }
  ],
  [
    "Multi-Layer",
    {
      "en": "Multi-Layer",
      "de": "Mehrschichtig",
      "fr": "Multi-Couches",
      "nl": "Meerlaags",
      "es": "Multicapa",
      "it": "Multistrato",
      "pt": "Multicamadas",
      "sv": "Flerskikts",
      "da": "Flerlags",
      "no": "Flerlags",
      "fi": "Monikerroksinen",
      "pl": "Wielowarstwowy",
      "cs": "Vícevrstvý",
      "ru": "Многослойный",
      "ja": "多層立体構造",
      "ko": "다층 입체 적층",
      "id": "Berlapis-Lapis",
      "ar": "متعدد الطبقات"
    }
  ],
  [
    "Sandblasted",
    {
      "en": "Sandblasted",
      "de": "Sandgestrahlt",
      "fr": "Sablé",
      "nl": "Gezandstraald",
      "es": "Arenado",
      "it": "Sabbiato",
      "pt": "Jateado",
      "sv": "Sandblästrad",
      "da": "Sandblæst",
      "no": "Sandblåst",
      "fi": "Hiekkapuhallettu",
      "pl": "Piaskowany",
      "cs": "Pískovaný",
      "ru": "Пескоструйная обработка",
      "ja": "サンドブラスト仕上げ",
      "ko": "샌드블라스트 무광",
      "id": "Tekstur Sandblast",
      "ar": "سفع رملي"
    }
  ],
  [
    "Money Clip",
    {
      "en": "Money Clip",
      "de": "Geldschein-Clip",
      "fr": "Pince à Billets",
      "nl": "Geldclip",
      "es": "Clip de Billetes",
      "it": "Fermabanconote",
      "pt": "Prendedor de Notas",
      "sv": "Sedelklämma",
      "da": "Seddelklemme",
      "no": "Seddelklype",
      "fi": "Seteliklipsi",
      "pl": "Klips do Banknotów",
      "cs": "Spona na Bankovky",
      "ru": "Зажим для купюр",
      "ja": "マネークリップ",
      "ko": "머니클립",
      "id": "Klip Uang",
      "ar": "مشبك نقود"
    }
  ],
  [
    "Velvet Box",
    {
      "en": "Velvet Box",
      "de": "Samtetui",
      "fr": "Coffret Velours",
      "nl": "Fluwelen Doosje",
      "es": "Estuche de Terciopelo",
      "it": "Cofanetto in Velluto",
      "pt": "Estojo de Veludo",
      "sv": "Sammetsask",
      "da": "Fløjlsæske",
      "no": "Fløyelsboks",
      "fi": "Samettirasia",
      "pl": "Pudełko Welurowe",
      "cs": "Sametová Krabička",
      "ru": "Бархатный футляр",
      "ja": "ベルベット化粧箱",
      "ko": "벨벳 선물 케이스",
      "id": "Kotak Beludru",
      "ar": "علبة مخملية"
    }
  ],
  [
    "Tournament",
    {
      "en": "Tournament",
      "de": "Turnier",
      "fr": "Tournoi",
      "nl": "Toernooi",
      "es": "Torneo",
      "it": "Torneo",
      "pt": "Torneio",
      "sv": "Turnering",
      "da": "Turnering",
      "no": "Turnering",
      "fi": "Turnaus",
      "pl": "Turniej",
      "cs": "Turnaj",
      "ru": "Турнирный",
      "ja": "トーナメント大会用",
      "ko": "토너먼트 대회용",
      "id": "Turnamen",
      "ar": "بطولات"
    }
  ],
  [
    "Cloisonne",
    {
      "en": "Cloisonne",
      "de": "Cloisonné",
      "fr": "Émail Cloisonné",
      "nl": "Cloisonné",
      "es": "Esmalte Cloisonné",
      "it": "Smalto Cloisonné",
      "pt": "Esmalte Cloisonné",
      "sv": "Cloisonné",
      "da": "Cloisonné",
      "no": "Cloisonné",
      "fi": "Cloisonné",
      "pl": "Emalia Cloisonné",
      "cs": "Cloisonné",
      "ru": "Клуазоне",
      "ja": "本七宝・クロワゾネ",
      "ko": "칠보 클로아조네",
      "id": "Enamel Cloisonne",
      "ar": "مينا كلوازونيه"
    }
  ],
  [
    "Jump Ring",
    {
      "en": "Jump Ring",
      "de": "Biege-Öse",
      "fr": "Anneau de Jonction",
      "nl": "Verbindingsring",
      "es": "Anilla de Unión",
      "it": "Anellino di Giunzione",
      "pt": "Argola de Ligação",
      "sv": "Motring",
      "da": "Øskenring",
      "no": "O-Ring",
      "fi": "Liitosrengas",
      "pl": "Ogniwo Łączące",
      "cs": "Spojovací Kroužek",
      "ru": "Соединительное кольцо",
      "ja": "丸カン・接続リング",
      "ko": "연결 O링",
      "id": "Ring Penyambung",
      "ar": "حلقة ربط معدنية"
    }
  ],
  [
    "Two-Tone",
    {
      "en": "Two-Tone",
      "de": "Zweifarbig",
      "fr": "Bicolore",
      "nl": "Tweekleurig",
      "es": "Bicolor",
      "it": "Bicolore",
      "pt": "Bicolor",
      "sv": "Tvåtonad",
      "da": "Tofarvet",
      "no": "Tofarget",
      "fi": "Kaksisävyinen",
      "pl": "Dwukolorowy",
      "cs": "Dvoubarevný",
      "ru": "Двухцветный",
      "ja": "ツートン仕上げ",
      "ko": "투톤 도금",
      "id": "Dua Warna",
      "ar": "ثنائي اللون"
    }
  ],
  [
    "Aluminum",
    {
      "en": "Aluminum",
      "de": "Aluminium",
      "fr": "Aluminium",
      "nl": "Aluminium",
      "es": "Aluminio",
      "it": "Alluminio",
      "pt": "Alumínio",
      "sv": "Aluminium",
      "da": "Aluminium",
      "no": "Aluminium",
      "fi": "Alumiini",
      "pl": "Aluminium",
      "cs": "Hliník",
      "ru": "Алюминий",
      "ja": "アルミニウム",
      "ko": "알루미늄",
      "id": "Aluminium",
      "ar": "ألومنيوم"
    }
  ],
  [
    "Hardened",
    {
      "en": "Hardened",
      "de": "Gehärtet",
      "fr": "Trempé",
      "nl": "Gehard",
      "es": "Endurecido",
      "it": "Temprato",
      "pt": "Endurecido",
      "sv": "Härdad",
      "da": "Hærdet",
      "no": "Herdet",
      "fi": "Karkaistu",
      "pl": "Utwardzony",
      "cs": "Kalený",
      "ru": "Закалённый",
      "ja": "焼入れ硬化",
      "ko": "열처리 경화",
      "id": "Diperkeras",
      "ar": "مقسى"
    }
  ],
  [
    "Sculpted",
    {
      "en": "Sculpted",
      "de": "Plastisch Geprägt",
      "fr": "Sculpté",
      "nl": "Gebeeldhouwd",
      "es": "Esculpido",
      "it": "Scolpito",
      "pt": "Esculpido",
      "sv": "Skulpterad",
      "da": "Skulpteret",
      "no": "Skulptert",
      "fi": "Veistetty",
      "pl": "Rzeźbiony",
      "cs": "Sochaný",
      "ru": "Скульптурный рельеф",
      "ja": "立体彫刻",
      "ko": "입체 조각",
      "id": "Pahat 3D",
      "ar": "منحوت ثلاثي الأبعاد"
    }
  ],
  [
    "Polished",
    {
      "en": "Polished",
      "de": "Poliert",
      "fr": "Poli Miroir",
      "nl": "Gepolijst",
      "es": "Pulido",
      "it": "Lucidato",
      "pt": "Polido",
      "sv": "Polerad",
      "da": "Poleret",
      "no": "Polert",
      "fi": "Kiillotettu",
      "pl": "Polerowany",
      "cs": "Leštěný",
      "ru": "Полированный",
      "ja": "鏡面研磨",
      "ko": "거울 연마",
      "id": "Poles Mengkilap",
      "ar": "مصقول لامع"
    }
  ],
  [
    "Gift Box",
    {
      "en": "Gift Box",
      "de": "Geschenkbox",
      "fr": "Coffret Cadeau",
      "nl": "Geschenkdoos",
      "es": "Caja de Regalo",
      "it": "Scatola Regalo",
      "pt": "Caixa de Presente",
      "sv": "Presentask",
      "da": "Gaveæske",
      "no": "Gaveeske",
      "fi": "Lahjarasia",
      "pl": "Pudełko Prezentowe",
      "cs": "Dárková Krabička",
      "ru": "Подарочная коробка",
      "ja": "ギフトボックス",
      "ko": "기프트 박스",
      "id": "Kotak Hadiah",
      "ar": "علبة هدايا"
    }
  ],
  [
    "Acrylic",
    {
      "en": "Acrylic",
      "de": "Acryl",
      "fr": "Acrylique",
      "nl": "Acryl",
      "es": "Acrílico",
      "it": "Acrilico",
      "pt": "Acrílico",
      "sv": "Akryl",
      "da": "Akryl",
      "no": "Akryl",
      "fi": "Akryyli",
      "pl": "Akryl",
      "cs": "Akryl",
      "ru": "Акрил",
      "ja": "アクリル",
      "ko": "아크릴",
      "id": "Akrilik",
      "ar": "أكريليك"
    }
  ],
  [
    "Pinback",
    {
      "en": "Pinback",
      "de": "Anstecknadel",
      "fr": "Épingle Arrière",
      "nl": "Speldsluiting",
      "es": "Alfiler Trasero",
      "it": "Spilla Posteriore",
      "pt": "Alfinete Traseiro",
      "sv": "Säkerhetsnål",
      "da": "Sikkerhedsnål",
      "no": "Sikkerhetsnål",
      "fi": "Hakaneula",
      "pl": "Agrafka Zapięcie",
      "cs": "Zapínací Špendlík",
      "ru": "Булавочное крепление",
      "ja": "ピンバック金具",
      "ko": "핀백 안전핀",
      "id": "Peniti Belakang",
      "ar": "دبوس خلفي"
    }
  ],
  [
    "Keyring",
    {
      "en": "Keyring",
      "de": "Schlüsselring",
      "fr": "Porte-Clés",
      "nl": "Sleutelring",
      "es": "Llavero",
      "it": "Portachiavi",
      "pt": "Chaveiro",
      "sv": "Nyckelring",
      "da": "Nøglering",
      "no": "Nøkkelring",
      "fi": "Avainrengas",
      "pl": "Brelok",
      "cs": "Přívěsek na Klíče",
      "ru": "Кольцо для ключей",
      "ja": "キーリング",
      "ko": "키링",
      "id": "Gantungan Kunci",
      "ar": "حلقة مفاتيح"
    }
  ],
  [
    "Lanyard",
    {
      "en": "Lanyard",
      "de": "Schlüsselband",
      "fr": "Tour de Cou",
      "nl": "Sleutelkoord",
      "es": "Cordón Lanyard",
      "it": "Cordino",
      "pt": "Cordão",
      "sv": "Nyckelband",
      "da": "Nøglesnor",
      "no": "Nøkkelbånd",
      "fi": "Kaulanauha",
      "pl": "Smycz",
      "cs": "Šňůrka na Krk",
      "ru": "Лента-ланъярд",
      "ja": "ネックストラップ",
      "ko": "랜야드 목걸이 끈",
      "id": "Tali Lanyard",
      "ar": "حبل تعليق"
    }
  ],
  [
    "Dangle",
    {
      "en": "Dangle",
      "de": "Hänge-Element",
      "fr": "Pendentif Mobile",
      "nl": "Hanger",
      "es": "Colgante Móvil",
      "it": "Pendente Mobile",
      "pt": "Pingente Móvel",
      "sv": "Hängande Del",
      "da": "Hængende Del",
      "no": "Hengende Del",
      "fi": "Riippuva Osa",
      "pl": "Wiszący Element",
      "cs": "Visací Prvek",
      "ru": "Подвесной элемент",
      "ja": "ぶら下がりチャーム",
      "ko": "흔들림 댕글 참",
      "id": "Gantungan Goyang",
      "ar": "تعليقة متدلية"
    }
  ],
  [
    "Hinged",
    {
      "en": "Hinged",
      "de": "Klappbar mit Scharnier",
      "fr": "À Charnière",
      "nl": "Scharnierend",
      "es": "Articulado",
      "it": "Incernierato",
      "pt": "Articulado",
      "sv": "Ledad",
      "da": "Hængslet",
      "no": "Hengslet",
      "fi": "Saranoitu",
      "pl": "Na Zawiasie",
      "cs": "Pantech",
      "ru": "Шарнирный",
      "ja": "開閉ヒンジ式",
      "ko": "경첩 개폐형",
      "id": "Berengsel",
      "ar": "بمفصلة متحركة"
    }
  ],
  [
    "Offset",
    {
      "en": "Offset",
      "de": "Offsetdruck",
      "fr": "Impression Offset",
      "nl": "Offsetdruk",
      "es": "Impresión Offset",
      "it": "Stampa Offset",
      "pt": "Impressão Offset",
      "sv": "Offsettryck",
      "da": "Offsettryk",
      "no": "Offsettrykk",
      "fi": "Offsetpainatus",
      "pl": "Druk Offsetowy",
      "cs": "Ofsetový Tisk",
      "ru": "Офсетная печать",
      "ja": "オフセット印刷",
      "ko": "옵셋 풀컬러 인쇄",
      "id": "Cetak Offset",
      "ar": "طباعة أوفست"
    }
  ],
  [
    "Shield",
    {
      "en": "Shield",
      "de": "Wappenschild",
      "fr": "Écusson Bouclier",
      "nl": "Schild",
      "es": "Escudo",
      "it": "Scudo",
      "pt": "Escudo",
      "sv": "Sköld",
      "da": "Skjold",
      "no": "Skjold",
      "fi": "Kilpi",
      "pl": "Tarcza",
      "cs": "Štít",
      "ru": "Щит",
      "ja": "シールド・盾型",
      "ko": "방패 엠블럼",
      "id": "Perisai",
      "ar": "درع"
    }
  ],
  [
    "Finish",
    {
      "en": "Finish",
      "de": "Oberfläche",
      "fr": "Finition",
      "nl": "Afwerking",
      "es": "Acabado",
      "it": "Finitura",
      "pt": "Acabamento",
      "sv": "Ytbehandling",
      "da": "Overflade",
      "no": "Overflate",
      "fi": "Viimeistely",
      "pl": "Wykończenie",
      "cs": "Povrchová Úprava",
      "ru": "Покрытие",
      "ja": "表面仕上げ",
      "ko": "표면 마감",
      "id": "Finishing",
      "ar": "التشطيب"
    }
  ],
  [
    "Buckle",
    {
      "en": "Buckle",
      "de": "Gürtelschnalle",
      "fr": "Boucle de Ceinture",
      "nl": "Gesp",
      "es": "Hebilla",
      "it": "Fibbia",
      "pt": "Fivela",
      "sv": "Spänne",
      "da": "Spænde",
      "no": "Spenne",
      "fi": "Solki",
      "pl": "Klamra",
      "cs": "Přezka",
      "ru": "Пряжка",
      "ja": "バックル",
      "ko": "벨트 버클",
      "id": "Gesper Sabuk",
      "ar": "إبزيم"
    }
  ],
  [
    "Satin",
    {
      "en": "Satin",
      "de": "Satin",
      "fr": "Satin",
      "nl": "Satijn",
      "es": "Satén",
      "it": "Raso Satinato",
      "pt": "Cetim",
      "sv": "Satin",
      "da": "Satin",
      "no": "Sateng",
      "fi": "Satiini",
      "pl": "Satyna",
      "cs": "Satén",
      "ru": "Сатин",
      "ja": "サテン",
      "ko": "새틴",
      "id": "Satin",
      "ar": "ساتان"
    }
  ],
  [
    "Badge",
    {
      "en": "Badge",
      "de": "Abzeichen",
      "fr": "Insigne",
      "nl": "Badge",
      "es": "Insignia",
      "it": "Distintivo",
      "pt": "Distintivo",
      "sv": "Märke",
      "da": "Emblem",
      "no": "Merke",
      "fi": "Tunnus",
      "pl": "Odznaka",
      "cs": "Odznak",
      "ru": "Нагрудный знак",
      "ja": "バッジ",
      "ko": "배지",
      "id": "Lencana",
      "ar": "شارة"
    }
  ],
  [
    "Crest",
    {
      "en": "Crest",
      "de": "Wappen",
      "fr": "Blason",
      "nl": "Wapenschild",
      "es": "Blasón",
      "it": "Stemma",
      "pt": "Brasão",
      "sv": "Vapen",
      "da": "Våbenskjold",
      "no": "Våpenskjold",
      "fi": "Vaakuna",
      "pl": "Herb",
      "cs": "Erb",
      "ru": "Герб",
      "ja": "紋章クレスト",
      "ko": "문장 크레스트",
      "id": "Lambang",
      "ar": "شعار نبالة"
    }
  ],
  [
    "Photo",
    {
      "en": "Photo",
      "de": "Foto",
      "fr": "Photo",
      "nl": "Foto",
      "es": "Foto",
      "it": "Foto",
      "pt": "Foto",
      "sv": "Foto",
      "da": "Foto",
      "no": "Foto",
      "fi": "Valokuva",
      "pl": "Foto",
      "cs": "Foto",
      "ru": "Фотопечать",
      "ja": "写真",
      "ko": "사진",
      "id": "Foto",
      "ar": "فوتوغرافي"
    }
  ],
  [
    "Clip",
    {
      "en": "Clip",
      "de": "Clip",
      "fr": "Pince",
      "nl": "Clip",
      "es": "Clip",
      "it": "Fermaglio",
      "pt": "Clipe",
      "sv": "Klips",
      "da": "Klips",
      "no": "Klips",
      "fi": "Klipsi",
      "pl": "Klips",
      "cs": "Klip",
      "ru": "Зажим",
      "ja": "クリップ",
      "ko": "클립",
      "id": "Klip",
      "ar": "مشبك"
    }
  ],
  [
    "Dyed",
    {
      "en": "Dyed",
      "de": "Lackiert",
      "fr": "Teinté",
      "nl": "Gekleurd",
      "es": "Teñido",
      "it": "Tinto",
      "pt": "Tingido",
      "sv": "Färgad",
      "da": "Indfarvet",
      "no": "Farget",
      "fi": "Värjätty",
      "pl": "Barwiony",
      "cs": "Barvený",
      "ru": "Окрашенный",
      "ja": "電着塗装",
      "ko": "전착 착색",
      "id": "Diwarnai",
      "ar": "مصبوغ"
    }
  ],
  [
    "One-Time Heavy 3D Mold",
    {
      "en": "One-Time Heavy 3D Mold",
      "de": "Einmalige Schwer-3D-Gussform",
      "fr": "Moule 3D lourd unique",
      "nl": "Eenmalige zware 3D-gietmal",
      "es": "Molde 3D pesado único",
      "it": "Stampo 3D pesante una tantum",
      "pt": "Molde 3D pesado único",
      "sv": "Engångs tung 3D-gjutform",
      "da": "Engangs kraftig 3D-støbeform",
      "no": "Engangs kraftig 3D-støpeform",
      "fi": "Kertaluonteinen raskas 3D-muotti",
      "pl": "Jednorazowa ciężka forma 3D",
      "cs": "Jednorázová těžká 3D forma",
      "ru": "Разовая тяжёлая 3D-форма",
      "ja": "初回専用ヘビー3D金型費",
      "ko": "초회 일회성 헤비 3D 금형비",
      "id": "Cetakan 3D Berat Satu Kali",
      "ar": "قالب ثلاثي الأبعاد ثقيل لمرة واحدة"
    }
  ],
  [
    "One-Time 2D Setup Die",
    {
      "en": "One-Time 2D Setup Die",
      "de": "Einmalige 2D-Einrichtungsmatrize",
      "fr": "Matrice de configuration 2D unique",
      "nl": "Eenmalige 2D-opzetstempel",
      "es": "Troquel de ajuste 2D único",
      "it": "Conio di setup 2D una tantum",
      "pt": "Matriz de setup 2D única",
      "sv": "Engångs 2D-inställningsverktyg",
      "da": "Engangs 2D-opsætningsværktøj",
      "no": "Engangs 2D-oppsettverktøy",
      "fi": "Kertaluonteinen 2D-asennustyökalu",
      "pl": "Jednorazowa matryca 2D setup",
      "cs": "Jednorázová 2D přípravná raznice",
      "ru": "Разовая 2D-матрица настройки",
      "ja": "初回2Dセットアップ型代",
      "ko": "초회 일회성 2D 셋업 금형비",
      "id": "Cetakan Setup 2D Satu Kali",
      "ar": "قالب إعداد ثنائي الأبعاد لمرة واحدة"
    }
  ],
  [
    "Zamak",
    {
      "en": "Zamak",
      "de": "Zamak-Legierung",
      "fr": "Alliage Zamak",
      "nl": "Zamak-legering",
      "es": "Aleación Zamak",
      "it": "Lega Zama",
      "pt": "Liga Zamak",
      "sv": "Zamak-legering",
      "da": "Zamak-legering",
      "no": "Zamak-legering",
      "fi": "Zamak-seos",
      "pl": "Stop Zamak",
      "cs": "Slitina Zamak",
      "ru": "Сплав ЦАМ (Zamak)",
      "ja": "ザマック亜鉛合金",
      "ko": "자막 아연 합금",
      "id": "Paduan Zamak",
      "ar": "سبيكة زاماك"
    }
  ],
  [
    "Deluxe Locking",
    {
      "en": "Deluxe Locking",
      "de": "Deluxe-Sicherheitsverschluss",
      "fr": "Fermoir verrouillable Deluxe",
      "nl": "Deluxe Vergrendelbare Sluiting",
      "es": "Cierre de Seguridad Deluxe",
      "it": "Chiusura di Sicurezza Deluxe",
      "pt": "Fecho de Trava Deluxe",
      "sv": "Deluxe Låsbar Knäppning",
      "da": "Deluxe Låsemekanisme",
      "no": "Deluxe Låsemekanisme",
      "fi": "Deluxe-lukituskiinnike",
      "pl": "Zapięcie Blokujące Deluxe",
      "cs": "Deluxe Pojistné Zapínání",
      "ru": "Фиксатор-замок Делюкс",
      "ja": "デラックスロック留め具",
      "ko": "디럭스 잠금 클러치",
      "id": "Pengunci Deluxe",
      "ar": "قفل أمان فاخر"
    }
  ],
  [
    "Locking Pin",
    {
      "en": "Locking Pin",
      "de": "Sicherheitsverschluss-Pin",
      "fr": "Attache verrouillable",
      "nl": "Vergrendelbare Speld",
      "es": "Pin con Cierre de Seguridad",
      "it": "Spilla con Blocco di Sicurezza",
      "pt": "Pino com Trava de Segurança",
      "sv": "Låsbar Nålfästning",
      "da": "Låsbar Nålelås",
      "no": "Låsbar Nålfeste",
      "fi": "Lukittava Neulakiinnike",
      "pl": "Szpilka z Blokadą",
      "cs": "Jehla s Pojistným Zámkem",
      "ru": "Булавка с замком",
      "ja": "ロック式ピン留め",
      "ko": "잠금형 뒷핀",
      "id": "Pin Pengunci",
      "ar": "دبوس بقفل أمان"
    }
  ],
  [
    "Safety Pin",
    {
      "en": "Safety Pin",
      "de": "Sicherheitsnadel",
      "fr": "Épingle de sûreté",
      "nl": "Veiligheidsspeld",
      "es": "Imperdible",
      "it": "Spilla da balia",
      "pt": "Alfinete de Segurança",
      "sv": "Säkerhetsnål",
      "da": "Sikkerhedsnål",
      "no": "Sikkerhetsnål",
      "fi": "Hakaneula",
      "pl": "Agrafka",
      "cs": "Zavírací Špendlík",
      "ru": "Английская булавка",
      "ja": "安全ピン",
      "ko": "안전핀",
      "id": "Peniti Pengaman",
      "ar": "دبوس أمان"
    }
  ],
  [
    "Safety Catch",
    {
      "en": "Safety Catch",
      "de": "Sicherheitsverschluss",
      "fr": "Fermoir de sécurité",
      "nl": "Veiligheidssluiting",
      "es": "Cierre de seguridad",
      "it": "Chiusura di sicurezza",
      "pt": "Trava de segurança",
      "sv": "Säkerhetslås",
      "da": "Sikkerhedslås",
      "no": "Sikkerhetslås",
      "fi": "Turvalukko",
      "pl": "Zapięcie bezpieczne",
      "cs": "Bezpečnostní pojistka",
      "ru": "Предохранительный замок",
      "ja": "セーフティキャッチ",
      "ko": "안전 잠금 걸쇠",
      "id": "Kaitan Pengaman",
      "ar": "مزلاج أمان"
    }
  ],
  [
    "Swivel Clasp",
    {
      "en": "Swivel Clasp",
      "de": "Drehkarabiner",
      "fr": "Mousqueton pivotant",
      "nl": "Draaikarabijnhaak",
      "es": "Mosquetón giratorio",
      "it": "Moschettone girevole",
      "pt": "Mosquetão giratório",
      "sv": "Svängbar karbinhake",
      "da": "Drejekarabinhage",
      "no": "Svingbar karabinkrok",
      "fi": "Kääntyvä lukko",
      "pl": "Karabińczyk obrotowy",
      "cs": "Otočná karabina",
      "ru": "Поворотный карабин",
      "ja": "回転式ナスカン",
      "ko": "회전형 개고리 버클",
      "id": "Kait Putar",
      "ar": "مشبك دوار"
    }
  ],
  [
    "Swivel Loop",
    {
      "en": "Swivel Loop",
      "de": "Drehbügel",
      "fr": "Passant pivotant",
      "nl": "Draailus",
      "es": "Presilla giratoria",
      "it": "Passante girevole",
      "pt": "Passador giratório",
      "sv": "Svängbar bältesögla",
      "da": "Drejelig bæltestrop",
      "no": "Svingbar belteløkke",
      "fi": "Kääntyvä vyölenkki",
      "pl": "Obrotowa szlufka",
      "cs": "Otočné poutko",
      "ru": "Поворотная петля",
      "ja": "回転式ベルトループ",
      "ko": "회전형 벨트 루프",
      "id": "Loop Putar",
      "ar": "حلقة حزام دوارة"
    }
  ],
  [
    "Neodymium Magnet",
    {
      "en": "Neodymium Magnet",
      "de": "Neodym-Magnet",
      "fr": "Aimant néodyme",
      "nl": "Neodymium magneet",
      "es": "Imán de neodimio",
      "it": "Magnete al neodimio",
      "pt": "Ímã de neodímio",
      "sv": "Neodymmagnet",
      "da": "Neodymmagnet",
      "no": "Neodymmagnet",
      "fi": "Neodyymimagneetti",
      "pl": "Magnes neodymowy",
      "cs": "Neodymový magnet",
      "ru": "Неодимовый магнит",
      "ja": "ネオジム強力磁石",
      "ko": "네오디뮴 강력 자석",
      "id": "Magnet Neodymium",
      "ar": "مغناطيس نيوديميوم"
    }
  ],
  [
    "Neodymium",
    {
      "en": "Neodymium",
      "de": "Neodym",
      "fr": "Néodyme",
      "nl": "Neodymium",
      "es": "Neodimio",
      "it": "Neodimio",
      "pt": "Neodímio",
      "sv": "Neodym",
      "da": "Neodym",
      "no": "Neodym",
      "fi": "Neodyymi",
      "pl": "Neodymowy",
      "cs": "Neodymový",
      "ru": "Неодимовый",
      "ja": "ネオジム",
      "ko": "네오디뮴",
      "id": "Neodymium",
      "ar": "نيوديميوم"
    }
  ],
  [
    "Backing Card",
    {
      "en": "Backing Card",
      "de": "Trägerkarte",
      "fr": "Carton de présentation",
      "nl": "Achterkaart",
      "es": "Cartón de soporte",
      "it": "Cartoncino espositivo",
      "pt": "Cartão de suporte",
      "sv": "Bakgrundskort",
      "da": "Bagsidekort",
      "no": "Bakgrunnskort",
      "fi": "Taustakortti",
      "pl": "Kartonik ekspozycyjny",
      "cs": "Podkladová karta",
      "ru": "Картонная подложка",
      "ja": "台紙カード",
      "ko": "인쇄 배경지 카드",
      "id": "Kartu Pendukung",
      "ar": "بطاقة عرض كرتونية"
    }
  ],
  [
    "Window Box",
    {
      "en": "Window Box",
      "de": "Sichtfenster-Box",
      "fr": "Boîte à fenêtre",
      "nl": "Vensterdoos",
      "es": "Caja con ventana",
      "it": "Scatola con finestra",
      "pt": "Caixa com visor",
      "sv": "Fönsterkartong",
      "da": "Vinduesæske",
      "no": "Vinduseske",
      "fi": "Ikkunakotelo",
      "pl": "Pudełko z okienkiem",
      "cs": "Krabička s okénkem",
      "ru": "Коробка с окном",
      "ja": "窓付きギフト箱",
      "ko": "투명 윈도우 박스",
      "id": "Kotak Jendela",
      "ar": "علبة بنافذة شفافة"
    }
  ],
  [
    "Hat Clip",
    {
      "en": "Hat Clip",
      "de": "Kappenclip",
      "fr": "Clip casquette",
      "nl": "Petclip",
      "es": "Clip para gorra",
      "it": "Clip da cappello",
      "pt": "Clipe para boné",
      "sv": "Kepsklämma",
      "da": "Kasketklips",
      "no": "Capsklips",
      "fi": "Lippisklipsi",
      "pl": "Klips do czapki",
      "cs": "Klip na kšiltovku",
      "ru": "Зажим на кепку",
      "ja": "ハットクリップ",
      "ko": "모자 자석 클립",
      "id": "Klip Topi",
      "ar": "مشبك قبعة"
    }
  ],
  [
    "Tie Tack",
    {
      "en": "Tie Tack",
      "de": "Krawattennadel",
      "fr": "Épingle de cravate",
      "nl": "Dasspeld",
      "es": "Alfiler de corbata",
      "it": "Fermacravatta a spillo",
      "pt": "Prendedor de gravata pino",
      "sv": "Slipsstift",
      "da": "Slipsenål",
      "no": "Slipsstift",
      "fi": "Solmioneula",
      "pl": "Szpilka do krawata",
      "cs": "Kravatový špendlík",
      "ru": "Булавка-зажим для галстука",
      "ja": "タイタック",
      "ko": "넥타이 핀 타크",
      "id": "Pin Dasi",
      "ar": "دبوس ربطة عنق"
    }
  ],
  [
    "Collar Bar",
    {
      "en": "Collar Bar",
      "de": "Kragenspange",
      "fr": "Barre de col",
      "nl": "Kraagspeld",
      "es": "Pasador de cuello",
      "it": "Ferma colletto",
      "pt": "Barra de colarinho",
      "sv": "Kragpin",
      "da": "Kraveklemme",
      "no": "Kragepinne",
      "fi": "Kaulusneula",
      "pl": "Spinka do kołnierzyka",
      "cs": "Límcová spona",
      "ru": "Зажим для воротника",
      "ja": "カラーバー",
      "ko": "칼라 바 핀",
      "id": "Penjepit Kerah",
      "ar": "مشبك ياقة القميص"
    }
  ],
  [
    "Carabiner",
    {
      "en": "Carabiner",
      "de": "Karabinerhaken",
      "fr": "Mousqueton",
      "nl": "Karabijnhaak",
      "es": "Mosquetón",
      "it": "Moschettone",
      "pt": "Mosquetão",
      "sv": "Karbinhake",
      "da": "Karabinhage",
      "no": "Karabinkrok",
      "fi": "Karabiinihaka",
      "pl": "Karabińczyk",
      "cs": "Karabina",
      "ru": "Карабин",
      "ja": "カラビナ",
      "ko": "카라비너",
      "id": "Karabiner",
      "ar": "حلقة تسلق معدنية"
    }
  ],
  [
    "Magnets",
    {
      "en": "Magnets",
      "de": "Magnete",
      "fr": "Aimants",
      "nl": "Magneten",
      "es": "Imanes",
      "it": "Magneti",
      "pt": "Ímãs",
      "sv": "Magneter",
      "da": "Magneter",
      "no": "Magneter",
      "fi": "Magneetit",
      "pl": "Magnesy",
      "cs": "Magnety",
      "ru": "Магниты",
      "ja": "マグネット",
      "ko": "자석",
      "id": "Magnet",
      "ar": "مغناطيسات"
    }
  ],
  [
    "Magnet",
    {
      "en": "Magnet",
      "de": "Magnet",
      "fr": "Aimant",
      "nl": "Magneet",
      "es": "Imán",
      "it": "Magnete",
      "pt": "Ímã",
      "sv": "Magnet",
      "da": "Magnet",
      "no": "Magnet",
      "fi": "Magneetti",
      "pl": "Magnes",
      "cs": "Magnet",
      "ru": "Магнит",
      "ja": "マグネット",
      "ko": "자석",
      "id": "Magnet",
      "ar": "مغناطيس"
    }
  ],
  [
    "Ribbon",
    {
      "en": "Ribbon",
      "de": "Halsband",
      "fr": "Ruban",
      "nl": "Lint",
      "es": "Cinta",
      "it": "Nastro",
      "pt": "Fita",
      "sv": "Medaljband",
      "da": "Medaljebånd",
      "no": "Medaljebånd",
      "fi": "Nauha",
      "pl": "Wstążka",
      "cs": "Stuha",
      "ru": "Лента",
      "ja": "リボン",
      "ko": "리본",
      "id": "Pita",
      "ar": "شريط"
    }
  ],
  [
    "Pouch",
    {
      "en": "Pouch",
      "de": "Beutel",
      "fr": "Pochette",
      "nl": "Zakje",
      "es": "Bolsa",
      "it": "Sacchetto",
      "pt": "Saquinho",
      "sv": "Påse",
      "da": "Pose",
      "no": "Pose",
      "fi": "Pussi",
      "pl": "Woreczek",
      "cs": "Sáček",
      "ru": "Мешочек",
      "ja": "ポーチ袋",
      "ko": "파우치",
      "id": "Kantong",
      "ar": "حافظة"
    }
  ],
  [
    "Clasp",
    {
      "en": "Clasp",
      "de": "Verschluss",
      "fr": "Fermoir",
      "nl": "Sluiting",
      "es": "Broche",
      "it": "Fermaglio",
      "pt": "Fecho",
      "sv": "Spänne",
      "da": "Lås",
      "no": "Lås",
      "fi": "Lukko",
      "pl": "Zapięcie",
      "cs": "Spona",
      "ru": "Застёжка",
      "ja": "留め具クラスプ",
      "ko": "걸쇠 고리",
      "id": "Pengait",
      "ar": "مشبك"
    }
  ],
  [
    "Clutches",
    {
      "en": "Clutches",
      "de": "Verschlüsse",
      "fr": "Fermoirs",
      "nl": "Sluitingen",
      "es": "Cierres",
      "it": "Fermagli",
      "pt": "Fechos",
      "sv": "Lås",
      "da": "Låse",
      "no": "Låser",
      "fi": "Kiinnikkeet",
      "pl": "Zapięcia",
      "cs": "Uzávěry",
      "ru": "Зажимы",
      "ja": "留め具クラッチ",
      "ko": "클러치 뒷핀",
      "id": "Pengunci",
      "ar": "أقفال تثبيت"
    }
  ],
  [
    "Clutch",
    {
      "en": "Clutch",
      "de": "Verschluss",
      "fr": "Fermoir",
      "nl": "Sluiting",
      "es": "Cierre",
      "it": "Fermaglio",
      "pt": "Fecho",
      "sv": "Lås",
      "da": "Lås",
      "no": "Lås",
      "fi": "Kiinnike",
      "pl": "Zapięcie",
      "cs": "Uzávěr",
      "ru": "Зажим",
      "ja": "クラッチ留め具",
      "ko": "클러치 뒷핀",
      "id": "Pengunci",
      "ar": "قفل تثبيت"
    }
  ],
  [
    "Ring",
    {
      "en": "Ring",
      "de": "Ring",
      "fr": "Anneau",
      "nl": "Ring",
      "es": "Anilla",
      "it": "Anello",
      "pt": "Argola",
      "sv": "Ring",
      "da": "Ring",
      "no": "Ring",
      "fi": "Rengas",
      "pl": "Kółko",
      "cs": "Kroužek",
      "ru": "Кольцо",
      "ja": "リング",
      "ko": "링",
      "id": "Cincin Gantungan",
      "ar": "حلقة"
    }
  ],
  [
    "Swivel Snap Hook",
    {
      "en": "Swivel Snap Hook",
      "de": "Drehbarer Karabiner",
      "fr": "Mousqueton pivotant à ressort",
      "nl": "Draaibare musketonhaak",
      "es": "Gancho giratorio con resorte",
      "it": "Moschettone girevole a molla",
      "pt": "Mosquetão giratório de mola",
      "sv": "Svängbar karbinhake",
      "da": "Drejelig snapkrog",
      "no": "Svingbar karabinkrok",
      "fi": "Kääntyvä jousihaka",
      "pl": "Karabińczyk obrotowy",
      "cs": "Otočná pružinová karabina",
      "ru": "Поворотный крючок-карабин",
      "ja": "回転スナップフック",
      "ko": "회전형 스냅 후크",
      "id": "Pengait Putar Pegas",
      "ar": "خطاف زنبركي دوار"
    }
  ],
  [
    "Dual Rubber Clutch",
    {
      "en": "Dual Rubber Clutch",
      "de": "Doppelter Gummiverschluss",
      "fr": "Double fermoir caoutchouc",
      "nl": "Dubbele rubberen sluiting",
      "es": "Doble cierre de goma",
      "it": "Doppio fermaglio in gomma",
      "pt": "Duplo fecho de borracha",
      "sv": "Dubbel gummiklämma",
      "da": "Dobbelt gummilås",
      "no": "Dobbel gummilås",
      "fi": "Kaksoiskumikiinnike",
      "pl": "Podwójne zapięcie gumowe",
      "cs": "Dvojité gumové zapínání",
      "ru": "Двойной резиновый зажим",
      "ja": "ダブルラバークラッチ",
      "ko": "듀얼 고무 클러치",
      "id": "Pengunci Karet Ganda",
      "ar": "قفل مطاطي مزدوج"
    }
  ],
  [
    "Dual Clutch",
    {
      "en": "Dual Clutch",
      "de": "Doppelverschluss",
      "fr": "Double fermoir",
      "nl": "Dubbele sluiting",
      "es": "Doble cierre",
      "it": "Doppio fermaglio",
      "pt": "Duplo fecho",
      "sv": "Dubbelt lås",
      "da": "Dobbelt lås",
      "no": "Dobbel lås",
      "fi": "Kaksoiskiinnike",
      "pl": "Podwójne zapięcie",
      "cs": "Dvojité zapínání",
      "ru": "Двойной фиксатор",
      "ja": "デュアルクラッチ",
      "ko": "듀얼 뒷핀",
      "id": "Pengunci Ganda",
      "ar": "قفل مزدوج"
    }
  ],
  [
    "Locking Clutch",
    {
      "en": "Locking Clutch",
      "de": "Sicherheitsverschluss",
      "fr": "Fermoir verrouillable",
      "nl": "Vergrendelbare sluiting",
      "es": "Cierre bloqueable",
      "it": "Fermaglio bloccante",
      "pt": "Fecho travante",
      "sv": "Låsande klämma",
      "da": "Låsende lås",
      "no": "Låsende feste",
      "fi": "Lukittava kiinnike",
      "pl": "Zapięcie blokujące",
      "cs": "Pojistné zapínání",
      "ru": "Замковый фиксатор",
      "ja": "ロック式クラッチ",
      "ko": "잠금 클러치",
      "id": "Pengunci Kunci Aman",
      "ar": "قفل تثبيت آمن"
    }
  ],
  [
    "Safety Bar Pin",
    {
      "en": "Safety Bar Pin",
      "de": "Sicherheits-Broschennadel",
      "fr": "Épingle barre de sûreté",
      "nl": "Veiligheids-balkspeld",
      "es": "Alfiler de barra con seguro",
      "it": "Spilla a barra con sicurezza",
      "pt": "Alfinete barra de segurança",
      "sv": "Säkerhetsnål med stav",
      "da": "Sikkerheds-stangnål",
      "no": "Sikkerhetsstangnål",
      "fi": "Turvapalkkineula",
      "pl": "Szpilka belkowa bezpieczna",
      "cs": "Bezpečnostní lištový špendlík",
      "ru": "Безопасная булавка-планка",
      "ja": "安全バーピン",
      "ko": "안전 바 핀",
      "id": "Peniti Batang Pengaman",
      "ar": "دبوس شريطي بأمان"
    }
  ],
  [
    "Display Stand",
    {
      "en": "Display Stand",
      "de": "Präsentationsständer",
      "fr": "Présentoir",
      "nl": "Displaystandaard",
      "es": "Soporte de exhibición",
      "it": "Espositore da tavolo",
      "pt": "Suporte de exibição",
      "sv": "Visningsställ",
      "da": "Udstillingsstand",
      "no": "Utstillingsstativ",
      "fi": "Esittelyteline",
      "pl": "Stojak ekspozycyjny",
      "cs": "Výstavní stojánek",
      "ru": "Демонстрационная подставка",
      "ja": "ディスプレイスタンド",
      "ko": "전시 스탠드",
      "id": "Penyangga Pajangan",
      "ar": "حامل عرض"
    }
  ],
  [
    "Biker Club",
    {
      "en": "Biker Club",
      "de": "Biker-Club",
      "fr": "Club de motards",
      "nl": "Motorclub",
      "es": "Club Motero",
      "it": "Club Motociclistico",
      "pt": "Clube de Motociclistas",
      "sv": "MC-klubb",
      "da": "Bikerklub",
      "no": "MC-klubb",
      "fi": "Moottoripyöräkerho",
      "pl": "Klub Motocyklowy",
      "cs": "Motorkářský Klub",
      "ru": "Байкер-клуб",
      "ja": "バイカークラブ",
      "ko": "바이커 클럽",
      "id": "Klub Motor",
      "ar": "نادي دراجات نارية"
    }
  ],
  [
    "Motorcycle Club",
    {
      "en": "Motorcycle Club",
      "de": "Motorradclub",
      "fr": "Moto-club",
      "nl": "Motorfietsclub",
      "es": "Club de Motocicletas",
      "it": "Moto Club",
      "pt": "Moto Clube",
      "sv": "Motorcykelklubb",
      "da": "Motorcykelklub",
      "no": "Motorsykkelklubb",
      "fi": "Moottoripyöräkerho",
      "pl": "Klub Motocyklowy",
      "cs": "Motocyklový Klub",
      "ru": "Мотоклуб",
      "ja": "モーターサイクルクラブ",
      "ko": "모터사이클 클럽",
      "id": "Klub Sepeda Motor",
      "ar": "نادي الدراجات النارية"
    }
  ],
  [
    "Prong Closure",
    {
      "en": "Prong Closure",
      "de": "Dornverschluss",
      "fr": "Fermeture à ardillon",
      "nl": "Doornsluiting",
      "es": "Cierre de pasador",
      "it": "Chiusura ad ardiglione",
      "pt": "Fecho de pino",
      "sv": "Pigglås",
      "da": "Dornslukning",
      "no": "Tornlås",
      "fi": "Tappisuljin",
      "pl": "Zapięcie na trzpień",
      "cs": "Trnové zapínání",
      "ru": "Штырьковая застёжка",
      "ja": "プロング留めピン",
      "ko": "프롱 핀 고정식",
      "id": "Pengunci Pin Gesper",
      "ar": "قفل بمسمار تثبيت"
    }
  ],
  [
    "Flush Polish",
    {
      "en": "Flush Polish",
      "de": "Planpolitur",
      "fr": "Polissage à ras",
      "nl": "Vlak gepolijst",
      "es": "Pulido a ras",
      "it": "Lucidatura a filo",
      "pt": "Polimento nivelado",
      "sv": "Planpolering",
      "da": "Planpolering",
      "no": "Planpolering",
      "fi": "Tasokiillotus",
      "pl": "Szlifowanie na gładko",
      "cs": "Zapuštěné leštění",
      "ru": "Шлифовка вровень",
      "ja": "フラット研ぎ出し研磨",
      "ko": "평면 수평 연마",
      "id": "Poles Rata",
      "ar": "تلميع مسطح"
    }
  ],
  [
    "Custom Logo",
    {
      "en": "Custom Logo",
      "de": "Individuelles Logo",
      "fr": "Logo personnalisé",
      "nl": "Aangepast logo",
      "es": "Logotipo personalizado",
      "it": "Logo personalizzato",
      "pt": "Logotipo personalizado",
      "sv": "Anpassad logotyp",
      "da": "Tilpasset logo",
      "no": "Tilpasset logo",
      "fi": "Oma logo",
      "pl": "Własne logo",
      "cs": "Vlastní logo",
      "ru": "Индивидуальный логотип",
      "ja": "カスタムロゴ",
      "ko": "맞춤 로고",
      "id": "Logo Kustom",
      "ar": "شعار مخصص"
    }
  ],
  [
    "Bulk Wholesale",
    {
      "en": "Bulk Wholesale",
      "de": "Großhandel",
      "fr": "Vente en gros",
      "nl": "Groothandel",
      "es": "Venta al por mayor",
      "it": "Ingrosso",
      "pt": "Atacado em massa",
      "sv": "Partihandel",
      "da": "Engroshandel",
      "no": "Engroshandel",
      "fi": "Tukkukauppa",
      "pl": "Sprzedaż hurtowa",
      "cs": "Velkoobchod",
      "ru": "Оптовые партии",
      "ja": "大量卸売",
      "ko": "대량 도매",
      "id": "Grosir Massal",
      "ar": "بيع بالجملة"
    }
  ],
  [
    "Gift Box Sets",
    {
      "en": "Gift Box Sets",
      "de": "Geschenkbox-Sets",
      "fr": "Coffrets cadeaux",
      "nl": "Geschenksets",
      "es": "Estuches de regalo",
      "it": "Set in cofanetto regalo",
      "pt": "Conjuntos em caixa presente",
      "sv": "Presentaskar",
      "da": "Gaveæske-sæt",
      "no": "Gaveeskesett",
      "fi": "Lahjapakkaukset",
      "pl": "Zestawy upominkowe",
      "cs": "Dárkové kazety",
      "ru": "Подарочные наборы",
      "ja": "ギフトボックスセット",
      "ko": "기프트 박스 세트",
      "id": "Set Kotak Hadiah",
      "ar": "أطقم علب هدايا"
    }
  ],
  [
    "Soft Touch",
    {
      "en": "Soft Touch",
      "de": "Soft-Touch-Oberfläche",
      "fr": "Toucher doux",
      "nl": "Soft-touch afwerking",
      "es": "Acabado suave al tacto",
      "it": "Finitura soft-touch",
      "pt": "Toque macio",
      "sv": "Mjuk yta",
      "da": "Blød overflade",
      "no": "Myk overflate",
      "fi": "Pehmeä pinta",
      "pl": "Miękka powierzchnia",
      "cs": "Měkký povrch",
      "ru": "Мягкое покрытие",
      "ja": "ソフトタッチ仕上げ",
      "ko": "소프트 터치 마감",
      "id": "Sentuhan Lembut",
      "ar": "ملمس ناعم"
    }
  ],
  [
    "Split",
    {
      "en": "Split",
      "de": "Geteilt",
      "fr": "Fendu",
      "nl": "Gespleten",
      "es": "Partido",
      "it": "Spaccato",
      "pt": "Fendido",
      "sv": "Delad",
      "da": "Delt",
      "no": "Delt",
      "fi": "Jaettu",
      "pl": "Dzielony",
      "cs": "Dělený",
      "ru": "Разрезной",
      "ja": "二重",
      "ko": "분할",
      "id": "Belah",
      "ar": "مفتوح"
    }
  ],
  [
    "Swivel",
    {
      "en": "Swivel",
      "de": "Drehbar",
      "fr": "Pivotant",
      "nl": "Draaibaar",
      "es": "Giratorio",
      "it": "Girevole",
      "pt": "Giratório",
      "sv": "Svängbar",
      "da": "Drejelig",
      "no": "Svingbar",
      "fi": "Kääntyvä",
      "pl": "Obrotowy",
      "cs": "Otočný",
      "ru": "Поворотный",
      "ja": "回転式",
      "ko": "회전식",
      "id": "Putar",
      "ar": "دوار"
    }
  ],
  [
    "Safety",
    {
      "en": "Safety",
      "de": "Sicherheit",
      "fr": "Sécurité",
      "nl": "Veiligheid",
      "es": "Seguridad",
      "it": "Sicurezza",
      "pt": "Segurança",
      "sv": "Säkerhet",
      "da": "Sikkerhed",
      "no": "Sikkerhet",
      "fi": "Turva",
      "pl": "Bezpieczeństwo",
      "cs": "Bezpečnost",
      "ru": "Безопасный",
      "ja": "セーフティ",
      "ko": "안전",
      "id": "Pengaman",
      "ar": "أمان"
    }
  ],
  [
    "Locking",
    {
      "en": "Locking",
      "de": "Verriegelnd",
      "fr": "Verrouillable",
      "nl": "Vergrendelend",
      "es": "Con bloqueo",
      "it": "Con blocco",
      "pt": "Com trava",
      "sv": "Låsbar",
      "da": "Låsbar",
      "no": "Låsbar",
      "fi": "Lukittava",
      "pl": "Blokujący",
      "cs": "Pojistný",
      "ru": "Замковый",
      "ja": "ロック式",
      "ko": "잠금형",
      "id": "Pengunci",
      "ar": "قابل للقفل"
    }
  ],
  [
    "Butterfly",
    {
      "en": "Butterfly",
      "de": "Schmetterlings",
      "fr": "Papillon",
      "nl": "Vlinder",
      "es": "Mariposa",
      "it": "Farfalla",
      "pt": "Borboleta",
      "sv": "Fjärils",
      "da": "Sommerfugl",
      "no": "Sommerfugl",
      "fi": "Perhos",
      "pl": "Motylkowy",
      "cs": "Motýlkový",
      "ru": "Бабочка",
      "ja": "バタフライ",
      "ko": "버터플라이",
      "id": "Kupu-kupu",
      "ar": "فراشة"
    }
  ],
  [
    "Rubber",
    {
      "en": "Rubber",
      "de": "Gummi",
      "fr": "Caoutchouc",
      "nl": "Rubber",
      "es": "Goma",
      "it": "Gomma",
      "pt": "Borracha",
      "sv": "Gummi",
      "da": "Gummi",
      "no": "Gummi",
      "fi": "Kumi",
      "pl": "Gumowy",
      "cs": "Gumový",
      "ru": "Резина",
      "ja": "ラバー",
      "ko": "고무",
      "id": "Karet",
      "ar": "مطاط"
    }
  ],
  [
    "Sublimated",
    {
      "en": "Sublimated",
      "de": "Sublimiert",
      "fr": "Sublimé",
      "nl": "Gesublimeerd",
      "es": "Sublimado",
      "it": "Sublimato",
      "pt": "Sublimado",
      "sv": "Sublimerad",
      "da": "Sublimeret",
      "no": "Sublimert",
      "fi": "Sublimoitu",
      "pl": "Sublimowany",
      "cs": "Sublimovaný",
      "ru": "Сублимационный",
      "ja": "昇華転写",
      "ko": "승화전사",
      "id": "Sublimasi",
      "ar": "تسامي حراري"
    }
  ],
  [
    "Anodized",
    {
      "en": "Anodized",
      "de": "Eloxiert",
      "fr": "Anodisé",
      "nl": "Geanodiseerd",
      "es": "Anodizado",
      "it": "Anodizzato",
      "pt": "Anodizado",
      "sv": "Anodiserad",
      "da": "Anodiseret",
      "no": "Anodisert",
      "fi": "Anodisoitu",
      "pl": "Anodowany",
      "cs": "Eloxovaný",
      "ru": "Анодированный",
      "ja": "アルマイト加工",
      "ko": "아노다이징",
      "id": "Anodized",
      "ar": "مؤكسد"
    }
  ],
  [
    "Flush",
    {
      "en": "Flush",
      "de": "Plan",
      "fr": "À ras",
      "nl": "Vlak",
      "es": "A ras",
      "it": "A filo",
      "pt": "Nivelado",
      "sv": "Plan",
      "da": "Plan",
      "no": "Plan",
      "fi": "Tasainen",
      "pl": "Na płasko",
      "cs": "Zapuštěný",
      "ru": "Вровень",
      "ja": "フラット",
      "ko": "평면",
      "id": "Rata",
      "ar": "مستوي"
    }
  ],
  [
    "Relief",
    {
      "en": "Relief",
      "de": "Relief",
      "fr": "Relief",
      "nl": "Reliëf",
      "es": "Relieve",
      "it": "Rilievo",
      "pt": "Relevo",
      "sv": "Relief",
      "da": "Relief",
      "no": "Relieff",
      "fi": "Korkokuva",
      "pl": "Relief",
      "cs": "Reliéf",
      "ru": "Рельеф",
      "ja": "レリーフ立体",
      "ko": "입체 부조",
      "id": "Relief",
      "ar": "نقش بارز"
    }
  ],
  [
    "Laser",
    {
      "en": "Laser",
      "de": "Laser",
      "fr": "Laser",
      "nl": "Laser",
      "es": "Láser",
      "it": "Laser",
      "pt": "Laser",
      "sv": "Laser",
      "da": "Laser",
      "no": "Laser",
      "fi": "Laser",
      "pl": "Laserowy",
      "cs": "Laserový",
      "ru": "Лазерный",
      "ja": "レーザー",
      "ko": "레이저",
      "id": "Laser",
      "ar": "ليزر"
    }
  ],
  [
    "Engraved",
    {
      "en": "Engraved",
      "de": "Graviert",
      "fr": "Gravé",
      "nl": "Gegraveerd",
      "es": "Grabado",
      "it": "Inciso",
      "pt": "Gravado",
      "sv": "Graverad",
      "da": "Graveret",
      "no": "Gravert",
      "fi": "Kaiverrettu",
      "pl": "Grawerowany",
      "cs": "Gravírovaný",
      "ru": "Гравированный",
      "ja": "彫刻",
      "ko": "각인",
      "id": "Ukir",
      "ar": "منقوش"
    }
  ],
  [
    "Minimalist",
    {
      "en": "Minimalist",
      "de": "Minimalistisch",
      "fr": "Minimaliste",
      "nl": "Minimalistisch",
      "es": "Minimalista",
      "it": "Minimalista",
      "pt": "Minimalista",
      "sv": "Minimalistisk",
      "da": "Minimalistisk",
      "no": "Minimalistisk",
      "fi": "Minimalistinen",
      "pl": "Minimalistyczny",
      "cs": "Minimalistický",
      "ru": "Минималистичный",
      "ja": "ミニマル",
      "ko": "미니멀",
      "id": "Minimalis",
      "ar": "بسيط وأنيق"
    }
  ],
  [
    "Sliding",
    {
      "en": "Sliding",
      "de": "Verschiebbar",
      "fr": "Coulissant",
      "nl": "Schuivend",
      "es": "Deslizante",
      "it": "Scorrevole",
      "pt": "Deslizante",
      "sv": "Skjutbar",
      "da": "Glidende",
      "no": "Glidende",
      "fi": "Liukuva",
      "pl": "Przesuwny",
      "cs": "Posuvný",
      "ru": "Сдвижной",
      "ja": "スライド可動",
      "ko": "슬라이딩 가동형",
      "id": "Geser",
      "ar": "منزلق"
    }
  ],
  [
    "Woven",
    {
      "en": "Woven",
      "de": "Gewebt",
      "fr": "Tissé",
      "nl": "Geweven",
      "es": "Tejido",
      "it": "Tessuto",
      "pt": "Tecido",
      "sv": "Vävd",
      "da": "Vævet",
      "no": "Vevd",
      "fi": "Kudottu",
      "pl": "Tkany",
      "cs": "Tkaný",
      "ru": "Тканый",
      "ja": "織物",
      "ko": "직조",
      "id": "Tenun",
      "ar": "منسوج"
    }
  ],
  [
    "Wire",
    {
      "en": "Wire",
      "de": "Draht",
      "fr": "Fil métallique",
      "nl": "Draad",
      "es": "Cable",
      "it": "Filo",
      "pt": "Cabo metálico",
      "sv": "Vajer",
      "da": "Wire",
      "no": "Vaier",
      "fi": "Vaijeri",
      "pl": "Linka",
      "cs": "Lanko",
      "ru": "Тросик",
      "ja": "ワイヤー",
      "ko": "와이어",
      "id": "Kawat",
      "ar": "سلك معدني"
    }
  ],
  [
    "Individual",
    {
      "en": "Individual",
      "de": "Einzeln",
      "fr": "Individuel",
      "nl": "Individueel",
      "es": "Individual",
      "it": "Singolo",
      "pt": "Individual",
      "sv": "Enskild",
      "da": "Enkeltvis",
      "no": "Enkeltvis",
      "fi": "Yksittäinen",
      "pl": "Pojedynczy",
      "cs": "Jednotlivě",
      "ru": "Индивидуальная",
      "ja": "個別包装",
      "ko": "개별 포장",
      "id": "Satuan",
      "ar": "فردي"
    }
  ],
  [
    "Collector",
    {
      "en": "Collector",
      "de": "Sammler",
      "fr": "Collectionneur",
      "nl": "Verzamelaar",
      "es": "Coleccionista",
      "it": "Collezionista",
      "pt": "Colecionador",
      "sv": "Samlare",
      "da": "Samler",
      "no": "Samler",
      "fi": "Keräilijä",
      "pl": "Kolekcjonerski",
      "cs": "Sběratelský",
      "ru": "Коллекционный",
      "ja": "コレクター向け",
      "ko": "수집가용",
      "id": "Kolektor",
      "ar": "لهواة الجمع"
    }
  ],
  [
    "Museum",
    {
      "en": "Museum",
      "de": "Museum",
      "fr": "Musée",
      "nl": "Museum",
      "es": "Museo",
      "it": "Museo",
      "pt": "Museu",
      "sv": "Museum",
      "da": "Museum",
      "no": "Museum",
      "fi": "Museo",
      "pl": "Muzeum",
      "cs": "Muzeum",
      "ru": "Музейный",
      "ja": "ミュージアム",
      "ko": "박물관",
      "id": "Museum",
      "ar": "متحفي"
    }
  ],
  [
    "Uniform",
    {
      "en": "Uniform",
      "de": "Uniform",
      "fr": "Uniforme",
      "nl": "Uniform",
      "es": "Uniforme",
      "it": "Uniforme",
      "pt": "Uniforme",
      "sv": "Uniform",
      "da": "Uniform",
      "no": "Uniform",
      "fi": "Virkapuku",
      "pl": "Mundurowy",
      "cs": "Uniformní",
      "ru": "Форменный",
      "ja": "制服",
      "ko": "제복용",
      "id": "Seragam",
      "ar": "الزي الرسمي"
    }
  ],
  [
    "Deluxe",
    {
      "en": "Deluxe",
      "de": "Deluxe",
      "fr": "De luxe",
      "nl": "Deluxe",
      "es": "De lujo",
      "it": "Deluxe",
      "pt": "Deluxe",
      "sv": "Deluxe",
      "da": "Deluxe",
      "no": "Deluxe",
      "fi": "Deluxe",
      "pl": "Deluxe",
      "cs": "Deluxe",
      "ru": "Люкс",
      "ja": "デラックス",
      "ko": "디럭스",
      "id": "Deluxe",
      "ar": "فاخر"
    }
  ],
  [
    "Dual",
    {
      "en": "Dual",
      "de": "Doppelt",
      "fr": "Double",
      "nl": "Dubbel",
      "es": "Doble",
      "it": "Doppio",
      "pt": "Duplo",
      "sv": "Dubbel",
      "da": "Dobbelt",
      "no": "Dobbel",
      "fi": "Kaksois",
      "pl": "Podwójny",
      "cs": "Dvojitý",
      "ru": "Двойной",
      "ja": "デュアル二重",
      "ko": "듀얼 이중",
      "id": "Ganda",
      "ar": "مزدوج"
    }
  ],
  [
    "Flat",
    {
      "en": "Flat",
      "de": "Flach",
      "fr": "Plat",
      "nl": "Plat",
      "es": "Plano",
      "it": "Piatto",
      "pt": "Plano",
      "sv": "Platt",
      "da": "Flad",
      "no": "Flat",
      "fi": "Litteä",
      "pl": "Płaski",
      "cs": "Plochý",
      "ru": "Плоский",
      "ja": "フラット平型",
      "ko": "플랫 평면",
      "id": "Datar",
      "ar": "مسطح"
    }
  ],
  [
    "Snap",
    {
      "en": "Snap",
      "de": "Druckknopf",
      "fr": "Pression",
      "nl": "Kliksluiting",
      "es": "Broche a presión",
      "it": "Moschettone a scatto",
      "pt": "Engate rápido",
      "sv": "Snäpplås",
      "da": "Kliklås",
      "no": "Trykklås",
      "fi": "Pikalukko",
      "pl": "Zatrzask",
      "cs": "Karabinka",
      "ru": "Кнопка-карабин",
      "ja": "スナップ金具",
      "ko": "스냅 고리",
      "id": "Kaitan Jepret",
      "ar": "قفل كبس"
    }
  ],
  [
    "Strap",
    {
      "en": "Strap",
      "de": "Riemen",
      "fr": "Lanière",
      "nl": "Riem",
      "es": "Correa",
      "it": "Cinturino",
      "pt": "Alça",
      "sv": "Rem",
      "da": "Rem",
      "no": "Stropp",
      "fi": "Hihna",
      "pl": "Pasek",
      "cs": "Řemínek",
      "ru": "Ремешок",
      "ja": "ストラップ",
      "ko": "스트랩",
      "id": "Tali",
      "ar": "حزام"
    }
  ],
  [
    "Loop",
    {
      "en": "Loop",
      "de": "Schlaufe",
      "fr": "Boucle",
      "nl": "Lus",
      "es": "Presilla",
      "it": "Passante",
      "pt": "Alça de passador",
      "sv": "Ögla",
      "da": "Løkke",
      "no": "Løkke",
      "fi": "Lenkki",
      "pl": "Szlufka",
      "cs": "Poutko",
      "ru": "Петля",
      "ja": "ループ",
      "ko": "고리 루프",
      "id": "Lubang Pengait",
      "ar": "عروة"
    }
  ],
  [
    "Edge",
    {
      "en": "Edge",
      "de": "Rand",
      "fr": "Tranche",
      "nl": "Rand",
      "es": "Canto",
      "it": "Bordo",
      "pt": "Borda",
      "sv": "Kant",
      "da": "Kant",
      "no": "Kant",
      "fi": "Reuna",
      "pl": "Krawędź",
      "cs": "Hrana",
      "ru": "Гурт",
      "ja": "エッジ側面",
      "ko": "엣지 테두리",
      "id": "Tepi",
      "ar": "حافة"
    }
  ],
  [
    "Capsule",
    {
      "en": "Capsule",
      "de": "Kapsel",
      "fr": "Capsule",
      "nl": "Capsule",
      "es": "Cápsula",
      "it": "Capsula",
      "pt": "Cápsula",
      "sv": "Kapsel",
      "da": "Kapsel",
      "no": "Kapsel",
      "fi": "Kapseli",
      "pl": "Kapsuła",
      "cs": "Kapsle",
      "ru": "Капсула",
      "ja": "保護カプセル",
      "ko": "보호 캡슐",
      "id": "Kapsul",
      "ar": "كبسولة حماية"
    }
  ],
  [
    "Opener",
    {
      "en": "Opener",
      "de": "Öffner",
      "fr": "Décapsuleur",
      "nl": "Opener",
      "es": "Abridor",
      "it": "Apribottiglie",
      "pt": "Abridor",
      "sv": "Öppnare",
      "da": "Oplukker",
      "no": "Åpner",
      "fi": "Avaaja",
      "pl": "Otwieracz",
      "cs": "Otvírák",
      "ru": "Открывалка",
      "ja": "オープナー",
      "ko": "오프너",
      "id": "Pembuka",
      "ar": "فتاحة"
    }
  ],
  [
    "Divot",
    {
      "en": "Divot",
      "de": "Pitchgabel",
      "fr": "Relève-pitch",
      "nl": "Pitchfork",
      "es": "Arreglapiques",
      "it": "Alzapitch",
      "pt": "Garfo de divot",
      "sv": "Greengaffel",
      "da": "Pitchfork",
      "no": "Greengaffel",
      "fi": "Greenihaarukka",
      "pl": "Widełki golfowe",
      "cs": "Vypichovátko",
      "ru": "Гольф-вилка",
      "ja": "ディボットフォーク",
      "ko": "디봇 수리기",
      "id": "Garpu Divot",
      "ar": "أداة ديفوت"
    }
  ],
  [
    "Biker",
    {
      "en": "Biker",
      "de": "Biker",
      "fr": "Motard",
      "nl": "Motorrijder",
      "es": "Motero",
      "it": "Motociclista",
      "pt": "Motociclista",
      "sv": "Motorcyklist",
      "da": "Biker",
      "no": "Motorsyklist",
      "fi": "Moottoripyöräilijä",
      "pl": "Motocyklowy",
      "cs": "Motorkářský",
      "ru": "Байкерский",
      "ja": "バイカー",
      "ko": "바이커",
      "id": "Pengendara Motor",
      "ar": "راكب دراجة نارية"
    }
  ],
  [
    "Motorcycle",
    {
      "en": "Motorcycle",
      "de": "Motorrad",
      "fr": "Moto",
      "nl": "Motorfiets",
      "es": "Motocicleta",
      "it": "Motocicletta",
      "pt": "Motocicleta",
      "sv": "Motorcykel",
      "da": "Motorcykel",
      "no": "Motorsykkel",
      "fi": "Moottoripyörä",
      "pl": "Motocykl",
      "cs": "Motocykl",
      "ru": "Мотоцикл",
      "ja": "モーターサイクル",
      "ko": "모터사이클",
      "id": "Sepeda Motor",
      "ar": "دراجة نارية"
    }
  ],
  [
    "Club",
    {
      "en": "Club",
      "de": "Club",
      "fr": "Club",
      "nl": "Club",
      "es": "Club",
      "it": "Club",
      "pt": "Clube",
      "sv": "Klubb",
      "da": "Klub",
      "no": "Klubb",
      "fi": "Kerho",
      "pl": "Klub",
      "cs": "Klub",
      "ru": "Клуб",
      "ja": "クラブ",
      "ko": "클럽",
      "id": "Klub",
      "ar": "نادي"
    }
  ],
  [
    "Prong",
    {
      "en": "Prong",
      "de": "Dorn",
      "fr": "Ardillon",
      "nl": "Pin",
      "es": "Pasador",
      "it": "Ardiglione",
      "pt": "Pino de engate",
      "sv": "Pigg",
      "da": "Dorn",
      "no": "Torn",
      "fi": "Tappi",
      "pl": "Trzpień",
      "cs": "Trn",
      "ru": "Штырь",
      "ja": "ピン爪",
      "ko": "핀 프롱",
      "id": "Pin Pengait",
      "ar": "مسمار تثبيت"
    }
  ],
  [
    "Skull",
    {
      "en": "Skull",
      "de": "Totenkopf",
      "fr": "Tête de mort",
      "nl": "Schedel",
      "es": "Calavera",
      "it": "Teschio",
      "pt": "Caveira",
      "sv": "Dödskalle",
      "da": "Kranium",
      "no": "Hodeskalle",
      "fi": "Pääkallo",
      "pl": "Czaszka",
      "cs": "Lebka",
      "ru": "Череп",
      "ja": "スカル",
      "ko": "해골",
      "id": "Tengkorak",
      "ar": "جمجمة"
    }
  ],
  [
    "Antiqued",
    {
      "en": "Antiqued",
      "de": "Antikpatiniert",
      "fr": "Patine antique",
      "nl": "Antiek gepatineerd",
      "es": "Envejecido antiguo",
      "it": "Anticato",
      "pt": "Envelhecido antigo",
      "sv": "Antikbehandlad",
      "da": "Antikpatineret",
      "no": "Antikkbehandlet",
      "fi": "Antiikkikäsitelty",
      "pl": "Postarzany antycznie",
      "cs": "Anticky patinovaný",
      "ru": "Состаренный античный",
      "ja": "アンティークいぶし仕上げ",
      "ko": "앤티크 고풍 가공",
      "id": "Efek Antik",
      "ar": "معتق أثري"
    }
  ],
  [
    "Tinplate",
    {
      "en": "Tinplate",
      "de": "Weißblech",
      "fr": "Fer-blanc",
      "nl": "Blik",
      "es": "Hojalata",
      "it": "Banda stagnata",
      "pt": "Folha-de-flandres",
      "sv": "Bleckplåt",
      "da": "Blik",
      "no": "Blikk",
      "fi": "Läkkipelti",
      "pl": "Blacha cynowana",
      "cs": "Pocínovaný plech",
      "ru": "Лужёная жесть",
      "ja": "ブリキ鉄板",
      "ko": "주석 도금 강판",
      "id": "Pelat Timah",
      "ar": "صفيح مطلي بالقصدير"
    }
  ],
  [
    "Cello",
    {
      "en": "Cello",
      "de": "Zellophan",
      "fr": "Cellophane",
      "nl": "Cellofaan",
      "es": "Celofán",
      "it": "Cellophane",
      "pt": "Celofane",
      "sv": "Cellofan",
      "da": "Cellofan",
      "no": "Cellofan",
      "fi": "Sellofaani",
      "pl": "Celofan",
      "cs": "Celofán",
      "ru": "Целлофановый",
      "ja": "透明セロハン",
      "ko": "투명 셀로판",
      "id": "Selofan",
      "ar": "سيلوفان شفاف"
    }
  ],
  [
    "Velvet",
    {
      "en": "Velvet",
      "de": "Samt",
      "fr": "Velours",
      "nl": "Fluweel",
      "es": "Terciopelo",
      "it": "Velluto",
      "pt": "Veludo",
      "sv": "Sammet",
      "da": "Fløjl",
      "no": "Fløyel",
      "fi": "Sametti",
      "pl": "Aksamit",
      "cs": "Samet",
      "ru": "Бархат",
      "ja": "ベルベット",
      "ko": "벨벳",
      "id": "Beludru",
      "ar": "مخمل"
    }
  ],
  [
    "Display",
    {
      "en": "Display",
      "de": "Präsentation",
      "fr": "Présentation",
      "nl": "Presentatie",
      "es": "Exhibición",
      "it": "Esposizione",
      "pt": "Exibição",
      "sv": "Visning",
      "da": "Udstilling",
      "no": "Utstilling",
      "fi": "Esittely",
      "pl": "Ekspozycja",
      "cs": "Prezentace",
      "ru": "Демонстрация",
      "ja": "ディスプレイ展示",
      "ko": "전시 진열",
      "id": "Pajangan",
      "ar": "عرض"
    }
  ],
  [
    "Kiln-Cured",
    {
      "en": "Kiln-Cured",
      "de": "Ofengehärtet",
      "fr": "Cuit au Four",
      "nl": "Ovenhardend",
      "es": "Curado al Horno",
      "it": "Cotto in Forno",
      "pt": "Curado em Forno",
      "sv": "Ugnshärdad",
      "da": "Ovnshærdet",
      "no": "Ovnsherdet",
      "fi": "Uunikovetettu",
      "pl": "Wypalany Piecowo",
      "cs": "Vypalovaný v Peci",
      "ru": "Запечённый в Печи",
      "ja": "高温焼成",
      "ko": "고온 열경화",
      "id": "Dipanggang Suhu Tinggi",
      "ar": "معالج بالفرن"
    }
  ],
  [
    "Stone-Polished",
    {
      "en": "Stone-Polished",
      "de": "Steingeschliffen",
      "fr": "Poli à la Pierre",
      "nl": "Steengepolijst",
      "es": "Pulido a la Piedra",
      "it": "Lucidato a Pietra",
      "pt": "Polido a Pedra",
      "sv": "Stenpolerad",
      "da": "Stenpoleret",
      "no": "Steinpolert",
      "fi": "Kivikiillotettu",
      "pl": "Polerowany Kamieniem",
      "cs": "Leštěný Kamenem",
      "ru": "Шлифованный Камнем",
      "ja": "砥石鏡面研磨",
      "ko": "스톤 평면 연마",
      "id": "Dipoles Batu",
      "ar": "مصقول بالحجر"
    }
  ],
  [
    "Spin-Cast",
    {
      "en": "Spin-Cast",
      "de": "Schleuderguss",
      "fr": "Moulage Centrifugé",
      "nl": "Slingergieten",
      "es": "Fundición Centrífuga",
      "it": "Colata Centrifuga",
      "pt": "Fundição Centrífuga",
      "sv": "Centrifugalgjuten",
      "da": "Centrifugalstøbt",
      "no": "Sentrifugalstøpt",
      "fi": "Linkovalettu",
      "pl": "Odlew Odśrodkowy",
      "cs": "Odstředivé Lití",
      "ru": "Центробежное Литьё",
      "ja": "スピンキャスト鋳造",
      "ko": "원심 주조",
      "id": "Cor Sentrifugal",
      "ar": "صب بالطرد المركزي"
    }
  ],
  [
    "Anti-Spin",
    {
      "en": "Anti-Spin",
      "de": "Verdrehsicher",
      "fr": "Anti-Rotation",
      "nl": "Anti-Draai",
      "es": "Antigiro",
      "it": "Antirotazione",
      "pt": "Antigiro",
      "sv": "Rotationsskydd",
      "da": "Rotationssikring",
      "no": "Rotasjonssikring",
      "fi": "Pyörimisenesto",
      "pl": "Antyobrotowy",
      "cs": "Proti Protočení",
      "ru": "Антипроворотный",
      "ja": "回転防止",
      "ko": "회전 방지",
      "id": "Anti-Putar",
      "ar": "مانع للدوران"
    }
  ],
  [
    "No-Hole",
    {
      "en": "No-Hole",
      "de": "Ohne Einstich",
      "fr": "Sans Perçage",
      "nl": "Zonder Prikgaatje",
      "es": "Sin Perforación",
      "it": "Senza Fori",
      "pt": "Sem Furos",
      "sv": "Utan Hål",
      "da": "Uden Hul",
      "no": "Uten Hull",
      "fi": "Reiätön",
      "pl": "Bez Dziur",
      "cs": "Bez Propichu",
      "ru": "Без Прокола",
      "ja": "穴開け不要",
      "ko": "구멍 없음",
      "id": "Tanpa Lubang",
      "ar": "بدون ثقب"
    }
  ],
  [
    "Clothing Safe",
    {
      "en": "Clothing Safe",
      "de": "Textilschonend",
      "fr": "Respectueux du Textile",
      "nl": "Kledingveilig",
      "es": "Seguro para Prendas",
      "it": "Sicuro per Tessuti",
      "pt": "Seguro para Roupas",
      "sv": "Klädvänlig",
      "da": "Skånsom mod Tøj",
      "no": "Skånsom mot Klær",
      "fi": "Tekstiiliystävällinen",
      "pl": "Bezpieczny dla Odzieży",
      "cs": "Šetrný k Oděvu",
      "ru": "Бережный к Ткани",
      "ja": "生地を傷めない",
      "ko": "의류 손상 방지",
      "id": "Aman untuk Kain",
      "ar": "آمن على الملابس"
    }
  ],
  [
    "Switchblade",
    {
      "en": "Switchblade",
      "de": "Klappmechanismus",
      "fr": "Ouverture Automatique",
      "nl": "Klapmechanisme",
      "es": "Plegable Automático",
      "it": "Apertura a Scatto",
      "pt": "Mola Retrátil",
      "sv": "Fjädermekanism",
      "da": "Fjederudløser",
      "no": "Fjærutløser",
      "fi": "Taittomekanismi",
      "pl": "Składany Sprężynowo",
      "cs": "Vystřelovací",
      "ru": "Складной Механизм",
      "ja": "折りたたみ式",
      "ko": "폴딩 버튼형",
      "id": "Mekanisme Lipat",
      "ar": "آلية طي"
    }
  ],
  [
    "Folding",
    {
      "en": "Folding",
      "de": "Klappbar",
      "fr": "Pliant",
      "nl": "Opvouwbaar",
      "es": "Plegable",
      "it": "Pieghevole",
      "pt": "Dobrável",
      "sv": "Vikbar",
      "da": "Foldbar",
      "no": "Sammenleggbar",
      "fi": "Taitettava",
      "pl": "Składany",
      "cs": "Skládací",
      "ru": "Складной",
      "ja": "折りたたみ式",
      "ko": "접이식",
      "id": "Lipat",
      "ar": "قابل للطي"
    }
  ],
  [
    "Poker Chip",
    {
      "en": "Poker Chip",
      "de": "Pokerchip",
      "fr": "Jeton de Poker",
      "nl": "Pokerchip",
      "es": "Ficha de Póker",
      "it": "Fiche da Poker",
      "pt": "Ficha de Pôquer",
      "sv": "Pokermarker",
      "da": "Pokerjeton",
      "no": "Pokersjetong",
      "fi": "Pokerimerkki",
      "pl": "Żeton Pokerowy",
      "cs": "Pokerový Žeton",
      "ru": "Покерная Фишка",
      "ja": "ポーカーチップ",
      "ko": "포커 칩",
      "id": "Koin Poker",
      "ar": "فيشة بوكر"
    }
  ],
  [
    "Repair Tools",
    {
      "en": "Repair Tools",
      "de": "Pitchgabeln",
      "fr": "Relève-Pitches",
      "nl": "Pitchforks",
      "es": "Arreglapiques",
      "it": "Alzapitch",
      "pt": "Garfos de Reparo",
      "sv": "Greengafflar",
      "da": "Pitchforks",
      "no": "Greengaffel",
      "fi": "Griinihaarukat",
      "pl": "Widełki Golfowe",
      "cs": "Vypichovátka",
      "ru": "Вилки для Грина",
      "ja": "グリーンフォーク",
      "ko": "디봇 수리 도구",
      "id": "Alat Perbaikan",
      "ar": "أدوات إصلاح العشب"
    }
  ],
  [
    "Visor",
    {
      "en": "Visor",
      "de": "Kappenschirm",
      "fr": "Visière",
      "nl": "Klep",
      "es": "Visera",
      "it": "Visiera",
      "pt": "Aba de Boné",
      "sv": "Skärm",
      "da": "Skygge",
      "no": "Brem",
      "fi": "Lippa",
      "pl": "Daszek",
      "cs": "Kšilt",
      "ru": "Козырёк",
      "ja": "キャップバイザー",
      "ko": "모자 바이저",
      "id": "Visor Topi",
      "ar": "مقدمة القبعة"
    }
  ],
  [
    "Plated",
    {
      "en": "Plated",
      "de": "Galvanisiert",
      "fr": "Plaqué",
      "nl": "Verzinkt / Verguld",
      "es": "Chapado",
      "it": "Placcato",
      "pt": "Banho Metálico",
      "sv": "Pläterad",
      "da": "Pletteret",
      "no": "Belagt",
      "fi": "Pinnoitettu",
      "pl": "Platerowany",
      "cs": "Pokovený",
      "ru": "Гальванический",
      "ja": "メッキ加工",
      "ko": "도금 마감",
      "id": "Berlapis Logam",
      "ar": "مطلي"
    }
  ],
  [
    "Flocked",
    {
      "en": "Flocked",
      "de": "Beflockt",
      "fr": "Flocage Velours",
      "nl": "Geflockt",
      "es": "Flocado",
      "it": "Floccato",
      "pt": "Flocado",
      "sv": "Flockad",
      "da": "Flocket",
      "no": "Flokket",
      "fi": "Flokattu",
      "pl": "Flokowany",
      "cs": "Flokovaný",
      "ru": "Флокированный",
      "ja": "植毛加工",
      "ko": "벨벳 플로킹",
      "id": "Berlapis Beludru",
      "ar": "مبطن بالمخمل"
    }
  ],
  [
    "Integrated",
    {
      "en": "Integrated",
      "de": "Integriert",
      "fr": "Intégré",
      "nl": "Geïntegreerd",
      "es": "Integrado",
      "it": "Integrato",
      "pt": "Integrado",
      "sv": "Integrerad",
      "da": "Integreret",
      "no": "Integrert",
      "fi": "Integroitu",
      "pl": "Zintegrowany",
      "cs": "Integrovaný",
      "ru": "Встроенный",
      "ja": "一体型",
      "ko": "일체형",
      "id": "Terintegrasi",
      "ar": "مدمج"
    }
  ],
  [
    "Optical",
    {
      "en": "Optical",
      "de": "Optisch",
      "fr": "Optique",
      "nl": "Optisch",
      "es": "Óptico",
      "it": "Ottico",
      "pt": "Óptico",
      "sv": "Optisk",
      "da": "Optisk",
      "no": "Optisk",
      "fi": "Optinen",
      "pl": "Optyczny",
      "cs": "Optický",
      "ru": "Оптический",
      "ja": "光学グレード",
      "ko": "광학",
      "id": "Optik",
      "ar": "بصري"
    }
  ],
  [
    "Rivet",
    {
      "en": "Rivet",
      "de": "Niet",
      "fr": "Rivet",
      "nl": "Klinknagel",
      "es": "Remache",
      "it": "Rivetto",
      "pt": "Rebite",
      "sv": "Nit",
      "da": "Nitte",
      "no": "Nagle",
      "fi": "Niitti",
      "pl": "Nit",
      "cs": "Nýt",
      "ru": "Заклёпка",
      "ja": "リベット軸",
      "ko": "리벳 축",
      "id": "Paku Keling",
      "ar": "برشام"
    }
  ],
  [
    "Bullet",
    {
      "en": "Bullet",
      "de": "Torpedo-Verschluss",
      "fr": "Fermoir Torpille",
      "nl": "Kogelsluiting",
      "es": "Cierre de Bala",
      "it": "Chiusura a Siluro",
      "pt": "Fecho Bala",
      "sv": "Kulspänne",
      "da": "Kuglelås",
      "no": "Kulelås",
      "fi": "Kuulalukko",
      "pl": "Zapięcie Kulowe",
      "cs": "Kuličková Pojistka",
      "ru": "Застёжка-Пуля",
      "ja": "スウィベル留め具",
      "ko": "총알형 걸쇠",
      "id": "Kait Peluru",
      "ar": "قفل أسطواني"
    }
  ],
  [
    "Toggles",
    {
      "en": "Toggles",
      "de": "Knebelverschlüsse",
      "fr": "Fermoirs à Bascule",
      "nl": "Kantelknopen",
      "es": "Cierres Basculantes",
      "it": "Chiusure a Bascula",
      "pt": "Fechos Articulados",
      "sv": "Vippfästen",
      "da": "Vippebeslag",
      "no": "Vippefester",
      "fi": "Kääntösalvat",
      "pl": "Zapięcia Przegubowe",
      "cs": "Výklopné Zapínání",
      "ru": "Застёжки-Тумблеры",
      "ja": "トグル金具",
      "ko": "토글 잠금장치",
      "id": "Pengait Putar",
      "ar": "أقفال مفصلية"
    }
  ],
  [
    "Leatherette",
    {
      "en": "Leatherette",
      "de": "Kunstleder",
      "fr": "Similicuir",
      "nl": "Kunstleer",
      "es": "Polipiel",
      "it": "Ecopelle",
      "pt": "Couro Sintético",
      "sv": "Konstläder",
      "da": "Kunstlæder",
      "no": "Kunstskinn",
      "fi": "Tekonahka",
      "pl": "Ekoskóra",
      "cs": "Koženka",
      "ru": "Экокожа",
      "ja": "合成皮革",
      "ko": "인조 가죽",
      "id": "Kulit Sintetis",
      "ar": "جلد صناعي"
    }
  ],
  [
    "Wooden",
    {
      "en": "Wooden",
      "de": "Holz",
      "fr": "Bois",
      "nl": "Houten",
      "es": "Madera",
      "it": "Legno",
      "pt": "Madeira",
      "sv": "Trä",
      "da": "Træ",
      "no": "Tre",
      "fi": "Puu",
      "pl": "Drewniany",
      "cs": "Dřevěný",
      "ru": "Деревянный",
      "ja": "木製",
      "ko": "원목",
      "id": "Kayu",
      "ar": "خشبي"
    }
  ],
  [
    "Mahogany",
    {
      "en": "Mahogany",
      "de": "Mahagoni",
      "fr": "Acajou",
      "nl": "Mahonie",
      "es": "Caoba",
      "it": "Mogano",
      "pt": "Mogno",
      "sv": "Mahogny",
      "da": "Mahogni",
      "no": "Mahogni",
      "fi": "Mahonki",
      "pl": "Mahoń",
      "cs": "Mahagon",
      "ru": "Красное Дерево",
      "ja": "マホガニー",
      "ko": "마호가니",
      "id": "Mahoni",
      "ar": "ماهوجني"
    }
  ],
  [
    "Sheriff Star",
    {
      "en": "Sheriff Star",
      "de": "Sheriff-Stern",
      "fr": "Étoile de Shérif",
      "nl": "Sheriffster",
      "es": "Estrella de Sheriff",
      "it": "Stella da Sceriffo",
      "pt": "Estrela de Xerife",
      "sv": "Sheriffstjärna",
      "da": "Sheriffstjerne",
      "no": "Sheriffstjerne",
      "fi": "Šeriffintähti",
      "pl": "Gwiazda Szeryfa",
      "cs": "Šerifská Hvězda",
      "ru": "Звезда Шерифа",
      "ja": "シェリフスター",
      "ko": "보안관 별 배지",
      "id": "Bintang Sheriff",
      "ar": "نجمة الشريف"
    }
  ],
  [
    "Euro Size",
    {
      "en": "Euro Size",
      "de": "Euro-Normmaß",
      "fr": "Format Euro",
      "nl": "Euro-Formaat",
      "es": "Medida Euro",
      "it": "Formato Euro",
      "pt": "Medida Euro",
      "sv": "Euro-Mått",
      "da": "Euro-Størrelse",
      "no": "Euro-Størrelse",
      "fi": "Euro-Koko",
      "pl": "Rozmiar Euro",
      "cs": "Rozměr Euro",
      "ru": "Стандарт Евро",
      "ja": "ユーロ規格サイズ",
      "ko": "유로 규격 사이즈",
      "id": "Ukuran Euro",
      "ar": "مقاس اليورو"
    }
  ],
  [
    "UK Pound",
    {
      "en": "UK Pound",
      "de": "Britisches Pfund",
      "fr": "Livre Sterling",
      "nl": "Britse Pond",
      "es": "Libra Esterlina",
      "it": "Sterlina Britannica",
      "pt": "Libra Esterlina",
      "sv": "Brittiskt Pund",
      "da": "Britisk Pund",
      "no": "Britisk Pund",
      "fi": "Britannian Punta",
      "pl": "Funt Brytyjski",
      "cs": "Britská Libra",
      "ru": "Британский Фунт",
      "ja": "英ポンド規格",
      "ko": "영국 파운드 규격",
      "id": "Pound Inggris",
      "ar": "الجنيه البريطاني"
    }
  ],
  [
    "Light-Up",
    {
      "en": "Light-Up",
      "de": "Leuchtend",
      "fr": "Lumineux",
      "nl": "Oplichtend",
      "es": "Luminoso",
      "it": "Luminoso",
      "pt": "Luminoso",
      "sv": "Lysande",
      "da": "Selvlysende",
      "no": "Lysende",
      "fi": "Valaiseva",
      "pl": "Podświetlany",
      "cs": "Svítící",
      "ru": "Светящийся",
      "ja": "LED発光",
      "ko": "발광형",
      "id": "Menyala",
      "ar": "مضيء"
    }
  ],
  [
    "Streetwear",
    {
      "en": "Streetwear",
      "de": "Streetwear",
      "fr": "Streetwear",
      "nl": "Streetwear",
      "es": "Moda Urbana",
      "it": "Moda Urbana",
      "pt": "Moda Urbana",
      "sv": "Streetwear",
      "da": "Streetwear",
      "no": "Streetwear",
      "fi": "Katutyyli",
      "pl": "Odzież Uliczna",
      "cs": "Městská Móda",
      "ru": "Уличная Мода",
      "ja": "ストリートファッション",
      "ko": "스트리트웨어",
      "id": "Gaya Jalanan",
      "ar": "أزياء الشارع"
    }
  ],
  [
    "Bartender",
    {
      "en": "Bartender",
      "de": "Barkeeper",
      "fr": "Barman",
      "nl": "Bartender",
      "es": "Coctelería",
      "it": "Barista",
      "pt": "Barman",
      "sv": "Bartender",
      "da": "Bartender",
      "no": "Bartender",
      "fi": "Baarimikko",
      "pl": "Barmański",
      "cs": "Barmanský",
      "ru": "Барменский",
      "ja": "バーテンダー用",
      "ko": "바텐더용",
      "id": "Bartender",
      "ar": "نادل"
    }
  ],
  [
    "Speed Rail",
    {
      "en": "Speed Rail",
      "de": "Bar-Speedschiene",
      "fr": "Rail de Bar",
      "nl": "Bar-Speedrail",
      "es": "Barra Rápida",
      "it": "Speed Rail da Bar",
      "pt": "Calha de Bar",
      "sv": "Speed Rail",
      "da": "Bar-Skinne",
      "no": "Bar-Skinne",
      "fi": "Baarikisko",
      "pl": "Szyna Barmańska",
      "cs": "Barová Lišta",
      "ru": "Барная Стойка",
      "ja": "バーテンダーフラット",
      "ko": "스피드 레일 바형",
      "id": "Rel Cepat Bar",
      "ar": "قضيب البار السريع"
    }
  ],
  [
    "Curved",
    {
      "en": "Curved",
      "de": "Gewölbt",
      "fr": "Bombé",
      "nl": "Gebogen",
      "es": "Curvo",
      "it": "Curvo",
      "pt": "Curvo",
      "sv": "Välvd",
      "da": "Buet",
      "no": "Buet",
      "fi": "Kaareva",
      "pl": "Wypukły",
      "cs": "Klenutý",
      "ru": "Изогнутый",
      "ja": "曲面プレス",
      "ko": "곡면",
      "id": "Melengkung",
      "ar": "منحني"
    }
  ],
  [
    "Mechanism",
    {
      "en": "Mechanism",
      "de": "Mechanismus",
      "fr": "Mécanisme",
      "nl": "Mechanisme",
      "es": "Mecanismo",
      "it": "Meccanismo",
      "pt": "Mecanismo",
      "sv": "Mekanism",
      "da": "Mekanisme",
      "no": "Mekanisme",
      "fi": "Mekanismi",
      "pl": "Mechanizm",
      "cs": "Mechanismus",
      "ru": "Механизм",
      "ja": "可動機構",
      "ko": "작동 구조",
      "id": "Mekanisme",
      "ar": "آلية"
    }
  ],
  [
    "Track",
    {
      "en": "Track",
      "de": "Schiene",
      "fr": "Glissière",
      "nl": "Geleiderail",
      "es": "Carril",
      "it": "Binario",
      "pt": "Trilho",
      "sv": "Spår",
      "da": "Skinne",
      "no": "Spor",
      "fi": "Kisko",
      "pl": "Prowadnica",
      "cs": "Drážka",
      "ru": "Направляющая",
      "ja": "スライド溝",
      "ko": "슬라이드 레일",
      "id": "Jalur Geser",
      "ar": "مسار"
    }
  ],
  [
    "Posts",
    {
      "en": "Posts",
      "de": "Stifte",
      "fr": "Tiges",
      "nl": "Pinnen",
      "es": "Pernos",
      "it": "Perni",
      "pt": "Pinos",
      "sv": "Stift",
      "da": "Stifter",
      "no": "Stifter",
      "fi": "Tapit",
      "pl": "Sztyfty",
      "cs": "Jehly",
      "ru": "Иглы",
      "ja": "針足",
      "ko": "핀 포스트",
      "id": "Jarum Pin",
      "ar": "أوتاد"
    }
  ],
  [
    "Tacks",
    {
      "en": "Tacks",
      "de": "Anstecknadeln",
      "fr": "Épingles",
      "nl": "Spelden",
      "es": "Alfileres",
      "it": "Spille",
      "pt": "Tachas",
      "sv": "Nålar",
      "da": "Nåle",
      "no": "Nåler",
      "fi": "Neulat",
      "pl": "Przypinki",
      "cs": "Špendlíky",
      "ru": "Булавки",
      "ja": "タイタック針",
      "ko": "타이택 핀",
      "id": "Pin Paku",
      "ar": "دبابيس"
    }
  ],
  [
    "Backs",
    {
      "en": "Backs",
      "de": "Verschlüsse",
      "fr": "Attaches",
      "nl": "Sluitingen",
      "es": "Cierres",
      "it": "Chiusure",
      "pt": "Fechos",
      "sv": "Spännen",
      "da": "Låse",
      "no": "Låser",
      "fi": "Lukot",
      "pl": "Zapięcia",
      "cs": "Zapínání",
      "ru": "Крепления",
      "ja": "留め具",
      "ko": "뒷면 잠금장치",
      "id": "Pengunci Belakang",
      "ar": "مشابك خلفية"
    }
  ],
  [
    "Steel",
    {
      "en": "Steel",
      "de": "Stahl",
      "fr": "Acier",
      "nl": "Staal",
      "es": "Acero",
      "it": "Acciaio",
      "pt": "Aço",
      "sv": "Stål",
      "da": "Stål",
      "no": "Stål",
      "fi": "Teräs",
      "pl": "Stal",
      "cs": "Ocel",
      "ru": "Сталь",
      "ja": "スチール鋼",
      "ko": "강철",
      "id": "Baja",
      "ar": "فولاذ"
    }
  ],
  [
    "Rear",
    {
      "en": "Rear",
      "de": "Rückseitig",
      "fr": "Arrière",
      "nl": "Achterzijde",
      "es": "Trasero",
      "it": "Posteriore",
      "pt": "Traseiro",
      "sv": "Bakre",
      "da": "Bagside",
      "no": "Bakside",
      "fi": "Takaosa",
      "pl": "Tylny",
      "cs": "Zadní",
      "ru": "Задний",
      "ja": "背面",
      "ko": "후면",
      "id": "Belakang",
      "ar": "خلفي"
    }
  ],
  [
    "Layer",
    {
      "en": "Layer",
      "de": "Ebene",
      "fr": "Couche",
      "nl": "Laag",
      "es": "Capa",
      "it": "Livello",
      "pt": "Camada",
      "sv": "Skikt",
      "da": "Lag",
      "no": "Lag",
      "fi": "Kerros",
      "pl": "Warstwa",
      "cs": "Vrstva",
      "ru": "Слой",
      "ja": "レイヤー層",
      "ko": "레이어 층",
      "id": "Lapisan",
      "ar": "طبقة"
    }
  ],
  [
    "Deep",
    {
      "en": "Deep",
      "de": "Tief",
      "fr": "Profond",
      "nl": "Diep",
      "es": "Profundo",
      "it": "Profondo",
      "pt": "Profundo",
      "sv": "Djup",
      "da": "Dyb",
      "no": "Dyp",
      "fi": "Syvä",
      "pl": "Głęboki",
      "cs": "Hluboký",
      "ru": "Глубокий",
      "ja": "深彫り",
      "ko": "깊은 입체",
      "id": "Dalam",
      "ar": "عميق"
    }
  ],
  [
    "Hand",
    {
      "en": "Hand",
      "de": "Hand",
      "fr": "Main",
      "nl": "Hand",
      "es": "Mano",
      "it": "Mano",
      "pt": "Mão",
      "sv": "Hand",
      "da": "Hånd",
      "no": "Hånd",
      "fi": "Käsi",
      "pl": "Ręcznie",
      "cs": "Ručně",
      "ru": "Ручной",
      "ja": "手作業",
      "ko": "수작업",
      "id": "Tangan",
      "ar": "يدوي"
    }
  ],
  [
    "Police",
    {
      "en": "Police",
      "de": "Polizei",
      "fr": "Police",
      "nl": "Politie",
      "es": "Policía",
      "it": "Polizia",
      "pt": "Polícia",
      "sv": "Polis",
      "da": "Politi",
      "no": "Politi",
      "fi": "Poliisi",
      "pl": "Policja",
      "cs": "Policie",
      "ru": "Полиция",
      "ja": "警察",
      "ko": "경찰",
      "id": "Polisi",
      "ar": "شرطة"
    }
  ],
  [
    "Unit",
    {
      "en": "Unit",
      "de": "Einheit",
      "fr": "Unité",
      "nl": "Eenheid",
      "es": "Unidad",
      "it": "Unità",
      "pt": "Unidade",
      "sv": "Enhet",
      "da": "Enhed",
      "no": "Enhet",
      "fi": "Yksikkö",
      "pl": "Jednostka",
      "cs": "Jednotka",
      "ru": "Подразделение",
      "ja": "部隊",
      "ko": "부대",
      "id": "Unit",
      "ar": "وحدة"
    }
  ],
  [
    "Bottle",
    {
      "en": "Bottle",
      "de": "Flasche",
      "fr": "Bouteille",
      "nl": "Fles",
      "es": "Botella",
      "it": "Bottiglia",
      "pt": "Garrafa",
      "sv": "Flaska",
      "da": "Flaske",
      "no": "Flaske",
      "fi": "Pullo",
      "pl": "Butelka",
      "cs": "Láhev",
      "ru": "Бутылка",
      "ja": "ボトル",
      "ko": "병",
      "id": "Botol",
      "ar": "زجاجة"
    }
  ],
  [
    "Utility",
    {
      "en": "Utility",
      "de": "Funktions-",
      "fr": "Utilitaire",
      "nl": "Functioneel",
      "es": "Utilitario",
      "it": "Multiuso",
      "pt": "Utilitário",
      "sv": "Multifunktion",
      "da": "Praktisk",
      "no": "Funksjonell",
      "fi": "Käyttö-",
      "pl": "Użytkowy",
      "cs": "Praktický",
      "ru": "Утилитарный",
      "ja": "実用",
      "ko": "실용형",
      "id": "Utilitas",
      "ar": "عملي"
    }
  ],
  [
    "Fashion",
    {
      "en": "Fashion",
      "de": "Mode",
      "fr": "Mode",
      "nl": "Mode",
      "es": "Moda",
      "it": "Moda",
      "pt": "Moda",
      "sv": "Mode",
      "da": "Mode",
      "no": "Mote",
      "fi": "Muoti",
      "pl": "Moda",
      "cs": "Móda",
      "ru": "Мода",
      "ja": "ファッション",
      "ko": "패션",
      "id": "Mode",
      "ar": "أزياء"
    }
  ]
];

const INSIGHT_DEFAULT_TITLES: Record<string, string> = {
  "3d-relief-sculpting-vs-2d-multi-level-die-casting-mold-engineering": "True 3D Relief Sculpting vs. 2D Multi-Level Die-Casting: Mold Engraving & Shading Engineering",
  "academic-graduation-medallions-and-military-drape-ribbon-medals-guide": "Solid Brass Academic Graduation Medallions & Military Drape Ribbon Medals: Stamping & Presentation",
  "anodized-aluminum-carabiner-climb-loops-vs-laser-stainless-keyrings": "Low-Cost Trade Show Keychains: Anodized Aluminum Carabiners vs. Laser-Engraved 304 Stainless Rings",
  "boutique-hotel-vintage-stamped-brass-room-key-tags-and-fobs-guide": "Boutique Hotel Vintage Stamped Brass Room Key Tags: Patina Aging, Room Numbering & Ring Hardware",
  "china-direct-custom-pins-and-medals-manufacturing-lead-times-ddp-air-shipping": "China Direct Custom Pins & Medals Sourcing: Zhongshan Foundry Lead Times, HS Codes & DDP Air Freight",
  "corporate-years-of-service-award-pins-and-anniversary-commemorative-coins": "Corporate Years-of-Service Award Pins & Milestone Anniversary Coins: Tiered Recognition Playbook",
  "cpsia-lead-free-en71-reach-nickel-free-electroplating-metal-craft-compliance": "Global Metal Craft Compliance: US CPSIA Lead Limits, CA Prop 65, EU REACH & Nickel-Free Plating",
  "craft-brewery-heavy-zinc-bottle-openers-and-3d-souvenir-fridge-magnets": "Craft Brewery Metal Bottle Openers & 3D Landmark Souvenir Fridge Magnets: Structural Strength & Magnet Force",
  "custom-3d-curved-police-security-and-fire-department-badges-guide": "Custom 3D Curved Police Shields, Sheriff Stars & Fire Department Badges: Stamping, Pins & Holsters",
  "custom-3d-western-rodeo-and-motorcycle-club-heavy-zinc-belt-buckles": "Custom 3D Western Rodeo Trophy & Motorcycle Club Belt Buckles: Heavy Zinc Casting & Loop Specs",
  "custom-3d-zinc-alloy-vs-soft-enamel-and-spinning-metal-keychains": "Custom Metal Keychains Selection Matrix: 3D Zinc Alloy vs. Soft Enamel, Spinner & Nail-Clipper Fobs",
  "custom-championship-rings-vs-trophy-medals-for-sports-tournaments": "Custom Sports Championship Rings vs. Heavy Trophy Medals: Tooling, Ring Sizing & Athlete Perception",
  "custom-embroidered-patches-vs-woven-and-3d-soft-pvc-morale-patches": "Custom Embroidered Patches vs. High-Density Woven & 3D Soft PVC Morale Patches: Coverage & Backings",
  "custom-enamel-and-3d-cufflinks-tie-bars-executive-menswear-gift-sets": "Custom Brass Cufflinks, Tie Bars & Money Clips: Toggle Hardware, Rhodium Plating & Gift Box Sets",
  "custom-golf-divot-repair-tools-and-magnetic-hat-clip-ball-markers-guide": "Custom Golf Divot Repair Tools & Magnetic Ball Markers: Charity Tournament & Pro-Shop Playbook",
  "custom-marathon-and-5k-10k-finisher-medals-race-director-sourcing-guide": "Custom Marathon & 5K/10K Finisher Medals: Sizing, Thickness, Weight & Lead Time Planning for Race Directors",
  "custom-military-and-law-enforcement-challenge-coins-sizing-edge-guide": "Military & Law Enforcement Challenge Coins: Standard Diameters (1.75\"–2\"), Thickness & 6 Edge Cuts",
  "custom-mold-tooling-fees-explained-how-to-get-zero-mold-fee-wholesale": "Custom Mold & Tooling Fees Explained: 2D ($120–$180) vs 3D ($280–$420) & 3-Year Storage",
  "custom-retail-backing-cards-velvet-boxes-and-acrylic-display-packaging": "Retail Pin Backing Cards, Velvet Gift Boxes & Acrylic Coin Capsules: Boosting Margin 35%+ at Checkout",
  "cut-out-hollow-design-and-inner-cut-mold-fees-for-medals-and-coins": "Cut-Out Hollow Design Engineering for Race Medals, Challenge Coins & Keychains: Wall Thickness Rules",
  "dual-plated-two-tone-gold-silver-challenge-coins-masking-process": "Dual-Plated Two-Tone Challenge Coins & Badges: How Selective Electroplating Masking Creates Contrast",
  "dye-sublimated-vs-woven-neck-ribbons-for-custom-sports-medals": "Custom Medal Neck Ribbons: Full-Color Dye-Sublimated Satin vs. Woven Jacquard & V-Stitch Hardware",
  "electroplating-finishes-guide-antique-brass-real-gold-black-nickel-pvd": "12 Electroplating & PVD Finishes for Custom Pins, Medals & Coins: Tarnish Resistance & Cost Matrix",
  "epoxy-dome-coating-on-soft-enamel-pins-keychains-pros-and-cons": "Epoxy Dome Coatings on Soft Enamel Pins & Keychains: Optical Depth, UV Yellowing & Cost Analysis",
  "european-trolley-coin-keyrings-1-euro-vs-12-sided-uk-pound-specs": "European Trolley Coin Keyrings: Exact 23.25mm €1 Euro vs. 12-Sided 23.43mm UK £1 Specs & Tolerances",
  "genuine-leather-metal-emblem-keychains-for-auto-dealerships-real-estate": "Genuine Leather & Metal Emblem Keychains for Automotive Dealerships, Car Clubs & Real Estate",
  "hard-enamel-vs-soft-enamel-pins-wholesale-cost-durability-guide": "Hard Enamel vs. Soft Enamel Pins: Process, Tactile Feel, Cost & Scratch Resistance Guide",
  "interactive-kinetic-pins-and-medals-spinner-slider-hinged-mechanisms": "Interactive Kinetic Pins, Medals & Keychains: Spinner Rivets, Linear Sliders & Hinged Mechanisms",
  "lapel-pin-backs-and-attachments-butterfly-clutch-rubber-magnet-locking": "Lapel Pin Backs & Hardware Attachments Guide: Butterfly Clutches, Rubber Caps, Locking Backs & Magnets",
  "magnetic-detachable-vs-lobster-clasp-and-pull-out-trolley-coin-holders": "Supermarket Trolley Coin Holders Compared: Magnetic Snap Frames, Lobster Clasps & Pull-Out Keys",
  "magnetic-vs-pin-back-metal-employee-name-plates-for-hotels-airlines": "Magnetic vs. Pin-Back Metal Employee Name Plates for Hospitality, Airlines & Corporate Uniforms",
  "military-stainless-steel-dog-tags-vs-3d-zinc-alloy-pendant-tags": "Embossed 304 Stainless Steel Military Dog Tags vs. 3D Zinc Alloy Pendant Tags: Retail & Club Uses",
  "photo-etched-brass-vs-offset-printed-silk-screen-lapel-pins": "Photo-Etched Brass vs. Offset CMYK & Silk-Screen Printed Pins: Resolving Fine Lines & Gradients",
  "photo-etched-hollow-brass-bookmarks-for-museums-universities-publishers": "Photo-Etched Hollow Brass Bookmarks for Museums, Publishers & Universities: Filigree & Packaging",
  "sequential-laser-numbering-and-acrylic-capsule-packaging-for-coins": "Sequential Laser Edge Numbering (001/500) & Collector Capsule Packaging for Limited-Edition Coins",
  "specialty-enamel-effects-glitter-glow-in-the-dark-stained-glass-translucent": "Specialty Enamel Pigments: Glitter, Glow-in-the-Dark & Translucent Stained-Glass Pin Engineering",
  "spinner-bottle-opener-and-magnetic-interlocking-race-medal-trends": "2026–2027 Race Medal Trends: 360° Spinners, Bottle Openers & Magnetic Interlocking Series Medals",
  "virtual-race-finisher-medals-lightweight-mailer-packaging-and-fulfillment": "Virtual Race Finisher Medals: Weight Optimization, Flat Mailer Envelopes & 3PL Fulfillment Prep",
  "youth-sports-tournament-medals-and-baseball-trading-pins-bulk-guide": "Youth Sports Tournament Medals & Oversized Baseball Trading Pins: High-Volume League Sourcing",
  "zinc-alloy-die-casting-vs-die-struck-brass-iron-medals-pins-cost": "Zinc Alloy Die-Casting vs. Die-Struck Brass & Iron: 3D Relief Depth, Tooling Fees & Unit Economics",
  "custom-metal-fridge-magnets-3d-zinc-vs-hard-soft-enamel-epoxy-guide": "Custom Metal Fridge Magnets: 3D Zinc Die-Cast vs. Cloisonne Hard Enamel, Soft Enamel & CMYK Epoxy",
  "museum-tourism-souvenir-metal-fridge-magnets-kinetic-stained-glass-multi-layer": "Museum & Tourism Collectible Metal Fridge Magnets: Spinners, Sliding Tracks, Stained Glass & 3D Layers",
  "fridge-magnet-pull-force-neodymium-vs-ferrite-rubber-backing-and-retail-cards": "Metal Fridge Magnet Engineering: N45 Neodymium vs. Ferrite & Soft Rubber Pull Force Plus Retail Packaging"
};

const ALL_INSIGHT_SLUGS: string[] = [
  "3d-relief-sculpting-vs-2d-multi-level-die-casting-mold-engineering",
  "academic-graduation-medallions-and-military-drape-ribbon-medals-guide",
  "anodized-aluminum-carabiner-climb-loops-vs-laser-stainless-keyrings",
  "boutique-hotel-vintage-stamped-brass-room-key-tags-and-fobs-guide",
  "china-direct-custom-pins-and-medals-manufacturing-lead-times-ddp-air-shipping",
  "corporate-years-of-service-award-pins-and-anniversary-commemorative-coins",
  "cpsia-lead-free-en71-reach-nickel-free-electroplating-metal-craft-compliance",
  "craft-brewery-heavy-zinc-bottle-openers-and-3d-souvenir-fridge-magnets",
  "custom-3d-curved-police-security-and-fire-department-badges-guide",
  "custom-3d-western-rodeo-and-motorcycle-club-heavy-zinc-belt-buckles",
  "custom-3d-zinc-alloy-vs-soft-enamel-and-spinning-metal-keychains",
  "custom-championship-rings-vs-trophy-medals-for-sports-tournaments",
  "custom-embroidered-patches-vs-woven-and-3d-soft-pvc-morale-patches",
  "custom-enamel-and-3d-cufflinks-tie-bars-executive-menswear-gift-sets",
  "custom-golf-divot-repair-tools-and-magnetic-hat-clip-ball-markers-guide",
  "custom-marathon-and-5k-10k-finisher-medals-race-director-sourcing-guide",
  "custom-military-and-law-enforcement-challenge-coins-sizing-edge-guide",
  "custom-mold-tooling-fees-explained-how-to-get-zero-mold-fee-wholesale",
  "custom-retail-backing-cards-velvet-boxes-and-acrylic-display-packaging",
  "cut-out-hollow-design-and-inner-cut-mold-fees-for-medals-and-coins",
  "dual-plated-two-tone-gold-silver-challenge-coins-masking-process",
  "dye-sublimated-vs-woven-neck-ribbons-for-custom-sports-medals",
  "electroplating-finishes-guide-antique-brass-real-gold-black-nickel-pvd",
  "epoxy-dome-coating-on-soft-enamel-pins-keychains-pros-and-cons",
  "european-trolley-coin-keyrings-1-euro-vs-12-sided-uk-pound-specs",
  "genuine-leather-metal-emblem-keychains-for-auto-dealerships-real-estate",
  "hard-enamel-vs-soft-enamel-pins-wholesale-cost-durability-guide",
  "interactive-kinetic-pins-and-medals-spinner-slider-hinged-mechanisms",
  "lapel-pin-backs-and-attachments-butterfly-clutch-rubber-magnet-locking",
  "magnetic-detachable-vs-lobster-clasp-and-pull-out-trolley-coin-holders",
  "magnetic-vs-pin-back-metal-employee-name-plates-for-hotels-airlines",
  "military-stainless-steel-dog-tags-vs-3d-zinc-alloy-pendant-tags",
  "photo-etched-brass-vs-offset-printed-silk-screen-lapel-pins",
  "photo-etched-hollow-brass-bookmarks-for-museums-universities-publishers",
  "sequential-laser-numbering-and-acrylic-capsule-packaging-for-coins",
  "specialty-enamel-effects-glitter-glow-in-the-dark-stained-glass-translucent",
  "spinner-bottle-opener-and-magnetic-interlocking-race-medal-trends",
  "virtual-race-finisher-medals-lightweight-mailer-packaging-and-fulfillment",
  "youth-sports-tournament-medals-and-baseball-trading-pins-bulk-guide",
  "zinc-alloy-die-casting-vs-die-struck-brass-iron-medals-pins-cost",
  "custom-metal-fridge-magnets-3d-zinc-vs-hard-soft-enamel-epoxy-guide",
  "museum-tourism-souvenir-metal-fridge-magnets-kinetic-stained-glass-multi-layer",
  "fridge-magnet-pull-force-neodymium-vs-ferrite-rubber-backing-and-retail-cards"
];

const compiledPhraseMatchers = new Map<SupportedLanguage, { regex: RegExp; lookup: Map<string, string> }>();

function getPhraseMatcher(lang: SupportedLanguage) {
  let cached = compiledPhraseMatchers.get(lang);
  if (cached) return cached;
  const lookup = new Map<string, string>();
  const entries: string[] = [];
  const sorted = [...PHRASE_TRANSLATIONS].sort((a, b) => b[0].length - a[0].length);
  for (const [enPhrase, map] of sorted) {
    const target = map[lang];
    if (!target) continue;
    const key = enPhrase.toLowerCase();
    if (lookup.has(key)) continue;
    lookup.set(key, target);
    entries.push(enPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  }
  const regex = new RegExp(`(?<![A-Za-z])(?:${entries.join('|')})(?![A-Za-z])`, 'gi');
  cached = { regex, lookup };
  compiledPhraseMatchers.set(lang, cached);
  return cached;
}

function applyPhraseTranslations(text: string, lang: SupportedLanguage): string {
  if (!text || lang === 'en') return text || '';
  const { regex, lookup } = getPhraseMatcher(lang);
  return text.replace(regex, (match) => lookup.get(match.toLowerCase()) || match);
}

export function localizeMaterial(raw: string, lang: SupportedLanguage): string {
  return applyPhraseTranslations(raw, lang);
}

export function localizeHardwareOrMagnets(raw: string, lang: SupportedLanguage): string {
  return applyPhraseTranslations(raw, lang);
}

export function localizeColors(raw: string, lang: SupportedLanguage): string {
  return applyPhraseTranslations(raw, lang);
}

export function localizeTitle(raw: string, lang: SupportedLanguage): string {
  return applyPhraseTranslations(raw, lang);
}

export function localizeToolingFee(raw: string, lang: SupportedLanguage): string {
  return applyPhraseTranslations(String(raw || '').split('(')[0].trim(), lang);
}

const DAYS_UNIT_MAP: Record<SupportedLanguage, { days: string; biz: string; short: string }> = {
  en: { days: 'Days', biz: 'Business Days', short: 'd' },
  de: { days: 'Tage', biz: 'Werktage', short: 'T.' },
  fr: { days: 'Jours', biz: 'Jours ouvrés', short: 'j' },
  nl: { days: 'Dagen', biz: 'Werkdagen', short: 'dgn' },
  es: { days: 'Días', biz: 'Días hábiles', short: 'd' },
  it: { days: 'Giorni', biz: 'Giorni lavorativi', short: 'gg' },
  pt: { days: 'Dias', biz: 'Dias úteis', short: 'd' },
  sv: { days: 'Dagar', biz: 'Arbetsdagar', short: 'd' },
  da: { days: 'Dage', biz: 'Hverdage', short: 'd' },
  no: { days: 'Dager', biz: 'Virkedager', short: 'd' },
  fi: { days: 'Päivää', biz: 'Arkipäivää', short: 'pv' },
  pl: { days: 'Dni', biz: 'Dni robocze', short: 'dni' },
  cs: { days: 'Dní', biz: 'Pracovních dní', short: 'd' },
  ru: { days: 'Дней', biz: 'Раб. дней', short: 'дн.' },
  ja: { days: '日', biz: '営業日', short: '日' },
  ko: { days: '일', biz: '영업일', short: '일' },
  id: { days: 'Hari', biz: 'Hari Kerja', short: 'hr' },
  ar: { days: 'يوم', biz: 'أيام عمل', short: 'ي' }
};

export function localizeDays(raw: string, lang: SupportedLanguage): string {
  const s = String(raw || '').trim();
  if (!s || lang === 'en') return s;
  const u = DAYS_UNIT_MAP[lang] || DAYS_UNIT_MAP.en;
  return s
    .replace(/\bBusiness Days?\b/gi, u.biz)
    .replace(/\bDays?\b/gi, u.days)
    .replace(/(\d+)\s*d\b/g, `$1 ${u.short}`);
}

export function getRelatedInsightSlugsForProduct(p: any): string[] {
  const slugs: string[] = [];
  const t = String(p.title || '').toLowerCase();
  const proc = String(p.process || '').toLowerCase();

  // Direct technical match
  if (/hard enamel|cloisonne|soft enamel/i.test(t + proc)) {
    slugs.push('hard-enamel-vs-soft-enamel-pins-wholesale-cost-durability-guide');
  }
  if (/photo-etched|offset|silk-screen/i.test(t + proc)) {
    slugs.push('photo-etched-brass-vs-offset-printed-silk-screen-lapel-pins');
  }
  if (/epoxy/i.test(t + proc)) {
    slugs.push('epoxy-dome-coating-on-soft-enamel-pins-keychains-pros-and-cons');
  }
  if (/spinner|slider|hinged|dangle|bobble/i.test(t + proc)) {
    slugs.push('interactive-kinetic-pins-and-medals-spinner-slider-hinged-mechanisms');
  }
  if (/glitter|glow|stained glass/i.test(t + proc)) {
    slugs.push('specialty-enamel-effects-glitter-glow-in-the-dark-stained-glass-translucent');
  }
  if (/marathon|5k|virtual|puzzle/i.test(t + proc)) {
    slugs.push('custom-marathon-and-5k-10k-finisher-medals-race-director-sourcing-guide');
    slugs.push('spinner-bottle-opener-and-magnetic-interlocking-race-medal-trends');
  }
  if (/euro|uk pound|trolley/i.test(t + proc)) {
    slugs.push('european-trolley-coin-keyrings-1-euro-vs-12-sided-uk-pound-specs');
    slugs.push('magnetic-detachable-vs-lobster-clasp-and-pull-out-trolley-coin-holders');
  }

  switch (p.primaryCollection) {
    case 'custom-enamel-pins':
      slugs.push('hard-enamel-vs-soft-enamel-pins-wholesale-cost-durability-guide');
      slugs.push('lapel-pin-backs-and-attachments-butterfly-clutch-rubber-magnet-locking');
      slugs.push('custom-mold-tooling-fees-explained-how-to-get-zero-mold-fee-wholesale');
      break;
    case 'custom-medals':
      slugs.push('custom-marathon-and-5k-10k-finisher-medals-race-director-sourcing-guide');
      slugs.push('dye-sublimated-vs-woven-neck-ribbons-for-custom-sports-medals');
      slugs.push('cut-out-hollow-design-and-inner-cut-mold-fees-for-medals-and-coins');
      break;
    case 'custom-challenge-coins':
      slugs.push('custom-military-and-law-enforcement-challenge-coins-sizing-edge-guide');
      slugs.push('dual-plated-two-tone-gold-silver-challenge-coins-masking-process');
      slugs.push('sequential-laser-numbering-and-acrylic-capsule-packaging-for-coins');
      break;
    case 'custom-metal-keychains':
      slugs.push('custom-3d-zinc-alloy-vs-soft-enamel-and-spinning-metal-keychains');
      slugs.push('genuine-leather-metal-emblem-keychains-for-auto-dealerships-real-estate');
      slugs.push('anodized-aluminum-carabiner-climb-loops-vs-laser-stainless-keyrings');
      break;
    case 'trolley-coin-keyrings':
      slugs.push('european-trolley-coin-keyrings-1-euro-vs-12-sided-uk-pound-specs');
      slugs.push('magnetic-detachable-vs-lobster-clasp-and-pull-out-trolley-coin-holders');
      slugs.push('electroplating-finishes-guide-antique-brass-real-gold-black-nickel-pvd');
      break;
    case 'police-badges-insignia':
      slugs.push('custom-3d-curved-police-security-and-fire-department-badges-guide');
      slugs.push('magnetic-vs-pin-back-metal-employee-name-plates-for-hotels-airlines');
      slugs.push('military-stainless-steel-dog-tags-vs-3d-zinc-alloy-pendant-tags');
      break;
    case 'executive-cufflinks-tie-bars':
      slugs.push('custom-enamel-and-3d-cufflinks-tie-bars-executive-menswear-gift-sets');
      slugs.push('custom-3d-western-rodeo-and-motorcycle-club-heavy-zinc-belt-buckles');
      slugs.push('corporate-years-of-service-award-pins-and-anniversary-commemorative-coins');
      break;
    case 'custom-golf-accessories':
      slugs.push('custom-golf-divot-repair-tools-and-magnetic-hat-clip-ball-markers-guide');
      slugs.push('electroplating-finishes-guide-antique-brass-real-gold-black-nickel-pvd');
      slugs.push('3d-relief-sculpting-vs-2d-multi-level-die-casting-mold-engineering');
      break;
    case 'custom-metal-fridge-magnets':
      slugs.push('custom-metal-fridge-magnets-3d-zinc-vs-hard-soft-enamel-epoxy-guide');
      slugs.push('museum-tourism-souvenir-metal-fridge-magnets-kinetic-stained-glass-multi-layer');
      slugs.push('fridge-magnet-pull-force-neodymium-vs-ferrite-rubber-backing-and-retail-cards');
      if (/(bottle-opener|brewery|3d-metal-souvenir)/.test(p.slug || '')) {
        slugs.push('craft-brewery-heavy-zinc-bottle-openers-and-3d-souvenir-fridge-magnets');
      }
      break;
    case 'metal-bookmarks-openers-souvenirs':
      slugs.push('photo-etched-hollow-brass-bookmarks-for-museums-universities-publishers');
      slugs.push('craft-brewery-heavy-zinc-bottle-openers-and-3d-souvenir-fridge-magnets');
      slugs.push('boutique-hotel-vintage-stamped-brass-room-key-tags-and-fobs-guide');
      break;
    case 'patches-pvc-packaging':
      slugs.push('custom-embroidered-patches-vs-woven-and-3d-soft-pvc-morale-patches');
      slugs.push('custom-retail-backing-cards-velvet-boxes-and-acrylic-display-packaging');
      slugs.push('fridge-magnet-pull-force-neodymium-vs-ferrite-rubber-backing-and-retail-cards');
      break;
    default:
      slugs.push('zinc-alloy-die-casting-vs-die-struck-brass-iron-medals-pins-cost');
  }

  // Always rotate through full 40-insight pool by rowId for even internal link distribution
  const idx = Number(p.rowId || 1);
  slugs.push(ALL_INSIGHT_SLUGS[idx % ALL_INSIGHT_SLUGS.length]);
  slugs.push(ALL_INSIGHT_SLUGS[(idx + 11) % ALL_INSIGHT_SLUGS.length]);
  slugs.push(ALL_INSIGHT_SLUGS[(idx + 23) % ALL_INSIGHT_SLUGS.length]);
  slugs.push('china-direct-custom-pins-and-medals-manufacturing-lead-times-ddp-air-shipping');

  return Array.from(new Set(slugs)).slice(0, 6);
}

const EDITORIAL_TEMPLATES: Record<string, any> = {
  de: {
    secTitle: (_s, t) => `${t} — Fertigung, Veredelung & Staffelpreise`,
    p1: (_s, t, m, sz, w) => `Im eigenen Werk in Zhongshan Xiaolan maßgefertigt: ${t} aus ${m} mit den Maßen ${sz} und einem Gewicht von ${w}.`,
    h3Mech: "1. Werkstoff, Prägetechnik & Befestigung",
    pMech: (att, proc, col) => `Fertigungsmethode: ${proc}. Befestigung/Ausstattung: ${att}. Standardgalvanik: ${col}. Erfüllt US CPSIA (<90 ppm Blei) & EU REACH.`,
    h3Logo: "2. Werkzeugkosten, Entwurf & Verpackung",
    logoBullets: [
  "<strong>24h Gratis-Vektorentwurf:</strong> Vorabansicht mit Ihren Pantone-Farben & Abmessungen kostenlos vor Werkzeugbau.",
  "<strong>Direkte Werkzeugkosten:</strong> Einmalige 2D-Prägestempel ($120–$180) bzw. 3D-Druckgussformen ($280–$420) direkt ab Werk.",
  "<strong>3 Jahre Gratis-Formlagerung:</strong> Nachbestellungen desselben Motivs innerhalb von 3 Jahren ohne erneute Formkosten.",
  "<strong>Einzelhandelsverpackung:</strong> Einzel-Polybag kostenlos, 400g Trägerkarten (+$0,24), Acrylkapseln (+$0,33) oder Samtbox (+$1,63)."
],
    h3Table: (_s) => `3. Produktions- & Staffelübersicht`,
    thOption: "Ausführung / Option",
    thMoq: "MOQ",
    thSetup: "Form / Setup",
    thUnitAdd: "Stückpreis",
    thLead: "Lieferzeit"
  },
  fr: {
    secTitle: (_s, t) => `${t} — Fabrication, Émaillage & Tarifs Usine`,
    p1: (_s, t, m, sz, w) => `Fabriqué sur mesure dans notre fonderie de Zhongshan Xiaolan : ${t} en ${m}, dimensions ${sz} pour ${w}.`,
    h3Mech: "1. Alliage, Procédé & Fixations",
    pMech: (att, proc, col) => `Procédé : ${proc}. Fixation incluse : ${att}. Placages : ${col}. Conforme CPSIA (<90 ppm plomb) et EU REACH.`,
    h3Logo: "2. Outillage, BAT Numérique & Conditionnement",
    logoBullets: [
  "<strong>BAT Vectoriel Gratuit en 24h :</strong> Validation des couleurs Pantone et dimensions sans engagement.",
  "<strong>Outillage Direct Usine :</strong> Matrices 2D (120–180 $) ou moules 3D sculptés (280–420 $) facturés une fois à la création.",
  "<strong>Conservation Gratuite 3 Ans :</strong> Réassorts sans aucun frais d’outillage pendant 36 mois.",
  "<strong>Options Packaging :</strong> Sachet individuel gratuit, cartes 400g (+0,24 $), capsules (+0,33 $) ou écrins velours (+1,63 $)."
],
    h3Table: (_s) => `3. Matrice Tarifaire & Options`,
    thOption: "Mode de Production",
    thMoq: "MOQ",
    thSetup: "Outillage",
    thUnitAdd: "Prix Unitaire",
    thLead: "Délai"
  },
  nl: {
    secTitle: (_s, t) => `${t} — Productie, Afwerking & Prijzen`,
    p1: (_s, t, m, sz, w) => `Op maat geproduceerd in Zhongshan Xiaolan: ${t} in ${m}, formaat ${sz} en netto gewicht ${w}.`,
    h3Mech: "1. Materiaal, Techniek & Bevestiging",
    pMech: (att, proc, col) => `Techniek: ${proc}. Bevestiging: ${att}. Afwerkingen: ${col}. Voldoet aan VS CPSIA & EU REACH.`,
    h3Logo: "2. Matrijskosten, Proef & Verpakking",
    logoBullets: [
  "<strong>Gratis 24u Proefdruk:</strong> Vrijblijvende vectorproef met uw Pantone-kleuren binnen 24 uur.",
  "<strong>Directe Matrijskosten:</strong> Eenmalige 2D stempels ($120–$180) en 3D matrijzen ($280–$420) direct vanaf onze fabriek.",
  "<strong>3 Jaar Matrijsopslag:</strong> Nabestellingen binnen 3 jaar zonder nieuwe opstartkosten.",
  "<strong>Verpakkingsopties:</strong> Gratis polybag, 400g backcards (+$0,24), muntcapsules (+$0,33) of fluwelen doosje (+$1,63)."
],
    h3Table: (_s) => `3. Staffeltabel & Opties`,
    thOption: "Productie-optie",
    thMoq: "MOQ",
    thSetup: "Matrijs",
    thUnitAdd: "Stuksprijs",
    thLead: "Levertijd"
  },
  es: {
    secTitle: (_s, t) => `${t} — Fabricación, Acabados y Precios de Fábrica`,
    p1: (_s, t, m, sz, w) => `Fabricado a medida en nuestra planta de Zhongshan Xiaolan: ${t} en ${m}, medidas ${sz} y peso neto de ${w}.`,
    h3Mech: "1. Aleación, Proceso y Herrajes",
    pMech: (att, proc, col) => `Proceso: ${proc}. Enganche incluido: ${att}. Baños disponibles: ${col}. Certificado US CPSIA y EU REACH.`,
    h3Logo: "2. Política de Troqueles, Pruebas y Empaque",
    logoBullets: [
  "<strong>Prueba Vectorial Gratis en 24h:</strong> Confirmación de colores Pantone y medidas antes de abrir molde.",
  "<strong>Tarifa Directa de Molde:</strong> Troqueles 2D ($120–$180) y moldes 3D esculpidos ($280–$420) en un pago único directo de fábrica.",
  "<strong>Custodia Gratuita 3 Años:</strong> Repeticiones exactas sin volver a pagar matricería.",
  "<strong>Empaque Opcional:</strong> Bolsa individual gratis, tarjetas 400g (+$0.24), cápsulas (+$0.33) o estuches (+$1.63)."
],
    h3Table: (_s) => `3. Tabla de Precios y Opciones`,
    thOption: "Opción / Volumen",
    thMoq: "MOQ",
    thSetup: "Troquel",
    thUnitAdd: "Precio Unitario",
    thLead: "Plazo"
  },
  it: {
    secTitle: (_s, t) => `${t} — Produzione, Finiture e Listino Fabbrica`,
    p1: (_s, t, m, sz, w) => `Prodotto su misura nella nostra fonderia di Zhongshan Xiaolan: ${t} in ${m}, dimensioni ${sz} con peso di ${w}.`,
    h3Mech: "1. Lega, Lavorazione e Fissaggio",
    pMech: (att, proc, col) => `Processo: ${proc}. Attacco: ${att}. Finiture galvaniche: ${col}. Conforme US CPSIA e EU REACH.`,
    h3Logo: "2. Stampi, Bozza Gratuita e Packaging",
    logoBullets: [
  "<strong>Bozza Vettoriale Gratis in 24h:</strong> Verifica grafica Pantone gratuita prima della coniatura.",
  "<strong>Costi Stampo Diretti:</strong> Conii 2D ($120–$180) e stampi 3D ($280–$420) applicati una sola volta in fabbrica.",
  "<strong>Archivio Stampo 3 Anni:</strong> Ristampe senza nuovi costi di attrezzatura per 36 mesi.",
  "<strong>Packaging Retail:</strong> Bustina inclusa gratis, cartoncini 400g (+$0,24), capsule (+$0,33) o box velluto (+$1,63)."
],
    h3Table: (_s) => `3. Matrice Prezzi e Varianti`,
    thOption: "Configurazione",
    thMoq: "MOQ",
    thSetup: "Stampo",
    thUnitAdd: "Prezzo Unitario",
    thLead: "Tempi"
  },
  pt: {
    secTitle: (_s, t) => `${t} — Fabricação, Banho Metálico e Preços`,
    p1: (_s, t, m, sz, w) => `Produzido sob medida em Zhongshan Xiaolan: ${t} em ${m} com dimensões de ${sz} e peso de ${w}.`,
    h3Mech: "1. Material, Processo e Fixação",
    pMech: (att, proc, col) => `Processo: ${proc}. Fecho/acessório: ${att}. Acabamentos: ${col}. Conformidade US CPSIA e EU REACH.`,
    h3Logo: "2. Política de Moldes, Prova Digital e Embalagem",
    logoBullets: [
  "<strong>Prova Digital Grátis em 24h:</strong> Aprovação Pantone completa antes da abertura do molde.",
  "<strong>Tarifa Direta de Molde:</strong> Cunhos 2D ($120–$180) e moldes 3D ($280–$420) cobrados uma única vez pela fábrica.",
  "<strong>Guarda Gratuita 3 Anos:</strong> Reproduções futuras sem custo de matriz por 36 meses.",
  "<strong>Embalagens:</strong> Saquinho individual grátis, cartões 400g (+$0,24), cápsulas (+$0,33) ou estojos (+$1,63)."
],
    h3Table: (_s) => `3. Tabela de Escala e Custos`,
    thOption: "Modalidade",
    thMoq: "MOQ",
    thSetup: "Molde",
    thUnitAdd: "Valor Unitário",
    thLead: "Prazo"
  },
  ja: {
    secTitle: (_s, t) => `${t} — 製造プロセス・メッキ仕様・卸売単価表`,
    p1: (_s, t, m, sz, w) => `広東省中山市小欖鎮の直営工場でオーダー生産する「${t}」は、${m}素材・寸法 ${sz}・重量 ${w} の精密仕様です。`,
    h3Mech: "1. 基材・製造工法・付属留め具仕様",
    pMech: (att, proc, col) => `製法：${proc}。留め具/付属品：${att}。対応メッキ：${col}。米国CPSIA(鉛90ppm未満)・EU REACH準拠。`,
    h3Logo: "2. 工場直請求の金型費・無料校正・パッケージ",
    logoBullets: [
  "<strong>24時間無料デザイン校正：</strong> Pantone指定・サイズ図面を無料作成して事前確認いただけます。",
  "<strong>金型製作費（初回のみ）：</strong> 2Dプレス型($120〜$180)・3D彫刻金型($280〜$420)を工場直接料金で製作いたします。",
  "<strong>金型3年間無料保管：</strong> 同一デザインの追加リピート発注時は型代$0で再生産可能です。",
  "<strong>OEMパッケージ：</strong> 個別PP袋($0)、400gオリジナル台紙(+$0.24)、コインカプセル(+$0.33)、ベルベット箱(+$1.63)。"
],
    h3Table: (_s) => `3. 数量別単価＆カスタムオプション`,
    thOption: "仕様・発注帯",
    thMoq: "最小ロット",
    thSetup: "金型・型代",
    thUnitAdd: "単価 (USD)",
    thLead: "生産日数"
  },
  ko: {
    secTitle: (_s, t) => `${t} — 제조 공법 · 도금 마감 · 도매 단가표`,
    p1: (_s, t, m, sz, w) => `중국 중산 샤오란 직영 공장에서 맞춤 제작하는 ${t} 사양은 ${m} 소재, ${sz} 규격, 순중량 ${w}으로 생산됩니다.`,
    h3Mech: "1. 소재, 공법 및 부자재 사양",
    pMech: (att, proc, col) => `제조 공법: ${proc}. 기본 부자재: ${att}. 지원 도금: ${col}. 미국 CPSIA 및 EU REACH 무납 기준 충족.`,
    h3Logo: "2. 공장 직접 금형비, 무료 시안 및 패키징",
    logoBullets: [
  "<strong>24시간 무료 벡터 시안:</strong> 제작 전 팬톤 컬러와 규격 도면을 무료로 검토하실 수 있습니다.",
  "<strong>공장 직접 금형비:</strong> 2D 프레스 금형($120–$180) 및 3D 입체 금형($280–$420)은 신규 디자인 제작 시 1회 부과됩니다.",
  "<strong>금형 3년 무료 보관:</strong> 동일 디자인 재주문 시 추가 금형 비용 없이 3년간 보관해 드립니다.",
  "<strong>패키징 옵션:</strong> 기본 폴리백($0), 400g 백킹 카드(+$0.24), 아크릴 캡슐(+$0.33), 벨벳 케이스(+$1.63)."
],
    h3Table: (_s) => `3. 수량별 단가 및 마감 옵션`,
    thOption: "생산 및 수량 구간",
    thMoq: "MOQ",
    thSetup: "금형비",
    thUnitAdd: "개당 단가",
    thLead: "제작 기간"
  },
  ar: {
    secTitle: (_s, t) => `${t} — التصنيع والطلاء المعدني وأسعار الجملة`,
    p1: (_s, t, m, sz, w) => `يُصنع ${t} حسب الطلب في مصنعنا بتشونغشان شياولان من ${m} بمقاس ${sz} ووزن صافي ${w}.`,
    h3Mech: "1. السبيكة، الحرفة والمرفقات",
    pMech: (att, proc, col) => `تقنية التصنيع: ${proc}. التثبيت والمرفق: ${att}. الطلاءات المتاحة: ${col}. مطابق لمعايير CPSIA و REACH.`,
    h3Logo: "2. سياسة القوالب والتصميم المجاني والتغليف",
    logoBullets: [
  "<strong>تصميم مجاني خلال 24 ساعة:</strong> بروفة فيكتور كاملة بألوان بانتون قبل حفر القالب.",
  "<strong>رسوم القالب المباشرة:</strong> تبلغ قوالب 2D ($120–$180) وقوالب 3D ($280–$420) دفعة واحدة مباشرة من المصنع.",
  "<strong>حفظ القالب مجاناً 3 سنوات:</strong> إعادة الطلب بدون أي رسوم قالب جديدة.",
  "<strong>خيارات التغليف:</strong> تغليف فردي مجاني، بطاقات عرض 400 جم (+0.24$)، كبسولات (+0.33$) أو علب مخملية (+1.63$)."
],
    h3Table: (_s) => `3. جدول الكميات والأسعار`,
    thOption: "الخيار / الكمية",
    thMoq: "الحد الأدنى",
    thSetup: "القالب",
    thUnitAdd: "سعر الوحدة",
    thLead: "المدة"
  },
  en: {
    secTitle: (_s, t) => `${t} — Craft Engineering & Wholesale Pricing`,
    p1: (_s, t, m, sz, w) => `Manufactured in Zhongshan Xiaolan, ${t} features ${m} construction sized at ${sz} (${w} net weight).`,
    h3Mech: "1. Alloy Substrate, Craft & Hardware",
    pMech: (att, proc, col) => `Production craft: ${proc}. Attachment hardware: ${att}. Electroplating options: ${col}. Meets US CPSIA & EU REACH.`,
    h3Logo: "2. Direct Factory Tooling, 24h Proofs & Packaging",
    logoBullets: [
  "<strong>24-Hour Free Vector Proof:</strong> Pantone color layout and die-line proof included before production.",
  "<strong>Direct Factory Tooling:</strong> One-time 2D dies cost $120–$180 USD; sculpted 3D molds cost $280–$420 USD.",
  "<strong>3-Year Free Mold Storage:</strong> All custom dies archived 3 years for zero-fee reorders.",
  "<strong>Packaging Upgrades:</strong> Free polybag, 400gsm pin cards (+$0.24), capsules (+$0.33), or velvet boxes (+$1.63)."
],
    h3Table: (_s) => `3. Tiered Production Schedule`,
    thOption: "Order Tier / Packaging",
    thMoq: "MOQ",
    thSetup: "Tooling Policy",
    thUnitAdd: "Unit Price",
    thLead: "Lead Time"
  }
};

function getEditorialPack(lang: SupportedLanguage, t: (k: any) => string) {
  if (EDITORIAL_TEMPLATES[lang]) return EDITORIAL_TEMPLATES[lang];
  return {
    ...EDITORIAL_TEMPLATES.en,
    secTitle: (_s: string, title: string) => `${title} — ${t('pdp.specsTitle')}`,
    p1: (_s: string, title: string, m: string, sz: string, w: string) =>
      `${t('home.hero.badge1')}: ${title} (${m}, ${sz}, ${w}).`,
    h3Mech: `1. ${t('col.thMaterial')} & ${t('col.thMagnet')}`,
    pMech: (att: string, proc: string, col: string) =>
      `${proc}. ${att}. ${col}. ${t('pdp.trust1')} · ${t('pdp.trust2')}.`,
    h3Logo: `2. ${t('pdp.declTitle')}`,
    logoBullets: [
      `<strong>${t('geo.metricLogoMoq')}:</strong> ${t('geo.metricLogoMoqVal')}`,
      `<strong>${t('geo.metricTooling')}:</strong> ${t('geo.metricToolingVal')}`,
      `<strong>${t('pdp.noMoldFee')}:</strong> ${t('pdp.declQuote')}`,
      `<strong>${t('pkg.heroTitle')}:</strong> ${t('pdp.opt3Desc')}`
    ],
    h3Table: () => `3. ${t('pdp.variantMatrixTitle')}`,
    thOption: t('contact.brandingMode'),
    thMoq: 'MOQ',
    thSetup: t('col.thLogo'),
    thUnitAdd: t('pdp.pricingTitle'),
    thLead: t('col.stat4Label')
  };
}

function buildLocalizedEditorialHtml(
  p: any,
  locTitle: string,
  locMat: string,
  locAtt: string,
  locProc: string,
  locPlating: string,
  lang: SupportedLanguage
): string {
  const t = useTranslations(lang);
  const c = getEditorialPack(lang, t);
  const insightSlugs = getRelatedInsightSlugsForProduct(p);
  const insightLinksHtml = insightSlugs
    .map((slug) => {
      const meta = localizeInsightMeta({ slug, title: INSIGHT_DEFAULT_TITLES[slug] || slug, summary: '', category: '' }, lang);
      const href = getLocalizedPath(`/insights/${slug}`, lang);
      return `<li class="editorial-guide-item"><a href="${href}"><span class="guide-link-text">${meta.title}</span><span class="guide-link-arrow" aria-hidden="true">→</span></a></li>`;
    })
    .join('');

  const colHref = getLocalizedPath(`/collections/${p.primaryCollection}`, lang);
  const colName = t(`col.${p.primaryCollection}.name` as any);
  const toolingStr = applyPhraseTranslations(String(p.toolingFee || ''), lang);
  const kLabel = (k: string) => (lang === 'en' ? k : SPEC_KEY_MAP[k]?.[lang] || k);
  const prodMoq = Number(p.moqNum || 300);
  const tier2Start = prodMoq >= 500 ? 1000 : 500;
  const tier1Range = prodMoq >= 500 ? '500–999' : `${prodMoq}–499`;
  const tier2Range = prodMoq >= 500 ? '1,000–1,999' : '500–1,999';

  return `
    <div class="editorial-header-block">
      <span class="editorial-sku-pill">${t('pdp.readyMold')} · ${p.size}</span>
      <h2>${c.secTitle('', locTitle)}</h2>
      <p class="editorial-lead">${c.p1('', locTitle, locMat, p.size, p.weight)}</p>
    </div>

    <div class="editorial-spec-grid">
      <div class="editorial-spec-box">
        <h3>${c.h3Mech} (${p.size})</h3>
        <div class="editorial-spec-dims">${p.size} · ${p.weight}</div>
        <ul class="editorial-spec-list">
          <li><strong>${kLabel('Base Material')}:</strong> ${locMat}</li>
          <li><strong>${kLabel('Manufacturing Craft')}:</strong> ${locProc}</li>
          <li><strong>${kLabel('Attachment & Hardware')}:</strong> ${locAtt}</li>
          <li><strong>${kLabel('Electroplating & Finishes')}:</strong> ${locPlating}</li>
          <li><strong>${kLabel('Compliance & Safety')}:</strong> ${t('pdp.trust1')} · ${t('pdp.trust2')}</li>
        </ul>
      </div>

      <div class="editorial-spec-box">
        <h3>${c.h3Logo}</h3>
        <ul class="editorial-check-list">
          ${c.logoBullets.map((b: string) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="editorial-schedule-block">
      <h3>${c.h3Table('')} ($${p.tier2000} – $${p.tier100} USD)</h3>
      <div class="geo-table-wrap">
        <table class="geo-table">
          <thead>
            <tr>
              <th>${c.thOption}</th>
              <th>${c.thMoq}</th>
              <th>${c.thSetup}</th>
              <th>${c.thUnitAdd}</th>
              <th>${c.thLead}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>${tier1Range} ${t('unit.pcs')}</strong></td><td>${p.moq ? p.moq.replace(/\bpcs\b/i, t('unit.pcs')) : `${prodMoq} ${t('unit.pcs')}`}</td><td>${toolingStr}</td><td><strong>$${p.tier100} / ${t('unit.pc')}</strong></td><td>${applyPhraseTranslations(String(p.leadTime || '15–18 Days'), lang)}</td></tr>
            <tr><td><strong>${tier2Range} ${t('unit.pcs')}</strong></td><td>${tier2Start.toLocaleString()} ${t('unit.pcs')}</td><td>${t('geo.metricToolingVal')}</td><td><strong>$${p.tier500} / ${t('unit.pc')}</strong></td><td>${applyPhraseTranslations(String(p.leadTime || '15–18 Days'), lang)}</td></tr>
            <tr><td><strong>2,000+ ${t('unit.pcs')}</strong></td><td>2,000 ${t('unit.pcs')}</td><td>${t('geo.metricToolingVal')}</td><td><strong>$${p.tier2000} / ${t('unit.pc')}</strong></td><td>${applyPhraseTranslations(String(p.leadTime || '18–22 Days'), lang)}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="pricing-ref-notice" role="note">
        <span class="pricing-ref-notice-icon" aria-hidden="true">💡</span>
        <div class="pricing-ref-notice-body">
          <strong>${t('pdp.pricingRefBadge')}:</strong>
          <span>${t('pdp.pricingRefNote')}</span>
        </div>
      </div>
    </div>

    <div class="editorial-insights-block">
      <div class="editorial-insights-head">
        <h3>4. ${t('breadcrumb.guides')} — ${locTitle}</h3>
        <a class="editorial-hub-pill" href="${colHref}">${colName} →</a>
      </div>
      <ul class="editorial-guide-links">
        ${insightLinksHtml}
      </ul>
    </div>
  `;
}

const PROOF_12H_MAP: Record<SupportedLanguage, string> = {
  en: '24h free proof.',
  de: '24h Gratis-Entwurf.',
  fr: 'BAT 24h gratuit.',
  nl: 'Gratis 24u proefdruk.',
  es: 'Boceto gratis 24h.',
  it: 'Bozza gratuita 24h.',
  pt: 'Arte grátis 24h.',
  sv: 'Fri skiss 24h.',
  da: 'Gratis 24t udkast.',
  no: 'Gratis 24t skisse.',
  fi: 'Ilmainen 24h vedos.',
  pl: 'Darmowy projekt 24h.',
  cs: '24h náhled zdarma.',
  ru: 'Макет 24 ч бесплатно.',
  ja: '24時間無料校正。',
  ko: '24시간 무료 시안.',
  id: 'Desain gratis 24 jam.',
  ar: 'تصميم مجاني 24 ساعة.'
};

export function localizeProduct(p: any, lang: SupportedLanguage): LocalizedProductData {
  const t = useTranslations(lang);
  const locTitle = localizeTitle(p.title, lang);
  const locMat = localizeMaterial(p.material, lang);
  const locAtt = localizeHardwareOrMagnets(p.attachmentEn, lang);
  const locProc = applyPhraseTranslations(p.process || '', lang);
  const locPlating = localizeColors(p.platingEn, lang);
  const locTooling = applyPhraseTranslations(String(p.toolingFee || ''), lang);
  const locSampleTime = applyPhraseTranslations(String(p.sampleTime || '7–10 Days'), lang);
  const locLeadTime = applyPhraseTranslations(String(p.leadTime || '15–18 Days'), lang);

  const overview =
    lang === 'en'
      ? p.overview
      : `${locTitle}: ${locMat} (${p.size}, ${p.weight}). ${locProc}. ${t('pdp.readyMold')} · MOQ ${p.moqNum || 300} ${t('unit.pcs')}; $${p.tier2000}–$${p.tier100}/${t('unit.pc')}.`;

  const rawSpecs: Array<[string, string]> = [
    ['Custom Tooling Mode', t('pdp.readyMold')],
    ['Production Category', lang === 'en' ? p.primaryCollectionName : (t(`col.${p.primaryCollection}.short` as any) || p.primaryCollectionName)],
    ['Base Material', locMat],
    ['Manufacturing Craft', locProc],
    ['Standard Dimensions', p.size],
    ['Unit Net Weight', p.weight],
    ['Electroplating & Finishes', locPlating],
    ['Attachment & Hardware', locAtt],
    ['Tooling / Mold Policy', locTooling],
    ['Wholesale MOQ', `${p.moqNum || 300} ${t('unit.pcs')}`],
    ['Digital Artwork Proof', t('geo.metricLogoMoqVal')],
    ['Pre-Production Sample', `${locSampleTime} (${t('pdp.orderSample')})`],
    ['Production Lead Time', locLeadTime],
    ['Compliance & Safety', t('geo.metricSafetyVal')]
  ];

  const specs: Array<[string, string]> = rawSpecs.map(([k, v]) => [
    lang === 'en' ? k : SPEC_KEY_MAP[k]?.[lang] || k,
    v
  ]);

  const variants = (p.variants || []).map((v: any) => ({
    ...v,
    materialLocalized: localizeMaterial(v.materialEn, lang)
  }));

  const features =
    lang === 'en'
      ? p.features
      : [
          `${t('col.thMaterial')}: ${locMat} (${p.size}, ${p.weight})`,
          `${t('col.thMagnet')}: ${locAtt}`,
          `${t('geo.metricTooling')}: ${locTooling} · ${t('pdp.noMoldFee')}`,
          `${t('geo.metricSafety')}: ${t('pdp.trust1')} · ${t('pdp.trust2')}`
        ];

  const editorialHtml = buildLocalizedEditorialHtml(p, locTitle, locMat, locAtt, locProc, locPlating, lang);

  const pcs = t('unit.pcs');
  const pc = t('unit.pc');
  const faqTier1Start = Number(p.moqNum || 300);
  const faqTier2Start = faqTier1Start >= 500 ? 1000 : 500;
  const faqTier1Range = faqTier1Start >= 500 ? '500–999' : `${faqTier1Start}–499`;
  const faqTier2Range = faqTier1Start >= 500 ? '1,000–1,999' : '500–1,999';
  const faqs =
    lang === 'en'
      ? p.faqs
      : [
          {
            question: `1. ${locTitle} — ${t('pdp.blankMoq')} & ${t('geo.metricTooling')}?`,
            answer: `MOQ: ${p.moqNum || 300} ${pcs}. ${locTooling}. ${t('pdp.declQuote')}`
          },
          {
            question: `2. ${locTitle} — ${t('pdp.pricingTitle')} (${faqTier1Start} / ${faqTier2Start.toLocaleString()} / 2,000+ ${pcs})?`,
            answer: `${faqTier1Range}: $${p.tier100}/${pc} · ${faqTier2Range}: $${p.tier500}/${pc} · 2,000+: $${p.tier2000}/${pc}.`
          },
          {
            question: `3. ${locTitle} — ${SPEC_KEY_MAP['Base Material'][lang]} & ${SPEC_KEY_MAP['Electroplating & Finishes'][lang]}?`,
            answer: `${locMat} (${p.size}, ${p.weight}). ${locPlating}.`
          },
          {
            question: `4. ${locTitle} — ${SPEC_KEY_MAP['Attachment & Hardware'][lang]}?`,
            answer: `${locAtt}. ${locProc}.`
          },
          {
            question: `5. ${locTitle} — ${t('brand.compTitle')}?`,
            answer: t('brand.geoAnswer')
          },
          {
            question: `6. ${locTitle} — ${t('pdp.orderSample')} & ${t('geo.metricLogoMoq')}?`,
            answer: `${t('geo.metricLogoMoqVal')}. ${t('pdp.opt4Desc')}.`
          },
          {
            question: `7. ${locTitle} — ${t('pkg.heroTitle')}?`,
            answer: t('pkg.geoAnswer')
          },
          {
            question: `8. ${locTitle} — ${t('comp.heroTitle')}?`,
            answer: t('comp.geoAnswer')
          },
          {
            question: `9. ${locTitle} — ${t('footer.trust4Title')}?`,
            answer: `${t('footer.trust4Sub')} (${t('contact.hubVal')} · DHL / FedEx DDP).`
          },
          {
            question: `10. ${locTitle} — ${t('contact.title')}?`,
            answer: `${t('contact.subtitle')} WhatsApp: +86 187 5012 6315 · sales@medalpinsupply.com.`
          }
        ];

  const shortMat = locMat.split('(')[0].trim();
  const shortSize = String(p.size || '').replace(/\s*\([^)]*\)/g, '').trim();
  const compactLocTitle =
    lang !== 'en' && locTitle.length > 42
      ? locTitle
          .replace(/^(?:Spezial|Sur Mesure|Maatwerk|A Medida|Su Misura|Sob Medida|Specialtillverkad|Specialfremstillet|Spesialtilpasset|Mittatilaus|Na Zamówienie|Zakázkov[ýáé]|На заказ|カスタム|맞춤 제작|Kustom|مخصص)\s+/i, '')
          .trim()
      : locTitle;
  const metaTitle =
    lang === 'en'
      ? p.metaTitle
      : `${compactLocTitle} · $${p.tier2000}+ | MedalPinSupply`;

  const metaDescription =
    lang === 'en'
      ? (p.metaDescription && p.metaDescription.length <= 155 ? p.metaDescription : overview.slice(0, 152) + '.')
      : `${locTitle} ($${p.tier2000}–$${p.tier100}/${pc}, MOQ ${p.moqNum || 300} ${pcs}). ${PROOF_12H_MAP[lang] || '24h free proof.'} ${shortMat}, ${shortSize}.`;

  return {
    title: locTitle,
    metaTitle,
    metaDescription,
    overview,
    material: locMat,
    magnets: locAtt,
    accessories: locProc,
    colors: locPlating,
    specs,
    variants,
    features,
    editorialHtml,
    faqs
  };
}
