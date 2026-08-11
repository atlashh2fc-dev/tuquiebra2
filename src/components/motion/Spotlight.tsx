"use client";

import { useEffect, useRef } from "react";

/**
 * Retícula técnica que solo se hace visible alrededor del cursor.
 * La luz no se pinta encima: se usa una máscara radial que descubre la
 * retícula, de modo que no hay glow ni halo difuminado.
 */
export function SpotlightGrid({
  className = "",
  radius = 380,
  intensity = 1,
}: {
  className?: string;
  radius?: number;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const parent = el.parentElement;
    if (!parent) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let frame = 0;

    const onMove = (e: MouseEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = parent.getBoundingClientRect();
        el.style.setProperty("--sx", `${e.clientX - r.left}px`);
        el.style.setProperty("--sy", `${e.clientY - r.top}px`);
        el.style.setProperty("--on", "1");
      });
    };

    const onLeave = () => el.style.setProperty("--on", "0");

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const mask = `radial-gradient(${radius}px circle at var(--sx, 50%) var(--sy, 0%), #000 0%, transparent 72%)`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`grid-layer pointer-events-none absolute inset-0 ${className}`}
      style={{
        opacity: `calc(var(--on, 0) * ${intensity})`,
        transition: "opacity .5s ease",
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    />
  );
}

/** Retícula estática de base, siempre presente por debajo del spotlight. */
export function BaseGrid({
  className = "",
  fade = "radial-gradient(110% 80% at 78% 0%, #000 0%, transparent 68%)",
}: {
  className?: string;
  fade?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid-layer pointer-events-none absolute inset-0 ${className}`}
      style={{ WebkitMaskImage: fade, maskImage: fade }}
    />
  );
}
