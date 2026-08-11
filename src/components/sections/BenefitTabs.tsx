"use client";

import { useState } from "react";
import { benefits } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";
import { BaseGrid, SpotlightGrid } from "@/components/motion/Spotlight";

export function BenefitTabs() {
  const [active, setActive] = useState(benefits.tabs[0].id);

  return (
    <section className="relative overflow-hidden bg-graphite-850 py-20 lg:py-28">
      <BaseGrid fade="radial-gradient(90% 70% at 20% 0%, #000, transparent 70%)" />
      <SpotlightGrid radius={340} intensity={2.6} />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={benefits.eyebrow}
            titleLines={benefits.titleLines}
            align="left"
          />

          {/* Selector: filas de texto con filete, no pastillas */}
          <div
            role="tablist"
            aria-label="Beneficios por servicio"
            className="flex shrink-0 flex-wrap gap-x-7 gap-y-2 lg:flex-col lg:gap-y-2.5 lg:border-l lg:border-sand-100/8 lg:pl-7"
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
                  className="group flex items-center gap-3 text-left"
                >
                  <span
                    className={`h-px transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      selected ? "w-7 bg-sand-200" : "w-3 bg-sand-700 group-hover:w-5"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                      selected ? "text-sand-100" : "text-sand-600 group-hover:text-sand-400"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Todos los paneles permanecen en el DOM para que su contenido sea
            rastreable por buscadores y accesible sin JavaScript. */}
        <div className="mt-14">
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
                <div className="grid gap-px overflow-hidden rounded-[3px] border border-sand-100/8 bg-sand-100/8 md:grid-cols-3">
                  {tab.items.map((b, i) => (
                    <div
                      key={b.title}
                      className="group relative flex flex-col gap-4 bg-graphite-850 p-7 transition-colors duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-graphite-800"
                      style={{
                        opacity: selected ? 1 : 0,
                        transform: selected ? "translateY(0)" : "translateY(12px)",
                        transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms, background-color .6s`,
                      }}
                    >
                      <span className="font-display text-[13px] text-sand-600 transition-colors duration-500 group-hover:text-sand-300">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-[1.05rem] leading-snug text-sand-100">
                        {b.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-sand-600">
                        {b.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-sand-300/70 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      />
                    </div>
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
