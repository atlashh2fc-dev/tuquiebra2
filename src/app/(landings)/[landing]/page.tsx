import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { BaseGrid } from "@/components/motion/Spotlight";
import { findLanding, landings } from "@/lib/content/landings";
import { contact } from "@/lib/site";

type Props = { params: Promise<{ landing: string }> };

export function generateStaticParams() { return landings.map(({ slug }) => ({ landing: slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { landing: slug } = await params;
  const page = findLanding(slug);
  if (!page) return {};
  return { title: `${page.title} | Tu Quiebra`, description: page.subtitle, alternates: { canonical: `/${slug}` } };
}

export default async function LandingPage({ params }: Props) {
  const { landing: slug } = await params;
  const page = findLanding(slug);
  if (!page) notFound();

  return <>
    <section className="relative overflow-hidden bg-graphite-900 pb-20 pt-[calc(var(--header-h)+64px)] lg:pb-28 lg:pt-[calc(var(--header-h)+88px)]">
      <BaseGrid />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_.58fr] lg:items-end">
        <div>
          <p className="label text-sand-500">{page.audience}</p>
          <h1 className="mt-6 max-w-4xl font-display text-display text-sand-100">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-lead text-sand-400">{page.subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contacto" size="lg">Evaluar mi caso</ButtonLink>
            <ButtonLink href={contact.whatsapp} external variant="line" size="lg">WhatsApp</ButtonLink>
          </div>
        </div>
        <p className="border-l border-sand-100/16 pl-6 text-[14px] leading-relaxed text-sand-500">{page.problem}</p>
      </div>
    </section>
    <section className="bg-sand-100 py-20 text-graphite-900 lg:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[.7fr_1fr]">
        <div><p className="label text-graphite-500">Cómo podemos ayudarte</p><h2 className="mt-5 max-w-md font-display text-title">PRIMERO ENTENDEMOS EL PROBLEMA. DESPUÉS DEFINIMOS EL PROCEDIMIENTO.</h2></div>
        <div className="grid border-l border-t border-graphite-900/15 sm:grid-cols-2">{page.options.map((option, i) => <div key={option} className="min-h-32 border-b border-r border-graphite-900/15 p-5"><span className="text-[11px] opacity-40">0{i + 1}</span><h3 className="mt-5 font-display text-[15px]">{option}</h3></div>)}</div>
      </div>
    </section>
    <section className="bg-graphite-850 py-20 lg:py-28"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1fr]"><div><p className="label text-sand-500">Evaluación confidencial</p><h2 className="mt-5 font-display text-title text-sand-100">CUÉNTANOS QUÉ ESTÁ PASANDO</h2><p className="mt-5 max-w-md text-body text-sand-500">Con algunos antecedentes podemos entender mejor tu situación antes de contactarte. Una evaluación no implica prometer un resultado: permite definir opciones con responsabilidad.</p></div><ContactForm /></div></section>
  </>;
}
