/**
 * Contenido de las cuatro páginas de servicio.
 * TEXTO LITERAL del sitio vigente https://tuquiebra.cl/ — no debe alterarse.
 */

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
      resultado: "Liquidación de bienes y eliminación de deudas",
    },
    heroTitleLines: [
      "Te asesoramos en el proceso de",
      "Liquidación Voluntaria de tu Empresa",
    ],
    heroSubtitleLines: [
      "Nuestro equipo de abogados especialistas en Reorganizaciones",
      "de Empresas está listo para brindarte asesoría legal experta.",
    ],
    heroKicker:
      "Contáctanos ahora y da el primer paso hacia tu recuperación financiera",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "La Ley 20.720 establece el marco legal para, entre otros aspectos, la Liquidación Voluntaria: Un proceso que permite a la Empresa Deudora solicitar ante el juzgado de letras competente la liquidación de sus bienes (en otras palabras, declarar la quiebra de la empresa).",
      "Este procedimiento ofrece una vía eficiente y transparente para empresas en dificultades financieras, facilitando la reorganización y resolución de conflictos.",
    ],
    leyIntro: "Esta ley trae dos potenciales beneficios para las Empresas:",
    leyHighlights: [
      {
        title: "Eliminación de obligaciones financieras",
        description:
          "Reducción o eliminación de deudas pendientes para aliviar la carga económica y restablecer la estabilidad financiera.",
      },
      {
        title: "Generación de nuevos acuerdos de pago",
        description:
          "Negociación de nuevos términos financieros para facilitar la gestión de la deuda y promover la recuperación financiera.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Beneficios de la Liquidación Voluntaria de Empresas"],
    benefitsSubtitle:
      "Una Ruta Estratégica para aliviar cargas financieras y reiniciar el camino hacia la estabilidad empresarial.",
    benefits: [
      {
        title: "Eliminación de deudas",
        description:
          "Libera a tu empresa de cargas financieras, allanando el camino hacia una gestión más ágil y libre de pasivos.",
      },
      {
        title: "Volver a ser sujeto de crédito",
        description:
          "Al declarar la quiebra de tu empresa, puedes reconstruir su historial crediticio, recuperando la confianza de los acreedores y facilitando futuras transacciones financieras.",
      },
      {
        title: "Rehabilitación Financiera",
        description:
          "La liquidación voluntaria ofrece una oportunidad para reorganizar y fortalecer la salud financiera de tu empresa, allanando el terreno para un crecimiento sostenible.",
      },
      {
        title: "Eliminación de la empresa de informes comerciales",
        description:
          "Al liquidar voluntariamente, tu empresa puede ser retirada de informes comerciales como Dicom, ofreciendo una imagen financiera renovada.",
      },
    ],
    metaTitle: "Liquidación Voluntaria de Empresas | Tu Quiebra",
    metaDescription:
      "Te asesoramos en el proceso de Liquidación Voluntaria de tu Empresa bajo la Ley 20.720. Abogados especialistas en quiebras.",
  },
  {
    slug: "liquidacion-forzosa",
    legacyPath: "/liquidacion_forzosa",
    navLabel: "Liquidación Forzosa",
    cardTitle: "LIQUIDACIÓN FORZOSA",
    cardDescription:
      "La Liquidación Forzosa es un procedimiento dirigido por acreedores bajo supervisión de la Superintendencia debido a la insolvencia grave del deudor. Proporcionamos soluciones para restaurar la estabilidad financiera en estas circunstancias.",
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
      "Contáctanos ahora y da el primer paso hacia tu recuperación financiera",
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
          "La empresa puede oponerse legalmente a la demanda de liquidación forzosa, presentando argumentos y pruebas que refuten los motivos presentados por el acreedor.",
      },
      {
        title: "Posibilidad de reorganización",
        description:
          "La ley brinda la opción de un proceso de reorganización empresarial como alternativa a la liquidación, permitiendo a la empresa explorar vías para reestructurarse y evitar la liquidación.",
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
    metaTitle: "Liquidación Forzosa de Empresas | Tu Quiebra",
    metaDescription:
      "Te respaldamos ante un proceso de Liquidación Forzosa. Defensa y asesoría legal experta bajo la Ley 20.720.",
  },
  {
    slug: "reorganizacion-empresarial",
    legacyPath: "/reorganizacion_empresarial",
    navLabel: "Reorganización de Empresas",
    cardTitle: "REORGANIZACIÓN",
    cardDescription:
      "La reorganización es una alternativa valiosa para empresas endeudadas con activos y recursos rescatables, evitando la liquidación forzosa o la quiebra. Nuestro estudio te puede ayudar rápidamente en la recuperación financiera de tu empresa.",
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
      "Contáctanos ahora y da el primer paso hacia tu recuperación financiera",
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
          "Permite a la empresa reestructurarse financieramente al suspender juicios y ejecuciones, facilitando la recuperación y sostenibilidad operativa.",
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
          "Al posibilitar la reorganización y continuidad de la empresa, se contribuye a preservar empleos y mantener la estabilidad laboral en la medida en que la empresa recupera su salud financiera.",
      },
      {
        title: "Evitar la Liquidación",
        description:
          "En lugar de optar por la liquidación, la empresa tiene la oportunidad de evitar este escenario, preservando su existencia.",
      },
    ],
    metaTitle: "Reorganización de Empresas | Tu Quiebra",
    metaDescription:
      "Te guiamos y acompañamos en la Reorganización de tu Empresa. Procedimiento Concursal de Reorganización, Ley 20.720.",
  },
  {
    slug: "terceria-de-bienes",
    legacyPath: "/terceria_bienes",
    navLabel: "Tercerías de Bienes",
    cardTitle: "TERCERÍA DE BIENES",
    cardDescription:
      "La tercería es un procedimiento que protege los derechos e intereses de una persona o empresa sobre los bienes de un deudor en procesos de reorganización o liquidación. Entregamos asesoría sólida y efectiva para garantizar esta protección.",
    cardImage: "/images/servicios/terceria-bienes.jpg",
    plate: "/images/plates/servicio-04.png",
    matriz: {
      quienInicia: "El tercerista",
      aplicaA: "Personas jurídicas y naturales de Primera Categoría",
      objetivo: "Proteger bienes embargados por deudas ajenas",
      resultado: "Suspensión del remate y devolución de los bienes",
    },
    heroTitleLines: [
      "Te defendemos y protegemos",
      "tus bienes en caso de embargo",
    ],
    heroSubtitleLines: [
      "Nuestro equipo de abogados especialistas en Tercerías de Bienes está listo para brindarte asesoría legal experta.",
    ],
    heroKicker:
      "Contáctanos ahora y da el primer paso hacia tu recuperación financiera",
    leyTitle: "Ley de Insolvencia: 20.720",
    leyParagraphs: [
      "La Ley 20.720 establece un marco legal para la defensa de los bienes de terceros, permitiendo a quienes poseen bienes embargados por deudas ajenas solicitar una Tercería de Bienes. Este proceso, aplicable a personas jurídicas y naturales de Primera Categoría, impide la venta de los bienes y restituye su posesión, ofreciendo una vía legal para evitar el perjuicio patrimonial.",
    ],
    leyIntro: "Esta ley trae dos potenciales beneficios para los Terceristas:",
    leyHighlights: [
      {
        title: "Recuperación de la posesión",
        description:
          "Permite al tercerista reclamar la propiedad de los bienes embargados, demostrando con pruebas que no le pertenecen al deudor, y obtener su devolución.",
      },
      {
        title: "Suspensión del remate",
        description:
          "Facilita la suspensión del remate de los bienes, evitando que se consuma la venta y se pierda el derecho a reclamar.",
      },
    ],
    leyCta: "CONTACTAR",
    benefitsTitleLines: ["Beneficios de la Tercería de Bienes"],
    benefits: [
      {
        title: "Protección de los derechos",
        description:
          "La normativa protege los derechos del tercerista sobre los bienes embargados, impidiendo que se vea afectado por una deuda que no le corresponde.",
      },
      {
        title: "Intervención en el juicio",
        description:
          "Facilita la intervención del tercerista en el juicio ejecutivo, permitiendo que haga valer sus argumentos y pruebas ante el tribunal.",
      },
      {
        title: "Preservación del patrimonio",
        description:
          "Al posibilitar la recuperación de los bienes, se contribuye a preservar el patrimonio del tercerista y mantener su estabilidad económica.",
      },
      {
        title: "Evitar la pérdida",
        description:
          "En lugar de resignarse a la pérdida, el tercerista tiene la oportunidad de evitar este escenario, defendiendo su propiedad.",
      },
    ],
    metaTitle: "Tercería de Bienes | Tu Quiebra",
    metaDescription:
      "Te defendemos y protegemos tus bienes en caso de embargo. Asesoría experta en Tercerías de Bienes.",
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
