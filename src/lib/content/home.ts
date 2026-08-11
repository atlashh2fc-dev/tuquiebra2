/**
 * Contenido de la página de inicio.
 * TEXTO LITERAL del sitio vigente https://tuquiebra.cl/ — no debe alterarse.
 */

export const hero = {
  titleLines: ["Te ayudamos a declarar tu", "empresa en quiebra"],
  subtitle:
    "Nuestro equipo de abogados especialistas en quiebras está listo para brindarte asesoría legal experta.",
  bullets: [
    "Liquidación voluntaria",
    "Liquidación forzosa",
    "Reorganización",
    "Tercería de bienes",
  ],
  primaryCta: { label: "SOLICITAR ASESORIA", href: "/contacto" },
  whatsappCta: { label: "WHATSAPP" },
} as const;

export const servicesSection = {
  eyebrow: "NUESTROS SERVICIOS",
  title: "DESCUBRE CÓMO TE PODEMOS AYUDAR",
  cta: "MÁS INFORMACIÓN",
} as const;

export const midCta = {
  title: "CONVERSEMOS SOBRE TU CASO",
  subtitle: "REALIZA TU CONSULTA Y RECIBE NUESTRA ORIENTACIÓN",
  cta: { label: "SOLICITAR ASESORÍA", href: "/contacto" },
} as const;

export type BenefitTab = {
  id: string;
  label: string;
  items: { title: string; description: string }[];
};

export const benefits = {
  eyebrow: "BENEFICIOS",
  titleLines: ["¿QÚE PUEDES LOGRAR CON", "NUESTROS SERVICIOS?"],
  tabs: [
    {
      id: "reorganizacion",
      label: "REORGANIZACIÓN",
      items: [
        {
          title: "CONTINUIDAD EMPRESARIAL",
          description:
            "Evita la quiebra y permite la continuidad operativa de tu empresa.",
        },
        {
          title: "PROTECCIÓN LEGAL",
          description:
            "Evita quiebras, demandas y desalojos, manteniendo contratos vigentes y suspendiendo procesos legales.",
        },
        {
          title: "CONSERVACIÓN DE DERECHOS COMERCIALES",
          description:
            "Continuidad de derechos en registros y licitaciones. Protección inicial de 90 días, ampliable con apoyo de acreedores.",
        },
      ],
    },
    {
      id: "terceria-de-bienes",
      label: "TERCERÍA DE BIENES",
      items: [
        {
          title: "PROTECCIÓN DE BIENES",
          description:
            "Brinda protección completa a los bienes del tercero y libera de responsabilidades financieras indebidas.",
        },
        {
          title: "LIBERACIÓN DE RESPONSABILIDAD",
          description:
            "Al demostrar que los bienes no son del deudor, el tercero queda exento de cualquier responsabilidad financiera relacionada con la deuda.",
        },
        {
          title: "AMPARO LEGAL",
          description:
            "Proporciona un amparo legal sólido para personas ajenas a una deuda que desean evitar que sus bienes sean embargados injustamente.",
        },
      ],
    },
    {
      id: "liquidacion-voluntaria",
      label: "LIQUIDACIÓN VOLUNTARIA",
      items: [
        {
          title: "ELIMINACIÓN DE DEUDAS",
          description:
            "Liberación de las cargas financieras que te permiten recuperar tu estabilidad económica.",
        },
        {
          title: "SALIR DEL INFORME ‘DICOM’",
          description:
            "Supresión de registros negativos, lo que te da una segunda oportunidad para acceder a servicios financieros.",
        },
        {
          title: "RE-HABILITACIÓN FINANCIERA",
          description:
            "Restauración de tu salud financiera, permitiéndote volver a empezar en mejores condiciones.",
        },
      ],
    },
  ] satisfies BenefitTab[],
} as const;

export const estudio = {
  eyebrow: "NUESTRO ESTUDIO",
  paragraphs: [
    "En este espacio, tendrás todo lo que requieres para llevar a cabo tus liquidaciones de forma ágil, precisa y confiable.",
    "Nuestro equipo de abogados especialistas en quiebras de empresas está comprometido a brindarte el mejor servicio, guiándote en cada paso del proceso para lograr resultados óptimos.",
    "Trabajamos con un enfoque personalizado, adaptándonos a las necesidades específicas de cada cliente. Nuestra misión es facilitar tus trámites y brindarte soluciones a medida.",
  ],
  cta: { label: "SOLICITAR ASESORÍA", href: "/contacto" },
  teamLink: { label: "¡Conoce a nuestro equipo!" },
  image: "/images/plates/estudio.png",
} as const;

