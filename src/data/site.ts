export interface OfficeLocation {
  label: string;
  neighborhood: string;
  address?: string;
  reference?: string;
  mapsUrl?: string;
  city: string;
  country: string;
}

export interface SiteConfig {
  brandName: string;
  soloPracticeTitle: string;
  teamPracticeTitle: string;
  tagline: string;
  description: string;
  language: string;
  locale: string;
  currencyLabel: string;
  sessionDurationDefault: number;
  sessionRates: {
    virtual: string;
    inPerson: string;
  };
  schedules: {
    days: string;
    hours: string;
    note: string;
  }[];
  cancellationPolicy: string;
  whatsapp: {
    phoneE164: string; // Solo dígitos con código de país
    displayPhone: string;
    defaultMessage: string;
  };
  instagram: {
    handle: string;
    url: string;
  } | null;
  office: OfficeLocation;
  seo: {
    defaultOgImage: string;
    googleSiteVerification: string; // Pegar código meta de Google Search Console
    gaMeasurementId: string; // Opcional: ej. "G-XXXXXXXXXX"
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Brújula Mental',
  soloPracticeTitle: 'Psicóloga clínica',
  teamPracticeTitle: 'Equipo de Psicología Clínica',
  tagline: 'Un espacio seguro, cercano y profesional para cuidar tu bienestar emocional.',
  description:
    'Atención psicológica para niños, adolescentes, jóvenes y adultos en modalidad virtual y presencial. Acompañamiento profesional basado en evidencia para ansiedad, estrés, duelo y procesos de cambio personal.',
  language: 'es',
  locale: 'es_PE',
  currencyLabel: 'S/',
  sessionDurationDefault: 60,
  sessionRates: {
    virtual: 'S/ 100',
    inPerson: 'S/ 130',
  },
  schedules: [
    {
      days: 'Lunes a viernes',
      hours: '9:00 a. m. – 8:00 p. m.',
      note: 'Atención virtual. Las citas presenciales dependen de la disponibilidad del consultorio.',
    },
    {
      days: 'Sábados',
      hours: '9:00 a. m. – 1:00 p. m.',
      note: 'Cupos limitados con reserva previa.',
    },
  ],
  cancellationPolicy:
    'Las citas pueden reprogramarse o cancelarse sin costo con al menos 24 horas de anticipación. Las ausencias sin aviso previo se consideran sesión realizada para respetar el tiempo reservado y la disponibilidad del consultorio.',
  whatsapp: {
    phoneE164: '51986625219',
    displayPhone: '+51 986 625 219',
    defaultMessage:
      'Hola, vi tu página web y me gustaría consultar disponibilidad para agendar una primera sesión.',
  },
  instagram: null,
  office: {
    label: 'Consultorio Presencial (atención con cita previa)',
    neighborhood: 'Jesús María',
    city: 'Lima',
    country: 'PE',
  },
  seo: {
    defaultOgImage: '/images/og-default.svg',
    googleSiteVerification: '',
    gaMeasurementId: '',
  },
};

export interface WhatsAppOptions {
  service?: string;
  modality?: string;
  schedule?: string;
  name?: string;
  source?: string;
  customText?: string;
}

/**
 * Construye un enlace de WhatsApp Business con mensaje prellenado contextual
 * para facilitar el seguimiento de consultas (Pasos 4, 5 y 7).
 */
export function buildWhatsAppUrl(options: WhatsAppOptions = {}): string {
  const { service, modality, schedule, name, source, customText } = options;

  let text = siteConfig.whatsapp.defaultMessage;

  if (customText) {
    text = customText;
  } else if (service || modality || schedule || name) {
    const parts: string[] = ['Hola, te escribo desde tu página web.'];
    if (name) parts.push(`Mi nombre es ${name}.`);
    if (service) parts.push(`Me interesa el servicio de: ${service}.`);
    if (modality) parts.push(`Modalidad preferida: ${modality}.`);
    if (schedule) parts.push(`Horario aproximado: ${schedule}.`);
    if (source) parts.push(`(Llegué por: ${source})`);
    parts.push('¿Podrías compartirme disponibilidad?');
    text = parts.join(' ');
  }

  const cleanPhone = siteConfig.whatsapp.phoneE164.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
