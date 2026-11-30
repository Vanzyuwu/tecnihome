import { IconoWhatsApp } from "./BotonWhatsApp";
import { Logo } from "./Logo";
import { linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/** Por ahora apuntan a secciones del inicio; las páginas propias llegan
 *  martes y miércoles (catálogo, despacho, preguntas, contacto). */
const MENU = [
  { href: "/#productos", texto: "Productos" },
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#cobertura", texto: "Envíos e instalación" },
];

export function Encabezado() {
  return (
    <header>
      {/* Barra superior: lo que más pregunta la gente */}
      <div className="bg-texto text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
          <p>Instalamos en toda la Región Metropolitana · Enviamos a todo Chile</p>
          <p className="hidden md:block">
            Lunes a viernes, 9:00 a 19:00 · <span className="font-bold">{WHATSAPP_VISIBLE}</span>
          </p>
        </div>
      </div>

      <div className="border-b border-texto/10 bg-fondo">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
          <Logo />

          <nav aria-label="Menú principal" className="hidden lg:block">
            <ul className="flex gap-1">
              {MENU.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-12 items-center rounded-lg px-4 font-bold hover:bg-seccion"
                  >
                    {item.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={linkConMensaje(MENSAJE_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-5 font-bold text-white hover:bg-whatsapp-hover sm:inline-flex"
          >
            <IconoWhatsApp tamano={24} />
            Cotizar
            <span className="sr-only">por WhatsApp (se abre WhatsApp)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
