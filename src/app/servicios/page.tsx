import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content/services";
import { servicesSection, finalCta } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PrimerNivel } from "@/components/sections/PrimerNivel";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Liquidación voluntaria, liquidación forzosa, reorganización de empresas y tercerías de bienes. Asesoría legal experta bajo la Ley 20.720.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-ink-950 pb-16 pt-[calc(var(--header-h)+80px)] lg:pb-20 lg:pt-[calc(var(--header-h)+112px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-[130px]"
        />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow={servicesSection.eyebrow}
            titleLines={[servicesSection.title]}
            align="left"
          />
        </div>
      </section>

      <section className="bg-ink-950 pb-24 lg:pb-32">
        <div className="container-x">
          <RevealGroup className="grid gap-6 lg:grid-cols-2">
            {services.map((service, i) => (
              <RevealItem
                key={service.slug}
                className="surface-card group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold-400/35 sm:flex-row"
              >
                <div className="relative aspect-16/10 shrink-0 overflow-hidden sm:aspect-auto sm:w-52">
                  <Image
                    src={service.cardImage}
                    alt={service.cardTitle}
                    fill
                    sizes="(min-width: 640px) 13rem, 92vw"
                    className="object-cover grayscale-[45%] transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-900/70" />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-7">
                  <span className="font-display text-xs tracking-[0.24em] text-gold-400/80">
                    0{i + 1}
                  </span>
                  <h2 className="font-display text-base font-semibold tracking-wide text-bone-50">
                    {service.cardTitle}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-bone-400">
                    {service.cardDescription}
                  </p>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors duration-300 hover:text-gold-200"
                  >
                    {servicesSection.cta}
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                      →
                    </span>
                    <span className="absolute inset-0" aria-hidden="true" />
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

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
