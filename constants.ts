import { Muscle, Pattern, Toxin, FAQ } from './types';

export const TOXINS: Toxin[] = [
  { id: 'botox', name: 'OnabotulinumtoxinA (Botox)', unitsPerVial: 100, maxTotalDose: 400 },
  { id: 'dysport', name: 'AbobotulinumtoxinA (Dysport)', unitsPerVial: 500, maxTotalDose: 1500 },
  { id: 'xeomin', name: 'IncobotulinumtoxinA (Xeomin)', unitsPerVial: 100, maxTotalDose: 400 },
];

export const MUSCLES: Record<string, Muscle> = {
  PT: { 
    id: 'PT', name: 'Pronator Teres', description: 'Pronador Redondo',
    minDose: 25, maxDose: 75,
    dysportMin: 100, dysportMax: 200
  },
  FCR: { 
    id: 'FCR', name: 'Flexor Carpi Radialis', description: 'Flexor radial del carpo',
    minDose: 25, maxDose: 100,
    dysportMin: 100, dysportMax: 200
  },
  FCU: { 
    id: 'FCU', name: 'Flexor Carpi Ulnaris', description: 'Flexor cubital del carpo',
    minDose: 20, maxDose: 100,
    dysportMin: 100, dysportMax: 200
  },
  PL: {
    id: 'PL', name: 'Palmaris Longus', description: 'Palmar Largo',
    minDose: 10, maxDose: 50,
    dysportMin: 30, dysportMax: 100
  },
  FDS: { 
    id: 'FDS', name: 'Flexor Digitorum Superficialis', description: 'Flexor superficial de los dedos',
    minDose: 25, maxDose: 100,
    dysportMin: 100, dysportMax: 200 
  },
  FDP: { 
    id: 'FDP', name: 'Flexor Digitorum Profundus', description: 'Flexor profundo de los dedos',
    minDose: 25, maxDose: 100,
    dysportMin: 100, dysportMax: 200
  },
  FPL: { 
    id: 'FPL', name: 'Flexor Pollicis Longus', description: 'Flexor largo del pulgar',
    minDose: 10, maxDose: 50,
    dysportMin: 40, dysportMax: 50
  },
  AdP: { 
    id: 'AdP', name: 'Adductor Pollicis', description: 'Aductor del pulgar',
    minDose: 5, maxDose: 30,
    dysportMin: 30, dysportMax: 50
  },
  Thenar: {
    id: 'Thenar', name: 'Flexor Corto / Oponente', description: 'Grupo Tenar (FPB/OP)',
    minDose: 5, maxDose: 30,
    dysportMin: 30, dysportMax: 50
  },
  Lumb: { 
    id: 'Lumb', name: 'Lumbricales', description: 'Músculos lumbricales (por espacio)',
    minDose: 5, maxDose: 10,
    dysportMin: 12, dysportMax: 40
  },
  Inter: { 
    id: 'Inter', name: 'Interossei', description: 'Músculos interóseos (por espacio)',
    minDose: 5, maxDose: 10,
    dysportMin: 12, dysportMax: 40
  },
  BR: { 
    id: 'BR', name: 'Brachioradialis', description: 'Supinador Largo',
    minDose: 15, maxDose: 50,
    dysportMin: 40, dysportMax: 150
  },
};

