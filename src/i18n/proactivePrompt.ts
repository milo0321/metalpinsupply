import type { SupportedLanguage } from './config';

export interface ProactivePromptCopy {
  badge: string;
  title: string;
  desc: string;
  closeLabel: string;
  waLabel: string;
}

export const PROACTIVE_PROMPT_COPY: Record<SupportedLanguage, ProactivePromptCopy> = {
  en: {
    badge: '24H FUZHOU FOUNDRY DESK',
    title: 'Need factory EXW pricing, 24h vector proof, or a sample?',
    desc: 'Drop your work email once to receive our wholesale price guide & free CAD artwork mockup.',
    closeLabel: 'Close prompt',
    waLabel: 'Chat directly with our tooling engineer on WhatsApp ->'
  },
  de: {
    badge: '24H WERK-DIREKTSERVICE',
    title: 'EXW-Staffelpreise, 24h-Vektorvorschau oder Muster?',
    desc: 'Hinterlassen Sie Ihre geschäftliche E-Mail für unsere Preisliste & kostenlose CAD-Vorschau.',
    closeLabel: 'Schließen',
    waLabel: 'Direkt per WhatsApp mit unserem Techniker chatten ->'
  },
  fr: {
    badge: 'ATELIER EXPORT 24H',
    title: 'Besoin des tarifs EXW usine ou d’une maquette 24h ?',
    desc: 'Saisissez votre e-mail pro pour recevoir la grille tarifaire et votre preuve vectorielle.',
    closeLabel: 'Fermer',
    waLabel: 'Discuter sur WhatsApp avec notre ingénieur ->'
  },
  nl: {
    badge: '24U FABRIEKSDESK FUZHOU',
    title: 'EXW-fabrieksprijzen, 24u drukproef of proefmonster nodig?',
    desc: 'Vul eenmaal uw zakelijke e-mail in voor de groothandelsprijslijst & gratis CAD-ontwerp.',
    closeLabel: 'Sluiten',
    waLabel: 'Direct chatten via WhatsApp met onze engineer ->'
  },
  es: {
    badge: 'SOPORTE FÁBRICA 24H',
    title: '¿Necesita precios EXW de fábrica o prueba CAD en 24h?',
    desc: 'Ingrese su email corporativo para recibir el catálogo mayorista y boceto gratuito.',
    closeLabel: 'Cerrar',
    waLabel: 'Chatear directo por WhatsApp con un especialista ->'
  },
  it: {
    badge: 'UFFICIO TECNICO 24H',
    title: 'Servono prezzi EXW di fabbrica o bozza CAD in 24h?',
    desc: 'Inserisci la tua email aziendale per ricevere il listino prezzi e una prova gratuita.',
    closeLabel: 'Chiudi',
    waLabel: 'Chatta su WhatsApp con il nostro tecnico ->'
  },
  pt: {
    badge: 'ATENDIMENTO FÁBRICA 24H',
    title: 'Precisa de tabela EXW, prova vetorial 24h ou amostra?',
    desc: 'Informe seu e-mail comercial para receber o guia de preços e layout CAD gratuito.',
    closeLabel: 'Fechar',
    waLabel: 'Conversar no WhatsApp com nosso engenheiro ->'
  },
  sv: {
    badge: '24H FABRIKSDESK FUZHOU',
    title: 'Behöver du EXW-priser, 24h vektorprov eller varuprov?',
    desc: 'Ange din jobb-e-post för grossistprislista och kostnadsfritt CAD-korrektur.',
    closeLabel: 'Stäng',
    waLabel: 'Chatta direkt på WhatsApp med vår tekniker ->'
  },
  da: {
    badge: '24T FABRIKSDESK FUZHOU',
    title: 'Brug for EXW-fabrikspriser, 24t korrektur eller prøve?',
    desc: 'Indtast din arbejds-e-mail for engrosprisliste og gratis CAD-designudkast.',
    closeLabel: 'Luk',
    waLabel: 'Chat direkte på WhatsApp med vores tekniker ->'
  },
  no: {
    badge: '24T FABRIKKDESK FUZHOU',
    title: 'Trenger du EXW-fabrikkpriser, 24t korrektur eller prøve?',
    desc: 'Skriv inn din bedrifts-e-post for engrosprisliste og gratis CAD-tegning.',
    closeLabel: 'Lukk',
    waLabel: 'Chat direkte på WhatsApp med vår ingeniør ->'
  },
  fi: {
    badge: '24H TEHDASPALVELU FUZHOU',
    title: 'Tarvitsetko EXW-tukku-hinnaston, 24h vedoksen tai näytteen?',
    desc: 'Syötä työsähköpostisi saadaksesi hinnaston ja ilmaisen CAD-vedoksen.',
    closeLabel: 'Sulje',
    waLabel: 'Keskustele WhatsAppissa insinöörimme kanssa ->'
  },
  pl: {
    badge: 'BIURO FABRYKI 24H',
    title: 'Potrzebujesz cen EXW, projektu wektorowego 24h lub próbki?',
    desc: 'Wpisz służbowy e-mail, aby otrzymać cennik hurtowy i bezpłatną wizualizację CAD.',
    closeLabel: 'Zamknij',
    waLabel: 'Napisz bezpośrednio na WhatsApp do inżyniera ->'
  },
  cs: {
    badge: '24H TOVÁRNÍ PODPORA',
    title: 'Potřebujete tovární ceny EXW, 24h náhled nebo vzorek?',
    desc: 'Zadejte firemní e-mail pro velkoobchodní ceník a bezplatný CAD návrh.',
    closeLabel: 'Zavřít',
    waLabel: 'Napište našemu technikovi na WhatsApp ->'
  },
  ru: {
    badge: 'ЗАВОДСКОЙ ОТДЕЛ 24Ч',
    title: 'Нужны цены EXW, 24ч макет или тестовый образец?',
    desc: 'Укажите рабочий email для получения оптового прайс-листа и бесплатного CAD-макета.',
    closeLabel: 'Закрыть',
    waLabel: 'Написать инженеру напрямую в WhatsApp ->'
  },
  ja: {
    badge: '24時間 福州工場直結デスク',
    title: '工場EXW単価表・24時間無料図案・サンプルをご希望ですか？',
    desc: '法人メールアドレス入力で卸売価格表と無料CAD校正をお送りします。',
    closeLabel: '閉じる',
    waLabel: 'WhatsAppで工場エンジニアに直接相談 ->'
  },
  ko: {
    badge: '24시간 푸저우 공장 데스크',
    title: '공장 EXW 단가표, 24시간 무료 시안 또는 샘플이 필요하신가요?',
    desc: '업무용 이메일을 입력하시면 도매 단가표와 무료 CAD 시안을 보내드립니다.',
    closeLabel: '닫기',
    waLabel: 'WhatsApp으로 공정 엔지니어와 바로 상담 ->'
  },
  id: {
    badge: 'LAYANAN PABRIK 24 JAM',
    title: 'Butuh daftar harga EXW, bukti desain 24 jam, atau sampel?',
    desc: 'Masukkan email kerja Anda untuk menerima panduan harga grosir & desain CAD gratis.',
    closeLabel: 'Tutup',
    waLabel: 'Chat langsung via WhatsApp dengan teknisi kami ->'
  },
  ar: {
    badge: 'مكتب مصنع فوتشو 24 ساعة',
    title: 'هل تحتاج إلى أسعار EXW، معاينة تصميم خلال 24 ساعة أو عينة؟',
    desc: 'أدخل بريد العمل للحصول على قائمة أسعار الجملة ومعاينة CAD مجانية.',
    closeLabel: 'إغلاق',
    waLabel: 'تواصل مباشرة عبر واتساب مع مهندسنا ->'
  }
};
