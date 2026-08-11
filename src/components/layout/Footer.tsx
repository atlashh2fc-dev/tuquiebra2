import Image from "next/image";
import Link from "next/link";
import { contact, nav, site } from "@/lib/site";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden border-t border-bone-100/8 bg-ink-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-400/6 blur-[120px]"
      />

      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16">
          <Reveal direction="up">
            <div className="flex flex-col gap-6">
              <Image
                src="/images/logo-tu-quiebra-dorado.svg"
                alt="tu quiebra"
                width={200}
                height={37}
                className="h-8 w-auto"
              />
              <p className="max-w-sm text-sm leading-relaxed text-bone-400">
                {site.description}
              </p>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-xs uppercase tracking-[0.18em] text-bone-400 transition-colors duration-300 hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                  Móvil
                </h3>
                <a
                  href={contact.movilHref}
                  className="mt-2 inline-block font-display text-xl text-bone-50 transition-colors duration-300 hover:text-gold-300"
                >
                  {contact.movil}
                </a>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                  Dirección
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-bone-400">
                  {contact.direcciones.map((linea) => (
                    <li key={linea} className="whitespace-pre-line leading-relaxed">
                      {linea}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.16}>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                  Contacto
                </h3>
                <a
                  href={contact.telefonoHref}
                  className="mt-2 inline-block font-display text-xl text-bone-50 transition-colors duration-300 hover:text-gold-300"
                >
                  {contact.telefono}
                </a>
                <a
                  href={contact.emailHref}
                  className="mt-2 block text-sm text-bone-400 transition-colors duration-300 hover:text-gold-300"
                >
                  {contact.email}
                </a>
              </div>

              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 text-sm text-bone-200 transition-colors duration-300 hover:text-gold-300"
              >
                Escríbenos
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="rule-fade mt-14" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-bone-500 sm:flex-row sm:items-center">
          <p>© {year} Tu Quiebra. Todos los derechos reservados.</p>
          <a
            href={site.estudio}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-gold-300"
          >
            Conoce a nuestro equipo
          </a>
        </div>
      </div>
    </footer>
  );
}
