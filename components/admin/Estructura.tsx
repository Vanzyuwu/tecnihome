import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Piezas comunes de las pantallas del panel (docs/05 §1), para que todas
 * se vean igual: encabezado de página y paneles blancos con título.
 */

/** Título de la pantalla, con "volver" opcional arriba y acciones a la derecha. */
export function EncabezadoPagina({
  titulo,
  descripcion,
  volver,
  acciones,
  insignias,
}: {
  titulo: string;
  descripcion?: ReactNode;
  volver?: { href: string; texto: string };
  acciones?: ReactNode;
  insignias?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      {volver && (
        <Link
          href={volver.href}
          className="-ml-2 inline-flex min-h-12 w-fit items-center gap-1 rounded-boton px-2 text-texto hover:bg-background"
        >
          <ChevronLeftIcon aria-hidden="true" className="size-6 text-primary" />
          {volver.texto}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-h1 leading-tight font-bold text-texto">{titulo}</h1>
            {insignias}
          </div>
          {descripcion && <p className="max-w-[65ch] text-muted-foreground">{descripcion}</p>}
        </div>
        {acciones && <div className="flex shrink-0 flex-wrap gap-2">{acciones}</div>}
      </div>
    </div>
  );
}

/** Panel blanco con título y, si hace falta, una línea que explica para qué sirve. */
export function Panel({
  id,
  titulo,
  descripcion,
  acciones,
  children,
  peligro = false,
}: {
  id?: string;
  titulo?: string;
  descripcion?: ReactNode;
  acciones?: ReactNode;
  children: ReactNode;
  peligro?: boolean;
}) {
  const idTitulo = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={titulo ? idTitulo : undefined}
      className={`scroll-mt-24 rounded-tarjeta border bg-background p-5 shadow-[0_1px_2px_rgb(31_42_68/0.06)] sm:p-6 ${
        peligro ? "border-destructive/40" : "border-border"
      }`}
    >
      {titulo && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 id={idTitulo} className="text-h3 font-bold text-texto">
              {titulo}
            </h2>
            {descripcion && <p className="text-muted-foreground">{descripcion}</p>}
          </div>
          {acciones}
        </div>
      )}
      {children}
    </section>
  );
}
