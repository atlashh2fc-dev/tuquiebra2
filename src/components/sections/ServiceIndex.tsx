"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content/services";
import { servicesSection } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";

/**
 * Módulo de servicios en dos columnas.
 *
 * La lista de la izquierda es compacta y el panel de la derecha muestra el
 * servicio activo. Todo el módulo entra en una pantalla, así que no hay
 * desfase posible entre la imagen y el scroll: el problema se elimina por
 * construcción en vez de compensarse con JavaScript.
 *
 * Los cuatro paneles permanecen en el DOM —solo se ocultan— para que los
 * buscadores lean las cuatro descripciones y el módulo funcione sin JS.
 */
export function ServiceIndex({ hideHeading = false }: { hideHeading?: boolean }) {
  const [active, setActive] = useState(0);

  return (
    <section id="servicios" className="relative bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        {hideHeading ? null : (
          <SectionHeading
            eyebrow={servicesSection.eyebrow}
            titleLines={[servicesSection.title]}
            align="left"
          />
        )}

        <div
          className={`grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:gap-16 ${
            hideHeading ? "" : "mt-14"
          }`}
        >
          {/* Columna izquierda: índice */}
          <div
            role="tablist"
            aria-label="Servicios"
            aria-orientation="vertical"
            className="flex flex-col border-t border-sand-100/8"
          >
            {services.map((service, i) => {
              const selected = active === i;
              return (
                <Rise key={service.slug} delay={i * 60}>
                  <button
                    role="tab"
                    type="button"
                    id={`svc-tab-${service.slug}`}
                    aria-selected={selected}
                    aria-controls={`svc-panel-${service.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group relative flex w-full items-center gap-5 border-b border-sand-100/8 py-5 text-left"
                  >
                    {/* Filete que se dibuja bajo la fila activa */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-[-1px] h-px origin-left bg-sand-300 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        selected ? "scale-x-100" : "scale-x-0"
                      }`}
                    />

                    <span
                      className={`w-6 shrink-0 text-[12px] tabular-nums transition-colors duration-500 ${
                        selected ? "text-sand-200" : "text-sand-600"
                      }`}
                    >
                      0{i + 1}
                    </span>

                    <span
                      className={`font-display text-[1.15rem] leading-tight transition-[color,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[1.3rem] ${
                        selected
                          ? "translate-x-1 text-sand-50"
                          : "translate-x-0 text-sand-400 group-hover:text-sand-200"
                      }`}
                    >
                      {service.cardTitle}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`ml-auto text-[13px] transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        selected
                          ? "translate-x-0 text-sand-300 opacity-100"
                          : "-translate-x-2 text-sand-600 opacity-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                </Rise>
              );
            })}

            <Rise delay={280}>
              <div className="mt-7 max-w-xs">
                <p className="text-[12.5px] leading-relaxed text-sand-500">
                  Cada procedimiento de la Ley 20.720 responde a una situación
                  distinta.
                </p>
                <Link
                  href="/servicios"
                  className="group mt-3.5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-400 transition-colors duration-400 hover:text-sand-100"
                >
                  Compararlos
                  <span aria-hidden="true" className="arrow-swap">
                    <span>→</span>
                    <span>→</span>
                  </span>
                </Link>
              </div>
            </Rise>
          </div>

          {/* Columna derecha: panel del servicio activo */}
          <Rise delay={120}>
            <div className="relative">
              {services.map((service, i) => {
                const selected = active === i;
                return (
                  <div
                    key={service.slug}
                    role="tabpanel"
                    id={`svc-panel-${service.slug}`}
                    aria-labelledby={`svc-tab-${service.slug}`}
                    className={selected ? "block" : "hidden"}
                  >
                    <article className="glass overflow-hidden rounded-[3px]">
                      <div className="relative aspect-16/9 overflow-hidden">
                        <Image
                          src={service.plate}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 46vw, 92vw"
                          /* Ligero rebaje de brillo y subida de contraste:
                             unifica láminas de cielo claro con otras de
                             sombra profunda dentro de la misma serie. */
                          className="object-cover brightness-[0.86] contrast-[1.08] saturate-0"
                          style={{
                            opacity: selected ? 1 : 0,
                            transform: selected ? "scale(1)" : "scale(1.03)",
                            transition:
                              "opacity .8s cubic-bezier(.16,1,.3,1), transform 1.2s cubic-bezier(.16,1,.3,1)",
                          }}
                          priority={i === 0}
                        />

                        {/* Velo superior: garantiza que el contador se lea
                            incluso sobre las láminas de cielo despejado. */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-graphite-950/80 via-graphite-950/30 to-transparent"
                        />

                        <span
                          aria-hidden="true"
                          className="absolute left-6 top-5 text-[11px] tabular-nums tracking-[0.2em] text-sand-200"
                        >
                          0{i + 1} / 04
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-px bg-sand-100/12"
                        />
                      </div>

                      <div className="p-7 lg:p-9">
                        <h3 className="font-display text-[1.35rem] leading-tight text-sand-50 lg:text-[1.55rem]">
                          {service.cardTitle}
                        </h3>

                        <p className="mt-5 max-w-xl text-body text-sand-500">
                          {service.cardDescription}
                        </p>

                        <Link
                          href={`/servicios/${service.slug}`}
                          className="group mt-8 inline-flex items-center gap-2.5 rounded-[2px] border border-sand-100/16 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-sand-200 transition-colors duration-500 hover:border-sand-200/45 hover:bg-sand-100/4 hover:text-sand-50"
                        >
                          {servicesSection.cta}
                          <span aria-hidden="true" className="arrow-swap">
                            <span>→</span>
                            <span>→</span>
                          </span>
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
