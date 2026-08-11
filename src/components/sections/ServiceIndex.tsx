"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { services } from "@/lib/content/services";
import { servicesSection } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";

/**
 * Los servicios se presentan como un índice numerado, no como una grilla de
 * tarjetas: es el gesto que distingue a un estudio jurídico de una landing.
 *
 * En escritorio se reserva una banda a la derecha —vacía mientras no haya
 * nada bajo el cursor— donde aparece la imagen del servicio activo. La
 * lámina se desliza verticalmente hasta centrarse en la fila, pero nunca
 * invade la columna de texto.
 */
const PLATE_W = 15; // rem
const PLATE_H = 11.5; // rem

export function ServiceIndex({ hideHeading = false }: { hideHeading?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [plateTop, setPlateTop] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const onEnter = useCallback((i: number, el: HTMLElement) => {
    const list = listRef.current;
    if (!list) return;
    const rowTop = el.offsetTop;
    const rowH = el.offsetHeight;
    const plateH = PLATE_H * 16;
    // Se centra en la fila y se mantiene dentro de los límites de la lista.
    const raw = rowTop + rowH / 2 - plateH / 2;
    const max = list.offsetHeight - plateH;
    setPlateTop(Math.max(0, Math.min(raw, Math.max(0, max))));
    setActive(i);
  }, []);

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
          ref={listRef}
          className="relative border-t border-sand-100/8"
          style={{ marginTop: hideHeading ? 0 : "3.5rem" }}
          onMouseLeave={() => setActive(null)}
        >
          {services.map((service, i) => (
            <Rise key={service.slug} delay={i * 70}>
              <article
                className="index-row group border-b border-sand-100/8"
                data-active={active === i || undefined}
                onMouseEnter={(e) => onEnter(i, e.currentTarget)}
              >
                <Link
                  href={`/servicios/${service.slug}`}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-5 gap-y-3 py-7 lg:grid-cols-[2.5rem_minmax(0,0.95fr)_minmax(0,1.05fr)_var(--plate-col)] lg:gap-x-8 lg:py-8"
                  style={{ ["--plate-col" as string]: `${PLATE_W + 1.5}rem` }}
                >
                  <span
                    className={`text-[12px] transition-colors duration-500 ${
                      active === i ? "text-sand-200" : "text-sand-600"
                    }`}
                  >
                    0{i + 1}
                  </span>

                  <div className="lg:pr-4">
                    <h3
                      className={`font-display text-[1.3rem] leading-tight transition-[color,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[1.5rem] ${
                        active === i
                          ? "translate-x-1.5 text-sand-50"
                          : "translate-x-0 text-sand-200"
                      }`}
                    >
                      {service.cardTitle}
                    </h3>

                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-500 transition-colors duration-500 group-hover:text-sand-200">
                      {servicesSection.cta}
                      <span aria-hidden="true" className="arrow-swap">
                        <span>→</span>
                        <span>→</span>
                      </span>
                    </span>
                  </div>

                  <p className="col-span-2 text-[13px] leading-relaxed text-sand-600 lg:col-span-1 lg:col-start-3">
                    {service.cardDescription}
                  </p>
                </Link>
              </article>
            </Rise>
          ))}

          {/* Banda reservada: la lámina vive dentro de la lista y nunca
              se superpone al texto porque la grilla le cede su columna. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 z-10 hidden lg:block"
            style={{
              width: `${PLATE_W}rem`,
              height: `${PLATE_H}rem`,
              transform: `translateY(${plateTop}px)`,
              opacity: active === null ? 0 : 1,
              transition:
                "transform .7s cubic-bezier(.16,1,.3,1), opacity .45s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[3px] border border-sand-100/12">
              {services.map((service, i) => (
                <Image
                  key={service.slug}
                  src={service.cardImage}
                  alt=""
                  fill
                  sizes="15rem"
                  /* La imagen entra en gris y recupera el color al quedar
                     activa: el color es la recompensa de la interacción. */
                  className="object-cover transition-[opacity,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    opacity: active === i ? 1 : 0,
                    filter: active === i ? "grayscale(0)" : "grayscale(1)",
                  }}
                />
              ))}
              <div
                className="absolute inset-0 bg-graphite-950 transition-opacity duration-700"
                style={{ opacity: active === null ? 0.45 : 0.14 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
