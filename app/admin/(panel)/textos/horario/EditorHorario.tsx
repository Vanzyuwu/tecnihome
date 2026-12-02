"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { BarraGuardar } from "@/components/admin/BarraGuardar";
import { Panel } from "@/components/admin/Estructura";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hora, NOMBRES_DIAS, textoHorario, type Horario } from "@/lib/horario";
import { guardarHorario } from "../acciones";

/** Horas cada media hora, de 6:00 a 23:30. */
const HORAS = Array.from({ length: 36 }, (_, i) => {
  const total = 6 * 60 + i * 30;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${total % 60 === 0 ? "00" : "30"}`;
});

export function EditorHorario({ iniciales }: { iniciales: Horario }) {
  const router = useRouter();
  const [h, setH] = useState(iniciales);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [guardando, iniciar] = useTransition();
  const cambios = JSON.stringify(h) !== JSON.stringify(iniciales);
  const valido = h.dias.length > 0 && h.termino > h.inicio;

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    iniciar(async () => {
      const r = await guardarHorario(h);
      if (!r.ok) {
        setErrores(r.errores ?? {});
        toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
        return;
      }
      setErrores({});
      toast.success(r.mensaje);
      router.refresh();
    });
  }

  return (
    <form onSubmit={guardar} noValidate className={cambios ? "pb-28" : undefined}>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex flex-col gap-6">
          <Panel titulo="Días de atención">
            <fieldset aria-describedby={errores.dias ? "error-dias" : undefined}>
              <legend className="sr-only">Días de atención</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {NOMBRES_DIAS.map((nombre, i) => {
                  const dia = i + 1;
                  const marcado = h.dias.includes(dia);
                  return (
                    <label
                      key={dia}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-boton border-2 px-4 capitalize transition-colors duration-150 ${
                        marcado ? "border-primary bg-primary/5" : "border-border hover:border-input"
                      }`}
                    >
                      <Checkbox
                        checked={marcado}
                        onCheckedChange={(v) =>
                          setH((x) => ({ ...x, dias: v === true ? [...x.dias, dia].sort((a, b) => a - b) : x.dias.filter((d) => d !== dia) }))
                        }
                      />
                      {nombre}
                    </label>
                  );
                })}
              </div>
              {(errores.dias || h.dias.length === 0) && (
                <p id="error-dias" className="mt-3 font-bold text-destructive">
                  {errores.dias || "Marque al menos un día de atención."}
                </p>
              )}
            </fieldset>
          </Panel>

          <Panel titulo="Horas de atención">
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectorHora id="inicio" etiqueta="Desde" valor={h.inicio} alCambiar={(v) => setH((x) => ({ ...x, inicio: v }))} />
              <SelectorHora id="termino" etiqueta="Hasta" valor={h.termino} alCambiar={(v) => setH((x) => ({ ...x, termino: v }))} />
            </div>
            {(errores.termino || h.termino <= h.inicio) && (
              <p className="mt-3 font-bold text-destructive">{errores.termino || "La hora de término debe ser después de la de inicio."}</p>
            )}
          </Panel>
        </div>

        <Panel titulo="Así se verá" descripcion="En el encabezado, el pie de página y Contacto.">
          <p className="rounded-boton bg-panel px-4 py-4 text-xl font-bold" aria-live="polite">
            {valido ? textoHorario(h) : "Complete el horario para verlo."}
          </p>
          <p className="mt-4 text-muted-foreground">
            Si cambia los días, revise también la pregunta frecuente «¿Atienden los fines de semana?».
          </p>
        </Panel>
      </div>
      <BarraGuardar visible={cambios} guardando={guardando} alDescartar={() => setH(iniciales)} />
    </form>
  );
}

function SelectorHora({ id, etiqueta, valor, alCambiar }: { id: string; etiqueta: string; valor: string; alCambiar: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-bold">
        {etiqueta}
      </label>
      <Select value={valor} onValueChange={alCambiar}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-80">
          {HORAS.map((t) => (
            <SelectItem key={t} value={t}>
              {hora(t)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
