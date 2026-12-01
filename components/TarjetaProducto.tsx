import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { Producto } from "@/lib/datos-ejemplo";
import { formatearPrecio } from "@/lib/precios";
import { BarraApoyo } from "./BarraApoyo";
import { IlustracionProducto } from "./Ilustraciones";

/**
 * Tarjeta "situación → producto": arriba lo que le cuesta a la persona,
 * debajo el producto que lo resuelve con sus dos precios. Toda la tarjeta
 * lleva a la ficha, donde se elige la opción y se cotiza.
 * La barra de apoyo marca el borde entre la ilustración y el texto, como
 * una barra montada en la pared. Un agotado se dice con palabras (RF-09).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const varias = producto.variantes.length > 1;
  const desde = (campo: "precio_solo" | "precio_instalado") =>
    Math.min(...producto.variantes.map((v) => v[campo]));

  return (
    <Card className="group relative transition-[border-color,transform] duration-150 hover:border-primary has-[a:active]:scale-[0.99]">
      <div className="aspect-[16/10] bg-neutro">
        <IlustracionProducto tipo={producto.ilustracion} />
      </div>

      <div className="relative">
        <BarraApoyo className="absolute inset-x-6 top-0 -translate-y-1/2" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 pt-7">
        <div className="flex flex-col gap-1">
          <h3 className="titulo-3">{producto.situacion}</h3>
          <p>
            {producto.nombre}
            {producto.agotado && <span className="font-bold"> · Agotado</span>}
          </p>
        </div>

        <dl className="mt-auto border-y border-border">
          <div className="flex items-baseline justify-between gap-4 py-2">
            <dt>Solo el producto{varias && ", desde"}</dt>
            <dd className="precio">{formatearPrecio(desde("precio_solo"))}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-border py-2">
            <dt>Instalado en su casa{varias && ", desde"}</dt>
            <dd className="precio text-xl">{formatearPrecio(desde("precio_instalado"))}</dd>
          </div>
        </dl>

        {/* El link cubre toda la tarjeta (after:inset-0), pero se lee como un solo botón */}
        <Link
          href={`/productos/${producto.slug}`}
          className="inline-flex min-h-12 items-center justify-center gap-1 rounded-boton border-2 border-primary px-3 text-lg font-bold whitespace-nowrap text-primary group-hover:bg-secondary after:absolute after:inset-0 after:content-['']"
        >
          Ver detalle y cotizar
          <ChevronRightIcon aria-hidden="true" className="size-6" />
        </Link>
      </div>
    </Card>
  );
}
