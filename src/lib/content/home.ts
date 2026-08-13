export const hero = {
  titleLines: ["¿Las deudas se convirtieron", "en un problema?"],
  subtitle:
    "Ayudamos a personas y empresas a enfrentar problemas de endeudamiento, cobranza e insolvencia. Analizamos tu situación y determinamos la mejor estrategia legal para resolverla.",
  bullets: ["Liquidación", "Renegociación", "Reorganización", "Defensa judicial", "Embargos y tercerías"],
  primaryCta: { label: "EVALUAR MI CASO", href: "/contacto" },
  whatsappCta: { label: "HABLAR POR WHATSAPP" },
} as const;

export const problems = [
  "No puedo pagar mis deudas",
  "Me están demandando",
  "Me están embargando",
  "Tengo deudas bancarias o comerciales",
  "Mi empresa tiene problemas de liquidez",
  "Quiero cerrar una empresa endeudada",
  "Quiero reorganizar mi empresa",
  "Quiero renegociar mis deudas",
  "Embargaron bienes que no corresponden al deudor",
] as const;

export const audiences = [
  {
    label: "PERSONAS",
    title: "¿Tienes deudas que ya no puedes manejar?",
    description: "Analizamos tu situación económica, tus deudas, cobranzas y procedimientos judiciales para determinar qué alternativas legales existen.",
    services: ["Renegociación de deudas", "Liquidación de Persona Deudora", "Defensa frente a cobranzas", "Embargos y tercerías", "Prescripción y otras defensas"],
    href: "/quiebra-personal",
    cta: "VER SOLUCIONES PARA PERSONAS",
  },
  {
    label: "EMPRESAS",
    title: "¿Tu empresa está enfrentando una crisis financiera?",
    description: "Analizamos su endeudamiento, activos, pasivos, juicios y viabilidad para determinar si corresponde reorganizar, liquidar o defender sus intereses.",
    services: ["Reorganización empresarial", "Liquidación voluntaria", "Defensa frente a liquidación forzosa", "Reestructuración de pasivos", "Defensa judicial"],
    href: "/quiebra-empresa",
    cta: "VER SOLUCIONES PARA EMPRESAS",
  },
] as const;

export const solutions = [
  { title: "Renegociación de deudas", text: "Análisis, preparación y acompañamiento para Personas Deudoras que buscan nuevas condiciones para enfrentar sus obligaciones.", href: "/renegociacion-deudas" },
  { title: "Liquidación de personas", text: "Evaluamos antecedentes, patrimonio, obligaciones y riesgos antes de iniciar el procedimiento judicial correspondiente.", href: "/liquidacion-persona" },
  { title: "Liquidación de empresas", text: "Cuando una empresa dejó de ser viable, evaluamos y tramitamos su liquidación conforme a la Ley N.º 20.720.", href: "/liquidacion-empresa" },
  { title: "Reorganización de empresas", text: "Reestructuración de activos y pasivos para empresas viables que buscan continuar operando y acordar con sus acreedores.", href: "/reorganizacion-empresa" },
  { title: "Defensa judicial de deudores", text: "Analizamos las defensas disponibles frente a demandas, cobranzas ejecutivas y otras acciones judiciales.", href: "/defensa-deudores" },
  { title: "Embargos y tercerías", text: "Defendemos derechos sobre bienes embargados o afectados por obligaciones que corresponden a otro deudor.", href: "/embargos" },
  { title: "Liquidación forzosa", text: "Representación frente a solicitudes promovidas por acreedores, evaluando defensas y alternativas en cada caso.", href: "/liquidacion-forzosa" },
] as const;

export const distinctions = [
  ["Si eres persona natural", "Puede existir una alternativa de renegociación, liquidación o defensa judicial."],
  ["Si desarrollas actividad empresarial", "Primero debemos determinar tu calidad jurídica y luego evaluar las alternativas concursales."],
  ["Si tienes una empresa viable", "Puede ser posible reorganizar sus pasivos y continuar operando."],
  ["Si la empresa dejó de ser viable", "Puede corresponder evaluar su liquidación."],
  ["Si ya existe una demanda o embargo", "Pueden existir defensas judiciales independientes o complementarias."],
] as const;

export const outcomes = [
  ["Recuperar el control", "Que conozcas tu situación y las alternativas legales disponibles."],
  ["Detener el crecimiento del problema", "Actuar antes de que nuevas cobranzas, intereses o procedimientos hagan más compleja la situación."],
  ["Ordenar tus deudas", "Evaluar mecanismos para renegociar, reorganizar o enfrentar ordenadamente las obligaciones."],
  ["Cerrar una etapa", "Cuando corresponda, utilizar los procedimientos concursales disponibles para resolver una situación de insolvencia."],
  ["Defender tu patrimonio y tus derechos", "Ejercer las defensas que legalmente procedan frente a demandas, embargos o actuaciones de acreedores."],
] as const;

// Contenido de compatibilidad para las vistas históricas de servicios.
export const servicesSection = { eyebrow: "SERVICIOS", title: "SOLUCIONES LEGALES", cta: "MÁS INFORMACIÓN" } as const;
export const benefits = {
  eyebrow: "OBJETIVOS",
  titleLines: ["RESULTADOS QUE BUSCAMOS"],
  tabs: [{ id: "evaluacion", label: "EVALUACIÓN", items: outcomes.map(([title, description]) => ({ title, description })) }],
} as const;

export const estudio = {
  eyebrow: "QUIÉNES RESPONDEN",
  title: "ABOGADOS QUE SE HACEN CARGO DEL PROBLEMA",
  paragraphs: [
    "TuQuiebra.cl es una unidad especializada respaldada por Barba Gonella & Cía.",
    "Nuestro equipo analiza cada caso desde la insolvencia, la litigación y la defensa de deudores. No ofrecemos una única respuesta para todos: definimos la estrategia a partir de tus antecedentes.",
  ],
  cta: { label: "EVALUAR MI CASO", href: "/contacto" },
  teamLink: { label: "Conoce al equipo" },
  image: "/images/estudio.png",
} as const;

