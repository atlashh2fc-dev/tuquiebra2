/**
 * Datos transversales de marca y contacto.
 * Todos los valores provienen literalmente de tuquiebra.cl (sitio vigente).
 */

export const site = {
  name: "Tu Quiebra",
  legalName: "Tu Quiebra — Abogados especialistas en quiebras",
  url: "https://tuquiebra.cl",
  description:
    "Nuestro equipo de abogados especialistas en quiebras está listo para brindarte asesoría legal experta. Liquidación voluntaria, liquidación forzosa, reorganización y tercería de bienes.",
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
  { label: "Home", href: "/" },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Liquidación Voluntaria", href: "/servicios/liquidacion-voluntaria" },
      { label: "Liquidación Forzosa", href: "/servicios/liquidacion-forzosa" },
      { label: "Reorganización de Empresas", href: "/servicios/reorganizacion-empresarial" },
      { label: "Tercerías de Bienes", href: "/servicios/terceria-de-bienes" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];
