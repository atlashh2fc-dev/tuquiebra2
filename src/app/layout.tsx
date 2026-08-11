import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { contact, site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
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
  themeColor: "#08080a",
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
    <html lang="es-CL" className={`${inter.variable} ${fraunces.variable}`}>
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
