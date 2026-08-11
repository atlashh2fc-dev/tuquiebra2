import Image from "next/image";
import Link from "next/link";
import { contact, nav, site } from "@/lib/site";
import { Rise } from "@/components/motion/TextReveal";
import { BaseGrid } from "@/components/motion/Spotlight";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-sand-100/8 bg-graphite-950">
      <BaseGrid fade="radial-gradient(70% 100% at 15% 0%, #000, transparent 70%)" />

      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr_0.9fr] lg:gap-16">
          <Rise>
            <div className="flex flex-col gap-6">
              <Image
                src="/images/logo-tuquiebra.svg"
                alt="tu quiebra"
                width={190}
                height={35}
                className="h-7 w-auto text-sand-300 opacity-80"
              />
              <p className="max-w-sm text-[13px] leading-relaxed text-sand-600">
                {site.description}
              </p>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-link text-[12px] text-sand-500 transition-colors duration-400 hover:text-sand-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </Rise>

          <Rise delay={80}>
            <div className="flex flex-col gap-7">
              <div>
                <h3 className="label text-sand-600">Móvil</h3>
                <a
                  href={contact.movilHref}
                  className="nav-link mt-2.5 inline-block font-display text-[1.15rem] text-sand-100 transition-colors duration-400 hover:text-sand-50"
                >
                  {contact.movil}
                </a>
              </div>

              <div>
                <h3 className="label text-sand-600">Dirección</h3>
                <ul className="mt-3 space-y-1.5 text-[13px] text-sand-500">
                  {contact.direcciones.map((linea) => (
                    <li key={linea} className="whitespace-pre-line leading-relaxed">
                      {linea}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Rise>

          <Rise delay={160}>
            <div className="flex flex-col gap-7">
              <div>
                <h3 className="label text-sand-600">Contacto</h3>
                <a
                  href={contact.telefonoHref}
                  className="nav-link mt-2.5 inline-block font-display text-[1.15rem] text-sand-100 transition-colors duration-400 hover:text-sand-50"
                >
                  {contact.telefono}
                </a>
                <a
                  href={contact.emailHref}
                  className="nav-link mt-3 block w-fit text-[13px] text-sand-500 transition-colors duration-400 hover:text-sand-200"
                >
                  {contact.email}
                </a>
              </div>

              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 text-[13px] text-sand-300 transition-colors duration-400 hover:text-sand-50"
              >
                Escríbenos
                <span aria-hidden="true" className="arrow-swap">
                  <span>→</span>
                  <span>→</span>
                </span>
              </a>
            </div>
          </Rise>
        </div>

        <div className="mt-14 h-px w-full bg-sand-100/8" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[12px] text-sand-700 sm:flex-row sm:items-center">
          <p>© {year} Tu Quiebra. Todos los derechos reservados.</p>
          <a
            href={site.estudio}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-400 hover:text-sand-400"
          >
            Conoce a nuestro equipo
          </a>
        </div>
      </div>
    </footer>
  );
}
