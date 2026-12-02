import { cn } from "cn";
import type { ReactNode } from "react";

/** Título de sección (30 → 40 px, DESIGN.md) con su bajada opcional y, a la derecha, una acción. */
export function TituloSeccion({
  id,
  children,
  bajada,
  claro = false,
  accion,
}: {
  id?: string;
  children: ReactNode;
  bajada?: ReactNode;
  claro?: boolean;
  accion?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-[44rem] flex-col gap-3">
        <h2 id={id} className={cn("titulo-seccion", claro && "text-white!")}>
          {children}
        </h2>
        {bajada && <p className={cn("text-xl", claro ? "text-white/90" : "text-muted-foreground")}>{bajada}</p>}
      </div>
      {accion && <div className="shrink-0">{accion}</div>}
    </div>
  );
}
