"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** Selector del mes a mostrar (por defecto, el actual). Cambia la URL: ?mes=2026-12. */
export function SelectorMes({ meses, actual }: { meses: { valor: string; nombre: string }[]; actual: string }) {
  const router = useRouter();
  const [cargando, iniciar] = useTransition();
  return (
    <div className="flex flex-col gap-2 sm:w-72">
      <label htmlFor="selector-mes" className="font-bold">
        Mes
      </label>
      <Select
        value={actual}
        disabled={cargando}
        onValueChange={(v) => iniciar(() => router.push(v === meses[0].valor ? "/admin/cotizaciones" : `/admin/cotizaciones?mes=${v}`))}
      >
        <SelectTrigger id="selector-mes" aria-busy={cargando}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {meses.map((m) => (
            <SelectItem key={m.valor} value={m.valor}>
              {m.nombre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
