"use client";

import { motion, useReducedMotion } from "framer-motion";
import { contact } from "@/lib/site";
import { hero } from "@/lib/content/home";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";

function Check() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10">
      <svg viewBox="0 0 12 12" aria-hidden="true" className="h-2.5 w-2.5 text-gold-300">
        <path
          d="M1.5 6.2 4.4 9 10.5 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="grain relative isolate overflow-hidden bg-ink-950 pb-20 pt-[calc(var(--header-h)+72px)] lg:pb-28 lg:pt-[calc(var(--header-h)+112px)]">
      {/* Retícula tenue de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Halos dorados en movimiento lento */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-gold-500/10 blur-[130px]"
        animate={reduced ? undefined : { scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -left-32 h-[30rem] w-[30rem] rounded-full bg-gold-700/14 blur-[140px]"
        animate={reduced ? undefined : { scale: [1.1, 1, 1.1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/25 bg-gold-400/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-400" />
              </span>
              Abogados especialistas en quiebras
            </span>
          </motion.div>

          <h1 className="font-display text-4xl leading-[1.06] font-semibold text-balance text-bone-50 sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {hero.titleLines.map((line, i) => (
              <motion.span key={line} variants={item} className="block">
                {i === hero.titleLines.length - 1 ? (
                  <span className="text-gold-gradient">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-bone-400"
          >
            {hero.subtitle}
          </motion.p>

          <motion.ul
            variants={item}
            className="mt-9 grid max-w-2xl gap-x-8 gap-y-3.5 sm:grid-cols-2"
          >
            {hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[15px] text-bone-200">
                <Check />
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="mt-11 flex flex-wrap items-center gap-3.5">
            <ButtonLink href="/contacto" size="lg">
              {hero.primaryCta.label}
            </ButtonLink>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-gold-400/45 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold-200 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400/10"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
              {hero.whatsappCta.label}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="container-x relative mt-16 hidden lg:block"
      >
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-bone-500">
          <motion.span
            animate={reduced ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block h-8 w-px bg-gradient-to-b from-gold-400/70 to-transparent"
          />
          Desliza
        </div>
      </motion.div>
    </section>
  );
}
