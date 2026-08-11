import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

type CtaBandProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  /** `feature` usa fondo dorado; `quiet` mantiene el fondo oscuro. */
  tone?: "feature" | "quiet";
};

export function CtaBand({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  tone = "feature",
}: CtaBandProps) {
  if (tone === "quiet") {
    return (
      <section className="relative bg-ink-950 py-20 lg:py-24">
        <div className="container-x">
          <div className="surface-card grain relative overflow-hidden rounded-3xl px-8 py-14 text-center lg:px-16 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/10 blur-[90px]"
            />
            <Reveal>
              <h2 className="mx-auto max-w-3xl font-display text-2xl leading-tight font-semibold text-balance text-bone-50 sm:text-3xl lg:text-[2.15rem]">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mx-auto mt-4 max-w-xl text-base text-pretty text-bone-400">
                {subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-9 flex justify-center">
                <ButtonLink href={ctaHref} size="lg">
                  {ctaLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="grain relative overflow-hidden bg-gold-400 py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-3xl leading-[1.1] font-semibold text-balance text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold uppercase tracking-[0.18em] text-ink-900/75">
            {subtitle}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-10 flex justify-center">
            <ButtonLink
              href={ctaHref}
              size="lg"
              variant="ghost"
              className="border-ink-950/25 bg-ink-950 text-gold-200 hover:-translate-y-0.5 hover:border-ink-950 hover:bg-ink-900 hover:text-gold-100"
            >
              {ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
