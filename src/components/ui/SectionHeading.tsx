import type { ReactNode } from "react";
import { Rise, TextReveal } from "@/components/motion/TextReveal";

/** Etiqueta de sección: filete + versalita muy trackeada. */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`label inline-flex items-center gap-3 text-sand-500 ${className}`}>
      <span className="h-px w-6 bg-sand-500/70" aria-hidden="true" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  titleLines: readonly string[];
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Resalta la última línea en tono arena. */
  accentLast?: boolean;
};

export function SectionHeading({
  eyebrow,
  titleLines,
  subtitle,
  align = "left",
  as = "h2",
  className = "",
  accentLast = false,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow ? (
        <Rise>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Rise>
      ) : null}

      <TextReveal
        as={as}
        lines={titleLines}
        className="font-display text-title font-normal text-sand-100"
        lineClassName={accentLast ? "[&:last-child>span]:text-sand-300" : ""}
        delay={60}
      />

      {subtitle ? (
        <Rise delay={140}>
          <p className="max-w-xl text-body text-pretty text-sand-500">{subtitle}</p>
        </Rise>
      ) : null}
    </div>
  );
}
