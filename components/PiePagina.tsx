import { Logo } from "./Logo";
import { linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Pie de página de todas las páginas públicas: horario, cobertura, garantía
 * y quién vende (RNF-19, Ley del Consumidor). El RUT del vendedor se agrega
 * cuando el dueño confirme cómo quiere mostrarlo.
 */
export function PiePagina() {
  return (
    <footer className="mt-auto bg-texto text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo claro />
          <p>Barras de seguridad y rebaje de tina para adultos mayores, instalados en tu casa.</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-etiqueta">Atención</h2>
          <p>Lunes a viernes, de 9:00 a 19:00.</p>
          <a
            href={linkConMensaje(MENSAJE_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-fit items-center font-bold underline underline-offset-4"
          >
            WhatsApp {WHATSAPP_VISIBLE}
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-etiqueta">Cobertura</h2>
          <p>Instalación en toda la Región Metropolitana.</p>
          <p>Envíos a todo Chile por Starken, con manual de instalación.</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-etiqueta">Garantía</h2>
          <p>6 meses de garantía.</p>
          <p>Cambios si el producto llega dañado o no es lo que buscabas.</p>
        </div>
      </div>

      <div className="border-t border-white/20">
        {/* pb-28: deja espacio para que el botón flotante no tape el texto */}
        <p className="mx-auto max-w-6xl px-4 pt-6 pb-28">
          © 2026 Tecnihome ayudando con sentido · Vende una persona natural con
          10 años de experiencia · Precios con IVA incluido.
        </p>
      </div>
    </footer>
  );
}
