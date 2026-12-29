"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Barra fija abajo cuando hay cambios sin guardar (docs/05 §1), con
 * "Descartar" y "Guardar cambios". Si sale de la página con cambios,
 * el navegador pregunta antes.
 */
export function BarraGuardar({
  visible,
  guardando,
  alDescartar,
  texto = "Tiene cambios sin guardar",
  textoBoton = "Guardar cambios",
}: {
  visible: boolean;
  guardando: boolean;
  alDescartar?: () => void;
  texto?: string;
  textoBoton?: string;
}) {
  useEffect(() => {
    if (!visible) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [visible]);

  if (!visible && !guardando) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 pb-(--insignia) border-t border-border bg-background/95 shadow-[0_-4px_16px_rgb(31_42_68/0.08)] backdrop-blur lg:left-72">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <p className="font-bold" role="status">
          {guardando ? "Guardando…" : texto}
        </p>
        <div className="flex flex-1 justify-end gap-2 sm:flex-none">
          {alDescartar && (
            <Button type="button" variant="fantasma" className="px-2 sm:px-5" disabled={guardando} onClick={alDescartar}>
              Descartar
            </Button>
          )}
          <Button type="submit" size="lg" disabled={guardando} className="flex-1 px-2 sm:flex-none sm:px-6">
            {guardando ? "Guardando…" : textoBoton}
          </Button>
        </div>
      </div>
    </div>
  );
}
