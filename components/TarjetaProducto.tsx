import type { Producto } from "@/lib/datos-ejemplo";
import { formatearPrecio, precioDesde } from "@/lib/precios";
import { mensajeConsultaProducto } from "@/lib/whatsapp";
import { BotonWhatsApp } from "./BotonWhatsApp";
import { IconoProducto } from "./IconoProducto";

/**
 * Tarjeta de producto: dibujo, nombre, para qué sirve y los dos precios.
 * Un producto agotado lo dice con palabras y no muestra botón (RF-09, RNF-04).
 * Cuando exista la ficha (/productos/[slug]) la tarjeta llevará a ella.
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const varias = producto.variantes.length > 1;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border-2 border-texto/10 bg-fondo">
      <div className="relative flex h-44 items-center justify-center bg-seccion text-titulo">
        <IconoProducto tipo={producto.icono} />
        {producto.agotado && (
          <span className="absolute top-3 left-3 rounded-lg bg-texto px-3 py-1 font-bold text-white">
            Agotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl font-bold leading-snug text-titulo">{producto.nombre}</h3>
        <p>{producto.descripcion}</p>

        <dl className="mt-auto grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1 rounded-xl bg-seccion p-3">
            <dt className="leading-snug">Solo accesorio</dt>
            <dd className="text-xl font-bold">
              {varias && <span className="sr-only">desde </span>}
              {formatearPrecio(precioDesde(producto.variantes))}
            </dd>
          </div>
          <div className="flex flex-col gap-1 rounded-xl bg-seccion p-3">
            <dt className="leading-snug">Instalado en RM</dt>
            <dd className="text-xl font-bold">
              {varias && <span className="sr-only">desde </span>}
              {formatearPrecio(
                Math.min(...producto.variantes.map((v) => v.precio_instalado)),
              )}
            </dd>
          </div>
        </dl>
        {varias && <p>Precios desde. Hay varios tamaños o modelos.</p>}

        {producto.agotado ? (
          <p className="font-bold">Sin stock por ahora.</p>
        ) : (
          <BotonWhatsApp
            texto="Cotizar por WhatsApp"
            mensaje={mensajeConsultaProducto(producto.nombre)}
          />
        )}
      </div>
    </article>
  );
}
