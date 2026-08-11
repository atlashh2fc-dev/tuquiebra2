"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { faq } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas-frecuentes" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={faq.eyebrow}
          titleLines={[faq.title]}
          align="center"
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-bone-100/8 border-y border-bone-100/8">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300"
                  >
                    <span
                      className={`font-display text-base leading-snug text-pretty transition-colors duration-300 sm:text-lg ${
                        isOpen ? "text-gold-300" : "text-bone-100 group-hover:text-gold-200"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`relative mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? "rotate-45 border-gold-400 bg-gold-400 text-ink-950"
                          : "border-bone-100/20 text-bone-300 group-hover:border-gold-400/60 group-hover:text-gold-300"
                      }`}
                      aria-hidden="true"
                    >
                      <span className="absolute h-px w-3 bg-current" />
                      <span className="absolute h-3 w-px bg-current" />
                    </span>
                  </button>
                </h3>

                {/* La respuesta permanece siempre en el DOM: se colapsa con
                    altura 0 en lugar de desmontarse, para que buscadores y
                    lectores de pantalla accedan a todo el contenido. */}
                <motion.div
                  id={`faq-panel-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-4 pb-8 pr-10">
                    {item.answer.map((p, pi) => (
                      <p key={pi} className="text-[15px] leading-relaxed text-bone-400">
                        {p}
                      </p>
                    ))}
                    <Link
                      href={faq.cta.href}
                      tabIndex={isOpen ? 0 : -1}
                      className="group mt-1 inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors duration-300 hover:text-gold-200"
                    >
                      {faq.cta.label}
                      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                        →
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
