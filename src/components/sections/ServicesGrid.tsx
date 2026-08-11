"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { MouseEvent } from "react";
import { services } from "@/lib/content/services";
import { servicesSection } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

function trackSpot(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function ServicesGrid() {
  return (
    <section id="servicios" className="relative bg-ink-950 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={servicesSection.eyebrow}
          titleLines={[servicesSection.title]}
          align="center"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service, i) => (
            <motion.article
              key={service.slug}
              variants={{
                hidden: { opacity: 0, y: 34 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              onMouseMove={trackSpot}
              className="hover-spot surface-card group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold-400/35"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={service.cardImage}
                  alt={service.cardTitle}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
                  className="object-cover grayscale-[45%] transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/45 to-transparent" />
                <span className="absolute left-5 top-5 font-display text-xs tracking-[0.24em] text-gold-400/80">
                  0{i + 1}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col gap-4 p-6">
                <h3 className="font-display text-base font-semibold tracking-wide text-bone-50">
                  {service.cardTitle}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-bone-400">
                  {service.cardDescription}
                </p>
                <Link
                  href={`/servicios/${service.slug}`}
                  className="inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors duration-300 hover:text-gold-200"
                >
                  {servicesSection.cta}
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                    →
                  </span>
                  <span className="absolute inset-0" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
