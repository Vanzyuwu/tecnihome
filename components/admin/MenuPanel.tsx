"use client";

import { ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { INICIO_PANEL, SECCIONES_PANEL } from "./secciones";

const TODAS = [INICIO_PANEL, ...SECCIONES_PANEL];

/**
 * Menú del panel. Computador: lista fija a la izquierda.
 * Celular: botón "Menú del panel" que se abre al tocar (una barra abajo
 * con 5 secciones no cabe con texto de 18 px).
 */
export function MenuPanel() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const actual = (href: string) => (href === "/admin" ? ruta === "/admin" : ruta.startsWith(href));
  const nombreActual = TODAS.find((s) => actual(s.href))?.texto ?? "Panel";

  const lista = (alElegir?: () => void) => (
    <ul className="flex flex-col gap-1">
      {TODAS.map(({ href, texto, Icono }) => (
        <li key={href}>
          <Link
            href={href}
            onClick={alElegir}
            aria-current={actual(href) ? "page" : undefined}
            className={`flex min-h-12 items-center gap-3 rounded-boton px-3 text-lg ${
              actual(href) ? "bg-primary font-bold text-white" : "hover:bg-secondary"
            }`}
          >
            <Icono aria-hidden="true" className="size-6 shrink-0" />
            {texto}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label="Menú del panel">
      {/* Computador */}
      <div className="hidden lg:block">{lista()}</div>

      {/* Celular */}
      <div className="lg:hidden">
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-panel"
          onClick={() => setAbierto((a) => !a)}
          className="flex min-h-14 w-full items-center justify-between gap-3 rounded-boton border-2 border-border bg-background px-4 text-lg"
        >
          <span>
            <span className="font-bold">Menú del panel:</span> {nombreActual}
          </span>
          <ChevronDownIcon aria-hidden="true" className={`size-6 shrink-0 transition-transform duration-150 ${abierto ? "rotate-180" : ""}`} />
        </button>
        {abierto && (
          <div id="menu-panel" className="mt-2 rounded-boton border border-border bg-background p-2">
            {lista(() => setAbierto(false))}
          </div>
        )}
      </div>
    </nav>
  );
}
