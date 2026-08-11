"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/content/services";
import { servicesSection } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";

/**
 * Los servicios se presentan como un índice numerado, no como una grilla de
 * tarjetas: es el gesto que distingue a un estudio jurídico de una landing.
 * En escritorio, una lámina flotante sigue al cursor y muestra la imagen del
 * servicio bajo el puntero.
 */
export function ServiceIndex({ hideHeading = false }: { hideHeading?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const preview = previewRef.current;
    if (!section || !preview) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let running = true;

    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };

    // Interpolación: la lámina persigue al cursor con inercia en vez de
    // pegarse a él, que es lo que hace que el gesto se sienta físico.
    const tick = () => {
      if (!running) return;
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      preview.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    section.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(tick);

    return () => {
      running = false;
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative overflow-hidden bg-graphite-900 py-20 lg:py-28"
    >
      <div className="container-x relative">
        {hideHeading ? null : (
          <SectionHeading
            eyebrow={servicesSection.eyebrow}
            titleLines={[servicesSection.title]}
            align="left"
          />
        )}

        <div className={`border-t border-sand-100/8 ${hideHeading ? "" : "mt-14"}`}>
          {services.map((service, i) => (
            <Rise key={service.slug} delay={i * 70}>
              <article
                className="index-row group border-b border-sand-100/8"
                data-active={active === i || undefined}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <Link
                  href={`/servicios/${service.slug}`}
                  className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-3 py-7 lg:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.15fr)_auto] lg:gap-x-8 lg:py-8"
                >
                  <span
                    className={`font-display text-[13px] transition-colors duration-500 ${
                      active === i ? "text-sand-200" : "text-sand-600"
                    }`}
                  >
                    0{i + 1}
                  </span>

                  <h3
                    className={`font-display text-[1.35rem] leading-tight transition-[color,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[1.6rem] ${
                      active === i
                        ? "translate-x-1.5 text-sand-50"
                        : "translate-x-0 text-sand-200"
                    }`}
                  >
                    {service.cardTitle}
                  </h3>

                  <p className="col-span-2 max-w-xl text-[13px] leading-relaxed text-sand-600 lg:col-span-1 lg:col-start-3">
                    {service.cardDescription}
                  </p>

                  <span className="col-start-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-500 transition-colors duration-500 group-hover:text-sand-200 lg:col-start-4 lg:self-center">
                    {servicesSection.cta}
                    <span aria-hidden="true" className="arrow-swap">
                      <span>→</span>
                      <span>→</span>
                    </span>
                  </span>
                </Link>
              </article>
            </Rise>
          ))}
        </div>
      </div>

      {/* Lámina de previsualización */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[19rem] lg:block"
        style={{
          opacity: active === null ? 0 : 1,
          transition: "opacity .45s cubic-bezier(.16,1,.3,1)",
        }}
      >
        <div className="relative aspect-4/5 overflow-hidden rounded-[3px] border border-sand-100/12">
          {services.map((service, i) => (
            <Image
              key={service.slug}
              src={service.cardImage}
              alt=""
              fill
              sizes="19rem"
              className="object-cover grayscale transition-opacity duration-500"
              style={{ opacity: active === i ? 1 : 0 }}
            />
          ))}
          <div className="absolute inset-0 bg-graphite-950/35" />
        </div>
      </div>
    </section>
  );
}
