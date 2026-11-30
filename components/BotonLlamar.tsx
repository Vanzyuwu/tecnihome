import { IconoTelefono } from "./Iconos";
import { LINK_LLAMAR } from "@/lib/whatsapp";

/** Botón para llamar por teléfono (borde azul; el verde es solo de WhatsApp). */
export function BotonLlamar({
  texto = "Llamar",
  className = "",
}: {
  texto?: string;
  className?: string;
}) {
  return (
    <a
      href={LINK_LLAMAR}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-titulo bg-fondo px-5 text-lg font-bold text-titulo hover:bg-seccion ${className}`}
    >
      <IconoTelefono />
      <span>{texto}</span>
    </a>
  );
}
