"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * El elemento se desplaza levemente hacia el cursor cuando este entra en su
 * radio de influencia. Deliberadamente sutil: 6 px de recorrido máximo.
 * Se desactiva en táctil y con `prefers-reduced-motion`.
 */
export function Magnetic({
  children,
  strength = 0.22,
  max = 6,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let frame = 0;

    const onMove = (e: MouseEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const x = Math.max(-max, Math.min(max, dx * strength));
        const y = Math.max(-max, Math.min(max, dy * strength));
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    const onLeave = () => {
      el.style.transform = "translate(0, 0)";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [max, strength]);

  return (
    <span
      ref={ref}
      className={`inline-block will-change-transform ${className}`}
      style={{ transition: "transform .6s cubic-bezier(.16,1,.3,1)" }}
    >
      {children}
    </span>
  );
}
