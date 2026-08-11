"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { contact } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Button";

/** Botón flotante de WhatsApp: aparece tras el primer scroll y expande su etiqueta al hover. */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 320));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar por WhatsApp"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          className="animate-soft-pulse group fixed bottom-6 right-5 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-gold-400 py-4 pl-4 pr-4 text-ink-950 shadow-[0_16px_40px_-12px_rgba(225,187,102,0.65)] transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:pr-6 sm:bottom-8 sm:right-8"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:ml-2.5 group-hover:max-w-[9rem] group-hover:opacity-100">
            Hablemos ahora
          </span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
