import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { contact, site } from "@/lib/site";

/* Grotesca neutral para interfaz y cuerpo. */
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

/* Serif de alto contraste, un solo peso: obliga a construir la jerarquía
   con escala y color en vez de con negritas. */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Tu Quiebra | Abogados especialistas en quiebras de empresas",
    template: "%s | Tu Quiebra",
  },
  description: site.description,
  keywords: [
    "abogados quiebras",
    "liquidación voluntaria",
    "liquidación forzosa",
    "reorganización de empresas",
    "tercería de bienes",
    "ley 20.720",
    "insolvencia Chile",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Tu Quiebra",
    url: site.url,
    title: "Tu Quiebra | Abogados especialistas en quiebras de empresas",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu Quiebra | Abogados especialistas en quiebras de empresas",
    description: site.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Tu Quiebra",
  url: site.url,
  description: site.description,
  telephone: contact.telefono,
  email: contact.email,
  areaServed: "CL",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida Apoquindo 6410 of 502",
    addressLocality: "Las Condes",
    addressRegion: "Santiago",
    addressCountry: "CL",
  },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${interTight.variable} ${instrument.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ScrollProgress />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
