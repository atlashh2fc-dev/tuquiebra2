import type { Metadata } from "next";
import { contacto } from "@/lib/content/contacto";
import { contact } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { WhatsAppIcon } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { BaseGrid, SpotlightGrid } from "@/components/motion/Spotlight";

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
    <div className="border-t border-sand-100/8 py-5">
      <p className="label text-sand-600">{label}</p>
      {href ? (
        <a
          href={href}
          className="nav-link mt-2.5 inline-block font-display text-[1.1rem] text-sand-100 transition-colors duration-400 hover:text-sand-50"
        >
          {value}
        </a>
      ) : (
        <p className="mt-2.5 whitespace-pre-line text-[13px] leading-relaxed text-sand-400">
          {value}
        </p>
      )}
    </div>
  );
}

export default function ContactoPage() {
  return (
    <section className="relative overflow-hidden bg-graphite-900 pb-20 pt-[calc(var(--header-h)+52px)] lg:pb-28 lg:pt-[calc(var(--header-h)+76px)]">
      <BaseGrid />
      <SpotlightGrid radius={420} intensity={2.8} />

      <div className="container-x relative grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <TextReveal
            as="h1"
            lines={[contacto.title]}
            className="font-display text-display font-normal text-balance text-sand-100"
          />

          <div className="rule-fade mt-6 w-24" />

          <Rise delay={180}>
            <p className="mt-6 max-w-lg text-lead text-pretty text-sand-500">
              {contacto.subtitle}
            </p>
          </Rise>

          <Rise delay={240}>
            <p className="mt-7 border-l border-sand-100/20 pl-5 font-display text-subtitle leading-snug text-sand-200">
              {contacto.kicker}
            </p>
          </Rise>

          <Rise delay={300}>
            <div className="mt-8">
              <Magnetic>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[2px] border border-sand-100/16 px-6 py-3.5 text-[13px] font-medium text-sand-200 transition-colors duration-500 hover:border-sand-200/45 hover:bg-sand-100/4 hover:text-sand-50"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Escríbenos por WhatsApp
                </a>
              </Magnetic>
            </div>
          </Rise>

          <Rise delay={360}>
            <div className="mt-12">
              <InfoRow label="Móvil" value={contact.movil} href={contact.movilHref} />
              <InfoRow label="Contacto" value={contact.telefono} href={contact.telefonoHref} />
              <InfoRow label="Correo" value={contact.email} href={contact.emailHref} />
              <InfoRow label="Dirección" value={contact.direcciones.join("\n")} />
            </div>
          </Rise>
        </div>

        <Rise delay={200}>
          <ContactForm />
        </Rise>
      </div>
    </section>
  );
}
