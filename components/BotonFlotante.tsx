import { IconoWhatsApp } from "./BotonWhatsApp";
import { linkConMensaje, MENSAJE_GENERAL } from "@/lib/whatsapp";

/** Botón de WhatsApp fijo abajo a la derecha, en todas las páginas (RF-07). */
export function BotonFlotante() {
  return (
    <a
      href={linkConMensaje(MENSAJE_GENERAL)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-whatsapp px-5 font-bold text-white shadow-lg shadow-texto/30 hover:bg-whatsapp-hover"
    >
      <IconoWhatsApp tamano={30} />
      <span>WhatsApp</span>
      <span className="sr-only">(se abre WhatsApp)</span>
    </a>
  );
}
