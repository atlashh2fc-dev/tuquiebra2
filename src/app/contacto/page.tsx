import type { Metadata } from "next";
import { contacto } from "@/lib/content/contacto";
import { contact } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: contacto.metaTitle,
  description: contacto.metaDescription,
  alternates: { canonical: "/contacto" },
};

function InfoRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="border-t border-bone-100/8 py-5">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold-400">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-2 inline-block font-display text-lg text-bone-50 transition-colors duration-300 hover:text-gold-300"
        >
          {value}
        </a>
      ) : (
        <p className="mt-2 whitespace-pre-line font-display text-lg leading-snug text-bone-50">
          {value}
        </p>
      )}
    </div>
  );
}

export default function ContactoPage() {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 pb-24 pt-[calc(var(--header-h)+72px)] lg:pb-32 lg:pt-[calc(var(--header-h)+104px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-[140px]"
      />

      <div className="container-x relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <h1 className="font-display text-3xl leading-[1.12] font-semibold text-balance text-bone-50 sm:text-4xl lg:text-[2.85rem]">
              {contacto.title}
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-bone-400">
              {contacto.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-8 border-l-2 border-gold-400/60 pl-5 font-display text-base leading-snug text-bone-100 sm:text-lg">
              {contacto.kicker}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-2.5 rounded-full border border-gold-400/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-200 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400/10"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
              Escríbenos por WhatsApp
            </a>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-12">
              <InfoRow label="Móvil" value={contact.movil} href={contact.movilHref} />
              <InfoRow label="Contacto" value={contact.telefono} href={contact.telefonoHref} />
              <InfoRow label="Correo" value={contact.email} href={contact.emailHref} />
              <InfoRow label="Dirección" value={contact.direcciones.join("\n")} />
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
