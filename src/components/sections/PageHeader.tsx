import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { BaseGrid, SpotlightGrid } from "@/components/motion/Spotlight";

/** Cabecera común de las páginas interiores: retícula, cifra de fondo y filete. */
export function PageHeader({
  eyebrow,
  titleLines,
  subtitle,
  numeral,
}: {
  eyebrow?: string;
  titleLines: readonly string[];
  subtitle?: string;
  numeral?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite-900 pt-[calc(var(--header-h)+56px)] lg:pt-[calc(var(--header-h)+84px)]">
      <BaseGrid />
      <SpotlightGrid radius={400} intensity={3} />

      {numeral ? (
        <span
          aria-hidden="true"
          className="numeral pointer-events-none absolute -right-4 top-4 hidden text-[15rem] lg:block"
        >
          {numeral}
        </span>
      ) : null}

      <div className="container-x relative pb-14 lg:pb-16">
        {eyebrow ? (
          <Rise>
            <span className="label inline-flex items-center gap-2.5 text-sand-500">
              <span className="h-px w-6 bg-sand-600" aria-hidden="true" />
              {eyebrow}
            </span>
          </Rise>
        ) : null}

        <TextReveal
          as="h1"
          lines={titleLines}
          className="mt-6 max-w-3xl font-display text-display font-normal text-sand-100"
          lineClassName={titleLines.length > 1 ? "[&:last-child>span]:text-sand-300" : ""}
          delay={70}
          stagger={110}
        />

        {subtitle ? (
          <>
            <div className="rule-fade mt-6 w-24" />
            <Rise delay={260}>
              <p className="mt-6 max-w-xl text-lead text-pretty text-sand-500">{subtitle}</p>
            </Rise>
          </>
        ) : null}
      </div>

      <div className="h-px w-full bg-sand-100/8" />
    </section>
  );
}
