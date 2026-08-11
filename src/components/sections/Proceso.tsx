"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { proceso } from "@/lib/content/proceso";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

/**
 * Flujo del proceso de liquidación.
 *
 * El raíl vertical se dibuja a medida que la sección atraviesa el viewport:
 * el avance del scroll es literalmente el avance del procedimiento. Cada
 * estación se enciende cuando el raíl la alcanza, así que el movimiento
 * informa en vez de decorar.
 */
export function Proceso() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 72%", "end 65%"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const railScale = reduced ? 1 : progress;

  return (
    <section className="relative overflow-hidden bg-graphite-850 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20">
          {/* Encabezado fijo mientras se recorren los pasos */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Rise>
              <Eyebrow>{proceso.eyebrow}</Eyebrow>
            </Rise>

            <TextReveal
              lines={proceso.titleLines}
              className="mt-5 font-display text-title text-sand-100"
              lineClassName="[&:last-child>span]:text-sand-300"
              delay={60}
            />

            <div className="rule-fade mt-6 w-20" />

            <Rise delay={140}>
              <p className="mt-6 max-w-sm text-body text-pretty text-sand-500">
                {proceso.subtitle}
              </p>
            </Rise>

            <Rise delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink href={proceso.cta.href} size="lg">
                  {proceso.cta.label}
                </ButtonLink>
                <TextLink href={proceso.articleLink.href}>
                  {proceso.articleLink.label}
                </TextLink>
              </div>
            </Rise>
          </div>

          {/* Pasos */}
          <div ref={ref} className="relative pl-12 lg:pl-16">
            {/* Raíl: canal estático y trazo que avanza con el scroll */}
            <div
              aria-hidden="true"
              className="absolute left-[9px] top-2 bottom-2 w-px bg-sand-100/10 lg:left-[13px]"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: railScale }}
              className="absolute left-[9px] top-2 bottom-2 w-px origin-top bg-sand-300 lg:left-[13px]"
            />

            <ol className="flex flex-col gap-11 lg:gap-14">
              {proceso.pasos.map((paso, i) => {
                // Umbral en el que el raíl alcanza esta estación.
                const at = i / (proceso.pasos.length - 1);
                return (
                  <Station
                    key={paso.n}
                    paso={paso}
                    at={at}
                    progress={progress}
                    reduced={!!reduced}
                  />
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Station({
  paso,
  at,
  progress,
  reduced,
}: {
  paso: (typeof proceso.pasos)[number];
  at: number;
  progress: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  // La estación se enciende un poco antes de que el trazo la toque, para que
  // el encendido se sienta causado por el raíl y no posterior a él.
  const lit = useTransform(progress, [Math.max(0, at - 0.08), at], [0, 1]);
  const dotScale = useTransform(lit, [0, 1], [0.55, 1]);
  const dotOpacity = reduced ? 1 : lit;
  const textOpacity = useTransform(lit, [0, 1], [0.45, 1]);

  return (
    <li className="relative">
      {/* Marca de la estación */}
      <span
        aria-hidden="true"
        className="absolute -left-12 top-1.5 flex h-[19px] w-[19px] items-center justify-center lg:-left-16"
      >
        <span className="absolute h-[19px] w-[19px] rounded-full border border-sand-100/12 bg-graphite-850" />
        <motion.span
          style={reduced ? undefined : { scale: dotScale, opacity: dotOpacity }}
          className="absolute h-[7px] w-[7px] rounded-full bg-sand-200"
        />
      </span>

      <motion.div style={reduced ? undefined : { opacity: textOpacity }}>
        <div className="flex items-baseline gap-4">
          <span className="text-[12px] tabular-nums text-sand-500">{paso.n}</span>
          <h3 className="font-display text-[1.05rem] leading-snug text-sand-100 lg:text-[1.15rem]">
            {paso.title}
          </h3>
        </div>
        <p className="mt-3.5 max-w-xl text-[13.5px] leading-relaxed text-sand-600">
          {paso.description}
        </p>
      </motion.div>
    </li>
  );
}
