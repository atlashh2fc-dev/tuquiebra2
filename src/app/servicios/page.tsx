import type { Metadata } from "next";
import { finalCta, midCta } from "@/lib/content/home";
import { CtaBand } from "@/components/sections/CtaBand";
import { PrimerNivel } from "@/components/sections/PrimerNivel";
import { PageHeader } from "@/components/sections/PageHeader";
import { ComparativaServicios } from "@/components/sections/ComparativaServicios";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Compara los cuatro procedimientos de la Ley 20.720 —liquidación voluntaria, liquidación forzosa, reorganización y tercería de bienes— y descubre cuál corresponde a tu situación.",
  alternates: { canonical: "/servicios" },
};

/*
  Esta página no repite la home. La home presenta los servicios uno a uno;
  aquí se confrontan en paralelo para resolver la pregunta con la que llega
  el visitante: cuál de los cuatro procedimientos le corresponde.
*/
export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nuestros servicios"
        titleLines={["¿Cuál de los cuatro", "procedimientos te corresponde?"]}
        subtitle="La Ley 20.720 contempla caminos distintos según quién inicia el proceso y qué se busca proteger. Compáralos antes de decidir."
        numeral="04"
      />

      <ComparativaServicios />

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
        ctaLabel={finalCta.cta.label}
        ctaHref={finalCta.cta.href}
      />
    </>
  );
}
