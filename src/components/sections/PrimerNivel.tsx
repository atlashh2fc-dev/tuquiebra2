import Image from "next/image";
import { primerNivel } from "@/lib/content/services";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Bloque «Trabaja con abogados de primer nivel» — presente en las 4 páginas de servicio. */
export function PrimerNivel() {
  return (
    <section className="relative bg-ink-950 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          titleLines={[primerNivel.title]}
          subtitle={primerNivel.subtitle}
          align="center"
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {primerNivel.items.map((item) => (
            <RevealItem
              key={item.title}
              className="surface-card group relative overflow-hidden rounded-2xl p-7 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold-400/30"
            >
              <div className="relative mb-6 h-16 w-16 overflow-hidden rounded-xl border border-gold-400/20">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
              </div>
              <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-gold-300">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-bone-400">{item.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-12 flex justify-center">
          <ButtonLink href={site.estudio} external variant="outline" size="lg">
            {primerNivel.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
