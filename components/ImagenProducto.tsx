import { PackageIcon } from "lucide-react";
import Image from "next/image";
import type { Producto } from "@/lib/productos-tipos";
import { IlustracionProducto } from "./Ilustraciones";

/**
 * Imagen de un producto: su foto principal (con la descripción que escribió
 * el dueño como texto alternativo). Si todavía no tiene foto, el dibujo
 * provisorio; si tampoco hay dibujo, un ícono neutro (decorativo: el nombre
 * del producto siempre está escrito al lado).
 * El contenedor define la proporción; esto lo llena.
 */
export function ImagenProducto({
  producto,
  sizes,
  preload = false,
}: {
  producto: Pick<Producto, "fotos" | "ilustracion">;
  sizes: string;
  preload?: boolean;
}) {
  const foto = producto.fotos[0];
  if (foto) {
    return (
      <div className="relative size-full">
        <Image src={foto.url} alt={foto.descripcion} fill sizes={sizes} preload={preload} className="object-cover" />
      </div>
    );
  }
  if (producto.ilustracion) return <IlustracionProducto tipo={producto.ilustracion} />;
  return (
    <div className="flex size-full items-center justify-center text-muted-foreground">
      <PackageIcon aria-hidden="true" className="size-16" />
    </div>
  );
}
