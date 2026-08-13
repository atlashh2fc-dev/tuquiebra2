"use client";

import Link from "next/link";
import { useState } from "react";
import { faq } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="preguntas-frecuentes"
      className="relative bg-graphite-850 py-20 lg:py-28"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={faq.eyebrow}
              titleLines={[faq.title]}
              align="left"
            />
          </div>

          <div className="border-t border-sand-100/8">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="border-b border-sand-100/8">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`font-display text-[1.02rem] leading-snug text-pretty transition-colors duration-500 ${
                          isOpen ? "text-sand-50" : "text-sand-200 group-hover:text-sand-100"
                        }`}
                      >
                        {item.question}
                      </span>

                      {/* Signo + que rota a × */}
                      <span
                        className={`relative mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? "rotate-45 text-sand-100" : "text-sand-600 group-hover:text-sand-300"
                        }`}
                        aria-hidden="true"
                      >
                        <span className="absolute h-px w-3.5 bg-current" />
                        <span className="absolute h-3.5 w-px bg-current" />
                      </span>
                    </button>
                  </h3>

                  {/* La respuesta nunca se desmonta: se colapsa a altura 0
                      para que siga presente en el HTML servido. */}
                  <div
                    id={`faq-panel-${i}`}
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-4 pb-7 pr-8">
                        {item.answer.map((p, pi) => (
                          <p key={pi} className="text-body text-sand-500">
                            {p}
                          </p>
                        ))}
                        <Link
                          href={item.href}
                          tabIndex={isOpen ? 0 : -1}
                          className="group mt-1 inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-400 transition-colors duration-400 hover:text-sand-100"
                        >
                          Ver información relacionada →
                        </Link>
                        <Link
                          href={faq.cta.href}
                          tabIndex={isOpen ? 0 : -1}
                          className="group mt-1 inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-400 transition-colors duration-400 hover:text-sand-100"
                        >
                          {faq.cta.label}
                          <span aria-hidden="true" className="arrow-swap">
                            <span>→</span>
                            <span>→</span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
