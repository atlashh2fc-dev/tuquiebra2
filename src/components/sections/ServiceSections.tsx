import Image from "next/image";
import type { Service } from "@/lib/content/services";
import { contact } from "@/lib/site";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BaseGrid, SpotlightGrid } from "@/components/motion/Spotlight";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";

/** Convierte los **negrita** del texto original en <strong>, sin alterar el contenido. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-normal text-sand-200">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite-900 pt-[calc(var(--header-h)+52px)] lg:pt-[calc(var(--header-h)+76px)]">
      <BaseGrid />
      <SpotlightGrid radius={400} intensity={3} />

      <div className="container-x relative grid items-end gap-12 pb-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.8fr)] lg:gap-16 lg:pb-16">
        <div>
          <Rise>
            <span className="label inline-flex items-center gap-2.5 text-sand-500">
              <span className="h-px w-6 bg-sand-600" aria-hidden="true" />
              {service.navLabel}
            </span>
          </Rise>

          <TextReveal
            as="h1"
            lines={service.heroTitleLines}
            className="mt-6 font-display text-display text-sand-100"
            lineClassName={
              service.heroTitleLines.length > 1 ? "[&:last-child>span]:text-sand-300" : ""
            }
            delay={70}
            stagger={110}
          />

          <div className="rule-fade mt-6 w-24" />

          <Rise delay={280}>
            <p className="mt-6 max-w-xl text-lead text-pretty text-sand-500">
              {service.heroSubtitleLines.join(" ")}
            </p>
          </Rise>

          <Rise delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contacto" size="lg">
                Solicitar asesoría
              </ButtonLink>
              <Magnetic>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[2px] border border-sand-100/16 px-7 py-3.5 text-[13px] font-medium text-sand-200 transition-colors duration-500 hover:border-sand-200/45 hover:bg-sand-100/4 hover:text-sand-50"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </Magnetic>
            </div>
          </Rise>
        </div>

        <Rise delay={200}>
          <div className="group relative aspect-16/10 overflow-hidden rounded-[3px] border border-sand-100/10">
            <Image
              src={service.plate}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="object-cover brightness-[0.82] contrast-[1.08] saturate-0 transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:brightness-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-graphite-950/70 to-transparent"
            />
          </div>
        </Rise>
      </div>

      <div className="container-x relative">
        <div className="h-px w-full bg-sand-100/8" />
        <Rise delay={420}>
          <p className="py-6 font-display text-subtitle leading-snug text-balance text-sand-200">
            {service.heroKicker}
          </p>
        </Rise>
        <div className="h-px w-full bg-sand-100/8" />
      </div>
    </section>
  );
}

export function LeySection({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-graphite-850 py-20 lg:py-28">
      <Parallax distance={40} className="pointer-events-none absolute inset-0">
        <span aria-hidden="true" className="numeral absolute -left-4 top-10 text-[16rem]">
          20.720
        </span>
      </Parallax>

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <TextReveal
              lines={[service.leyTitle]}
              className="font-display text-title text-sand-100"
            />
            <div className="rule-fade mt-6 w-20" />
            <Rise delay={120}>
              <p className="label mt-6 max-w-xs text-sand-500">{service.leyIntro}</p>
            </Rise>
            <Rise delay={180}>
              <div className="mt-8">
                <ButtonLink href="/contacto" variant="line" size="lg">
                  {service.leyCta}
                </ButtonLink>
              </div>
            </Rise>
          </div>

          <div className="flex flex-col gap-7">
            {service.leyParagraphs.map((p, i) => (
              <Rise key={i} delay={60 + i * 70}>
                <p className="text-body text-sand-500">
                  <RichText text={p} />
                </p>
              </Rise>
            ))}

            <div className="mt-3 grid gap-px overflow-hidden rounded-[3px] border border-sand-100/8 bg-sand-100/8 sm:grid-cols-2">
              {service.leyHighlights.map((h, i) => (
                <Rise key={h.title} delay={140 + i * 80}>
                  <div className="group relative h-full bg-graphite-850 p-6 transition-colors duration-600 hover:bg-graphite-800">
                    <span className="font-display text-[13px] text-sand-600 transition-colors duration-500 group-hover:text-sand-300">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-[1.02rem] leading-snug text-sand-100">
                      {h.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-sand-500">
                      {h.description}
                    </p>
                  </div>
                </Rise>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceBenefits({ service }: { service: Service }) {
  return (
    <section className="relative bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          titleLines={service.benefitsTitleLines}
          subtitle={service.benefitsSubtitle}
          align="left"
        />

        <div className="mt-14 border-t border-sand-100/8">
          {service.benefits.map((b, i) => (
            <Rise key={b.title} delay={i * 70}>
              <div className="index-row group grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 border-b border-sand-100/8 py-7 lg:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-10">
                <span className="font-display text-[13px] text-sand-600 transition-colors duration-500 group-hover:text-sand-300">
                  0{i + 1}
                </span>
                <h3 className="font-display text-[1.15rem] leading-snug text-sand-100 lg:text-[1.25rem]">
                  {b.title}
                </h3>
                <p className="col-start-2 text-[13px] leading-relaxed text-sand-500 lg:col-start-3">
                  {b.description}
                </p>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
