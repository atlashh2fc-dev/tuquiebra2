"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { benefits } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Emblem({ index }: { index: number }) {
  // Tres marcas geométricas distintas, coherentes con los iconos del sitio original.
  const shapes = [
    <path key="a" d="M12 3 21 8v8l-9 5-9-5V8l9-5Z" />,
    <path key="b" d="M12 3.2 20 6.6v6c0 4.4-3.3 7.3-8 8.3-4.7-1-8-3.9-8-8.3v-6l8-3.4Z" />,
    <path key="c" d="M4 19.5V6.8L12 3l8 3.8v12.7M4 19.5h16M9 19.5v-6h6v6" />,
  ];

  return (
    <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.07]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-6 w-6 text-gold-300"
      >
        {shapes[index % shapes.length]}
      </svg>
    </span>
  );
}

export function BenefitTabs() {
  const [active, setActive] = useState(benefits.tabs[0].id);

  return (
    <section className="grain relative overflow-hidden bg-ink-900 py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-400/35 to-transparent"
      />

      <div className="container-x relative">
        <SectionHeading
          eyebrow={benefits.eyebrow}
          titleLines={[...benefits.titleLines]}
          align="center"
        />

        {/* Selector de categoría */}
        <div
          role="tablist"
          aria-label="Beneficios por servicio"
          className="mx-auto mt-12 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-full border border-bone-100/10 bg-ink-850/70 p-1.5 backdrop-blur"
        >
          {benefits.tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={`relative rounded-full px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-400 sm:text-[11px] ${
                  selected ? "text-ink-950" : "text-bone-400 hover:text-gold-200"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="benefit-pill"
                    transition={{ type: "spring", stiffness: 340, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gold-400"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Todos los paneles permanecen en el DOM para que su contenido sea
            rastreable por buscadores y accesible sin JavaScript. */}
        <div className="relative mt-14">
          {benefits.tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <div
                key={tab.id}
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                className={selected ? "block" : "hidden"}
              >
                <div className="grid gap-5 md:grid-cols-3">
                  {tab.items.map((b, i) => (
                    <motion.div
                      key={b.title}
                      initial={false}
                      animate={
                        selected ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: selected ? 0.05 + i * 0.08 : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group relative flex flex-col gap-4 rounded-2xl border border-bone-100/8 bg-ink-850/60 p-7 transition-colors duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold-400/30 hover:bg-ink-800/70"
                    >
                      <Emblem index={i} />
                      <h3 className="font-display text-[15px] leading-snug font-semibold tracking-wide text-bone-50">
                        {b.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-bone-400">
                        {b.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-7 right-7 h-px origin-left scale-x-0 bg-gold-400/60 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
