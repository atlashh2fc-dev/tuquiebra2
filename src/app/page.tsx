import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Proceso } from "@/components/sections/Proceso";
import { Estudio } from "@/components/sections/Estudio";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { AudienceDoors, OutcomeGrid, ProblemIndex, SolutionsGrid, StrategySection } from "@/components/sections/StrategicHome";
import { faq, finalCta, midCta } from "@/lib/content/home";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Tu Quiebra | Soluciones legales para personas y empresas con deudas",
  description: "Abogados especialistas en endeudamiento, insolvencia, cobranza y defensa de deudores. Evaluamos tu caso y definimos la estrategia legal.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <ProblemIndex />
      <AudienceDoors />
      <SolutionsGrid />
      <StrategySection />
      <Proceso />
      <CtaBand
        title={midCta.title}
        subtitle={midCta.subtitle}
        ctaLabel={midCta.cta.label}
        ctaHref={midCta.cta.href}
      />
      <Estudio />
      <OutcomeGrid />
      <FaqAccordion />
      <section className="bg-graphite-900 py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[.7fr_1fr] lg:gap-20">
          <div>
            <span className="label text-sand-500">Evaluación confidencial</span>
            <h2 className="mt-5 font-display text-title text-sand-100">{finalCta.title}</h2>
            <p className="mt-5 max-w-md text-body text-sand-500">{finalCta.subtitle}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