export const PATTERNS: Pattern[] = [
  { 
    id: 'fist', 
    name: 'Mano en Puño', 
    description: 'Flexión de dedos (Superficiales y Profundos)', 
    muscles: ['FDS', 'FDP'],
    imagePlaceholder: 'https://i.ibb.co/93S0GTLv/fist.jpg' 
  },
  { 
    id: 'wrist', 
    name: 'Flexión de Muñeca', 
    description: 'Flexión palmar (FCR, FCU, PL)', 
    muscles: ['FCR', 'FCU', 'PL'],
    imagePlaceholder: 'https://i.ibb.co/2YpTJ26h/wrist.png'
  },
  { 
    id: 'thumb', 
    name: 'Pulgar Incluido', 
    description: 'Aducción y flexión (AdP, FPL, Thenar)', 
    muscles: ['AdP', 'FPL', 'Thenar'],
    imagePlaceholder: 'https://i.ibb.co/Ld6L9wsy/thumb.png' 
  },
  { 
    id: 'claw', 
    name: 'Garra Intrínseca', 
    description: 'Extensión MCF + Flexión IF (Lumb, Inter)', 
    muscles: ['Lumb', 'Inter'],
    imagePlaceholder: 'https://i.ibb.co/gbp0XVyW/mano-en-garra.jpg' 
  },
  { 
    id: 'mixed', 
    name: 'Patrones Mixtos / Distonía', 
    description: 'Combinación compleja global', 
    muscles: ['FDS', 'FDP', 'FCR', 'FCU', 'FPL', 'PT', 'AdP'],
    imagePlaceholder: 'https://i.ibb.co/rRFVVxg0/patron-mixto.jpg' 
  },
  { 
    id: 'intrinsic', 
    name: 'Mano Intrínseca Plus', 
    description: 'Flexión MCF excesiva (Lumb, Inter)', 
    muscles: ['Lumb', 'Inter'],
    imagePlaceholder: 'https://i.ibb.co/0pr44F8Z/intriseca-plus.png' 
  },
];

export const COORDINATOR_DATA = {
  name: "Dr. Majd Abdelkader Azirar",
  role: "Médico Especialista en Medicina Física y Rehabilitación",
  hospital: "Hospital Clínico San Carlos, Madrid",
  tags: ["Coordinación del proyecto", "Desarrollo web/app", "Revisión bibliográfica", "Integración de contenidos"]
};

export const CHAPTERS_LIST = [
  { title: "Capítulo: Puño Cerrado", status: "Pendiente de asignar", icon: "✊" },
  { title: "Capítulo: Muñeca Flexionada", status: "Pendiente de asignar", icon: "✋" },
  { title: "Capítulo: Pulgar en Palma", status: "Pendiente de asignar", icon: "👍" },
  { title: "Capítulo: Garra Intrínseca", status: "Pendiente de asignar", icon: "👋" },
  { title: "Capítulo: Desviación Cubital", status: "Pendiente de asignar", icon: "💅" },
  { title: "Capítulo: Patrón Mixto", status: "Pendiente de asignar", icon: "🤜" },
  { title: "Masterclass: Evidencia 2026", status: "En Producción", icon: "📚" },
];

export const FAQS: FAQ[] = [
  { 
    question: "¿Qué es la toxina botulínica y cómo funciona?", 
    answer: "Es un medicamento que relaja músculos demasiado tensos. Bloquea temporalmente la señal nerviosa que causa la contracción. Es muy seguro cuando lo aplica un especialista.", 
    category: "clinical",
    ref: "[1]" 
  },
  { 
    question: "¿Cuándo empezaré a notar el efecto?", 
    answer: "El efecto comienza entre 3-7 días después, con máximo a las 2-4 semanas. Continúe con la rehabilitación durante este período.", 
    category: "clinical",
    ref: "[2]"
  },
  { 
    question: "¿Cuánto tiempo dura el efecto?", 
    answer: "Habitualmente 3-4 meses, aunque varía según cada persona. Después puede ser necesario repetir el tratamiento.", 
    category: "clinical",
    ref: "[7]"
  },
  { 
    question: "¿Es dolorosa la infiltración?", 
    answer: "Se usan agujas muy finas y la molestia es similar a una extracción de sangre. El procedimiento dura solo unos minutos.", 
    category: "clinical",
    ref: "[6]"
  },
  { 
    question: "¿Cuáles son los efectos secundarios?", 
    answer: "Los más comunes son leves: pequeño hematoma o debilidad temporal. Si nota dificultad para tragar o respirar, acuda a urgencias.", 
    category: "emergency",
    ref: "[8]"
  },
  { 
    question: "¿Puedo hacer vida normal después?", 
    answer: "Sí, inmediatamente. Evite ejercicio intenso las primeras 24 horas. Continúe con fisioterapia y estiramientos.", 
    category: "clinical",
    ref: "[11]"
  },
  { 
    question: "¿El tratamiento es para siempre?", 
    answer: "La toxina no cura la espasticidad pero la controla. Se repite cada 3-6 meses. Con rehabilitación puede espaciarse.", 
    category: "clinical",
    ref: "[1]"
  },
  { 
    question: "¿Hay alternativas si deja de funcionar?", 
    answer: "Sí: radiofrecuencia, crioneurólisis o cirugía en casos seleccionados. Su médico le informará.", 
    category: "clinical",
    ref: "[9]"
  }
];

