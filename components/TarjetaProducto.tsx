import Link from "next/link";
import type { Producto } from "@/lib/datos-ejemplo";
import { formatearPrecio } from "@/lib/precios";
import { IconoFlecha } from "./Iconos";
import { IlustracionProducto } from "./Ilustraciones";

/**
 * Tarjeta "situación → producto": arriba lo que le cuesta a la persona,
 * debajo el producto que lo resuelve con sus dos precios. Toda la tarjeta
 * lleva a la ficha, donde se elige la opción y se cotiza.
 * Un producto agotado lo dice con palabras (RF-09, RNF-04).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const varias = producto.variantes.length > 1;
  const desde = (campo: "precio_solo" | "precio_instalado") =>
    Math.min(...producto.variantes.map((v) => v[campo]));

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-texto/15 bg-fondo transition-colors duration-150 hover:border-titulo"
    >
      <div className="aspect-[16/10] bg-neutro">
        <IlustracionProducto tipo={producto.ilustracion} />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-1">
          <h3 className="titulo-3">{producto.situacion}</h3>
          <p>
            {producto.nombre}
            {producto.agotado && <span className="font-bold"> · Agotado</span>}
          </p>
        </div>

        <dl className="mt-auto border-y border-texto/10">
          <div className="flex items-baseline justify-between gap-4 py-2">
            <dt>Solo el producto{varias && ", desde"}</dt>
            <dd className="precio">{formatearPrecio(desde("precio_solo"))}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-texto/10 py-2">
            <dt>Instalado en su casa{varias && ", desde"}</dt>
            <dd className="precio text-xl">{formatearPrecio(desde("precio_instalado"))}</dd>
          </div>
        </dl>

        <span className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-titulo px-5 text-lg font-bold text-titulo group-hover:bg-seccion">
          Ver detalle y cotizar
          <IconoFlecha />
        </span>
      </div>
    </Link>
  );
}
