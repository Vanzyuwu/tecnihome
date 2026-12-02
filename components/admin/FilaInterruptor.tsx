"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/switch";

/**
 * Interruptor del panel con su texto siempre visible (docs/05 §2.4).
 * Toda la fila se puede tocar (48 px de alto o más) y dice "Sí"/"No"
 * además del color, para no depender solo de él.
 */
export function FilaInterruptor({
  texto,
  ayuda,
  activo,
  alCambiar,
  deshabilitado,
  error,
}: {
  texto: string;
  ayuda?: string;
  activo: boolean;
  alCambiar: (valor: boolean) => void;
  deshabilitado?: boolean;
  error?: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="-mx-2 flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-boton px-2 py-2 hover:bg-panel"
      >
        <span className="flex flex-col">
          <span>{texto}</span>
          {ayuda && <span className="text-muted-foreground">{ayuda}</span>}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <span aria-hidden="true" className="w-7 text-right font-bold">
            {activo ? "Sí" : "No"}
          </span>
          <Switch
            id={id}
            checked={activo}
            onCheckedChange={alCambiar}
            disabled={deshabilitado}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="font-bold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
