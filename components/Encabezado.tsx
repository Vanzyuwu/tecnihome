"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { BarraApoyo } from "./BarraApoyo";
import { Logo } from "./Logo";

/**
 * Encabezado con logo y un botón "Menú" escrito (no solo un ícono).
 * El menú se abre al tocar, nunca al pasar el mouse.
 * Por ahora los links van a secciones del inicio; cuando existan las páginas
 * propias (martes y miércoles) se cambian a sus rutas.
 */
const MENU = [
  { href: "/#productos", texto: "Productos y precios" },
  { href: "/#cobertura", texto: "Envíos e instalación" },
  { href: "/#preguntas", texto: "Preguntas frecuentes" },
  { href: "/#contacto", texto: "Contacto" },
];

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);

  // Cerrar con la tecla Escape
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  return (
    <header className="border-b border-border bg-background">
      <div className="contenedor flex items-center justify-between gap-4 py-3">
        <Logo />

        {/* Computador: links visibles; la barra de apoyo aparece bajo el link */}
        <nav aria-label="Menú principal" className="hidden lg:block">
          <ul className="flex gap-2">
            {MENU.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group relative inline-flex min-h-12 items-center px-3">
                  {item.texto}
                  <BarraApoyo className="absolute inset-x-3 bottom-1.5 origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Celular: botón "Menú" */}
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-celular"
          onClick={() => setAbierto((a) => !a)}
          className="inline-flex min-h-12 items-center gap-2 rounded-boton border-2 border-border px-4 font-bold active:scale-[0.98] lg:hidden"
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
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <ul className="contenedor flex flex-col py-2">
              {MENU.map((item) => (
                <li key={item.href} className="border-b border-border last:border-b-0">
                  <a href={item.href} onClick={() => setAbierto(false)} className="flex min-h-14 items-center text-xl">
                    {item.texto}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
