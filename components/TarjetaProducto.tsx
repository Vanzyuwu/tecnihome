import Link from "next/link";
import type { Producto } from "@/lib/productos-tipos";
import { formatearPrecio } from "@/lib/precios";
import { ImagenProducto } from "./ImagenProducto";

/**
 * Tarjeta de producto tipo vitrina: nombre arriba, imagen grande y una
 * franja de precio bien visible abajo ("Instalado desde $75.000").
 * Toda la tarjeta lleva a la ficha, donde se elige la opción y se cotiza.
 * Un agotado se dice con palabras (RF-09, RNF-04).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const desde = (campo: "precio_solo" | "precio_instalado") =>
    Math.min(...producto.variantes.map((v) => v[campo]));

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-imagen border border-border bg-background transition-[border-color,transform] duration-150 hover:border-primary active:scale-[0.99]"
    >
      <div data-imagen className="aspect-[16/10] overflow-hidden bg-neutro">
        <ImagenProducto producto={producto} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" />
      </div>

      <div className="flex flex-col gap-1 px-5 pt-4 pb-5">
        <h3 className="titulo-3 group-hover:underline group-hover:underline-offset-4">{producto.nombre}</h3>
        <p>{producto.agotado ? <span className="font-bold">Agotado por ahora</span> : producto.descripcion}</p>
      </div>

      {/* Franja de precio, como en las vitrinas: el precio instalado manda.
          mt-auto: queda siempre al fondo, aunque las tarjetas tengan textos de distinto largo. */}
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 bg-secondary px-5 py-4">
        <p className="flex flex-col leading-tight">
          <span>Instalado desde</span>
          <span className="precio text-[2rem] leading-none text-primary">{formatearPrecio(desde("precio_instalado"))}</span>
        </p>
        <p className="leading-tight">
          Solo el producto <span className="precio">{formatearPrecio(desde("precio_solo"))}</span>
        </p>
      </div>
    </Link>
  );
}
