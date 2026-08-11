/**
 * Flujo del proceso de liquidación.
 *
 * TEXTO LITERAL del artículo «Conoce el proceso para solicitar la Liquidación
 * Voluntaria de tu Empresa» (https://tuquiebra.cl/blog_post_liquidacion_empresa/).
 * En el sitio original estos cinco pasos solo existen dentro del artículo; aquí
 * se promueven además a sección propia sin alterar una palabra. Lo único que
 * cambia es que el ordinal («1. ») se separa del título para poder componerlo
 * como cifra, y el artículo del blog conserva el encabezado completo.
 */

export type Paso = {
  n: string;
  title: string;
  description: string;
};

export const proceso = {
  eyebrow: "EL PROCESO",
  titleLines: [
    "Conoce el proceso para solicitar la",
    "Liquidación Voluntaria de tu Empresa",
  ],
  subtitle:
    "¿Estás enfrentando problemas financieros en tu empresa? Descubre el proceso para solicitar la liquidación voluntaria o declararse en quiebra.",
  cta: { label: "SOLICITAR ASESORÍA", href: "/contacto" },
  articleLink: {
    label: "Leer el artículo completo",
    href: "/blog/proceso-liquidacion-voluntaria-empresa",
  },
  pasos: [
    {
      n: "01",
      title: "Entrevista y Recopilación de Información",
      description:
        "El primer paso es concretar una reunión, ya sea vía Zoom o presencial en nuestras oficinas, para que podamos conocer tu caso en detalle y recopilar todos los antecedentes necesarios. Esta etapa es fundamental para entender la situación financiera de tu empresa, tus deudas y activos, y las circunstancias que te han llevado a considerar la liquidación o la quiebra.",
    },
    {
      n: "02",
      title: "Desarrollo y Realización de la Solicitud a Presentar",
      description:
        "Una vez que hemos recopilado la información relevante, procedemos a redactar la solicitud de liquidación voluntaria o de quiebra. Esta solicitud debe ser precisa y completa, detallando la situación financiera de la empresa y los motivos que respaldan la necesidad de tomar esta medida.",
    },
    {
      n: "03",
      title: "Presentación ante el Tribunal de Justicia",
      description:
        "Una vez que la solicitud esté lista, la presentamos ante el tribunal de justicia correspondiente. Nuestro equipo se encargará de llevar a cabo todos los trámites y procedimientos necesarios para que tu caso se presente de manera adecuada ante las autoridades.",
    },
    {
      n: "04",
      title: "Diligencias Varias",
      description:
        "Durante el proceso, es posible que el tribunal requiera diligencias adicionales, como la presentación de documentación específica o la realización de auditorías financieras. Nuestro equipo estará a tu lado para cumplir con todas las solicitudes del tribunal de manera eficiente y profesional.",
    },
    {
      n: "05",
      title: "Dictación de Sentencia por Parte del Tribunal",
      description:
        "Finalmente, el tribunal de justicia evaluará la solicitud y todas las diligencias relacionadas, y emitirá una sentencia que determinará si se concede la liquidación voluntaria o se declara la quiebra. Nuestro objetivo es que este proceso se realice de manera expedita y que tus derechos estén protegidos en todo momento.",
    },
  ] satisfies Paso[],
} as const;
