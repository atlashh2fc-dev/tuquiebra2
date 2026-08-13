/**
 * Contenido de la página de contacto.
 * TEXTO LITERAL del sitio vigente https://tuquiebra.cl/contacto_/ — no debe alterarse.
 */

export const contacto = {
  legacyPath: "/contacto_",
  title: "Cuéntanos qué está pasando",
  subtitle:
    "Con algunos antecedentes podemos entender mejor tu situación antes de contactarte.",
  kicker:
    "Personas y empresas · Atención confidencial",
  metaTitle: "Contacto | Tu Quiebra",
  metaDescription:
    "Solicita una evaluación legal de tus deudas, demandas, embargos o problemas de insolvencia.",
  form: {
    submit: "QUIERO QUE EVALÚEN MI CASO",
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
      tipo: "¿Eres persona o empresa?",
      deuda: "Monto aproximado total de las deudas",
      demandas: "¿Existen demandas actualmente?",
      embargos: "¿Existen embargos?",
      mensaje: "Cuéntanos brevemente tu caso",
    },
    tipos: ["Persona", "Empresa", "No estoy seguro"],
    opciones: ["Sí", "No", "No estoy seguro"],
  },
} as const;
