"use client";

import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MENU } from "@/lib/menu";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { Logo } from "./Logo";

/**
 * Encabezado "Tienda clara" (DESIGN.md): UNA barra blanca con logo, menú,
 * teléfono y "Cotizar" (verde, WhatsApp). Fija arriba desde 1280 px; bajo
 * ese ancho, botón "Menú" escrito y la barra de contacto fija abajo (RF-07).
 * La página actual se marca con color, una raya y aria-current.
 */
function esActual(ruta: string, href: string) {
  return href === "/" ? ruta === "/" : ruta === href || ruta.startsWith(`${href}/`);
}

export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  return (
    <header className="z-30 border-b border-border bg-background/95 backdrop-blur xl:sticky xl:top-0">
      <div className="contenedor flex min-h-20 items-center justify-between gap-4 py-3">
        <Logo />

        {/* Computador */}
        <nav aria-label="Menú principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {MENU.map((item) => {
              const actual = esActual(ruta, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={actual ? "page" : undefined}
                    className={`relative inline-flex min-h-12 items-center rounded-boton px-4 transition-colors duration-150 hover:bg-panel ${
                      actual ? "font-bold text-primary after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full after:bg-primary" : ""
                    }`}
                  >
                    {item.texto}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <a href={LINK_LLAMAR} className="inline-flex min-h-12 items-center gap-2 rounded-boton px-3 font-bold hover:bg-panel">
            <PhoneIcon aria-hidden="true" className="size-5 text-primary" />
            <span className="precio font-bold">{WHATSAPP_VISIBLE}</span>
            <span className="sr-only">(llamar)</span>
          </a>
          <Button asChild variant="whatsapp">
            <a href={linkConMensaje(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp />
              Cotizar
              <span className="sr-only">por WhatsApp (se abre WhatsApp)</span>
            </a>
          </Button>
        </div>

        {/* Bajo 1280 px */}
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-celular"
          onClick={() => setAbierto((a) => !a)}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-boton border-2 border-border px-4 font-bold transition-colors duration-150 hover:border-primary active:scale-[0.98] xl:hidden"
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
              <li className="flex flex-col gap-3 pt-4 pb-3 sm:flex-row">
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
                    Llamar al <span className="precio">{WHATSAPP_VISIBLE}</span>
                  </a>
                </Button>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
