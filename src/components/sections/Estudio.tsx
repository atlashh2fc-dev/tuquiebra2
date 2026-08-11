import Image from "next/image";
import { estudio } from "@/lib/content/home";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Estudio() {
  return (
    <section className="relative bg-ink-950 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-bone-100/10">
                <Image
                  src={estudio.image}
                  alt="Nuestro estudio"
                  width={900}
                  height={700}
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/55 via-transparent to-transparent" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-3xl border border-gold-400/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full bg-gold-400/10 blur-3xl"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal>
              <Eyebrow>{estudio.eyebrow}</Eyebrow>
            </Reveal>

            {estudio.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.06 + i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "font-display text-xl leading-relaxed text-balance text-bone-100 sm:text-2xl"
                      : "text-[15px] leading-relaxed text-bone-400"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.28}>
              <div className="mt-3 flex flex-wrap items-center gap-5">
                <ButtonLink href={estudio.cta.href} size="lg">
                  {estudio.cta.label}
                </ButtonLink>
                <a
                  href={site.estudio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors duration-300 hover:text-gold-200"
                >
                  {estudio.teamLink.label}
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
