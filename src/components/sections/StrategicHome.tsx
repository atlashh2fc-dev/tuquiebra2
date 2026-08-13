import Link from "next/link";
import { audiences, outcomes, distinctions, problems, solutions } from "@/lib/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/motion/TextReveal";

export function ProblemIndex() {
  return (
    <section className="bg-sand-100 py-20 text-graphite-900 lg:py-28">
      <div className="container-x">
        <p className="label text-graphite-500">Partamos por el problema</p>
        <h2 className="mt-4 font-display text-title">¿QUÉ ESTÁ PASANDO?</h2>
        <div className="mt-10 grid border-l border-t border-graphite-900/15 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <Link key={problem} href={`/contacto?problema=${encodeURIComponent(problem)}`} className="group flex min-h-28 items-start justify-between gap-5 border-b border-r border-graphite-900/15 p-5 transition-colors hover:bg-graphite-900 hover:text-sand-100">
              <span className="max-w-xs text-[15px] leading-snug">{problem}</span>
              <span className="text-[11px] tabular-nums opacity-45">{String(i + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-2xl font-display text-[1.2rem]">No necesitas saber qué procedimiento corresponde. Nosotros lo determinamos contigo.</p>
          <ButtonLink href="/contacto" size="lg" className="bg-graphite-900 text-sand-100 hover:bg-graphite-800">Evaluar mi situación</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function AudienceDoors() {
  return (
    <section className="bg-graphite-850 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Dos puertas de entrada" titleLines={["SOLUCIONES PARA PERSONAS Y EMPRESAS"]} />
        <div className="mt-12 grid gap-px bg-sand-100/10 lg:grid-cols-2">
          {audiences.map((item, i) => (
            <article key={item.label} className="bg-graphite-850 p-7 lg:p-10">
              <span className="label text-sand-500">0{i + 1} · {item.label}</span>
              <h3 className="mt-5 max-w-lg font-display text-[1.5rem] leading-tight text-sand-100">{item.title}</h3>
              <p className="mt-5 max-w-xl text-body text-sand-500">{item.description}</p>
              <ul className="mt-7 grid gap-3 border-t border-sand-100/8 pt-6 sm:grid-cols-2">
                {item.services.map((service) => <li key={service} className="flex gap-2 text-[13px] text-sand-300"><span className="text-sand-600">—</span>{service}</li>)}
              </ul>
              <ButtonLink href={item.href} variant="line" className="mt-8">{item.cta}</ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionsGrid() {
  return (
    <section id="servicios" className="bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Servicios" titleLines={["SOLUCIONES PARA CADA PROBLEMA"]} />
        <div className="mt-12 grid border-l border-t border-sand-100/8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((service, i) => (
            <article key={service.title} className="group flex min-h-72 flex-col border-b border-r border-sand-100/8 p-7 transition-colors hover:bg-sand-100/3">
              <span className="text-[11px] text-sand-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 font-display text-[1.2rem] uppercase text-sand-100">{service.title}</h3>
              <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-sand-500">{service.text}</p>
              <Link href={service.href} className="mt-5 inline-flex min-h-11 items-center text-[11px] uppercase tracking-[.16em] text-sand-300 group-hover:text-sand-50">Saber más →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StrategySection() {
  return (
    <section className="bg-sand-100 py-20 text-graphite-900 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[.7fr_1fr] lg:gap-20">
        <div>
          <p className="label text-graphite-500">Diagnóstico antes que procedimiento</p>
          <h2 className="mt-5 max-w-md font-display text-title">NO TODAS LAS DEUDAS SE RESUELVEN DE LA MISMA FORMA</h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-graphite-600">Tú nos cuentas el problema. Nosotros determinamos la estrategia legal.</p>
          <ButtonLink href="/contacto" size="lg" className="mt-8 bg-graphite-900 text-sand-100">Quiero una evaluación</ButtonLink>
        </div>
        <div className="border-t border-graphite-900/15">
          {distinctions.map(([title, text]) => <div key={title} className="grid gap-2 border-b border-graphite-900/15 py-5 sm:grid-cols-[.7fr_1fr]"><h3 className="font-display text-[15px]">{title}</h3><p className="text-[13.5px] leading-relaxed text-graphite-600">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function OutcomeGrid() {
  return (
    <section className="bg-graphite-900 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Objetivos" titleLines={["¿QUÉ BUSCAMOS CONSEGUIR?"]} />
        <div className="mt-12 grid gap-px bg-sand-100/8 md:grid-cols-2 lg:grid-cols-5">
          {outcomes.map(([title, text], i) => <Rise key={title} delay={i * 50}><article className="h-full bg-graphite-900 p-6"><span className="text-[11px] text-sand-600">0{i + 1}</span><h3 className="mt-8 font-display text-[1rem] uppercase leading-snug text-sand-100">{title}</h3><p className="mt-4 text-[13px] leading-relaxed text-sand-500">{text}</p></article></Rise>)}
        </div>
      </div>
    </section>
  );
}