export type Faq = { question: string; answer: string[] };

export const faq = {
  eyebrow: "PREGUNTAS FRECUENTES",
  title: "CONOCE LAS RESPUESTAS A LAS CONSULTAS MÁS COMUNES",
  cta: { label: "SOLICITAR ASESORÍA", href: "/contacto" },
  items: [
    {
      question:
        "¿Cuáles son las señales comunes de que mi situación financiera podría requerir asistencia legal?",
      answer: [
        "Es fundamental estar atento a signos de advertencia, como la incapacidad de pagar tus deudas de manera oportuna, amenazas de demandas, embargos de bienes, o un crecimiento insostenible de deudas e intereses. Cuando enfrentas estas situaciones, es prudente buscar asesoramiento legal para evaluar tus opciones y proteger tus intereses financieros. Un abogado especialista en quiebras puede ayudarte a entender tus derechos y responsabilidades, y a considerar estrategias para mitigar riesgos legales.",
        "Si requieres ayuda para enfrentar una situación financiera crítica, no dudes en contactarnos.",
      ],
    },
    {
      question:
        "¿Cuáles son los beneficios de contar con representación legal en asuntos financieros y de quiebra?",
      answer: [
        "La representación legal en asuntos financieros y de quiebra ofrece numerosos beneficios. Un abogado especializado puede brindarte orientación y asesoramiento experto en la toma de decisiones críticas, lo que te permite entender tus derechos, responsabilidades y opciones legales de manera más clara. Además, un abogado puede ayudarte a negociar con acreedores, evitar demandas y pérdida de activos, y en el caso de empresas, facilitar procesos de reorganización que permitan la continuidad de la operación. La representación legal sólida y efectiva puede ser una pieza fundamental para superar situaciones financieras difíciles con éxito y minimizar riesgos legales.",
        "Si buscas asesoría y representación legal experta, somos lo que estás buscando.",
      ],
    },
    {
      question: "¿Una empresa se puede declarar en quiebra?",
      answer: [
        "Sí, una empresa puede declararse en quiebra cuando enfrenta dificultades financieras que le impiden cumplir con sus deudas. Este proceso puede implicar la liquidación de activos para pagar a los acreedores o la reorganización bajo protección legal, permitiendo a la empresa continuar operando mientras trabaja en un plan de pago de deudas. Antes de tomar esta decisión, es esencial buscar asesoramiento de abogados especialistas en quiebras de empresas, debido a las implicaciones legales y financieras significativas que conlleva este procedimiento.",
        "Si necesitas ayuda para declarar tu empresa en quiebra y librarte de las deudas, contáctanos.",
      ],
    },
    {
      question:
        "¿Qué pasos iniciales debo tomar si enfrento dificultades financieras en mi empresa?",
      answer: [
        "Cuando una empresa se enfrenta a dificultades financieras, los primeros pasos son críticos. La evaluación de la situación financiera actual es esencial, lo que implica analizar deudas, activos, ingresos y gastos. Luego, buscar asesoramiento legal es aconsejable para determinar las opciones disponibles y sus implicaciones. Un abogado especialista en quiebras de empresas puede ayudar a diseñar un plan de acción, que podría incluir la reestructuración de deudas, la negociación con acreedores o la consideración de estrategias legales para proteger activos.",
        "Para obtener orientación experta para sacar a tu empresa de las dificultades financieras, contáctanos sin compromiso.",
      ],
    },
    {
      question:
        "¿Cúales son los riesgos legales de no abordar adecuadamente una crisis financiera?",
      answer: [
        "Cuando una empresa se enfrenta a dificultades financieras, los primeros pasos son críticos. La evaluación de la situación financiera actual es esencial, lo que implica analizar deudas, activos, ingresos y gastos. Luego, buscar asesoramiento legal es aconsejable para determinar las opciones disponibles y sus implicaciones. Un abogado especialista en quiebras de empresas puede ayudar a diseñar un plan de acción, que podría incluir la reestructuración de deudas, la negociación con acreedores o la consideración de estrategias legales para proteger activos.",
        "Para obtener orientación experta para sacar a tu empresa de las dificultades financieras, contáctanos sin compromiso.",
      ],
    },
  ] satisfies Faq[],
} as const;

export const finalCta = {
  title: "¿REQUIERES LA ASESORÍA DE NUESTRO ESTUDIO?",
  subtitle:
    "Contáctanos y encuentra soluciones efectivas para tus problemas financieros.",
  cta: { label: "CONTACTAR", href: "/contacto" },
} as const;
