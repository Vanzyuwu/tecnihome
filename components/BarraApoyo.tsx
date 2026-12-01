import { cn } from "cn";
import type { ReactNode } from "react";

/**
 * "La barra de apoyo": el detalle gráfico propio de Tecnihome.
 * Una línea gruesa con dos anillos en los extremos, como una barra de
 * seguridad vista de frente. Se repite bajo los títulos de sección, en el
 * borde de las tarjetas, uniendo los pasos de "Cómo funciona" y bajo el
 * link del menú al pasar el mouse. Es decorativa: se oculta a lectores de
 * pantalla.
 */
export function BarraApoyo({
  vertical = false,
  className,
}: {
  vertical?: boolean;
  className?: string;
}) {
  const anillo =
    "before:absolute before:size-4 before:rounded-full before:border-[3px] before:border-primary before:bg-background after:absolute after:size-4 after:rounded-full after:border-[3px] after:border-primary after:bg-background";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative block rounded-full bg-primary",
        anillo,
        vertical
          ? "w-1.5 before:-top-1 before:left-1/2 before:-translate-x-1/2 after:-bottom-1 after:left-1/2 after:-translate-x-1/2"
          : "h-1.5 before:top-1/2 before:-left-1 before:-translate-y-1/2 after:top-1/2 after:-right-1 after:-translate-y-1/2",
        className
      )}
    />
  );
}

/** Título de sección con la barra de apoyo debajo. */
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
    <div className="flex max-w-[42rem] flex-col gap-3">
      <h2 id={id} className={cn("titulo-2", claro && "text-white!")}>
        {children}
      </h2>
      <BarraApoyo className="ml-1 w-16" />
      {bajada && <p className="pt-1">{bajada}</p>}
    </div>
  );
}
