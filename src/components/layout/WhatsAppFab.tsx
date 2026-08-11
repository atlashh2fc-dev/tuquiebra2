"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Button";

/** Aparece tras el primer scroll y despliega su etiqueta al hover. Sin pulsos. */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar por WhatsApp"
      tabIndex={visible ? 0 : -1}
      className="group fixed bottom-6 right-5 z-40 flex items-center rounded-[2px] border border-sand-100/14 bg-graphite-800/95 py-3.5 pl-3.5 pr-3.5 text-sand-200 backdrop-blur-md transition-[padding,border-color,background-color,color] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-sand-200/40 hover:bg-sand-200 hover:pr-5 hover:text-graphite-900 sm:bottom-8 sm:right-8"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition:
          "opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1), visibility .5s, padding .6s cubic-bezier(.16,1,.3,1), border-color .6s, background-color .6s, color .6s",
      }}
    >
      <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[12px] font-medium opacity-0 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:ml-2.5 group-hover:max-w-[8rem] group-hover:opacity-100">
        Hablemos
      </span>
    </a>
  );
}
