import Image from "next/image";
import type { Producto } from "@/lib/datos-ejemplo";
import { formatearPrecio, precioDesde } from "@/lib/precios";
import { mensajeConsultaProducto } from "@/lib/whatsapp";
import { BotonWhatsApp } from "./BotonWhatsApp";

/**
 * Tarjeta de producto: foto, nombre, para qué sirve, "ideal para" y los
 * dos precios. Un producto agotado lo dice con palabras y no muestra el
 * botón de cotizar (RF-09, RNF-04).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  const varias = producto.variantes.length > 1;
  const desdeInstalado = Math.min(...producto.variantes.map((v) => v.precio_instalado));

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-fondo shadow-[0_8px_30px_-12px_rgb(31_42_68/0.25)] ring-1 ring-texto/10">
      <div className="relative aspect-[4/3]">
        <Image
          src={producto.foto.src}
          alt={producto.foto.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        {producto.agotado && (
          <span className="absolute top-4 left-4 rounded-lg bg-texto px-3 py-1 font-bold text-white">
            Agotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl leading-snug font-bold text-titulo">{producto.nombre}</h3>
        <p>{producto.descripcion}</p>

        <div>
          <p className="font-bold">Ideal para:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {producto.idealPara.map((uso) => (
              <li key={uso} className="rounded-full bg-seccion px-3 py-1">
                {uso}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-auto grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-2xl border-2 border-texto/10 p-3">
            <dt>Solo accesorio</dt>
            <dd className="text-xl font-bold">
              {varias && <span className="sr-only">desde </span>}
              {formatearPrecio(precioDesde(producto.variantes))}
            </dd>
          </div>
          <div className="rounded-2xl border-2 border-titulo bg-titulo/5 p-3">
            <dt>Instalado en RM</dt>
            <dd className="text-xl font-bold text-titulo">
              {varias && <span className="sr-only">desde </span>}
              {formatearPrecio(desdeInstalado)}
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
