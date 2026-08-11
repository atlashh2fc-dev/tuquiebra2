import Image from "next/image";
import type { Service } from "@/lib/content/services";
import { contact } from "@/lib/site";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Convierte los **negrita** del texto original en <strong>, sin alterar el contenido. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-bone-100">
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
    <section className="grain relative isolate overflow-hidden bg-ink-950 pb-20 pt-[calc(var(--header-h)+72px)] lg:pb-24 lg:pt-[calc(var(--header-h)+104px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_30%_0%,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-[130px]"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/25 bg-gold-400/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              {service.navLabel}
            </span>
          </Reveal>

          <h1 className="mt-7 font-display text-3xl leading-[1.08] font-semibold text-balance text-bone-50 sm:text-4xl lg:text-[3.25rem]">
            {service.heroTitleLines.map((line, i) => (
              <Reveal key={line} as="span" delay={0.06 + i * 0.07}>
                <span className="block">
                  {i === service.heroTitleLines.length - 1 &&
                  service.heroTitleLines.length > 1 ? (
                    <span className="text-gold-gradient">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </Reveal>
            ))}
          </h1>

          <Reveal delay={0.24}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-bone-400">
              {service.heroSubtitleLines.join(" ")}
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/contacto" size="lg">
                Solicitar asesoría
              </ButtonLink>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-gold-400/45 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold-200 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400/10"
              >
                <WhatsAppIcon className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.18}>
          <div className="relative overflow-hidden rounded-3xl border border-bone-100/10">
            <Image
              src={service.cardImage}
              alt={service.cardTitle}
              width={900}
              height={700}
              priority
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/15 to-transparent" />
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.4}>
        <div className="container-x relative mt-16">
          <p className="border-l-2 border-gold-400/60 pl-5 font-display text-lg leading-snug text-balance text-bone-100 sm:text-xl">
            {service.heroKicker}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export function LeySection({ service }: { service: Service }) {
  return (
    <section className="grain relative overflow-hidden bg-ink-900 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal direction="right">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-3xl leading-tight font-semibold text-balance text-bone-50 sm:text-4xl">
                {service.leyTitle}
              </h2>
              <div className="rule-fade mt-7 max-w-xs" />
              <p className="mt-7 text-sm uppercase tracking-[0.18em] text-gold-400">
                {service.leyIntro}
              </p>
              <div className="mt-9">
                <ButtonLink href="/contacto" variant="outline" size="lg">
                  {service.leyCta}
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            {service.leyParagraphs.map((p, i) => (
              <Reveal key={i} delay={0.06 + i * 0.07}>
                <p className="text-[15px] leading-[1.85] text-bone-400">
                  <RichText text={p} />
                </p>
              </Reveal>
            ))}

            <RevealGroup className="mt-2 grid gap-5 sm:grid-cols-2">
              {service.leyHighlights.map((h) => (
                <RevealItem
                  key={h.title}
                  className="group relative overflow-hidden rounded-2xl border border-bone-100/8 bg-ink-850/60 p-6 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-gold-400/30"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-gold-400 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />
                  <h3 className="font-display text-[15px] leading-snug font-semibold text-bone-50">
                    {h.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-400">{h.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceBenefits({ service }: { service: Service }) {
  return (
    <section className="relative bg-ink-950 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          titleLines={[...service.benefitsTitleLines]}
          subtitle={service.benefitsSubtitle}
          align="center"
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {service.benefits.map((b, i) => (
            <RevealItem
              key={b.title}
              className="group relative flex flex-col rounded-2xl border border-bone-100/8 bg-ink-900/70 p-7 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold-400/30 hover:bg-ink-850"
            >
              <span className="font-display text-2xl text-gold-400/45 transition-colors duration-500 group-hover:text-gold-400">
                0{i + 1}
              </span>
              <h3 className="mt-5 font-display text-[15px] leading-snug font-semibold text-bone-50">
                {b.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-bone-400">{b.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
