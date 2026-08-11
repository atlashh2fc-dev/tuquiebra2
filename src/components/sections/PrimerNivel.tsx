import Image from "next/image";
import { primerNivel } from "@/lib/content/services";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Rise } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Bloque «Trabaja con abogados de primer nivel» — presente en las 4 páginas de servicio. */
export function PrimerNivel() {
  return (
    <section className="relative bg-graphite-850 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            titleLines={[primerNivel.title]}
            subtitle={primerNivel.subtitle}
            align="left"
          />
          <Rise delay={140}>
            <ButtonLink href={site.estudio} external variant="line" size="lg">
              {primerNivel.cta}
            </ButtonLink>
          </Rise>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[3px] border border-sand-100/8 bg-sand-100/8 md:grid-cols-3">
          {primerNivel.items.map((item, i) => (
            <Rise key={item.title} delay={i * 80}>
              <div className="group relative flex h-full flex-col bg-graphite-850 p-7 transition-colors duration-600 hover:bg-graphite-800">
                <div className="relative h-14 w-14 overflow-hidden rounded-[2px] border border-sand-100/10">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover grayscale transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-6 text-[11px] uppercase tracking-[0.18em] text-sand-300">
                  {item.title}
                </h3>
                <p className="mt-4 text-[13px] leading-relaxed text-sand-600">
                  {item.description}
                </p>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
