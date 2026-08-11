import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/content/services";
import { finalCta, midCta } from "@/lib/content/home";
import {
  LeySection,
  ServiceBenefits,
  ServiceHero,
} from "@/components/sections/ServiceSections";
import { CtaBand } from "@/components/sections/CtaBand";
import { PrimerNivel } from "@/components/sections/PrimerNivel";
import { Proceso } from "@/components/sections/Proceso";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/servicios/${service.slug}`,
      images: [service.cardImage],
    },
  };
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.navLabel,
    description: service.cardDescription,
    provider: { "@type": "LegalService", name: "Tu Quiebra" },
    areaServed: "CL",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceHero service={service} />
      <LeySection service={service} />
      <ServiceBenefits service={service} />

      {/* El flujo detalla específicamente la liquidación voluntaria, así que
          solo se muestra en esa página. */}
      {service.slug === "liquidacion-voluntaria" ? <Proceso /> : null}

      <CtaBand
        title={midCta.title}
        subtitle={midCta.subtitle}
        ctaLabel={midCta.cta.label}
        ctaHref={midCta.cta.href}
      />
      <PrimerNivel />
      <CtaBand
        tone="quiet"
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel="SOLICITAR ASESORÍA"
        ctaHref="/contacto"
      />
    </>
  );
}
