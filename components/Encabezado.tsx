"use client";

import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { Logo } from "./Logo";

/**
 * Barra superior + encabezado (estilo mentoracare.cl, docs/04 §3).
 * - Barra superior azul noche: la promesa de cobertura y, en computador,
 *   el teléfono para llamar y el horario.
 * - Encabezado: logo, links a cada página y "Cotizar" (verde, WhatsApp).
 *   En computador grande (desde 1280 px) queda fijo arriba al bajar.
 * - La página actual va marcada (subrayada y anunciada con aria-current).
 * - Bajo 1280 px: botón "Menú" escrito, que se abre al tocar.
 */
export const MENU = [
  { href: "/", texto: "Inicio" },
  { href: "/productos", texto: "Productos" },
  { href: "/despacho-e-instalacion", texto: "Envíos e instalación" },
  // RF-11: sección del inicio (no hay página aparte por ahora)
  { href: "/#preguntas", texto: "Preguntas frecuentes" },
  { href: "/contacto", texto: "Contacto" },
];

function esActual(ruta: string, href: string) {
  return href === "/" ? ruta === "/" : ruta === href || ruta.startsWith(`${href}/`);
}

export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  // Cerrar con la tecla Escape
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  return (
    <>
      {/* Barra superior */}
      <div className="bg-texto text-white">
        <div className="contenedor flex min-h-11 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 text-center lg:justify-between lg:text-left">
          <p>Instalamos en toda la Región Metropolitana · Enviamos a todo Chile</p>
          <p className="hidden items-center gap-4 lg:flex">
            <span>Lunes a viernes, 9:00 a 19:00</span>
            <a href={LINK_LLAMAR} className="inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline">
              <PhoneIcon aria-hidden="true" className="size-5" />
              Llamar al <span className="precio">{WHATSAPP_VISIBLE}</span>
            </a>
          </p>
        </div>
      </div>

      {/* Encabezado: fijo arriba solo en computador grande */}
      <header className="z-30 border-b border-border bg-background/95 backdrop-blur xl:sticky xl:top-0">
        <div className="contenedor flex items-center justify-between gap-2 py-3">
          <Logo />

          {/* Computador: links a cada página + Cotizar */}
          <div className="hidden items-center gap-4 xl:flex">
            <nav aria-label="Menú principal">
              <ul className="flex">
                {MENU.map((item) => {
                  const actual = esActual(ruta, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={actual ? "page" : undefined}
                        className={`inline-flex min-h-12 items-center px-3 underline-offset-[6px] hover:underline hover:decoration-2 ${
                          actual ? "font-bold text-primary underline decoration-2" : ""
                        }`}
                      >
                        {item.texto}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <Button asChild variant="whatsapp">
              <a href={linkConMensaje(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp />
                Cotizar
                <span className="sr-only">por WhatsApp (se abre WhatsApp)</span>
              </a>
            </Button>
          </div>

          {/* Bajo 1280 px: botón "Menú" */}
          <button
            type="button"
            aria-expanded={abierto}
            aria-controls="menu-celular"
            onClick={() => setAbierto((a) => !a)}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-boton border-2 border-border px-3 font-bold active:scale-[0.98] xl:hidden"
          >
            {abierto ? <XIcon aria-hidden="true" className="size-6" /> : <MenuIcon aria-hidden="true" className="size-6" />}
            {abierto ? "Cerrar" : "Menú"}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {abierto && (
            <m.nav
              id="menu-celular"
              aria-label="Menú principal"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border xl:hidden"
            >
              <ul className="contenedor flex flex-col py-2">
                {MENU.map((item) => {
                  const actual = esActual(ruta, item.href);
                  return (
                    <li key={item.href} className="border-b border-border">
                      <Link
                        href={item.href}
                        aria-current={actual ? "page" : undefined}
                        onClick={() => setAbierto(false)}
                        className={`flex min-h-14 items-center text-xl ${actual ? "font-bold text-primary" : ""}`}
                      >
                        {item.texto}
                      </Link>
                    </li>
                  );
                })}
                <li className="flex flex-col gap-3 pt-4 pb-2 sm:flex-row">
                  <Button asChild variant="whatsapp" size="lg">
                    <a href={linkConMensaje(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer">
                      <IconoWhatsApp />
                      Cotizar por WhatsApp
                      <span className="sr-only">(se abre WhatsApp)</span>
                    </a>
                  </Button>
                  <Button asChild variant="contorno" size="lg">
                    <a href={LINK_LLAMAR}>
                      <PhoneIcon aria-hidden="true" />
                      Llamar al {WHATSAPP_VISIBLE}
                    </a>
                  </Button>
                </li>
              </ul>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
