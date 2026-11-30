import Image from "next/image";
import Link from "next/link";
import type { Producto } from "@/lib/datos-ejemplo";
import { formatearPrecio } from "@/lib/precios";
import { IconoFlecha } from "./Iconos";

/**
 * Tarjeta de producto: foto, nombre, "Ideal para" y los dos precios.
 * Lleva a la ficha, donde se elige la opción y se cotiza.
 * Un producto agotado lo dice con palabras (RF-09, RNF-04).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const varias = producto.variantes.length > 1;
  const desde = (campo: "precio_solo" | "precio_instalado") =>
    Math.min(...producto.variantes.map((v) => v[campo]));
  const href = `/productos/${producto.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-texto/15 bg-fondo">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] bg-seccion">
        <Image
          src={producto.foto.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          {producto.agotado && (
            <span className="w-fit rounded-lg bg-texto px-3 py-0.5 font-bold text-white">Agotado</span>
          )}
          <h3 className="text-[1.375rem] leading-snug font-bold text-titulo">{producto.nombre}</h3>
          <p>
            <span className="font-bold">Ideal para: </span>
            {producto.idealPara.join(", ")}.
          </p>
        </div>

        <dl className="mt-auto flex flex-col divide-y divide-texto/10 border-y border-texto/10">
          <div className="flex items-baseline justify-between gap-4 py-2">
            <dt>Solo el producto{varias && ", desde"}</dt>
            <dd className="font-bold">{formatearPrecio(desde("precio_solo"))}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2">
            <dt>Instalado en su casa{varias && ", desde"}</dt>
            <dd className="text-xl font-bold">{formatearPrecio(desde("precio_instalado"))}</dd>
          </div>
        </dl>

        <Link
          href={href}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-titulo px-5 text-lg font-bold text-titulo hover:bg-seccion"
        >
          Ver detalle y precios
          <IconoFlecha />
        </Link>
      </div>
    </article>
  );
}
