"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Filete de progreso de lectura, en arena sobre el borde superior. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-sand-300"
    />
  );
}
