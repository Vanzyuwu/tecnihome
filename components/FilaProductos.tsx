"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Producto } from "@/lib/datos-ejemplo";
import { TarjetaProducto } from "./TarjetaProducto";

/**
 * Fila deslizable con todos los productos (estilo vitrina de tienda).
 * - NUNCA se mueve sola: avanza al deslizar o con las flechas laterales.
 * - Sin barra de scroll visible; los puntos de abajo indican la posición.
 * - Flechas redondas de 56 px, centradas sobre la ilustración de la tarjeta, con nombre para lectores de pantalla
 *   (excepción documentada a RNF-03, ver docs/03). Se desactivan en los
 *   extremos y no aparecen si todos los productos caben.
 * - Con teclado: Tab recorre las tarjetas y la fila se desplaza sola hasta
 *   la que tiene el foco.
 */
export function FilaProductos({ productos, etiqueta }: { productos: Producto[]; etiqueta: string }) {
  const filaRef = useRef<HTMLUListElement>(null);
  const [estado, setEstado] = useState({ atras: false, adelante: false, pagina: 0, paginas: 1, centro: 0 });

  const actualizar = useCallback(() => {
    const f = filaRef.current;
    if (!f) return;
    const maximo = f.scrollWidth - f.clientWidth;
    const tarjeta = f.querySelector("li");
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 20 : f.clientWidth;
    const paginas = maximo > 4 ? Math.round(maximo / paso) + 1 : 1;
    // Altura a la que va la flecha: el centro de la ilustración de la tarjeta.
    const imagen = tarjeta?.querySelector("[data-imagen]");
    const centro = imagen ? (imagen as HTMLElement).offsetTop + (imagen as HTMLElement).offsetHeight / 2 : 0;
    setEstado({
      centro,
      atras: f.scrollLeft > 4,
      adelante: f.scrollLeft < maximo - 4,
      pagina: maximo > 4 ? Math.round((f.scrollLeft / maximo) * (paginas - 1)) : 0,
      paginas,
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

  const hayMas = estado.paginas > 1;
  const flecha =
    "absolute z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary bg-background text-primary shadow-[0_6px_20px_-8px_rgb(31_42_68/0.45)] transition-[opacity,transform,background-color] duration-150 hover:bg-secondary active:scale-95 disabled:pointer-events-none disabled:opacity-0";

  return (
    <section aria-label={etiqueta} className="relative flex flex-col gap-5">
      <ul
        ref={filaRef}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:-mx-8 lg:scroll-px-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {productos.map((p) => (
          <li key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
            <TarjetaProducto producto={p} />
          </li>
        ))}
      </ul>

      {hayMas && (
        <>
          <button
            type="button"
            onClick={() => mover(-1)}
            disabled={!estado.atras}
            aria-label="Ver productos anteriores"
            style={{ top: estado.centro || "30%" }}
            className={`${flecha} -left-3 lg:-left-7`}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-7" />
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            disabled={!estado.adelante}
            aria-label="Ver productos siguientes"
            style={{ top: estado.centro || "30%" }}
            className={`${flecha} -right-3 lg:-right-7`}
          >
            <ChevronRightIcon aria-hidden="true" className="size-7" />
          </button>

          {/* Puntos: solo indican la posición (también se puede deslizar con el dedo) */}
          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            {Array.from({ length: estado.paginas }, (_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                  i === estado.pagina ? "w-8 bg-primary" : "w-2.5 bg-texto/25"
                }`}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Mostrando la parte {estado.pagina + 1} de {estado.paginas} de la fila de productos.
          </p>
        </>
      )}
    </section>
  );
}
