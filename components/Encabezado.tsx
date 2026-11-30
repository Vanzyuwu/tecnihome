"use client";

import { useEffect, useState } from "react";
import { IconoCerrar, IconoMenu } from "./Iconos";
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
    <header className="border-b border-texto/10 bg-fondo">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Logo />

        {/* Computador: links visibles */}
        <nav aria-label="Menú principal" className="hidden lg:block">
          <ul className="flex gap-1">
            {MENU.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-12 items-center rounded-xl px-4 font-bold hover:bg-seccion"
                >
                  {item.texto}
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
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-texto/15 px-4 font-bold lg:hidden"
        >
          {abierto ? <IconoCerrar /> : <IconoMenu />}
          {abierto ? "Cerrar" : "Menú"}
        </button>
      </div>

      {abierto && (
        <nav id="menu-celular" aria-label="Menú principal" className="border-t border-texto/10 lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {MENU.map((item) => (
              <li key={item.href} className="border-b border-texto/10 last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setAbierto(false)}
                  className="flex min-h-14 items-center text-xl font-bold"
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
