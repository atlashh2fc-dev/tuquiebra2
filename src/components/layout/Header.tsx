"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact, nav } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(null);
  }, [pathname]);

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-[2px] focus:bg-sand-200 focus:px-4 focus:py-2 focus:text-[12px] focus:font-medium focus:text-graphite-900"
      >
        Ir al contenido
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? "border-b border-sand-100/8 bg-graphite-900/88 backdrop-blur-xl"
              : "border-b border-transparent"
          }`}
        >
          <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
            <Link href="/" aria-label="Tu Quiebra — inicio" className="shrink-0 text-sand-100">
              <Image
                src="/images/logo-tuquiebra.svg"
                alt="Tu Quiebra"
                width={158}
                height={29}
                priority
                className="h-[22px] w-auto invert opacity-90 transition-opacity duration-500 hover:opacity-100"
              />
            </Link>

            <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
              {nav.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(item.label)}
                    onMouseLeave={() => setServicesOpen(null)}
                    onFocusCapture={() => setServicesOpen(item.label)}
                    onBlurCapture={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setServicesOpen(null);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        event.currentTarget.querySelector<HTMLElement>("a")?.focus();
                        setServicesOpen(null);
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      data-active={isActive(item.href)}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen === item.label}
                      aria-controls={`submenu-${item.label.toLowerCase()}`}
                      className="nav-link flex min-h-11 items-center text-[13px] text-sand-400 transition-colors duration-400 hover:text-sand-100 data-[active=true]:text-sand-100"
                    >
                      {item.label}
                    </Link>

                    <div
                      id={`submenu-${item.label.toLowerCase()}`}
                      className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4"
                      style={{
                        opacity: servicesOpen === item.label ? 1 : 0,
                        visibility: servicesOpen === item.label ? "visible" : "hidden",
                        transform: `translate(-50%, ${servicesOpen === item.label ? "0" : "-6px"})`,
                        transition: "opacity .4s cubic-bezier(.16,1,.3,1), transform .4s cubic-bezier(.16,1,.3,1), visibility .4s",
                      }}
                    >
                      <div className="overflow-hidden rounded-[3px] border border-sand-100/10 bg-graphite-850/97 backdrop-blur-xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="group flex min-h-11 items-center justify-between border-b border-sand-100/6 px-4 py-3 text-[12.5px] text-sand-400 transition-colors duration-400 last:border-b-0 hover:bg-sand-100/4 hover:text-sand-100"
                          >
                            {child.label}
                            <span
                              aria-hidden="true"
                              className="text-sand-500 opacity-0 transition-all duration-400 group-hover:translate-x-0.5 group-hover:opacity-100"
                            >
                              →
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={isActive(item.href)}
                    className="nav-link flex min-h-11 items-center text-[13px] text-sand-400 transition-colors duration-400 hover:text-sand-100 data-[active=true]:text-sand-100"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              <a
                href={contact.movilHref}
                className="nav-link flex min-h-11 items-center text-[13px] text-sand-400 transition-colors duration-400 hover:text-sand-100"
              >
                {contact.movil}
              </a>
              <ButtonLink href="/contacto" size="sm" withArrow={false} magnetic={false}>
                Evaluar mi caso
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              className="relative z-10 -mr-1.5 flex h-11 w-11 items-center justify-center text-sand-200 lg:hidden"
            >
              <span className="sr-only">Menú</span>
              <span className="flex h-3 w-5 flex-col justify-between">
                <span
                  className={`block h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-[5.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-opacity duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "-translate-y-[5.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className="fixed inset-0 z-40 overflow-y-auto bg-graphite-900 lg:hidden"
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transition: "opacity .45s cubic-bezier(.16,1,.3,1), visibility .45s",
        }}
      >
        <div className="container-x flex min-h-full flex-col justify-between gap-10 pb-10 pt-[calc(var(--header-h)+24px)]">
          <nav aria-label="Menú móvil" className="flex flex-col">
            {nav.flatMap((item, index) => {
              const rows = [
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-b border-sand-100/8 py-4 font-display text-[1.5rem] text-sand-100"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "translateY(0)" : "translateY(12px)",
                    transition: `opacity .5s cubic-bezier(.16,1,.3,1) ${60 + index * 60}ms, transform .5s cubic-bezier(.16,1,.3,1) ${60 + index * 60}ms`,
                  }}
                >
                  {item.label}
                </Link>,
              ];

              if (item.children) {
                rows.push(
                  <div key={`${item.label}-children`} className="flex flex-col">
                    {item.children.map((child, ci) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex min-h-11 items-center border-b border-sand-100/5 pl-4 text-[13px] text-sand-400"
                        style={{
                          opacity: open ? 1 : 0,
                          transform: open ? "translateY(0)" : "translateY(10px)",
                          transition: `opacity .5s cubic-bezier(.16,1,.3,1) ${140 + ci * 50}ms, transform .5s cubic-bezier(.16,1,.3,1) ${140 + ci * 50}ms`,
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                );
              }

              return rows;
            })}
          </nav>

          <div className="flex flex-col gap-3">
            <ButtonLink href={contact.whatsapp} external variant="line" size="lg" magnetic={false}>
              WhatsApp
            </ButtonLink>
            <ButtonLink href="/contacto" size="lg" magnetic={false}>
              Evaluar mi caso
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
