"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import type { Variante } from "@/lib/datos-ejemplo";
import { estaFueraDeHorario } from "@/lib/horario";
import { formatearPrecio } from "@/lib/precios";
import { linkCotizacion, type Opcion } from "@/lib/whatsapp";
import { IconoReloj } from "./Iconos";
import { IconoWhatsApp } from "./BotonWhatsApp";

type Props = {
  producto: { nombre: string; slug: string };
  variantes: Variante[];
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

// Tarjeta seleccionable: un radio real (accesible con teclado y lector de
// pantalla) con apariencia de tarjeta grande.
const tarjeta =
  "flex cursor-pointer gap-4 rounded-[20px] border-2 border-texto/15 bg-fondo p-4 transition-colors duration-150 has-checked:border-titulo has-checked:bg-seccion has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-titulo";
const radio = "mt-1 size-6 shrink-0 accent-[var(--color-titulo)]";

/** Lectura del horario en el navegador (en el servidor no se sabe la hora del visitante). */
const sinSuscripcion = () => () => {};
function useFueraDeHorario() {
  return useSyncExternalStore(sinSuscripcion, () => estaFueraDeHorario(), () => false);
}

/**
 * Selección de tamaño (si hay más de uno) y de opción, total y botón de
 * cotizar (RF-04, RF-05, RF-26). Recorrido: elegir opción + cotizar = 2 toques.
 */
export function FichaCotizar({ producto, variantes }: Props) {
  const [indiceVariante, setIndiceVariante] = useState(0);
  const [opcion, setOpcion] = useState<Opcion | null>(null);
  const [falta, setFalta] = useState(false);
  const opcionesRef = useRef<HTMLFieldSetElement>(null);
  const id = useId();
  const fueraDeHorario = useFueraDeHorario();

  const varias = variantes.length > 1;
  const variante = variantes[indiceVariante];
  const precio = opcion ? (opcion === "solo" ? variante.precio_solo : variante.precio_instalado) : null;
  const link =
    opcion && precio !== null
      ? linkCotizacion(producto, varias ? variante : null, opcion, precio)
      : null;

  function pedirOpcion() {
    setFalta(true);
    opcionesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    opcionesRef.current?.querySelector("input")?.focus({ preventScroll: true });
  }

  // En la barra fija de un celular angosto (<400 px) el texto se acorta a
  // "Cotizar"; el ícono de WhatsApp sigue indicando adónde lleva.
  const botonCotizar = (className: string, corto = false) => {
    const estilos = `inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-lg font-bold text-white hover:bg-whatsapp-hover ${className}`;
    const contenido = corto ? (
      <>
        <IconoWhatsApp tamano={26} />
        <span className="min-[400px]:hidden">Cotizar</span>
        <span className="hidden min-[400px]:inline">Cotizar por WhatsApp</span>
      </>
    ) : (
      <>
        <IconoWhatsApp tamano={26} />
        <span>Cotizar por WhatsApp</span>
      </>
    );
    return link ? (
      <a href={link} target="_blank" rel="noopener noreferrer" className={estilos}>
        {contenido}
        <span className="sr-only">(se abre WhatsApp)</span>
      </a>
    ) : (
      <button type="button" onClick={pedirOpcion} className={estilos}>
        {contenido}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-8">
      {varias && (
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-[1.375rem] font-bold">1. Elija el tamaño</legend>
          {variantes.map((v, i) => (
            <label key={v.nombre} className={tarjeta}>
              <input
                type="radio"
                name={`${id}-variante`}
                checked={i === indiceVariante}
                onChange={() => setIndiceVariante(i)}
                className={radio}
              />
              <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-xl font-bold">{v.nombre}</span>
                <span>desde {formatearPrecio(v.precio_solo)}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      <fieldset ref={opcionesRef} className="flex scroll-mt-24 flex-col gap-3">
        <legend className="mb-3 text-[1.375rem] font-bold">
          {varias ? "2. ¿Cómo lo quiere?" : "¿Cómo lo quiere?"}
        </legend>
        {OPCIONES.map((o) => {
          const precioOpcion = o.valor === "solo" ? variante.precio_solo : variante.precio_instalado;
          return (
            <label key={o.valor} className={tarjeta}>
              <input
                type="radio"
                name={`${id}-opcion`}
                value={o.valor}
                checked={opcion === o.valor}
                onChange={() => {
                  setOpcion(o.valor);
                  setFalta(false);
                }}
                aria-describedby={`${id}-${o.valor}`}
                className={radio}
              />
              <span className="flex flex-1 flex-col gap-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-xl font-bold">{o.titulo}</span>
                  <span className="text-xl font-bold">{formatearPrecio(precioOpcion)}</span>
                </span>
                <span id={`${id}-${o.valor}`}>{o.detalle}</span>
              </span>
            </label>
          );
        })}
        {falta && (
          <p role="alert" className="rounded-xl border-2 border-texto bg-etiqueta px-4 py-3 font-bold">
            Primero elija cómo lo quiere: instalado en su casa o solo el producto.
          </p>
        )}
      </fieldset>

      {/* Resumen y cotizar */}
      <div className="flex flex-col gap-4 rounded-[20px] border border-texto/15 p-5">
        <p aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-x-4">
          {precio !== null ? (
            <>
              <span className="text-xl">Total</span>
              <span>
                <span className="text-h2 font-bold">{formatearPrecio(precio)}</span>{" "}
                <span>IVA incluido</span>
              </span>
            </>
          ) : (
            <span>Elija una opción para ver el total.</span>
          )}
        </p>
        {botonCotizar("w-full")}
        <p>Se abre WhatsApp con su consulta ya escrita. Solo tiene que enviarla.</p>
        {fueraDeHorario && (
          <p className="flex gap-2 rounded-xl bg-seccion px-4 py-3">
            <IconoReloj className="mt-0.5" />
            Ahora estamos fuera de horario. Le responderemos el próximo día hábil desde las 9:00.
          </p>
        )}
      </div>

      {/* Barra fija de la ficha (reemplaza a la barra general, RF-07) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-texto/10 bg-fondo/95 shadow-[0_-6px_24px_-12px_rgb(31_42_68/0.35)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3">
          <p className="flex flex-col leading-tight lg:mr-auto">
            <span>{precio !== null ? "Total" : "Desde"}</span>
            <span className="text-xl font-bold">
              {formatearPrecio(precio ?? Math.min(...variantes.map((v) => v.precio_solo)))}
            </span>
          </p>
          {botonCotizar("flex-1 lg:flex-none", true)}
        </div>
      </div>
    </div>
  );
}
