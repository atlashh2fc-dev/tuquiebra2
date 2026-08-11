"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { contact } from "@/lib/site";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`h-3 w-3 ${className}`}>
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Cierra el menú móvil al navegar.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Bloquea el scroll del body mientras el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ink-950"
      >
        Ir al contenido
      </a>

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? "border-b border-bone-100/8 bg-ink-950/85 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
            <Link href="/" aria-label="Tu Quiebra — inicio" className="relative z-10 shrink-0">
              <Image
                src="/images/logo-tu-quiebra-dorado.svg"
                alt="Tu Quiebra"
                width={168}
                height={31}
                priority
                className="h-6 w-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] sm:h-7"
              />
            </Link>

            <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
              {nav.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      data-active={isActive("/servicios")}
                      className="nav-underline flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-bone-200 transition-colors duration-300 hover:text-gold-300 data-[active=true]:text-gold-300"
                    >
                      {item.label}
                      <ChevronDown
                        className={`transition-transform duration-400 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-5"
                        >
                          <div className="overflow-hidden rounded-2xl border border-bone-100/10 bg-ink-900/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group flex items-center justify-between rounded-xl px-4 py-3 text-[13px] text-bone-200 transition-colors duration-300 hover:bg-gold-400/8 hover:text-gold-200"
                              >
                                {child.label}
                                <span className="text-gold-400 opacity-0 transition-all duration-400 group-hover:translate-x-0.5 group-hover:opacity-100">
                                  →
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={isActive(item.href)}
                    className="nav-underline text-[13px] font-medium tracking-wide text-bone-200 transition-colors duration-300 hover:text-gold-300 data-[active=true]:text-gold-300"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-200 transition-all duration-500 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400/10"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <ButtonLink href="/contacto" size="md">
                Solicitar asesoría
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-bone-100/12 text-bone-100 transition-colors duration-300 hover:border-gold-400/50 hover:text-gold-300 lg:hidden"
            >
              <span className="sr-only">Menú</span>
              <span className="flex h-3.5 w-5 flex-col justify-between">
                <span
                  className={`block h-px w-full bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-[6.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-opacity duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "-translate-y-[6.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink-950/97 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-[calc(var(--header-h)+28px)]">
              <nav aria-label="Menú móvil" className="flex flex-col gap-1">
                {nav.flatMap((item, index) => {
                  const rows = [
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 + index * 0.06,
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        className="block border-b border-bone-100/8 py-4 font-display text-2xl text-bone-50 transition-colors duration-300 hover:text-gold-300"
                      >
                        {item.label}
                      </Link>
                    </motion.div>,
                  ];

                  if (item.children) {
                    rows.push(
                      <div key={`${item.label}-children`} className="flex flex-col">
                        {item.children.map((child, ci) => (
                          <motion.div
                            key={child.href}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.12 + ci * 0.05,
                              duration: 0.45,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <Link
                              href={child.href}
                              className="block border-b border-bone-100/5 py-3 pl-5 text-sm text-bone-400 transition-colors duration-300 hover:text-gold-200"
                            >
                              {child.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    );
                  }

                  return rows;
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5 }}
                className="flex flex-col gap-3"
              >
                <ButtonLink href={contact.whatsapp} external variant="outline" size="lg" withArrow={false}>
                  WhatsApp
                </ButtonLink>
                <ButtonLink href="/contacto" size="lg">
                  Solicitar asesoría
                </ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
