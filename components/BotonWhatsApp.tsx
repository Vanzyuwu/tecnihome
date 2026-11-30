import { linkConMensaje, MENSAJE_GENERAL } from "@/lib/whatsapp";

type Props = {
  /** Texto visible del botón (siempre con texto, no solo ícono: RNF-03). */
  texto?: string;
  /** Mensaje que llega prellenado a WhatsApp. */
  mensaje?: string;
  /** "principal": verde lleno. "secundario": borde verde sobre blanco. */
  estilo?: "principal" | "secundario";
  className?: string;
};

const ESTILOS = {
  principal: "bg-whatsapp text-white hover:bg-whatsapp-hover",
  secundario:
    "border-2 border-whatsapp bg-white text-whatsapp hover:bg-whatsapp hover:text-white",
};

/**
 * Botón de WhatsApp, siempre verde #157347 en todos los temas (RNF-09).
 * El registro de clics (RF-13) se agrega el martes.
 */
export function BotonWhatsApp({
  texto = "Escríbenos por WhatsApp",
  mensaje = MENSAJE_GENERAL,
  estilo = "principal",
  className = "",
}: Props) {
  return (
    <a
      href={linkConMensaje(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-xl px-6 py-3 text-lg font-bold transition-colors ${ESTILOS[estilo]} ${className}`}
    >
      <IconoWhatsApp />
      <span>{texto}</span>
      <span className="sr-only">(se abre WhatsApp)</span>
    </a>
  );
}

export function IconoWhatsApp({ tamano = 28 }: { tamano?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={tamano}
      height={tamano}
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}