export type Faq = { question: string; answer: string[]; href: string };
export const faq = {
  eyebrow: "PREGUNTAS FRECUENTES",
  title: "RESPUESTAS PARA TOMAR UNA DECISIÓN INFORMADA",
  cta: { label: "EVALUAR MI CASO", href: "/contacto" },
  items: [
    { question: "¿Qué pasa si no puedo pagar mis deudas?", answer: ["Conviene revisar cuanto antes el tipo de deuda, tu patrimonio, ingresos y si existen cobranzas judiciales. Según los antecedentes, puede haber alternativas de renegociación, liquidación o defensa."], href: "/defensa-deudores" },
    { question: "¿Puedo declararme en quiebra como persona natural?", answer: ["La Ley N.º 20.720 contempla procedimientos para Personas Deudoras. La alternativa adecuada depende, entre otros factores, de tu calidad jurídica, obligaciones y patrimonio."], href: "/quiebra-personal" },
    { question: "¿Qué diferencia existe entre renegociar y liquidar mis deudas?", answer: ["La renegociación busca acordar nuevas condiciones de pago; la liquidación es un procedimiento concursal que considera la realización de bienes. Sus requisitos y consecuencias son distintos."], href: "/renegociacion-deudas" },
    { question: "¿Puedo liquidarme si tengo bienes?", answer: ["Tener bienes no impide por sí solo evaluar una liquidación, pero su tratamiento y los riesgos deben analizarse antes de iniciar cualquier procedimiento."], href: "/liquidacion-persona" },
    { question: "¿Qué ocurre con mi casa o mi vehículo?", answer: ["Depende de la titularidad, gravámenes, procedimiento aplicable y demás antecedentes. No es responsable prometer protección sin una revisión particular."], href: "/liquidacion-persona" },
    { question: "¿Qué pasa si ya me demandaron o me están embargando?", answer: ["Los plazos judiciales importan. Deben revisarse la demanda, la notificación, el título y los bienes afectados para determinar qué defensas proceden."], href: "/embargos" },
    { question: "¿Qué puedo hacer si me están embargando?", answer: ["Solicita una copia de la demanda, la resolución y el acta de embargo. Con esos documentos se puede revisar la notificación, las defensas pendientes, la naturaleza de los bienes y los plazos disponibles."], href: "/embargos" },
    { question: "¿Qué sucede si embargan bienes de otra persona?", answer: ["El dueño o poseedor afectado puede tener acciones de tercería para hacer valer sus derechos. La prueba disponible y el estado del juicio son determinantes."], href: "/tercerias" },
    { question: "¿Puedo liquidar una empresa que no tiene bienes?", answer: ["La falta de bienes es un antecedente relevante, pero no reemplaza el análisis de requisitos, deudas, documentación, operaciones y eventuales responsabilidades."], href: "/liquidacion-empresa" },
    { question: "¿Qué diferencia existe entre reorganización y liquidación?", answer: ["La reorganización busca reestructurar una empresa viable; la liquidación busca realizar sus bienes para propender al pago de acreedores cuando la continuidad ya no resulta viable."], href: "/reorganizacion-empresa" },
    { question: "¿Qué ocurre con las deudas después de una liquidación?", answer: ["Los efectos sobre los saldos insolutos dependen del tipo de deudor, la resolución de término y las excepciones que establezca la ley. Deben revisarse además garantías, avales y obligaciones excluidas."], href: "/liquidacion-persona" },
    { question: "¿Una persona natural con giro se considera persona o empresa?", answer: ["La clasificación de la Ley N.º 20.720 no depende únicamente de tener inicio de actividades. Deben revisarse la categoría tributaria, la actividad y los períodos que contempla la ley."], href: "/quiebra-personal" },
    { question: "¿Qué ocurre con los trabajadores si la empresa se liquida?", answer: ["La liquidación tiene efectos laborales específicos y los créditos de trabajadores cuentan con reglas de preferencia. La situación de contratos, remuneraciones e indemnizaciones debe analizarse en cada empresa."], href: "/liquidacion-empresa" },
    { question: "¿Qué pasa con avales, codeudores o garantías personales?", answer: ["La liquidación del deudor principal no libera automáticamente a avales o codeudores. Las garantías personales y reales deben revisarse por separado antes de adoptar una estrategia."], href: "/defensa-deudores" },
    { question: "¿Cuánto demora un procedimiento?", answer: ["Los tiempos varían según el procedimiento, tribunal, acreedores, incidencias y complejidad. Una estimación responsable requiere revisar primero el caso concreto."], href: "/contacto" },
    { question: "¿Qué documentos necesito para comenzar?", answer: ["Son útiles los contratos, cartolas o certificados de deuda, demandas y notificaciones, antecedentes de bienes, ingresos y, para empresas, información contable y laboral disponible."], href: "/contacto" },
  ] satisfies Faq[],
} as const;

export const midCta = { title: "ANTES DE TOMAR UNA DECISIÓN, EVALUEMOS TU SITUACIÓN", subtitle: "No necesitas saber qué procedimiento corresponde. Nosotros lo determinamos contigo.", cta: { label: "QUIERO UNA EVALUACIÓN", href: "/contacto" } } as const;
export const finalCta = { title: "CUÉNTANOS QUÉ ESTÁ PASANDO", subtitle: "Con algunos antecedentes podemos entender mejor tu situación antes de contactarte.", cta: { label: "EVALUAR MI CASO", href: "/contacto" } } as const;
