/**
 * Contenido de la página de contacto.
 * TEXTO LITERAL del sitio vigente https://tuquiebra.cl/contacto_/ — no debe alterarse.
 */

export const contacto = {
  legacyPath: "/contacto_",
  title: "Trabajemos juntos para la recuperación financiera de tu empresa.",
  subtitle:
    "Contáctanos hoy, y asegura el futuro de tu negocio de la mano de abogados expertos!",
  kicker:
    "Contáctanos ahora y da el primer paso hacia tu recuperación financiera",
  metaTitle: "Contacto | Tu Quiebra",
  metaDescription:
    "Contáctanos hoy y asegura el futuro de tu negocio de la mano de abogados expertos en quiebras e insolvencia.",
  form: {
    submit: "ENVIAR CONSULTA",
    submitting: "ENVIANDO…",
    successTitle: "Consulta recibida",
    successBody:
      "Gracias por escribirnos. Un abogado de nuestro equipo se pondrá en contacto contigo a la brevedad.",
    errorGeneric:
      "No pudimos enviar tu consulta. Inténtalo nuevamente o escríbenos por WhatsApp.",
    fields: {
      nombre: "Nombre y apellido",
      email: "Correo electrónico",
      telefono: "Teléfono",
      empresa: "Empresa (opcional)",
      servicio: "Servicio de interés",
      mensaje: "Cuéntanos brevemente tu caso",
    },
    servicios: [
      "Liquidación Voluntaria",
      "Liquidación Forzosa",
      "Reorganización de Empresas",
      "Tercerías de Bienes",
      "Otro / No estoy seguro",
    ],
  },
} as const;
