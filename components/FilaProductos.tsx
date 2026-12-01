"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Producto } from "@/lib/datos-ejemplo";
import { TarjetaProducto } from "./TarjetaProducto";

/**
 * Fila deslizable con todos los productos (pensada para cuando haya más).
 * Reglas de docs/: NUNCA se mueve sola; avanza solo si la persona desliza
 * o toca "Anteriores" / "Siguientes" (botones con texto, no solo flechas).
 * Si todos los productos caben, los botones no aparecen.
 * Con teclado: Tab recorre las tarjetas y la fila se desplaza sola hasta
 * la que tiene el foco.
 */
export function FilaProductos({ productos, etiqueta }: { productos: Producto[]; etiqueta: string }) {
  const filaRef = useRef<HTMLUListElement>(null);
  const [puede, setPuede] = useState({ atras: false, adelante: false });

  const actualizar = useCallback(() => {
    const f = filaRef.current;
    if (!f) return;
    setPuede({
      atras: f.scrollLeft > 4,
      adelante: f.scrollLeft + f.clientWidth < f.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const f = filaRef.current;
    if (!f) return;
    const observador = new ResizeObserver(actualizar);
    observador.observe(f);
    f.addEventListener("scroll", actualizar, { passive: true });
    return () => {
      observador.disconnect();
      f.removeEventListener("scroll", actualizar);
    };
  }, [actualizar]);

  function mover(direccion: 1 | -1) {
    const f = filaRef.current;
    if (!f) return;
    const tarjeta = f.querySelector("li");
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 20 : f.clientWidth;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    f.scrollBy({ left: paso * direccion, behavior: reducir ? "auto" : "smooth" });
  }

  const hayMas = puede.atras || puede.adelante;

  return (
    <section aria-label={etiqueta} className="flex flex-col gap-4">
      <ul
        ref={filaRef}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] lg:-mx-8 lg:scroll-px-8 lg:px-8"
      >
        {productos.map((p) => (
          <li key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
            <TarjetaProducto producto={p} />
          </li>
        ))}
      </ul>

      {hayMas && (
        <div className="flex justify-end gap-3">
          <Button variant="contorno" onClick={() => mover(-1)} disabled={!puede.atras}>
            <ChevronLeftIcon aria-hidden="true" />
            Anteriores
          </Button>
          <Button variant="contorno" onClick={() => mover(1)} disabled={!puede.adelante}>
            Siguientes
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
      )}
    </section>
  );
}
