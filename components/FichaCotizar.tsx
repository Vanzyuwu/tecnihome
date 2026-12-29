"use client";

import { ClockIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { VarianteConPrecio } from "@/lib/productos-tipos";
import { estaFueraDeHorario, hora, type Horario } from "@/lib/horario";
import { formatearPrecio } from "@/lib/precios";
import { linkCotizacion, type Opcion } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";

type Props = {
  producto: { id: number; nombre: string; slug: string };
  variantes: VarianteConPrecio[];
  horario: Horario;
};

const OPCIONES: { valor: Opcion; titulo: string; detalle: string }[] = [
  {
    valor: "instalado",
    titulo: "Instalado en su casa",
    detalle: "Solo Región Metropolitana. Lo instalamos en hasta 10 días hábiles.",
  },
  {
    valor: "solo",
    titulo: "Solo el producto",
    detalle: "Se lo enviamos a todo Chile por Starken, con su manual de instalación. El envío se paga aparte.",
  },
];

// Tarjeta seleccionable: el radio de Radix (teclado y lector de pantalla)
// dentro de una etiqueta grande que se puede tocar entera.
const tarjeta =
  "flex cursor-pointer gap-4 rounded-tarjeta border-2 border-border bg-background p-4 transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-primary";

/** Lectura del horario en el navegador (en el servidor no se sabe la hora del visitante). */
const sinSuscripcion = () => () => {};
function useFueraDeHorario(horario: Horario) {
  return useSyncExternalStore(sinSuscripcion, () => estaFueraDeHorario(horario), () => false);
}

/** El precio cambia con un fundido corto (respeta "reducir movimiento"). */
function PrecioAnimado({ valor, className }: { valor: number; className?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <m.span
        key={valor}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        className={`inline-block ${className ?? ""}`}
      >
        {formatearPrecio(valor)}
      </m.span>
    </AnimatePresence>
  );
}

/**
 * Selección de tamaño (si hay más de uno) y de opción, total y botón de
 * cotizar (RF-04, RF-05, RF-26). Recorrido: elegir opción + cotizar = 2 toques.
 */
export function FichaCotizar({ producto, variantes, horario }: Props) {
  const [indiceVariante, setIndiceVariante] = useState(0);
  const [opcion, setOpcion] = useState<Opcion | null>(null);
  const [falta, setFalta] = useState(false);
  const opcionesRef = useRef<HTMLFieldSetElement>(null);
  const id = useId();
  const fueraDeHorario = useFueraDeHorario(horario);

  const varias = variantes.length > 1;
  const variante = variantes[indiceVariante];
  const precio = opcion ? (opcion === "solo" ? variante.precio_solo : variante.precio_instalado) : null;
  const link =
    opcion && precio !== null ? linkCotizacion(producto, varias ? variante : null, opcion, precio) : null;

  function pedirOpcion() {
    setFalta(true);
    opcionesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    opcionesRef.current?.querySelector<HTMLButtonElement>("[role=radio]")?.focus({ preventScroll: true });
  }

  // En la barra fija de un celular angosto (<400 px) el texto se acorta a
  // "Cotizar"; el ícono de WhatsApp sigue indicando adónde lleva.
  const botonCotizar = (className: string, corto = false) => {
    const contenido = (
      <>
        <IconoWhatsApp />
        {corto ? (
          <>
            <span className="min-[400px]:hidden">Cotizar</span>
            <span className="hidden min-[400px]:inline">Cotizar por WhatsApp</span>
          </>
        ) : (
          <span>Cotizar por WhatsApp</span>
        )}
      </>
    );
    return link ? (
      <Button asChild variant="whatsapp" size="lg" className={className}>
        <a
          href={link}
          data-clic-tipo="producto"
          data-clic-producto={producto.id}
          data-clic-variante={variante?.id}
          data-clic-opcion={opcion ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
        >
          {contenido}
          <span className="sr-only">(se abre WhatsApp)</span>
        </a>
      </Button>
    ) : (
      <Button type="button" variant="whatsapp" size="lg" onClick={pedirOpcion} className={className}>
        {contenido}
      </Button>
    );
  };

  return (
    <div className="flex flex-col gap-8">
      {varias && (
        <fieldset className="flex flex-col gap-3">
          <legend className="titulo-3 mb-3">1. Elija el tamaño</legend>
          <RadioGroup value={String(indiceVariante)} onValueChange={(v) => setIndiceVariante(Number(v))}>
            {variantes.map((v, i) => (
              <label key={v.nombre} htmlFor={`${id}-v${i}`} className={tarjeta}>
                <RadioGroupItem id={`${id}-v${i}`} value={String(i)} className="mt-1" />
                <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-xl font-bold">{v.nombre}</span>
                  <span>
                    desde <span className="precio">{formatearPrecio(v.precio_solo)}</span>
                  </span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </fieldset>
      )}

      <fieldset ref={opcionesRef} className="flex scroll-mt-24 flex-col gap-3">
        <legend className="titulo-3 mb-3">{varias ? "2. ¿Cómo lo quiere?" : "¿Cómo lo quiere?"}</legend>
        <RadioGroup
          value={opcion ?? ""}
          onValueChange={(v) => {
            setOpcion(v as Opcion);
            setFalta(false);
          }}
        >
          {OPCIONES.map((o) => {
            const precioOpcion = o.valor === "solo" ? variante.precio_solo : variante.precio_instalado;
            return (
              <label key={o.valor} htmlFor={`${id}-${o.valor}`} className={tarjeta}>
                <RadioGroupItem
                  id={`${id}-${o.valor}`}
                  value={o.valor}
                  aria-describedby={`${id}-${o.valor}-detalle`}
                  className="mt-1"
                />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="text-xl font-bold">{o.titulo}</span>
                    <span className="precio text-xl">{formatearPrecio(precioOpcion)}</span>
                  </span>
                  <span id={`${id}-${o.valor}-detalle`}>{o.detalle}</span>
                </span>
              </label>
            );
          })}
        </RadioGroup>
        <AnimatePresence>
          {falta && (
            <m.p
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-boton border-2 border-texto bg-etiqueta px-4 py-3 font-bold"
            >
              Primero elija cómo lo quiere: instalado en su casa o solo el producto.
            </m.p>
          )}
        </AnimatePresence>
      </fieldset>

      {/* Resumen y cotizar */}
      <div className="flex flex-col gap-4 rounded-tarjeta border border-border p-5">
        <p aria-live="polite" className="flex min-h-10 flex-wrap items-baseline justify-between gap-x-4">
          {precio !== null ? (
            <>
              <span className="text-xl">Total</span>
              <span>
                <PrecioAnimado valor={precio} className="precio text-h2" /> <span>IVA incluido</span>
              </span>
            </>
          ) : (
            <span>Elija una opción para ver el total.</span>
          )}
        </p>
        {botonCotizar("w-full")}
        <p>Se abre WhatsApp con su consulta ya escrita. Solo tiene que enviarla.</p>
        {fueraDeHorario && (
          <p className="flex gap-2 rounded-boton bg-secondary px-4 py-3">
            <ClockIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
            Ahora estamos fuera de horario. Le responderemos el próximo día de atención desde las {hora(horario.inicio)}.
          </p>
        )}
      </div>

      {/* Barra fija de la ficha (reemplaza a la barra general, RF-07) */}
      <div className="fixed inset-x-0 bottom-0 z-40 pb-(--insignia) border-t border-border bg-background/95 xl:hidden shadow-[0_-6px_24px_-12px_rgb(31_42_68/0.35)] backdrop-blur">
        <div className="contenedor flex items-center gap-3 py-3">
          <p className="flex flex-col leading-tight lg:mr-auto">
            <span>{precio !== null ? "Total" : "Desde"}</span>
            <PrecioAnimado
              valor={precio ?? Math.min(...variantes.map((v) => v.precio_solo))}
              className="precio text-xl"
            />
          </p>
          {botonCotizar("flex-1 lg:flex-none", true)}
        </div>
      </div>
    </div>
  );
}
