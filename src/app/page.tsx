import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { CtaBand } from "@/components/sections/CtaBand";
import { BenefitTabs } from "@/components/sections/BenefitTabs";
import { Proceso } from "@/components/sections/Proceso";
import { Estudio } from "@/components/sections/Estudio";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { faq, finalCta, midCta } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "Tu Quiebra | Abogados especialistas en quiebras de empresas",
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
      <ServiceIndex />
      <Proceso />
      <CtaBand
        title={midCta.title}
        subtitle={midCta.subtitle}
        ctaLabel={midCta.cta.label}
        ctaHref={midCta.cta.href}
      />
      <BenefitTabs />
      <Estudio />
      <FaqAccordion />
      <CtaBand
        tone="quiet"
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel={finalCta.cta.label}
        ctaHref={finalCta.cta.href}
      />
    </>
  );
}