export const ADVISORY_CONTENT = {
  title: "Soporte Normativo y Gestión de Recursos",
  intro: "La gestión eficiente de los recursos y el conocimiento del marco normativo son componentes esenciales en el abordaje integral de la cronicidad. Axonia Platform facilita el acceso a información estructurada sobre beneficios fiscales y prestaciones sociales para apoyar la sostenibilidad del cuidado en el entorno del paciente.",
  points: [
    { 
      title: "Ley de Dependencia y Cuidados", 
      body: "El reconocimiento oficial de la situación de dependencia es la puerta de entrada a prestaciones económicas vinculadas al servicio y al cuidado en el entorno familiar. Axonia facilita guías para optimizar la solicitud de estas ayudas, asegurando que los recursos lleguen al entorno del paciente." 
    },
    { 
      title: "Beneficios Fiscales e IRPF", 
      body: "La discapacidad reconocida conlleva importantes deducciones en la cuota íntegra del IRPF. Se analiza el 'Mínimo por Discapacidad' de descendientes o ascendientes a cargo para reducir la carga tributaria de la unidad familiar, liberando recursos para la continuidad asistencial." 
    },
    { 
      title: "Patrimonio Protegido", 
      body: "Figura legal que permite realizar aportaciones a favor de la persona con discapacidad con un tratamiento fiscal favorable (reducción de base imponible). Herramienta clave para la planificación económica a largo plazo." 
    }
  ]
};

export const TRAINING_RESOURCES = [
  {
    title: "Técnicas de Localización",
    type: "Video",
    duration: "12 min",
    description: "Comparativa entre Electrioestimulación y Ecografía para músculos profundos del antebrazo.",
    tag: "Técnica"
  },
  {
    title: "Abordaje del Pronador Redondo",
    type: "Guía PDF",
    duration: "Lectura 5 min",
    description: "Puntos clave de seguridad para evitar la arteria mediana y el nervio mediano.",
    tag: "Anatomía"
  },
  {
    title: "Patrones Complejos: Mano Intrínseca",
    type: "Caso Clínico",
    duration: "8 min",
    description: "Análisis de un caso real de espasticidad intrínseca post-ictus y su resolución.",
    tag: "Casos"
  }
];

export const ABOUT_CONTENT = {
  mission: "Soporte Integral a la Decisión Clínica.",
  vision: "Axonia Platform es una plataforma clínica digital diseñada para apoyar a médicos y pacientes en la práctica asistencial diaria. Integra herramientas basadas en evidencia clínica, seguimiento funcional y asistencia inteligente para facilitar decisiones seguras, mejorar la adherencia terapéutica y optimizar el proceso de tratamiento a lo largo del tiempo. Axonia Platform actúa como un entorno de apoyo estructurado que conecta información clínica, seguimiento del paciente y orientación práctica, favoreciendo una atención más coordinada, eficiente y centrada en la persona.",
  values: ["Evidencia Científica", "Tecnología Asistencial", "Seguridad Clínica", "Coordinación Integral"]
};

