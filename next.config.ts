import type { NextConfig } from "next";

/**
 * Redirects 301 desde las URLs del WordPress original hacia la nueva estructura.
 * Objetivo: no perder posicionamiento ni enlaces externos existentes.
 */
const legacyRedirects = [
  { source: "/inicio", destination: "/", permanent: true },
  { source: "/liquidacion_voluntaria", destination: "/servicios/liquidacion-voluntaria", permanent: true },
  { source: "/liquidacion_forzosa", destination: "/servicios/liquidacion-forzosa", permanent: true },
  { source: "/reorganizacion_empresarial", destination: "/servicios/reorganizacion-empresarial", permanent: true },
  { source: "/terceria_bienes", destination: "/servicios/terceria-de-bienes", permanent: true },
  { source: "/tuquiebra.cl/terceria_bienes", destination: "/servicios/terceria-de-bienes", permanent: true },
  { source: "/blog_inicio", destination: "/blog", permanent: true },
  { source: "/blog_post_liquidacion_empresa", destination: "/blog/proceso-liquidacion-voluntaria-empresa", permanent: true },
  { source: "/blog_post_declarar_empresa", destination: "/blog/monto-minimo-deuda-declarar-quiebra", permanent: true },
  { source: "/contacto_", destination: "/contacto", permanent: true },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;
