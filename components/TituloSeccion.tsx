import { cn } from "cn";
import type { ReactNode } from "react";

/** Título de sección (28 px) con su bajada opcional. */
export function TituloSeccion({
  id,
  children,
  bajada,
  claro = false,
}: {
  id?: string;
  children: ReactNode;
  bajada?: ReactNode;
  claro?: boolean;
}) {
  return (
    <div className="flex max-w-[42rem] flex-col gap-2">
      <h2 id={id} className={cn("titulo-2", claro && "text-white!")}>
        {children}
      </h2>
      {bajada && <p>{bajada}</p>}
    </div>
  );
}