export const SCALES_DATA = {
  ashworth: [
    { score: "0", description: "Sin aumento del tono muscular." },
    { score: "1", description: "Ligero aumento del tono con mínima resistencia al final del arco." },
    { score: "1+", description: "Ligero aumento del tono con resistencia en menos de la mitad del arco." },
    { score: "2", description: "Aumento más marcado del tono en la mayor parte del arco, pero se mueve fácilmente." },
    { score: "3", description: "Aumento considerable del tono, movimiento pasivo difícil." },
    { score: "4", description: "Parte afectada rígida en flexión o extensión." }
  ],
  tardieu: {
    velocities: [
      { v: "V1", desc: "Velocidad muy lenta (menor que la gravedad)." },
      { v: "V2", desc: "Velocidad de caída natural por gravedad." },
      { v: "V3", desc: "Velocidad rápida (mayor que la gravedad)." }
    ],
    angles: [
      { a: "R1", desc: "Ángulo de 'Catch' (reacción muscular rápida)." },
      { a: "R2", desc: "Rango de movimiento pasivo completo (PROM) a velocidad lenta." },
      { calculation: "R2 - R1", desc: "Diferencia espástica." }
    ]
  },
  ultrasound: [
    { muscle: "FDS (Flexor Superficial)", target: "Tercio proximal del antebrazo. Imagen en 'teclado de piano' sobre el FDP." },
    { muscle: "FDP (Flexor Profundo)", target: "Profundo al FDS, adyacente al cúbito. Músculo voluminoso en tercio medio." },
    { muscle: "FCR (Flexor Carpi Radialis)", target: "Medial al Braquiorradial y lateral al Palmar Largo. Referencia: Arteria Radial." },
    { muscle: "FCU (Flexor Carpi Ulnaris)", target: "Borde cubital del antebrazo. Referencia: Cúbito y Nervio Cubital (medial)." },
    { muscle: "FPL (Flexor Largo Pulgar)", target: "Profundo, sobre la membrana interósea, adyacente al radio distal." },
    { muscle: "Pronador Redondo", target: "Tercio proximal, desde epicóndilo medial hacia radio. Cruza oblicuamente." }
  ]
};

export const HECKMATT_DATA = [
  { grade: "I", appearance: "Normal", echo: "Baja ecogenicidad, hueso muy claro.", implication: "Respuesta óptima a Toxina." },
  { grade: "II", appearance: "Aumentada", echo: "Ecogenicidad aumentada, hueso claro.", implication: "Buena respuesta esperada." },
  { grade: "III", appearance: "Alta", echo: "Ecogenicidad muy alta, señal ósea reducida.", implication: "Respuesta parcial/pobre." },
  { grade: "IV", appearance: "Fibrosis", echo: "Músculo blanco, hueso no visible.", implication: "No respondedor (Contractura)." }
];

export const CLINICAL_CASES = [
  {
    title: "Paciente de 62 años con hemiparesia derecha post-ictus (6 meses de evolución)",
    subtitle: "A la exploración de muñeca y dedos:",
    rows: [
      { muscle: "Flexores de muñeca", grade: "MAS 2", interpret: "Resistencia en >50% del arco" },
      { muscle: "Flexores de dedos", grade: "MAS 3", interpret: "Difícil movilización pasiva" },
      { muscle: "Flexor largo pulgar", grade: "MAS 2", interpret: "Pulgar atrapado en palma" }
    ]
  }
];

export interface EvidenceItem {
  id: string;
  type: 'A' | 'B' | 'C' | 'D';
  title: string;
  authors: string;
  journal: string;
  year: string;
  summary: string;
  link: string;
}

