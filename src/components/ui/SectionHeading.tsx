import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-400">
      <span className="h-px w-8 bg-gold-400/60" aria-hidden="true" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  titleLines: string[];
  subtitle?: string;
  align?: "left" | "center";
  /** Nivel semántico del encabezado. */
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  titleLines,
  subtitle,
  align = "center",
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow ? (
        <Reveal direction="up">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}

      <Reveal direction="up" delay={0.06}>
        <Tag className="font-display text-3xl leading-[1.12] font-semibold text-balance text-bone-50 sm:text-4xl lg:text-[2.75rem]">
          {titleLines.map((line, i) => (
            <span key={line + i} className="block">
              {line}
            </span>
          ))}
        </Tag>
      </Reveal>

      {subtitle ? (
        <Reveal direction="up" delay={0.12}>
          <p className="max-w-2xl text-base leading-relaxed text-pretty text-bone-400">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
