"use client";

import { BathIcon, ChevronRightIcon, CircleHelpIcon, RotateCcwIcon, ShowerHeadIcon, ToiletIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import type { Producto } from "@/lib/productos-tipos";
import { formatearPrecio } from "@/lib/precios";
import { linkConMensaje, linkCotizacion, MENSAJE_ASESORIA } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { ImagenProducto } from "./ImagenProducto";

/**
 * Orientador (idea tomada de mentoracare.cl): una pregunta por pantalla,
 * con pocas opciones, y al final una recomendación que cotiza directo.
 * Recorrido más corto: "En el WC" + "Cotizar instalada" = 2 toques.
 */

type Paso = { tipo: "donde" } | { tipo: "tina" } | { tipo: "resultado"; slug: string };

type Opcion = { texto: string; icono: ReactNode; ir: Paso | "asesoria" };

const ICONO = "size-7 shrink-0 text-primary";

const PREGUNTA_DONDE: Opcion[] = [
  { texto: "En el WC", icono: <ToiletIcon aria-hidden="true" className={ICONO} />, ir: { tipo: "resultado", slug: "barra-de-bano" } },
  { texto: "En la ducha", icono: <ShowerHeadIcon aria-hidden="true" className={ICONO} />, ir: { tipo: "resultado", slug: "barra-de-bano" } },
  { texto: "En la tina", icono: <BathIcon aria-hidden="true" className={ICONO} />, ir: { tipo: "tina" } },
  { texto: "No estoy seguro", icono: <CircleHelpIcon aria-hidden="true" className={ICONO} />, ir: "asesoria" },
];

const PREGUNTA_TINA: Opcion[] = [
  { texto: "Pasar la pierna por el borde de la tina", icono: <BathIcon aria-hidden="true" className={ICONO} />, ir: { tipo: "resultado", slug: "rebaje-de-tina" } },
  { texto: "Afirmarse al entrar o salir, sin que estorbe", icono: <BathIcon aria-hidden="true" className={ICONO} />, ir: { tipo: "resultado", slug: "barra-plegable-para-tina" } },
];

const TRANSICION = {
  entrando: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
  saliendo: { opacity: 0, y: -8 },
};

const opcionEstilo =
  "flex h-full min-h-16 w-full items-center gap-4 rounded-tarjeta border-2 border-border bg-background px-5 py-3 text-left text-xl transition-[border-color,background-color,transform] duration-150 hover:border-primary hover:bg-secondary active:scale-[0.99]";

export function Orientador({ productos }: { productos: Producto[] }) {
  const [paso, setPaso] = useState<Paso>({ tipo: "donde" });
  const tituloRef = useRef<HTMLHeadingElement>(null);
  // Al cambiar de paso, el foco va al título nuevo (lectores de pantalla y
  // teclado). Se hace al terminar de aparecer, porque antes el título nuevo
  // todavía no existe (primero sale el paso anterior).
  const enfocarAlAparecer = useRef(false);
  function irA(siguiente: Paso) {
    enfocarAlAparecer.current = true;
    setPaso(siguiente);
  }
  function alTerminarDeAparecer(animacion: unknown) {
    // Solo cuenta cuando termina de ENTRAR (la salida del paso anterior también avisa).
    if (animacion !== "visible" || !enfocarAlAparecer.current) return;
    enfocarAlAparecer.current = false;
    tituloRef.current?.focus();
  }

  const producto = paso.tipo === "resultado" ? productos.find((p) => p.slug === paso.slug) : undefined;

  return (
    <div className="rounded-imagen border border-border bg-background p-5 shadow-[0_12px_40px_-24px_rgb(31_42_68/0.35)] sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={paso.tipo === "resultado" ? paso.slug : paso.tipo}
          variants={TRANSICION}
          initial="entrando"
          animate="visible"
          exit="saliendo"
          onAnimationComplete={alTerminarDeAparecer}
          className="flex flex-col gap-5"
        >
          {paso.tipo !== "resultado" && (
            <>
              <div className="flex flex-col gap-1">
                <p className="text-primary">Pregunta {paso.tipo === "donde" ? 1 : 2} de 2</p>
                <h3 ref={tituloRef} tabIndex={-1} className="titulo-3 outline-none">
                  {paso.tipo === "donde" ? "¿Dónde necesita apoyo?" : "En la tina, ¿qué le cuesta más?"}
                </h3>
              </div>
              <ul className={`grid gap-3 sm:grid-cols-2 ${paso.tipo === "donde" ? "lg:grid-cols-4" : ""}`}>
                {(paso.tipo === "donde" ? PREGUNTA_DONDE : PREGUNTA_TINA).map((o) => (
                  <li key={o.texto}>
                    {o.ir === "asesoria" ? (
                      <a href={linkConMensaje(MENSAJE_ASESORIA)} data-clic-tipo="asesoria" target="_blank" rel="noopener noreferrer" className={opcionEstilo}>
                        {o.icono}
                        <span className="flex-1">{o.texto}</span>
                        <span className="text-whatsapp">
                          <IconoWhatsApp tamano={26} />
                        </span>
                        <span className="sr-only">(se abre WhatsApp para que le orientemos)</span>
                      </a>
                    ) : (
                      <button type="button" onClick={() => irA(o.ir as Paso)} className={opcionEstilo}>
                        {o.icono}
                        <span className="flex-1">{o.texto}</span>
                        <ChevronRightIcon aria-hidden="true" className="size-6 shrink-0 text-primary" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {paso.tipo === "tina" && (
                <Button variant="link" className="self-start px-0" onClick={() => irA({ tipo: "donde" })}>
                  <RotateCcwIcon aria-hidden="true" />
                  Volver a la pregunta anterior
                </Button>
              )}
            </>
          )}

          {producto && <Resultado producto={producto} tituloRef={tituloRef} alReiniciar={() => irA({ tipo: "donde" })} />}
        </m.div>
      </AnimatePresence>
    </div>
  );
}

function Resultado({
  producto,
  tituloRef,
  alReiniciar,
}: {
  producto: Producto;
  tituloRef: RefObject<HTMLHeadingElement | null>;
  alReiniciar: () => void;
}) {
  const varias = producto.variantes.length > 1;
  const v = producto.variantes[0];

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_3fr] md:items-center">
      <div className="aspect-[16/10] overflow-hidden rounded-tarjeta bg-neutro">
        <ImagenProducto producto={producto} sizes="(min-width: 768px) 40vw, 100vw" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-primary">Le recomendamos</p>
          <h3 ref={tituloRef} tabIndex={-1} className="titulo-3 outline-none">
            {producto.nombre}
          </h3>
          <p>{producto.descripcion}</p>
        </div>

        {varias ? (
          // Con varios tamaños, primero se elige el tamaño en la ficha.
          <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <Link href={`/productos/${producto.slug}`}>Ver tamaños y cotizar</Link>
          </Button>
        ) : (
          <div className="flex flex-col gap-3">
            <Button asChild variant="whatsapp" size="lg" className="w-full justify-between gap-3 py-3 text-left whitespace-normal">
              <a
                href={linkCotizacion(producto, null, "instalado", v.precio_instalado)}
                data-clic-tipo="producto"
                data-clic-producto={producto.id}
                data-clic-variante={v.id}
                data-clic-opcion="instalado"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="flex items-center gap-2">
                  <IconoWhatsApp />
                  Cotizar instalado
                </span>
                <span className="precio">{formatearPrecio(v.precio_instalado)}</span>
                <span className="sr-only">(se abre WhatsApp)</span>
              </a>
            </Button>
            <Button asChild variant="whatsappContorno" size="lg" className="w-full justify-between gap-3 py-3 text-left whitespace-normal">
              <a
                href={linkCotizacion(producto, null, "solo", v.precio_solo)}
                data-clic-tipo="producto"
                data-clic-producto={producto.id}
                data-clic-variante={v.id}
                data-clic-opcion="solo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="flex items-center gap-2">
                  <IconoWhatsApp />
                  Cotizar solo el producto
                </span>
                <span className="precio">{formatearPrecio(v.precio_solo)}</span>
                <span className="sr-only">(se abre WhatsApp)</span>
              </a>
            </Button>
            <p>Instalado: solo Región Metropolitana. Precios con IVA incluido.</p>
          </div>
        )}

        <div className="flex flex-wrap gap-x-6">
          <Button asChild variant="link" className="px-0">
            <Link href={`/productos/${producto.slug}`}>Ver detalle del producto</Link>
          </Button>
          <Button variant="link" className="px-0" onClick={alReiniciar}>
            <RotateCcwIcon aria-hidden="true" />
            Volver a empezar
          </Button>
        </div>
      </div>
    </div>
  );
}
