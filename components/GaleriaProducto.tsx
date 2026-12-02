"use client";

import Image from "next/image";
import { useState } from "react";
import type { Producto } from "@/lib/productos-tipos";
import { ImagenProducto } from "./ImagenProducto";

/**
 * Fotos de la ficha: la grande arriba y, si hay más de una, miniaturas
 * debajo (botones de 64 px o más) para cambiarla. Sin carrusel automático.
 */
export function GaleriaProducto({ producto }: { producto: Pick<Producto, "fotos" | "ilustracion" | "nombre"> }) {
  const [indice, setIndice] = useState(0);
  const fotos = producto.fotos;
  const actual = fotos[indice];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-imagen bg-neutro">
        {actual ? (
          <Image
            src={actual.url}
            alt={actual.descripcion}
            fill
            preload={indice === 0}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        ) : (
          <ImagenProducto producto={producto} sizes="(min-width: 1024px) 560px, 100vw" />
        )}
      </div>

      {fotos.length > 1 && (
        <ul className="flex flex-wrap gap-2" aria-label={`Fotos de ${producto.nombre}`}>
          {fotos.map((f, i) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => setIndice(i)}
                aria-pressed={i === indice}
                aria-label={`Ver foto ${i + 1} de ${fotos.length}: ${f.descripcion}`}
                className={`relative block size-20 overflow-hidden rounded-boton border-2 ${
                  i === indice ? "border-primary" : "border-border hover:border-primary"
                }`}
              >
                <Image src={f.url} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
