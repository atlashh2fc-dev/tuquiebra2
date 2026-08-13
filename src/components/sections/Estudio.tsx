import Image from "next/image";
import { estudio } from "@/lib/content/home";
import { site } from "@/lib/site";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";

export function Estudio() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
          {/* La imagen avanza más lento que el texto al scrollear */}
          <Parallax distance={34}>
            <div className="group relative aspect-3/4 overflow-hidden rounded-[3px] border border-sand-100/10">
              <Image
                src={estudio.image}
                alt="Nuestro estudio"
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                /* Mismo tratamiento que el resto del set: desaturada y
                   rebajada, recupera brillo al pasar el cursor. */
                className="scale-105 object-cover brightness-[0.84] contrast-[1.06] saturate-0 transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09] group-hover:brightness-100"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-graphite-950/60 to-transparent"
              />
            </div>
          </Parallax>

          <div className="flex flex-col gap-6 lg:pt-6">
            <Rise>
              <Eyebrow>{estudio.eyebrow}</Eyebrow>
            </Rise>

            <Rise delay={50}>
              <h2 className="max-w-xl font-display text-title text-sand-100">{estudio.title}</h2>
            </Rise>

            {estudio.paragraphs.map((p, i) => (
              <Rise key={i} delay={80 + i * 70}>
                <p
                  className={
                    i === 0
                      ? "font-display text-subtitle leading-relaxed text-balance text-sand-100"
                      : "text-body text-sand-500"
                  }
                >
                  {p}
                </p>
              </Rise>
            ))}

            <Rise delay={320}>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink href={estudio.cta.href} size="lg">
                  {estudio.cta.label}
                </ButtonLink>
                <TextLink href={site.estudio} external>
                  {estudio.teamLink.label}
                </TextLink>
              </div>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}
