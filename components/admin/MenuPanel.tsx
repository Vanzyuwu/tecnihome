"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { INICIO_PANEL, SECCIONES_PANEL } from "./secciones";

const TODAS = [INICIO_PANEL, ...SECCIONES_PANEL];

function useActual() {
  const ruta = usePathname();
  return (href: string) => (href === "/admin" ? ruta === "/admin" : ruta.startsWith(href));
}

/** Lista de secciones: ícono + texto; la actual, con fondo azul y texto blanco. */
function ListaSecciones({ alElegir }: { alElegir?: () => void }) {
  const actual = useActual();
  return (
    <ul className="flex flex-col gap-1">
      {TODAS.map(({ href, texto, Icono }) => {
        const activa = actual(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={alElegir}
              aria-current={activa ? "page" : undefined}
              className={`flex min-h-12 items-center gap-3 rounded-boton px-3 transition-colors duration-150 ${
                activa ? "bg-primary font-bold text-white" : "text-texto hover:bg-panel"
              }`}
            >
              <Icono aria-hidden="true" className={`size-6 shrink-0 ${activa ? "" : "text-primary"}`} />
              {texto}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Menú lateral fijo (computador, 1024 px o más). */
export function MenuLateral() {
  return (
    <nav aria-label="Menú del panel">
      <ListaSecciones />
    </nav>
  );
}

/** Botón "Menú" que abre el menú como cajón lateral (celular y tablet). */
export function MenuCelular() {
  const [abierto, setAbierto] = useState(false);
  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger asChild>
        <Button variant="suave" className="px-3 lg:hidden">
          <MenuIcon aria-hidden="true" />
          Menú
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(20rem,85vw)] gap-0 bg-background p-0">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="text-xl font-bold text-texto">Menú del panel</SheetTitle>
          <SheetDescription className="sr-only">Elija la sección del panel que quiere abrir.</SheetDescription>
        </SheetHeader>
        <nav aria-label="Menú del panel" className="p-3">
          <ListaSecciones alElegir={() => setAbierto(false)} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
