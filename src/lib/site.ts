/**
 * Datos transversales de marca y contacto.
 * Todos los valores provienen literalmente de tuquiebra.cl (sitio vigente).
 */

export const site = {
  name: "Tu Quiebra",
  legalName: "Tu Quiebra — Soluciones legales para personas y empresas con deudas",
  url: "https://tuquiebra.cl",
  description:
    "Soluciones legales para personas y empresas con problemas de endeudamiento, cobranza e insolvencia.",
  instagram: "https://www.instagram.com/tuquiebra/",
  estudio: "https://barbaycia.cl/nuestro-estudio-juridico/",
} as const;

export const contact = {
  movil: "+56 9 34153944",
  movilHref: "tel:+56934153944",
  telefono: "2 3242 4673",
  telefonoHref: "tel:+56232424673",
  email: "contacto@tuquiebra.cl",
  emailHref: "mailto:contacto@tuquiebra.cl",
  whatsapp: "https://api.whatsapp.com/send?phone=56973239307",
  direcciones: [
    "Avenida Apoquindo 6410 of 502,\nLas Condes, Santiago.",
    "Antofagasta",
    "Rancagua",
    "Viña del Mar",
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Personas",
    href: "/quiebra-personal",
    children: [
      { label: "Renegociación", href: "/renegociacion-deudas" },
      { label: "Liquidación", href: "/liquidacion-persona" },
      { label: "Defensa judicial", href: "/defensa-deudores" },
      { label: "Embargos y tercerías", href: "/embargos" },
    ],
  },
  {
    label: "Empresas",
    href: "/quiebra-empresa",
    children: [
      { label: "Reorganización", href: "/reorganizacion-empresa" },
      { label: "Liquidación", href: "/liquidacion-empresa" },
      { label: "Liquidación forzosa", href: "/liquidacion-forzosa" },
      { label: "Defensa judicial", href: "/defensa-deudores" },
      { label: "Embargos y tercerías", href: "/tercerias" },
    ],
  },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Preguntas", href: "/#preguntas-frecuentes" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];
