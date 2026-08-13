"use client";

import Image from "next/image";
import { contact } from "@/lib/site";
import { hero } from "@/lib/content/home";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { BaseGrid, SpotlightGrid } from "@/components/motion/Spotlight";

/* Columna lateral de datos: densidad informativa en vez de claims vacíos. */
const facts = [
  { value: "PERSONAS", label: "Renegociación, liquidación y defensa judicial" },
  { value: "EMPRESAS", label: "Reorganización, liquidación y litigación" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-graphite-900 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+84px)]">
      <Image
        src="/images/hero-architecture.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-[72%_center] opacity-90"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(90deg, #0b0d10 0%, rgba(11,13,16,.97) 34%, rgba(11,13,16,.76) 63%, rgba(11,13,16,.38) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,13,16,.36) 0%, transparent 34%, rgba(11,13,16,.48) 100%)",
        }}
      />

      <BaseGrid className="z-[2] opacity-55" />
      <SpotlightGrid className="z-[3]" radius={420} intensity={2.4} />

      {/* Cifra de fondo: escala gráfica sin necesidad de agrandar el titular */}
      <span
        aria-hidden="true"
        className="numeral pointer-events-none absolute -right-6 -top-4 z-[4] hidden text-[19rem] lg:block"
      >
        20
      </span>

      <div className="container-x relative z-10 grid gap-0 pb-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20 lg:pb-20">
        <div className="max-w-3xl">
          <Rise>
            <span className="label inline-flex items-center gap-2.5 rounded-[2px] border border-sand-100/10 bg-sand-100/4 px-3 py-2 text-sand-400">
              <span className="h-1 w-1 rounded-full bg-sand-300" aria-hidden="true" />
              Soluciones legales para personas y empresas con deudas
            </span>
          </Rise>

          <TextReveal
            as="h1"
            lines={hero.titleLines}
            className="mt-5 font-display text-display text-sand-100 lg:mt-7"
            lineClassName="[&:last-child>span]:text-sand-300"
            delay={80}
            stagger={110}
          />

          <div className="rule-fade mt-5 w-28 lg:mt-7" />

          <Rise delay={300}>
            <p className="mt-4 font-display text-[1.25rem] text-sand-200 lg:mt-6 lg:text-[1.6rem]">
              Hay una solución legal.
            </p>
          </Rise>

          <Rise delay={340}>
            <p className="mt-4 max-w-2xl text-lead text-pretty text-sand-500">
              {hero.subtitle}
            </p>
          </Rise>

          <Rise delay={420}>
            <ul className="mt-6 flex max-w-xl flex-wrap gap-x-7 gap-y-2.5 lg:mt-8">
              {hero.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-[13px] text-sand-300">
                  <span className="h-px w-3 bg-sand-600" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </Rise>

          <Rise delay={500}>
            <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-10">
              <ButtonLink href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
              </ButtonLink>
              <Magnetic>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-[2px] border border-sand-100/16 px-7 py-3.5 text-[13px] font-medium text-sand-200 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-sand-200/45 hover:bg-sand-100/4 hover:text-sand-50"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.whatsappCta.label}
                </a>
              </Magnetic>
            </div>
          </Rise>
        </div>

        {/* Columna de datos */}
        <Rise delay={560} className="hidden lg:block lg:border-l lg:border-sand-100/8 lg:pl-8">
          <div className="flex flex-col gap-7">
            {facts.map((f) => (
              <div key={f.value}>
                <div className="font-display text-[1.75rem] leading-none text-sand-200">
                  {f.value}
                </div>
                <p className="mt-2 max-w-[15rem] text-[12px] leading-relaxed text-sand-500">
                  {f.label}
                </p>
              </div>
            ))}

            <div className="h-px w-full bg-sand-100/8" />

            <div>
              <p className="label text-sand-500">Contacto directo</p>
              <a
                href={contact.movilHref}
                className="nav-link mt-2.5 inline-block text-[14px] text-sand-200 transition-colors duration-400 hover:text-sand-50"
              >
                {contact.movil}
              </a>
            </div>
          </div>
        </Rise>
      </div>

      <div className="container-x relative z-10 pb-6 lg:pb-8">
        <p className="border-t border-sand-100/8 pt-4 text-[12px] text-sand-400 lg:pt-6 lg:text-sand-500">
          Abogados especialistas en insolvencia, litigación y defensa de deudores.
        </p>
      </div>

      <div className="relative z-10 h-px w-full bg-sand-100/8" />
    </section>
  );
}
