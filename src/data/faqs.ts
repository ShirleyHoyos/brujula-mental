import { siteConfig } from './site';

export interface FaqItem {
  question: string;
  answer: string;
  category: 'citas' | 'modalidades' | 'tarifas' | 'privacidad';
}

export const faqs: FaqItem[] = [
  {
    category: 'citas',
    question: '¿Cómo reservo mi primera sesión?',
    answer:
      'Puedes escribir directamente por WhatsApp Business o completar el formulario de la página "Agendar cita". Te responderé con los horarios disponibles, confirmaremos la modalidad (virtual o presencial) y te enviaré las indicaciones para asegurar tu espacio.',
  },
  {
    category: 'citas',
    question: '¿Qué ocurre en la primera sesión?',
    answer:
      `La primera consulta dura ${siteConfig.sessionDurationDefault} minutos. Conversamos sobre qué te trae a terapia, resolvemos tus dudas y acordamos los objetivos iniciales.`,
  },
  {
    category: 'modalidades',
    question: '¿Cuál es la diferencia entre terapia virtual y presencial?',
    answer:
      `Ambas modalidades tienen la misma duración. La sesión virtual se realiza por videollamada privada. Las citas presenciales en ${siteConfig.office.neighborhood} se coordinan con anticipación, según disponibilidad.`,
  },
  {
    category: 'tarifas',
    question: '¿Cuánto dura cada sesión y cuáles son las tarifas?',
    answer:
      `Las sesiones individuales duran ${siteConfig.sessionDurationDefault} minutos. La primera consulta tiene la misma tarifa que las siguientes según la modalidad. La tarifa base es de ${siteConfig.sessionRates.virtual} por sesión virtual y ${siteConfig.sessionRates.inPerson} por sesión presencial.`,
  },
  {
    category: 'tarifas',
    question: '¿Cuál es la política de cancelación o reprogramación?',
    answer: siteConfig.cancellationPolicy,
  },
  {
    category: 'privacidad',
    question: '¿Las sesiones son confidenciales?',
    answer:
      'Sí. Todo lo conversado en consulta está protegido por el secreto profesional y el código de ética del psicólogo, tanto en modalidad presencial dentro de un consultorio privado como en videollamadas cifradas.',
  },
];