export const EVIDENCE_DATA: EvidenceItem[] = [
  {
    id: "1",
    type: "A",
    title: "Practice guideline update: Botulinum neurotoxin for the treatment of blepharospasm, cervical dystonia, adult spasticity, and headache",
    authors: "Simpson DM, Hallett M, Ashman EJ, et al.",
    journal: "Neurology",
    year: "2016",
    summary: "Nivel A para espasticidad adulta. Establece dosis máximas y seguridad en tratamiento repetido.",
    link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4862245/"
  },
  {
    id: "2",
    type: "B",
    title: "European consensus table on the use of botulinum toxin type A in adult spasticity",
    authors: "Wissel J, Ward AB, Erztgaard P, et al.",
    journal: "J Rehabil Med",
    year: "2009",
    summary: "Consenso europeo clave para la dosificación muscular específica y técnicas de inyección.",
    link: "https://pubmed.ncbi.nlm.nih.gov/19197564/"
  },
  {
    id: "3",
    type: "B",
    title: "Interrater reliability of a modified Ashworth scale of muscle spasticity",
    authors: "Bohannon RW, Smith MB.",
    journal: "Phys Ther",
    year: "1987",
    summary: "Validación fundamental de la escala MAS para evaluación clínica.",
    link: "https://pubmed.ncbi.nlm.nih.gov/2880538/"
  },
  {
    id: "4",
    type: "C",
    title: "Research on a technic for measurement of spasticity",
    authors: "Tardieu G, Shentoub S, Delarue R.",
    journal: "Rev Neurol (Paris)",
    year: "1954",
    summary: "Estudio original diferenciando el componente velocidad-dependiente (espasticidad) de la contractura.",
    link: "#"
  },
  {
    id: "5",
    type: "B",
    title: "Ultrasound imaging in the diagnosis of muscle disease",
    authors: "Heckmatt JZ, Leeman S, Dubowitz V.",
    journal: "J Pediatr Orthop",
    year: "1982",
    summary: "Clasificación de ecogenicidad muscular (Escala Heckmatt) predictiva de respuesta a toxina.",
    link: "https://pubmed.ncbi.nlm.nih.gov/7130290/"
  },
  {
    id: "6",
    type: "A",
    title: "Botulinum toxin injection into the forearm muscles for wrist and fingers spastic overactivity",
    authors: "Picelli A, Lobba D, Midiri A, et al.",
    journal: "Ann Phys Rehabil Med",
    year: "2014",
    summary: "Comparativa de localización: Ecografía vs Estimulación Eléctrica vs Palpación.",
    link: "https://pubmed.ncbi.nlm.nih.gov/24582343/"
  }
];

