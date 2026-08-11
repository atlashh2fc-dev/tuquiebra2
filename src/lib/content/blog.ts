/**
 * Contenido del blog.
 * TEXTO LITERAL del sitio vigente https://tuquiebra.cl/ — no debe alterarse.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "image"; src: string; alt: string };

export type Post = {
  slug: string;
  legacyPath: string;
  date: string;
  dateISO: string;
  /** Título tal como aparece en el listado del blog. */
  cardTitle: string;
  cardExcerpt: string[];
  cardImage: string;
  /** Título tal como aparece en el artículo. */
  title: string;
  lead: string;
  readingTime: string;
  body: Block[];
  metaDescription: string;
};

export const blogIndex = {
  title: "Blog TuQuiebra",
  subtitle: "Encuentra soluciones para tus problemas financieros",
  cta: "LEER ARTÍCULO",
} as const;

export const posts: Post[] = [
  {
    slug: "proceso-liquidacion-voluntaria-empresa",
    legacyPath: "/blog_post_liquidacion_empresa",
    date: "07 Nov, 2023",
    dateISO: "2023-11-07",
    cardTitle:
      "Conoce el proceso para solicitar la liquidación de tu empresa.",
    cardExcerpt: [
      "¿Estás enfrentando problemas financieros en tu empresa?",
      "Descubre el proceso para solicitar la liquidación voluntaria o declararse en quiebra.",
    ],
    cardImage: "/images/blog-1.png",
    title:
      "Conoce el proceso para solicitar la Liquidación Voluntaria de tu Empresa",
    lead: "¿Estás enfrentando problemas financieros en tu empresa? Descubre el proceso para solicitar la liquidación voluntaria o declararse en quiebra.",
    readingTime: "7 minutos",
    body: [
      {
        type: "p",
        text: "En la vida empresarial, como en cualquier otro aspecto de nuestra existencia, podemos encontrarnos con desafíos y obstáculos inesperados. Uno de los momentos más críticos para una empresa es cuando se enfrenta a dificultades financieras que parecen insuperables. En tales situaciones, puede ser necesario considerar la opción de solicitar la liquidación voluntaria. En TuQuiebra, estamos aquí para ofrecerte orientación y apoyo en cada paso del camino.",
      },
      { type: "h3", text: "1. Entrevista y Recopilación de Información" },
      {
        type: "p",
        text: "El primer paso es concretar una reunión, ya sea vía Zoom o presencial en nuestras oficinas, para que podamos conocer tu caso en detalle y recopilar todos los antecedentes necesarios. Esta etapa es fundamental para entender la situación financiera de tu empresa, tus deudas y activos, y las circunstancias que te han llevado a considerar la liquidación o la quiebra. Nuestro equipo de abogados se compromete a escucharte con atención y a brindarte la asesoría adecuada para tomar la mejor decisión.",
      },
      {
        type: "h3",
        text: "2. Desarrollo y Realización de la Solicitud a Presentar",
      },
      {
        type: "p",
        text: "Una vez que hemos recopilado la información relevante, procedemos a redactar la solicitud de liquidación voluntaria o de quiebra. Esta solicitud debe ser precisa y completa, detallando la situación financiera de la empresa y los motivos que respaldan la necesidad de tomar esta medida. Nuestros abogados tienen una vasta experiencia en la preparación de estos documentos y se asegurarán de que esté debidamente fundamentada.",
      },
      { type: "image", src: "/images/post-frame-a.png", alt: "Tu Quiebra" },
      { type: "h3", text: "3. Presentación ante el Tribunal de Justicia" },
      {
        type: "p",
        text: "Una vez que la solicitud esté lista, la presentamos ante el tribunal de justicia correspondiente. Nuestro equipo se encargará de llevar a cabo todos los trámites y procedimientos necesarios para que tu caso se presente de manera adecuada ante las autoridades. En esta etapa, la comunicación con el tribunal es fundamental, y nos aseguramos de que se sigan todos los procedimientos legales.",
      },
      { type: "image", src: "/images/post-frame-b.png", alt: "Tu Quiebra" },
      { type: "h3", text: "4. Diligencias Varias" },
      {
        type: "p",
        text: "Durante el proceso, es posible que el tribunal requiera diligencias adicionales, como la presentación de documentación específica o la realización de auditorías financieras. Nuestro equipo estará a tu lado para cumplir con todas las solicitudes del tribunal de manera eficiente y profesional.",
      },
      {
        type: "h3",
        text: "5. Dictación de Sentencia por Parte del Tribunal",
      },
      {
        type: "p",
        text: "Finalmente, el tribunal de justicia evaluará la solicitud y todas las diligencias relacionadas, y emitirá una sentencia que determinará si se concede la liquidación voluntaria o se declara la quiebra. Nuestro objetivo es que este proceso se realice de manera expedita y que tus derechos estén protegidos en todo momento.",
      },
      {
        type: "p",
        text: "En TuQuiebra, comprendemos que enfrentar una situación de este tipo puede ser abrumador. Por eso, te instamos a que no lo hagas solo. Nuestro equipo de abogados está aquí para brindarte el apoyo necesario y guiar tus pasos en cada etapa del proceso. No dudes en [contactarnos](/contacto) para programar una reunión y comenzar a resolver tus problemas financieros de la mejor manera posible. Juntos, encontraremos la solución adecuada para tu empresa. ¡Estamos aquí para ayudarte!",
      },
    ],
    metaDescription:
      "Descubre el proceso paso a paso para solicitar la liquidación voluntaria de tu empresa en Chile, explicado por abogados especialistas en quiebras.",
  },
  {
    slug: "monto-minimo-deuda-declarar-quiebra",
    legacyPath: "/blog_post_declarar_empresa",
    date: "08 Nov, 2023",
    dateISO: "2023-11-08",
    cardTitle:
      "Descubre el monto mínimo de deuda para declarar una empresa en quiebra.",
    cardExcerpt: [
      "¿Existe un Monto Mínimo para Declarar la Quiebra de una Empresa?",
      "Descubramos la Respuesta.",
    ],
    cardImage: "/images/blog-2.png",
    title:
      "¿Existe un monto mínimo de deuda para declarar una Empresa en Quiebra?",
    lead: "¿Existe un Monto Mínimo para Declarar la Quiebra de una Empresa? Descubramos la Respuesta.",
    readingTime: "6 minutos",
    body: [
      {
        type: "p",
        text: "En el mundo empresarial, la posibilidad de enfrentar dificultades financieras siempre está presente. Puede llegar un momento en el que una empresa se sienta abrumada por sus deudas, lo que lleva a la pregunta de si existe un monto mínimo de deuda para declararse en quiebra.",
      },
      { type: "h3", text: "La Ausencia de un Monto Mínimo" },
      {
        type: "p",
        text: "Es importante tener en cuenta que, en términos legales, no existe un monto mínimo establecido para que una empresa pueda solicitar la quiebra. Sin embargo, esta afirmación necesita una aclaración importante. Si bien no hay una cifra exacta que determine cuándo una empresa puede declararse en quiebra, existen ciertas consideraciones que los tribunales y las autoridades tendrán en cuenta.",
      },
      { type: "h3", text: "La Sostenibilidad de la Deuda" },
      {
        type: "p",
        text: "Uno de los factores clave que se evalúan es la sostenibilidad de la deuda. En otras palabras, los tribunales necesitan estar convencidos de que las deudas son verdaderamente insostenibles y que la empresa no tiene la capacidad de pagarlas. Esto implica que una deuda muy baja, por ejemplo, de un millón de pesos, es poco probable que se considere suficiente para justificar una declaración de quiebra. Los tribunales generalmente quieren ver deudas significativas que representen un desafío real para la empresa.",
      },
      { type: "image", src: "/images/post-frame-a.png", alt: "Tu Quiebra" },
      { type: "image", src: "/images/post-frame-b.png", alt: "Tu Quiebra" },
      { type: "h3", text: "Consideraciones Prácticas" },
      {
        type: "p",
        text: "Además, es importante mencionar que una deuda significativamente alta puede tener implicaciones adicionales. A medida que la deuda aumenta, es más probable que los acreedores inicien demandas legales contra la empresa para recuperar lo que se les debe. Estas demandas, junto con los antecedentes de deudas impagadas, pueden proporcionar evidencia sólida en una eventual solicitud de quiebra. Por lo tanto, una deuda considerable puede ser un factor importante para considerar en la decisión de buscar la protección de la quiebra.",
      },
      { type: "h3", text: "Apoyo y Asesoría" },
      {
        type: "p",
        text: "En situaciones financieras complicadas, es esencial contar con apoyo y asesoría adecuados. Si estás considerando la posibilidad de declarar la quiebra de tu empresa, te instamos a que busques el consejo de profesionales legales con experiencia en quiebras empresariales.",
      },
      {
        type: "p",
        text: "En TuQuiebra te brindamos el apoyo que necesitas en este momento crítico. Nuestro equipo de abogados especializados en quiebras estará a tu disposición para ayudarte a evaluar tu situación y tomar decisiones informadas.",
      },
      {
        type: "p",
        text: "No dudes en [contactarnos](/contacto) para obtener la orientación que necesitas en este proceso desafiante. Tu bienestar financiero es nuestra prioridad, y estamos aquí para respaldarte en cada paso del camino.",
      },
    ],
    metaDescription:
      "¿Existe un monto mínimo de deuda para declarar una empresa en quiebra en Chile? Analizamos qué evalúan los tribunales.",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
