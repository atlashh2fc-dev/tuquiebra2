/** Contenido de las páginas históricas de servicio, revisado para comunicar
 * alternativas y efectos posibles sin prometer resultados particulares. */

export type Highlight = { title: string; description: string };

export type Service = {
  slug: string;
  /** Ruta original en WordPress, se mantiene como redirect 301. */
  legacyPath: string;
  navLabel: string;
  /** Título corto usado en la card de la home. */
  cardTitle: string;
  /** Bajada usada en la card de la home. */
  cardDescription: string;
  cardImage: string;
  /** Lámina arquitectónica vectorial, usada como imagen principal. */
  plate: string;
  /**
   * Ejes de comparación de la página /servicios. No son contenido nuevo:
   * cada valor está extraído de la descripción literal del sitio original,
   * resumido para poder confrontarse en una matriz.
   */
  matriz: {
    quienInicia: string;
    aplicaA: string;
    objetivo: string;
    resultado: string;
  };
  heroTitleLines: string[];
  heroSubtitleLines: string[];
  heroKicker: string;
  leyTitle: string;
  leyParagraphs: string[];
  leyIntro: string;
  leyHighlights: Highlight[];
  leyCta: string;
  benefitsTitleLines: string[];
  benefitsSubtitle?: string;
  benefits: Highlight[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "liquidacion-voluntaria",
    legacyPath: "/liquidacion_voluntaria",
    navLabel: "Liquidación Voluntaria",
    cardTitle: "LIQUIDACIÓN VOLUNTARIA",
    cardDescription:
      "La Liquidación Voluntaria es un proceso iniciado por el deudor, ya sea una empresa o una persona con dificultades financieras, para resolver problemas de insolvencia o sobreendeudamiento. Ofrecemos apoyo y asesoría durante todo el proceso.",
    cardImage: "/images/servicios/liquidacion-voluntaria.jpg",
    plate: "/images/plates/servicio-01.png",
    matriz: {
      quienInicia: "El deudor",
      aplicaA: "Empresas y personas con dificultades financieras",
      objetivo: "Resolver insolvencia o sobreendeudamiento",
      resultado: "Liquidación de bienes y tratamiento concursal de obligaciones",
    },
    heroTitleLines: [
      "Te asesoramos en el proceso de",
      "Liquidación Voluntaria de tu Empresa",
    ],
    heroSubtitleLines: [
      "Revisamos los antecedentes de la empresa antes de determinar",
      "si este procedimiento resulta jurídicamente procedente.",
    ],
    heroKicker:
      "Antes de iniciar, evaluemos obligaciones, patrimonio y riesgos",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "La Ley 20.720 establece el marco legal para, entre otros aspectos, la Liquidación Voluntaria: Un proceso que permite a la Empresa Deudora solicitar ante el juzgado de letras competente la liquidación de sus bienes (en otras palabras, declarar la quiebra de la empresa).",
      "Este procedimiento ofrece una vía eficiente y transparente para empresas en dificultades financieras, facilitando la reorganización y resolución de conflictos.",
    ],
    leyIntro: "Esta ley trae dos potenciales beneficios para las Empresas:",
    leyHighlights: [
      {
        title: "Tratamiento concursal de las obligaciones",
        description:
          "La resolución de término puede producir los efectos que la ley establece respecto de los saldos insolutos, según el procedimiento y las circunstancias del caso.",
      },
      {
        title: "Generación de nuevos acuerdos de pago",
        description:
          "En los casos en que corresponda, se evalúan alternativas de acuerdo o reestructuración antes de optar por la liquidación.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Beneficios de la Liquidación Voluntaria de Empresas"],
    benefitsSubtitle:
      "Una Ruta Estratégica para aliviar cargas financieras y reiniciar el camino hacia la estabilidad empresarial.",
    benefits: [
      {
        title: "Resolución ordenada de la insolvencia",
        description:
          "El procedimiento permite realizar los bienes del deudor y tratar sus obligaciones conforme a las reglas concursales aplicables.",
      },
      {
        title: "Claridad sobre los efectos futuros",
        description:
          "Explicamos las consecuencias jurídicas, comerciales y patrimoniales del procedimiento antes de presentar la solicitud.",
      },
      {
        title: "Cierre jurídico de una etapa",
        description:
          "Cuando la empresa dejó de ser viable, la liquidación puede permitir abordar su insolvencia mediante un procedimiento judicial regulado.",
      },
      {
        title: "Regularización de antecedentes",
        description:
          "Revisamos los efectos del procedimiento sobre antecedentes comerciales y las gestiones que puedan corresponder, sin prometer una eliminación automática.",
      },
    ],
    metaTitle: "Liquidación Voluntaria de Empresas",
    metaDescription:
      "Te asesoramos en el proceso de Liquidación Voluntaria de tu Empresa bajo la Ley 20.720. Abogados especialistas en quiebras.",
  },
  {
    slug: "liquidacion-forzosa",
    legacyPath: "/liquidacion_forzosa",
    navLabel: "Liquidación Forzosa",
    cardTitle: "LIQUIDACIÓN FORZOSA",
    cardDescription:
      "La Liquidación Forzosa es un procedimiento judicial promovido por uno o más acreedores contra una Empresa Deudora. Revisamos la demanda, sus fundamentos y las alternativas disponibles.",
    cardImage: "/images/servicios/liquidacion-forzosa.jpg",
    plate: "/images/plates/servicio-02.png",
    matriz: {
      quienInicia: "Los acreedores",
      aplicaA: "Empresa deudora con cese de pagos",
      objetivo: "Defenderse u oponerse a la demanda",
      resultado: "Oposición legal o reorganización alternativa",
    },
    heroTitleLines: ["Te respaldamos ante un proceso de Liquidación Forzosa"],
    heroSubtitleLines: [
      "Nuestro equipo de abogados especialistas en liquidaciones",
      "y defensa de Empresas está listo para brindarte asesoría legal experta.",
    ],
    heroKicker:
      "Los plazos importan: revisemos la demanda y sus antecedentes",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "La Ley 20.720 sienta las bases, en la sección respectiva, para la aplicación de la **Liquidación Forzosa** a una Empresa Deudora cuando se evidencia el cese de pagos o la insuficiencia de bienes para saldar deudas. Este proceso establece requisitos específicos para la demanda, que incluyen documentos justificativos y la designación de un Veedor en caso de oposición a la liquidación.",
    ],
    leyIntro: "En este contexto, dos puntos relevantes dentro del proceso son:",
    leyHighlights: [
      {
        title: "Presentar documentación clara",
        description:
          "La ley exige respaldo documental sólido que justifique la demanda de liquidación forzosa.",
      },
      {
        title: "Opción de reorganización de la empresa",
        description:
          "La empresa tiene la oportunidad de considerar un proceso de reorganización antes de proceder con la liquidación.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Opciones Frente a la Liquidación Forzosa"],
    benefitsSubtitle:
      "Gestionemos las posibilidades de defensa de tu empresa ante una demanda de Liquidación Forzosa",
    benefits: [
      {
        title: "Oportunidad de oposición legal",
        description:
          "La empresa puede ejercer oposición cuando existan fundamentos y antecedentes que permitan sostenerla conforme a la ley.",
      },
      {
        title: "Posibilidad de reorganización",
        description:
          "Según la viabilidad y los antecedentes, puede evaluarse una reorganización como alternativa a la liquidación.",
      },
      {
        title: "Designación de un Veedor",
        description:
          "En caso de oposición a la demanda, la empresa puede designar un Veedor para supervisar y proteger sus intereses durante el proceso legal.",
      },
      {
        title: "Presentación de documentación justificativa",
        description:
          "La ley exige la presentación de documentación y evidencia clara que respalde la demanda, ofreciendo a la empresa la oportunidad de defenderse con base en documentos sólidos.",
      },
    ],
    metaTitle: "Liquidación Forzosa de Empresas",
    metaDescription:
      "Te respaldamos ante un proceso de Liquidación Forzosa. Defensa y asesoría legal experta bajo la Ley 20.720.",
  },
  {
    slug: "reorganizacion-empresarial",
    legacyPath: "/reorganizacion_empresarial",
    navLabel: "Reorganización de Empresas",
    cardTitle: "REORGANIZACIÓN",
    cardDescription:
      "La reorganización permite evaluar una reestructuración de activos y pasivos cuando la Empresa Deudora conserva viabilidad. Su conveniencia depende de un análisis financiero y jurídico previo.",
    cardImage: "/images/servicios/reorganizacion.jpg",
    plate: "/images/plates/servicio-03.png",
    matriz: {
      quienInicia: "La empresa deudora",
      aplicaA: "Personas jurídicas y naturales de Primera Categoría",
      objetivo: "Evitar la liquidación y seguir operando",
      resultado: "Acuerdo de reorganización y continuidad",
    },
    heroTitleLines: [
      "Te guiamos y acompañamos en la Reorganización de tu Empresa",
    ],
    heroSubtitleLines: [
      "Nuestro equipo de abogados especialistas en Reorganizaciones",
      "de Empresas está listo para brindarte asesoría legal experta.",
    ],
    heroKicker:
      "Evaluemos la viabilidad antes de elegir un procedimiento",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "La Ley 20.720 establece un marco legal para la reorganización empresarial, permitiendo a empresas en crisis financiera solicitar un Procedimiento Concursal de Reorganización.",
      "Este proceso, aplicable a personas jurídicas y naturales de Primera Categoría, facilita la continuidad operativa y suspende juicios, ofreciendo una vía legal para superar dificultades financieras.",
    ],
    leyIntro: "Esta ley trae dos potenciales beneficios para las Empresas:",
    leyHighlights: [
      {
        title: "Continuidad operativa",
        description:
          "Durante la Protección Financiera Concursal se producen los efectos y suspensiones establecidos por la ley, dentro de sus límites y plazos.",
      },
      {
        title: "Protección Financiera Concursal",
        description:
          "Facilita la negociación y la presentación de un Acuerdo de Reorganización con beneficios para la recuperación económica de la empresa deudora.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Beneficios de la", "Reorganización de Empresas"],
    benefitsSubtitle:
      "La clave para superar obstáculos financieros y mantener la salud de la empresa",
    benefits: [
      {
        title: "Flexibilidad en la Reestructuración",
        description:
          "La normativa brinda flexibilidad en la reorganización de activos y pasivos, permitiendo a la empresa ajustar su estructura financiera de manera acorde a sus necesidades y circunstancias.",
      },
      {
        title: "Negociación con Acreedores",
        description:
          "Facilita la negociación con los acreedores para llegar a acuerdos que beneficien a ambas partes, permitiendo, por ejemplo, la condonación o extensión de plazos de pago.",
      },
      {
        title: "Preservación de Empleos",
        description:
          "La continuidad puede contribuir a preservar empleos, aunque depende de la viabilidad de la empresa y del acuerdo alcanzado con sus acreedores.",
      },
      {
        title: "Evitar la Liquidación",
        description:
          "Una reorganización aprobada y cumplida puede permitir la continuidad de la empresa; el resultado depende del acuerdo y de su ejecución.",
      },
    ],
    metaTitle: "Reorganización de Empresas",
    metaDescription:
      "Te guiamos y acompañamos en la Reorganización de tu Empresa. Procedimiento Concursal de Reorganización, Ley 20.720.",
  },
  {
    slug: "terceria-de-bienes",
    legacyPath: "/terceria_bienes",
    navLabel: "Tercerías de Bienes",
    cardTitle: "TERCERÍA DE BIENES",
    cardDescription:
      "La tercería permite a un tercero hacer valer derechos sobre bienes afectados en un juicio ejecutivo. Analizamos la titularidad, la posesión, la prueba y el estado del procedimiento.",
    cardImage: "/images/servicios/terceria-bienes.jpg",
    plate: "/images/plates/servicio-04.png",
    matriz: {
      quienInicia: "El tercerista",
      aplicaA: "Terceros cuyos bienes fueron afectados por una deuda ajena",
      objetivo: "Proteger bienes embargados por deudas ajenas",
      resultado: "Decisión judicial sobre los derechos alegados por el tercero",
    },
    heroTitleLines: [
      "Defensa de terceros",
      "frente al embargo de sus bienes",
    ],
    heroSubtitleLines: [
      "Nuestro equipo de abogados especialistas en Tercerías de Bienes está listo para brindarte asesoría legal experta.",
    ],
    heroKicker:
      "La prueba y la oportunidad procesal son determinantes",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "Las tercerías están reguladas principalmente por las normas del juicio ejecutivo. Permiten que una persona ajena a la deuda alegue dominio, posesión, pago u otros derechos reconocidos por la ley sobre bienes o créditos afectados.",
    ],
    leyIntro: "Esta ley trae dos potenciales beneficios para los Terceristas:",
    leyHighlights: [
      {
        title: "Recuperación de la posesión",
        description:
          "Permite al tercerista alegar y probar los derechos que afirma sobre los bienes embargados. El tribunal determina si corresponde acoger la pretensión.",
      },
      {
        title: "Suspensión del remate",
        description:
          "Según el tipo de tercería, el estado del juicio y las cauciones aplicables, puede solicitarse la suspensión del procedimiento o del remate.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Beneficios de la Tercería de Bienes"],
    benefits: [
      {
        title: "Protección de los derechos",
        description:
          "La normativa ofrece una vía para que el tercero haga valer sus derechos; su acogimiento depende de los antecedentes y la prueba.",
      },
      {
        title: "Intervención en el juicio",
        description:
          "Facilita la intervención del tercerista en el juicio ejecutivo, permitiendo que haga valer sus argumentos y pruebas ante el tribunal.",
      },
      {
        title: "Preservación del patrimonio",
        description:
          "Si la acción es acogida, pueden levantarse los efectos del embargo respecto de los bienes reclamados, según lo resuelto por el tribunal.",
      },
      {
        title: "Evitar la pérdida",
        description:
          "Una presentación oportuna permite discutir la afectación antes del remate, sin garantizar de antemano el resultado judicial.",
      },
    ],
    metaTitle: "Tercería de Bienes",
    metaDescription:
      "Asesoría y representación en tercerías frente al embargo de bienes que pertenecen o están en posesión de un tercero.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Bloque «Trabaja con abogados de primer nivel», común a las 4 páginas de servicio. */
export const primerNivel = {
  title: "Trabaja con abogados de primer nivel",
  subtitle:
    "Como estudio de abogados expertos, somos tus mejores aliados para que tus procesos legales resulten eficientes y exitosos.",
  cta: "CONÓCENOS",
  items: [
    {
      title: "ESPECIALIZACIÓN",
      image: "/images/valores-especializacion.png",
      description:
        "Gracias a nuestra amplia experiencia en materia legal, abordamos liquidaciones, tercerías de bienes, reorganizaciones y más, por lo que estamos preparados para ayudarte en lo que necesites.",
    },
    {
      title: "VERSATILIDAD",
      image: "/images/valores-versatilidad.png",
      description:
        "Somos una firma que cuenta con abogados especialistas en quiebras de empresas, lo que nos permite estar preparados ante cualquier situación en la que se requiera asesoría o defensa legal relacionada con este ámbito.",
    },
    {
      title: "COMPROMISO",
      image: "/images/valores-compromiso.png",
      description:
        "Cada uno de los casos que abordamos son nuestra prioridad. Contamos con una modalidad caracterizada por una atención personalizada en la que acompañados en todo momento a nuestros clientes.",
    },
  ],
} as const;
