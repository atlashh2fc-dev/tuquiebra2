import Image from "next/image";
import { estudio } from "@/lib/content/home";
import { site } from "@/lib/site";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";

export function Estudio() {
  return (
    <section className="relative overflow-hidden bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
          {/* La imagen avanza más lento que el texto al scrollear */}
          <Parallax distance={34}>
            <div className="group relative overflow-hidden rounded-[3px] border border-sand-100/10">
              <Image
                src={estudio.image}
                alt="Nuestro estudio"
                width={900}
                height={760}
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="h-full w-full scale-105 object-cover grayscale transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-graphite-950/25 transition-opacity duration-700 group-hover:opacity-0" />
            </div>
          </Parallax>

          <div className="flex flex-col gap-6 lg:pt-6">
            <Rise>
              <Eyebrow>{estudio.eyebrow}</Eyebrow>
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
