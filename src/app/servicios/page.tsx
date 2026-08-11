import type { Metadata } from "next";
import { finalCta } from "@/lib/content/home";
import { CtaBand } from "@/components/sections/CtaBand";
import { PrimerNivel } from "@/components/sections/PrimerNivel";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Liquidación voluntaria, liquidación forzosa, reorganización de empresas y tercerías de bienes. Asesoría legal experta bajo la Ley 20.720.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nuestros servicios"
        titleLines={["Cuatro caminos", "frente a la insolvencia"]}
        subtitle="Cada procedimiento de la Ley 20.720 responde a una situación distinta. Estos son los que llevamos."
        numeral="04"
      />
      <ServiceIndex hideHeading />
      <PrimerNivel />
      <CtaBand
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel={finalCta.cta.label}
        ctaHref={finalCta.cta.href}
      />
    </>
  );
}
