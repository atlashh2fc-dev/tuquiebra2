import { ButtonLink } from "@/components/ui/Button";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { BaseGrid } from "@/components/motion/Spotlight";

type CtaBandProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  /** `feature` invierte a fondo arena; `quiet` mantiene el grafito. */
  tone?: "feature" | "quiet";
};

export function CtaBand({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  tone = "feature",
}: CtaBandProps) {
  if (tone === "feature") {
    /* Inversión total: el bloque en arena funciona como signo de puntuación
       dentro de una página oscura, sin recurrir a un color de acento. */
    return (
      <section className="relative overflow-hidden bg-sand-200 py-16 lg:py-20">
        <div className="container-x relative flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
          <div>
            <span className="label text-graphite-600">{subtitle}</span>
            <TextReveal
              lines={[title]}
              className="mt-4 max-w-2xl font-display text-title font-normal text-graphite-900"
            />
          </div>
          <Rise delay={120}>
            <ButtonLink
              href={ctaHref}
              size="lg"
              variant="bare"
              className="border border-graphite-900/25 bg-graphite-900 text-sand-100 hover:bg-graphite-800 hover:text-sand-50"
            >
              {ctaLabel}
            </ButtonLink>
          </Rise>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-t border-sand-100/8 bg-graphite-900 py-16 lg:py-20">
      <BaseGrid fade="radial-gradient(80% 100% at 50% 100%, #000, transparent 72%)" />
      <div className="container-x relative flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
        <div>
          <span className="label text-sand-600">Siguiente paso</span>
          <TextReveal
            lines={[title]}
            className="mt-4 max-w-2xl font-display text-title font-normal text-sand-100"
          />
          <Rise delay={120}>
            <p className="mt-4 max-w-md text-body text-sand-500">{subtitle}</p>
          </Rise>
        </div>
        <Rise delay={180}>
          <ButtonLink href={ctaHref} size="lg">
            {ctaLabel}
          </ButtonLink>
        </Rise>
      </div>
    </section>
  );
}
