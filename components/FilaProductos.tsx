"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Producto } from "@/lib/productos-tipos";
import { TarjetaProducto } from "./TarjetaProducto";

/**
 * Fila deslizable con todos los productos (estilo vitrina de tienda).
 * - NUNCA se mueve sola: avanza al deslizar o con las flechas laterales.
 * - Sin barra de scroll visible; los puntos de abajo indican la posición.
 * - Flechas redondas de 56 px FUERA de las tarjetas: en tablet y computador
 *   en un carril a cada lado, a la altura de la ilustración; en celular, debajo,
 *   a los lados de los puntos. Con nombre para lectores de pantalla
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
  // Cuántas tarjetas se ven a la vez y cuáles (para "1 a 3 de 15").
  const visibles = Math.max(1, productos.length - estado.paginas + 1);
  const primera = estado.pagina + 1;
  const posicion = visibles > 1 ? `${primera} a ${Math.min(primera + visibles - 1, productos.length)}` : `${primera}`;
  const flecha =
    "flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-primary shadow-[0_6px_20px_-8px_rgb(31_42_68/0.45)] transition-[opacity,transform,background-color] duration-150 hover:bg-secondary active:scale-95 disabled:pointer-events-none disabled:opacity-30 disabled:shadow-none";

  const flechaAtras = (clase: string) => (
    <button type="button" onClick={() => mover(-1)} disabled={!estado.atras} aria-label="Ver productos anteriores" className={`${flecha} ${clase}`}>
      <ChevronLeftIcon aria-hidden="true" className="size-7" />
    </button>
  );
  const flechaAdelante = (clase: string) => (
    <button type="button" onClick={() => mover(1)} disabled={!estado.adelante} aria-label="Ver productos siguientes" className={`${flecha} ${clase}`}>
      <ChevronRightIcon aria-hidden="true" className="size-7" />
    </button>
  );

  return (
    <section aria-label={etiqueta} className="relative flex flex-col gap-5">
      {/* En tablet y computador, si hay más productos de los que caben, la
          fila deja un carril a cada lado para las flechas: nunca tapan una tarjeta. */}
      <div className={hayMas ? "sm:px-[4.5rem]" : ""}>
        <ul
          ref={filaRef}
          className={`-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-2 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            hayMas ? "sm:mx-0 sm:scroll-px-0 sm:px-0" : "lg:-mx-8 lg:scroll-px-8 lg:px-8"
          }`}
        >
          {productos.map((p) => (
            <li key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
              <TarjetaProducto producto={p} />
            </li>
          ))}
        </ul>
      </div>

      {hayMas && (
        <>
          {/* Tablet y computador: flechas en los carriles, a la altura de la ilustración */}
          <div className="absolute left-0 hidden -translate-y-1/2 sm:block" style={{ top: estado.centro || "30%" }}>
            {flechaAtras("")}
          </div>
          <div className="absolute right-0 hidden -translate-y-1/2 sm:block" style={{ top: estado.centro || "30%" }}>
            {flechaAdelante("")}
          </div>

          {/* Debajo: en celular, flechas a los lados del indicador; en pantallas
              grandes, solo el indicador. Con pocas posiciones son puntos; con
              muchas, un texto ("1 a 3 de 15"), que se entiende mejor y cabe. */}
          <div className="flex items-center justify-between gap-4 sm:justify-center">
            {flechaAtras("sm:hidden")}
            {estado.paginas <= 6 ? (
              <div className="flex items-center gap-2" aria-hidden="true">
                {Array.from({ length: estado.paginas }, (_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                      i === estado.pagina ? "w-8 bg-primary" : "w-2.5 bg-texto/25"
                    }`}
                  />
                ))}
              </div>
            ) : (
              <p aria-hidden="true" className="text-center">
                <span className="precio">{posicion}</span> de <span className="precio">{productos.length}</span>
              </p>
            )}
            {flechaAdelante("sm:hidden")}
          </div>
          <p className="sr-only" aria-live="polite">
            {visibles > 1 ? `Mostrando los productos ${posicion} de ${productos.length}.` : `Mostrando el producto ${posicion} de ${productos.length}.`}
          </p>
        </>
      )}
    </section>
  );
}