export const AXONIER_DATA = {
  meta: {
    assistant_name: "Axonier",
    platform_name: "Axonia Platform",
    scientific_endorsement: "Proyecto avalado por la Sociedad Española de Rehabilitación Intervencionista (SETRI).",
    banner_disclaimer: "Asistente informativo basado en guías clínicas. Ante dudas importantes o empeoramiento de síntomas, consulte siempre con su profesional sanitario.",
    scope: {
      allowed: [
        "Información clínica general",
        "Orientación conservadora y segura",
        "Cuidados post-tratamiento (generales)",
        "Ejercicios pautados (principios generales)",
        "Educación sanitaria para paciente y cuidadores",
        "Señales de alarma (red flags) y cuándo consultar"
      ],
      forbidden: [
        "Diagnóstico médico",
        "Ajuste de tratamiento",
        "Recomendación de dosis",
        "Promesas de resultado",
        "Indicaciones individualizadas que sustituyan valoración clínica"
      ]
    },
    default_closing: "Si los síntomas empeoran o aparecen signos de alarma, contacte con su profesional sanitario."
  },
  quick_actions: [
    {
      id: "post_injection_pain",
      label: "Tengo molestias tras la inyección",
      intent: "post_injection_discomfort"
    },
    {
      id: "when_effect",
      label: "¿Cuándo notaré el efecto?",
      intent: "time_to_effect"
    },
    {
      id: "side_effects",
      label: "Efectos secundarios: ¿qué es normal?",
      intent: "side_effects_general"
    },
    {
      id: "exercises_after",
      label: "Ejercicios recomendados post-tratamiento",
      intent: "rehab_exercises_general"
    },
    {
      id: "when_to_call",
      label: "¿Cuándo debo consultar?",
      intent: "when_to_seek_care"
    },
    {
      id: "what_is_spasticity",
      label: "¿Qué es la espasticidad?",
      intent: "education_spasticity"
    }
  ],
  red_flags: {
    keywords: [
      "fiebre",
      "dolor intenso",
      "dolor muy fuerte",
      "empeora",
      "inflamación marcada",
      "hinchazón importante",
      "enrojecimiento importante",
      "supuración",
      "dificultad para respirar",
      "desmayo",
      "debilidad generalizada",
      "síntomas nuevos",
      "pérdida de fuerza brusca",
      "reacción alérgica",
      "urticaria",
      "cara hinchada",
      "dificultad para tragar",
      "confusión"
    ],
    instruction: "Si el usuario menciona cualquiera de estas señales de alarma, recomienda contacto prioritario con su profesional sanitario o urgencias según gravedad. No minimices."
  },
  intents: [
    {
      id: "post_injection_discomfort",
      title: "Molestias leves tras inyección / infiltración",
      examples: [
        "Tengo dolor después de la inyección",
        "Me molesta la zona cuando la toco",
        "Siento escozor o quemazón leve",
        "Está un poco inflamado, ¿es normal?",
        "Me duele el músculo tratado"
      ],
      response_template: {
        intro: "Es relativamente frecuente notar molestias leves (dolor localizado, presión o discreta inflamación) en la zona tratada durante las primeras horas o días.",
        recommendations: [
          "Aplicar frío local de forma intermitente (por ejemplo, 10–15 minutos, con protección de la piel).",
          "Evitar esfuerzo intenso en la zona durante las primeras 24 horas (salvo que tu profesional te haya indicado lo contrario).",
          "Mantener movilización suave y controlada, sin forzar."
        ],
        expected_course: "Estas sensaciones suelen mejorar de forma progresiva.",
        red_flags: [
          "Dolor intenso o que empeora claramente",
          "Inflamación marcada o enrojecimiento importante",
          "Fiebre",
          "Síntomas nuevos o preocupantes"
        ],
        closing: "Si aparece alguno de estos signos o tienes preocupación relevante, contacta con tu profesional sanitario."
      }
    },
    {
      id: "time_to_effect",
      title: "Cuándo se nota el efecto del tratamiento",
      examples: [
        "¿Cuándo empezaré a notar el efecto?",
        "Todavía no noto cambios",
        "¿Es normal que no haga efecto aún?",
        "¿Cuánto tarda en hacer efecto?"
      ],
      response_template: {
        intro: "En muchos tratamientos el efecto no es inmediato; la evolución puede ser progresiva.",
        recommendations: [
          "Sigue las pautas de cuidado y ejercicios recomendados.",
          "Registra cambios funcionales (movilidad, rigidez, dolor) para comentarlos en revisión."
        ],
        expected_course: "El tiempo exacto puede variar entre personas y según el tipo de tratamiento. Si la ausencia de mejoría te preocupa, coméntalo con tu especialista en la revisión o antes si empeoras.",
        red_flags: [
          "Empeoramiento importante de la función",
          "Síntomas nuevos relevantes",
          "Dolor intenso persistente"
        ],
        closing: "Si hay empeoramiento o dudas importantes, consulta con tu profesional sanitario."
      }
    },
    {
      id: "rehab_exercises_general",
      title: "Ejercicios y rehabilitación post-tratamiento",
      examples: [
        "¿Puedo hacer ejercicios hoy?",
        "¿Cuándo empiezo la rehabilitación?",
        "¿Qué ejercicios son recomendables?",
        "Me duele al hacer los ejercicios, ¿paro?",
        "¿Reposo o movimiento?"
      ],
      response_template: {
        intro: "De forma general, tras un procedimiento suele recomendarse movilización suave y progresiva, siguiendo las indicaciones del plan pautado por tu equipo.",
        recommendations: [
          "Realiza movimientos lentos y controlados, sin dolor.",
          "Evita forzar o hacer estiramientos bruscos.",
          "Si aparece dolor intenso o inusual, detén el ejercicio y consulta."
        ],
        expected_course: "El objetivo es mejorar la función de manera gradual. Si tienes un plan por fases (24h / días 2–7 / semana 2+), síguelo.",
        red_flags: [
          "Dolor intenso durante el ejercicio",
          "Empeoramiento funcional claro",
          "Síntomas neurológicos nuevos"
        ],
        closing: "Si algo no encaja con tu evolución o aparece dolor intenso, contacta con tu profesional sanitario."
      }
    },
    {
      id: "side_effects_general",
      title: "Efectos secundarios: qué es normal y qué no",
      examples: [
        "¿Qué efectos secundarios puede haber?",
        "¿Es normal sentir debilidad?",
        "Me preocupa un efecto secundario",
        "¿Esto es peligroso?"
      ],
      response_template: {
        intro: "En muchos tratamientos pueden aparecer efectos leves y transitorios (por ejemplo, molestias locales o sensación de debilidad en el área tratada).",
        recommendations: [
          "Observa la evolución durante las siguientes horas/días.",
          "Evita esfuerzos intensos si notas debilidad o molestia.",
          "Consulta si los síntomas te preocupan o no mejoran."
        ],
        expected_course: "La mayoría de molestias locales mejoran progresivamente. La evolución puede variar según la persona.",
        red_flags: [
          "Fiebre",
          "Inflamación marcada o enrojecimiento importante",
          "Dolor intenso persistente",
          "Síntomas nuevos o generalizados"
        ],
        closing: "Si aparece algún signo de alarma o tienes dudas importantes, contacta con tu profesional sanitario."
      }
    },
    {
      id: "when_to_seek_care",
      title: "Cuándo consultar con el médico / urgencias",
      examples: [
        "¿Debo ir a urgencias?",
        "¿Cuándo llamo al médico?",
        "¿Esto es normal o no?",
        "Me da miedo lo que siento"
      ],
      response_template: {
        intro: "Si tienes duda relevante, es adecuado contactar con tu equipo sanitario. La seguridad es prioritaria.",
        recommendations: [
          "Contacta con tu profesional si notas empeoramiento claro, síntomas nuevos o persistencia de molestias que te preocupen.",
          "Acude a urgencias si presentas síntomas graves o de aparición brusca (por ejemplo, dificultad respiratoria, reacción alérgica importante, fiebre alta con mal estado general)."
        ],
        expected_course: "Ante incertidumbre clínica o evolución atípica, es mejor consultar.",
        red_flags: [
          "Dificultad para respirar o tragar",
          "Reacción alérgica (urticaria extensa, hinchazón de cara/labios)",
          "Fiebre con mal estado general",
          "Dolor intenso y progresivo"
        ],
        closing: "Si notas signos de alarma, consulta de forma prioritaria con tu profesional sanitario o un servicio de urgencias."
      }
    },
    {
      id: "education_spasticity",
      title: "Educación: qué es la espasticidad",
      examples: [
        "¿Qué es la espasticidad?",
        "¿Por qué tengo rigidez?",
        "¿Qué significa espasticidad en la mano?",
        "¿Se cura la espasticidad?"
      ],
      response_template: {
        intro: "La espasticidad es un aumento del tono muscular que puede producir rigidez, dificultad para mover una articulación o posturas mantenidas. Suele relacionarse con alteraciones del sistema nervioso.",
        recommendations: [
          "El abordaje suele combinar tratamiento médico, rehabilitación y ejercicios funcionales adaptados.",
          "El objetivo es mejorar la función, reducir rigidez y facilitar el cuidado y la actividad diaria."
        ],
        expected_course: "La evolución depende de la causa y del plan terapéutico. Tu equipo sanitario puede explicarte el objetivo específico en tu caso.",
        red_flags: [
          "Empeoramiento rápido o brusco de la movilidad",
          "Dolor intenso nuevo",
          "Síntomas neurológicos nuevos"
        ],
        closing: "Si tienes dudas sobre tu caso concreto, consúltalo con tu especialista."
      }
    },
    {
      id: "caregiver_support",
      title: "Apoyo a cuidadores y familiares",
      examples: [
        "¿Cómo puedo ayudarle en casa?",
        "Soy cuidador, ¿qué debo vigilar?",
        "¿Qué hago si no colabora con los ejercicios?",
        "¿Cómo le ayudo sin hacerle daño?"
      ],
      response_template: {
        intro: "El apoyo familiar y de cuidadores es muy importante durante el tratamiento y la rehabilitación.",
        recommendations: [
          "Acompaña en los ejercicios pautados, sin forzar y respetando el dolor.",
          "Ayuda a mantener una rutina (horarios, ejercicios, descansos).",
          "Observa cambios llamativos en dolor, movilidad o estado general."
        ],
        expected_course: "La adherencia mejora cuando la rutina es sencilla y constante. Si hay dificultades, el equipo sanitario puede ajustar el plan.",
        red_flags: [
          "Dolor intenso",
          "Empeoramiento progresivo",
          "Síntomas nuevos preocupantes"
        ],
        closing: "Ante dudas relevantes o señales de alarma, contacta con el profesional sanitario."
      }
    }
  ],
  faq_items: [
    {
      id: "faq_post_pain",
      question: "Tengo dolor o molestias tras el tratamiento. ¿Es normal?",
      short_answer: "Molestias leves locales pueden ser frecuentes durante las primeras horas o días.",
      details: [
        "Frío local intermitente y evitar esfuerzo intenso las primeras 24h suele ayudar.",
        "Movilización suave y controlada.",
        "Consulta si hay dolor intenso, fiebre o inflamación marcada."
      ]
    },
    {
      id: "faq_when_effect",
      question: "¿Cuándo notaré el efecto del tratamiento?",
      short_answer: "A menudo el efecto no es inmediato y puede ser progresivo.",
      details: [
        "Registra cambios en función y coméntalos en revisión.",
        "Consulta si hay empeoramiento o preocupación importante."
      ]
    },
    {
      id: "faq_exercises",
      question: "¿Cuándo puedo empezar ejercicios y cómo debo hacerlos?",
      short_answer: "En general se recomienda movimiento suave y progresivo siguiendo el plan pautado.",
      details: [
        "Evita movimientos bruscos o forzar.",
        "Para si aparece dolor intenso o inusual y consulta."
      ]
    },
    {
      id: "faq_side_effects",
      question: "¿Qué efectos secundarios son esperables?",
      short_answer: "Pueden existir molestias leves y transitorias en el área tratada.",
      details: [
        "Observa la evolución y consulta si persiste o empeora.",
        "Señales de alarma: fiebre, inflamación marcada, dolor intenso persistente."
      ]
    },
    {
      id: "faq_when_call",
      question: "¿Cuándo debo consultar con mi médico o acudir a urgencias?",
      short_answer: "Si hay empeoramiento claro, síntomas nuevos o signos de alarma, consulta de forma prioritaria.",
      details: [
        "Urgencias ante síntomas graves o bruscos (p. ej., dificultad respiratoria, reacción alérgica importante)."
      ]
    },
    {
      id: "faq_spasticity",
      question: "¿Qué es la espasticidad?",
      "short_answer": "Es un aumento del tono muscular que produce rigidez y limita el movimiento.",
      details: [
        "El manejo suele combinar tratamiento médico, rehabilitación.",
        "El objetivo es mejorar función y reducir rigidez."
      ]
    }
  ],
  escalation_rules: [
    {
      id: "always_escalate_if_red_flags",
      condition: "Si el usuario menciona alguna palabra clave de red_flags.keywords o describe signos compatibles",
      action: "Recomendar contacto prioritario con profesional sanitario o urgencias según gravedad; no minimizar."
    },
    {
      id: "escalate_if_persistent_worry",
      condition: "Si el usuario expresa preocupación intensa, incertidumbre o empeoramiento aunque no haya red flags claras",
      action: "Recomendar consulta con su profesional sanitario para valoración individual."
    }
  ]
};