import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "solid" | "dark" | "line" | "bare";
type Size = "sm" | "md" | "lg";

/* Geometría afilada: radio de 2 px. Nada de pastillas. */
const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-[2px] font-medium transition-[background-color,border-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

const variants: Record<Variant, string> = {
  solid: "bg-sand-200 text-graphite-900 hover:bg-sand-50",
  dark: "bg-graphite-900 text-sand-50 hover:bg-graphite-800",
  line: "border border-sand-100/16 text-sand-200 hover:border-sand-200/45 hover:text-sand-50 hover:bg-sand-100/4",
  bare: "text-sand-300 hover:text-sand-50",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 py-2 text-[12px]",
  md: "px-5 py-2.5 text-[13px]",
  lg: "px-7 py-3.5 text-[13px]",
};

/** Flecha que sale por la derecha mientras entra su duplicado por la izquierda. */
function Arrow() {
  return (
    <span aria-hidden="true" className="arrow-swap text-[1em] leading-none">
      <span>→</span>
      <span>→</span>
    </span>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
  magnetic?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  size = "md",
  className = "",
  withArrow = true,
  external = false,
  magnetic = true,
}: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? <Arrow /> : null}
    </>
  );

  const el = external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

export function Button({
  children,
  variant = "solid",
  size = "md",
  className = "",
  withArrow = false,
  ...props
}: ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
}) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
      {...props}
    >
      <span>{children}</span>
      {withArrow ? <Arrow /> : null}
    </button>
  );
}

/** Enlace de texto con filete inferior, para acciones secundarias. */
export function TextLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-2 text-[13px] text-sand-300 transition-colors duration-400 hover:text-sand-50 ${className}`;
  const inner = (
    <>
      <span className="nav-link">{children}</span>
      <Arrow />
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.83 9.83 0 0 0 4.7 1.2h.01c5.43 0 9.85-4.42 9.85-9.86 0-2.63-1.02-5.11-2.88-6.97A9.79 9.79 0 0 0 12.04 2Zm0 17.96h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.36c0-4.52 3.68-8.2 8.2-8.2a8.15 8.15 0 0 1 5.8 2.41 8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.19-8.2 8.19Z" />
    </svg>
  );
}
