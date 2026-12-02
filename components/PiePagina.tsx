import { Logo } from "./Logo";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Pie de página: horario, contacto, cobertura, garantía y quién vende
 * (RNF-19). Se muestra el nombre del dueño, nunca su RUT.
 */
// TODO(dueño): reemplazar "una persona natural" por el nombre del dueño cuando lo envíe.
const QUIEN_VENDE = "una persona natural con 10 años de experiencia";

export function PiePagina({ respuesta, horario, garantia }: { respuesta: string; horario: string; garantia: string }) {
  return (
    <footer id="contacto" className="mt-auto scroll-mt-4 bg-texto text-white">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo claro />
          <p>Barras de seguridad y rebaje de tina, instalados en su casa.</p>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="mb-1 text-xl font-bold">Contacto</h2>
          <a
            href={linkConMensaje(MENSAJE_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-fit items-center underline underline-offset-4"
          >
            WhatsApp {WHATSAPP_VISIBLE}
          </a>
          <a href={LINK_LLAMAR} className="inline-flex min-h-12 w-fit items-center underline underline-offset-4">
            Llamar al {WHATSAPP_VISIBLE}
          </a>
          <p>
            {respuesta}, {horario.charAt(0).toLowerCase() + horario.slice(1)}.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="mb-1 text-xl font-bold">Dónde atendemos</h2>
          <p>Instalación en toda la Región Metropolitana.</p>
          <p>Envíos a todo Chile por Starken.</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="mb-1 text-xl font-bold">Garantía</h2>
          <p>{garantia}, para el producto y la instalación.</p>
          <p>Cambios si el producto llega dañado o no es lo que buscaba.</p>
        </div>
      </div>

      <div className="border-t border-white/20">
        <p className="contenedor py-6">
          Tecnihome ayudando con sentido. Vende {QUIEN_VENDE}. Precios con IVA incluido.
        </p>
      </div>
    </footer>
  );
}
