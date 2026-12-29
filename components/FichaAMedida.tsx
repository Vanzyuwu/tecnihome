"use client";

import { ClipboardListIcon } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Producto } from "@/lib/productos-tipos";
import { formatearPrecio } from "@/lib/precios";
import { linkCotizacionAMedida } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";

/**
 * Cotizar un producto a medida (pasamanos, rampas…): se elige la opción si
 * hay más de una, se muestra el valor referencial o "A cotizar" y se pide la
 * visita por WhatsApp. Nunca muestra un "Total": el precio lo da el técnico.
 */
export function FichaAMedida({ producto }: { producto: Pick<Producto, "id" | "nombre" | "slug" | "variantes" | "unidadPrecio"> }) {
  const id = useId();
  const [indice, setIndice] = useState(0);
  const { variantes, unidadPrecio } = producto;
  const varias = variantes.length > 1;
  const variante = variantes[indice];
  const valor = (v: (typeof variantes)[number]) =>
    v.precio_referencia === null ? "A cotizar" : `${formatearPrecio(v.precio_referencia)}${unidadPrecio ? ` por ${unidadPrecio}` : ""}`;

  const boton = (className: string) => (
    <Button asChild variant="whatsapp" size="lg" className={className}>
      <a
        href={linkCotizacionAMedida(producto, varias ? variante : null)}
        data-clic-tipo="producto"
        data-clic-producto={producto.id}
        data-clic-variante={variante.id}
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconoWhatsApp />
        Pedir visita y cotizar
        <span className="sr-only">(se abre WhatsApp)</span>
      </a>
    </Button>
  );

  return (
    <div className="flex flex-col gap-6">
      {varias && (
        <fieldset>
          <legend className="titulo-3 mb-3">Elija una opción</legend>
          <RadioGroup value={String(indice)} onValueChange={(v) => setIndice(Number(v))}>
            {variantes.map((v, i) => (
              <label
                key={v.id}
                htmlFor={`${id}-${i}`}
                className="flex cursor-pointer gap-4 rounded-tarjeta border-2 border-border bg-background p-4 transition-colors duration-150 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-primary"
              >
                <RadioGroupItem id={`${id}-${i}`} value={String(i)} className="mt-1" />
                <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-xl font-bold">{v.nombre}</span>
                  <span className="precio">{valor(v)}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </fieldset>
      )}

      <div className="flex flex-col gap-4 rounded-tarjeta border border-border p-5">
        <p aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="text-xl">{variante.precio_referencia === null ? "Precio" : "Valor referencial"}</span>
          <span className="precio text-2xl">{valor(variante)}</span>
        </p>
        <p className="flex gap-2 rounded-boton bg-secondary px-4 py-3">
          <ClipboardListIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
          Se hace a la medida de su casa. El precio final se confirma después de una visita a terreno.
        </p>
        {boton("w-full")}
        <p>Se abre WhatsApp con su consulta ya escrita. Solo agregue su comuna y envíela.</p>
      </div>

      {/* Barra fija de la ficha (reemplaza a la barra general, RF-07) */}
      <div className="fixed inset-x-0 bottom-0 z-40 pb-(--insignia) border-t border-border bg-background/95 shadow-[0_-6px_24px_-12px_rgb(31_42_68/0.35)] backdrop-blur xl:hidden">
        <div className="contenedor py-3">{boton("w-full")}</div>
      </div>
    </div>
  );
}
