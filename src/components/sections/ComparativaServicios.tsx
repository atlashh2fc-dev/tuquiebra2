"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content/services";
import { Rise } from "@/components/motion/TextReveal";

/**
 * Matriz comparativa de los cuatro procedimientos.
 *
 * A diferencia de la home —que presenta los servicios uno a uno— esta vista
 * los confronta en paralelo para responder la única pregunta que trae quien
 * llega aquí: cuál de los cuatro le corresponde. Ningún dato es nuevo: todos
 * se derivan de las descripciones literales del sitio original.
 */
const ejes = [
  { key: "quienInicia", label: "Quién lo inicia" },
  { key: "aplicaA", label: "A quién aplica" },
  { key: "objetivo", label: "Qué persigue" },
  { key: "resultado", label: "Resultado esperado" },
] as const;

export function ComparativaServicios() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section className="relative bg-graphite-900 py-16 lg:py-20">
      <div className="container-x">
        {/* Escritorio: matriz de 4 columnas */}
        <div className="hidden lg:block">
          <div className="border-t border-sand-100/12">
            {/* Encabezado */}
            <div className="grid grid-cols-[minmax(0,0.7fr)_repeat(4,minmax(0,1fr))] gap-x-8">
              <span className="label py-5 text-sand-600">Procedimiento</span>
              {services.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/servicios/${s.slug}`}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className="group relative py-5"
                >
                  <span className="block text-[11px] tabular-nums text-sand-600">
                    0{i + 1}
                  </span>
                  <span
                    className={`mt-2 block font-display text-[1.02rem] leading-snug transition-colors duration-500 ${
                      hover === i ? "text-sand-50" : "text-sand-200"
                    }`}
                  >
                    {s.navLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-sand-300 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      hover === i ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Filas */}
            {ejes.map((eje) => (
              <Rise key={eje.key}>
                <div className="grid grid-cols-[minmax(0,0.7fr)_repeat(4,minmax(0,1fr))] gap-x-8 border-t border-sand-100/8">
                  <span className="label py-6 text-sand-600">{eje.label}</span>
                  {services.map((s, i) => (
                    <span
                      key={s.slug}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      className={`py-6 text-[13px] leading-relaxed transition-colors duration-500 ${
                        hover === i ? "text-sand-100" : "text-sand-500"
                      }`}
                    >
                      {s.matriz[eje.key]}
                    </span>
                  ))}
                </div>
              </Rise>
            ))}

            {/* Pie con enlaces */}
            <div className="grid grid-cols-[minmax(0,0.7fr)_repeat(4,minmax(0,1fr))] gap-x-8 border-t border-sand-100/12">
              <span />
              {services.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/servicios/${s.slug}`}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className={`group inline-flex items-center gap-2 py-6 text-[11px] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    hover === i ? "text-sand-100" : "text-sand-500"
                  }`}
                >
                  Ver detalle
                  <span aria-hidden="true" className="arrow-swap">
                    <span>→</span>
                    <span>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Móvil: un bloque por procedimiento */}
        <div className="flex flex-col gap-4 lg:hidden">
          {services.map((s, i) => (
            <Rise key={s.slug} delay={i * 60}>
              <Link
                href={`/servicios/${s.slug}`}
                className="glass glass-hover block rounded-[3px] p-6"
              >
                <span className="text-[11px] tabular-nums text-sand-600">0{i + 1}</span>
                <h3 className="mt-2 font-display text-[1.05rem] text-sand-50">
                  {s.navLabel}
                </h3>
                <dl className="mt-5 flex flex-col gap-3.5">
                  {ejes.map((eje) => (
                    <div key={eje.key}>
                      <dt className="label text-sand-600">{eje.label}</dt>
                      <dd className="mt-1 text-[13px] leading-relaxed text-sand-400">
                        {s.matriz[eje.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Link>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
