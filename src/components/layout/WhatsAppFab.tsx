import { contact } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Button";

/** Contacto directo disponible durante toda la navegación. */
export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex min-h-12 min-w-12 items-center justify-center rounded-[2px] border border-sand-100/20 bg-graphite-800/95 p-3.5 text-sand-100 backdrop-blur-md transition-[padding,border-color,background-color,color] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-sand-200/40 hover:bg-sand-200 hover:pr-5 hover:text-graphite-900 sm:bottom-8 sm:right-8"
    >
      <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[12px] font-medium opacity-0 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:ml-2.5 group-hover:max-w-[8rem] group-hover:opacity-100">
        Hablemos
      </span>
    </a>
  );
}
