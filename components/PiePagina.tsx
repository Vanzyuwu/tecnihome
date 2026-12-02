import { ClockIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { MENU } from "@/lib/menu";
import { Logo } from "./Logo";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Pie de página (RNF-19): marca, páginas, contacto con horario, y
 * cobertura y garantía. Muestra el nombre del dueño, nunca su RUT.
 */
// TODO(dueño): reemplazar "una persona natural" por el nombre del dueño cuando lo envíe.
const QUIEN_VENDE = "una persona natural con 10 años de experiencia";

export function PiePagina({ respuesta, horario, garantia }: { respuesta: string; horario: string; garantia: string }) {
  const enlace = "inline-flex min-h-12 w-fit items-center gap-2 underline-offset-4 hover:underline";
  return (
    <footer className="mt-auto bg-texto text-white">
      <div className="contenedor grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr] lg:py-20">
        <div className="flex flex-col gap-5">
          <Logo claro />
          <p className="max-w-[28ch] text-white/90">Barras de seguridad y rebaje de tina, instalados en su casa.</p>
          <a
            href={linkConMensaje(MENSAJE_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-boton bg-whatsapp px-5 font-bold transition-colors duration-150 hover:bg-whatsapp-hover"
          >
            <IconoWhatsApp tamano={24} />
            Escribir por WhatsApp
            <span className="sr-only">(se abre WhatsApp)</span>
          </a>
        </div>

        <nav aria-labelledby="pie-paginas" className="flex flex-col gap-1">
          <h2 id="pie-paginas" className="mb-2 text-lg font-bold text-white/80">
            Páginas
          </h2>
          <ul className="flex flex-col">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={enlace}>
                  {m.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-1">
          <h2 className="mb-2 text-lg font-bold text-white/80">Contacto</h2>
          <a href={LINK_LLAMAR} className={enlace}>
            <PhoneIcon aria-hidden="true" className="size-5" />
            <span className="precio">{WHATSAPP_VISIBLE}</span>
            <span className="sr-only">(llamar)</span>
          </a>
          <p className="flex gap-2 py-2">
            <ClockIcon aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <span>
              {horario}. {respuesta}.
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="mb-1 text-lg font-bold text-white/80">Cobertura y garantía</h2>
          <p className="flex gap-2">
            <MapPinIcon aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <span>Instalación en toda la Región Metropolitana. Envíos a todo Chile por Starken.</span>
          </p>
          <p className="flex gap-2">
            <ShieldCheckIcon aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <span>Garantía de {garantia} para el producto y la instalación.</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="contenedor py-6 text-white/90">
          Tecnihome ayudando con sentido. Vende {QUIEN_VENDE}. Precios con IVA incluido.
        </p>
      </div>
    </footer>
  );
}
