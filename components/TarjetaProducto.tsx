import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { Producto } from "@/lib/productos-tipos";
import { formatearPrecio, resumenPrecio } from "@/lib/precios";
import { ImagenProducto } from "./ImagenProducto";

/**
 * Tarjeta de tienda (DESIGN.md): foto 4:3 (la misma proporción que recorta
 * el panel), nombre, descripción corta y franja de precio con el precio
 * instalado grande. Toda la tarjeta lleva a la ficha. Agotado, en palabras.
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const precio = resumenPrecio(producto);

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-tarjeta border border-border bg-background sombra-tarjeta transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:sombra-elevada active:scale-[0.99]"
    >
      <div data-imagen className="relative aspect-[4/3] overflow-hidden bg-neutro">
        <ImagenProducto producto={producto} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
        {producto.agotado && (
          <span className="absolute top-3 left-3 rounded-full bg-texto px-3 py-1 font-bold text-white">Agotado por ahora</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-5 pt-5 pb-4">
        <h3 className="titulo-3 group-hover:text-primary">{producto.nombre}</h3>
        <p className="line-clamp-3 text-muted-foreground">{producto.descripcion}</p>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-border px-5 py-4">
        <p className="flex flex-col leading-tight">
          <span className="text-muted-foreground">{precio.etiqueta}</span>
          <span className="precio text-[1.75rem] leading-none text-primary">{precio.valor === null ? "A cotizar" : formatearPrecio(precio.valor)}</span>
          <span className="mt-1">
            {precio.solo !== null ? (
              <>
                Solo el producto <span className="precio">{formatearPrecio(precio.solo)}</span>
              </>
            ) : precio.unidad ? (
              `por ${precio.unidad}`
            ) : (
              "Se cotiza con visita"
            )}
          </span>
        </p>
        <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-border text-primary transition-colors duration-150 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          <ArrowRightIcon className="size-6" />
        </span>
      </div>
    </Link>
  );
}
