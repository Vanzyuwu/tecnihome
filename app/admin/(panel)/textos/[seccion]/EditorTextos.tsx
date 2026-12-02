"use client";

import { RotateCcwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { BarraGuardar } from "@/components/admin/BarraGuardar";
import { Panel } from "@/components/admin/Estructura";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SECCIONES_TEXTOS, type DefTexto } from "@/lib/textos";
import { guardarTextos } from "../acciones";

/**
 * Edita los textos de una sección. Cada campo dice dónde aparece, cuenta
 * las letras ("55 de 70") y avisa en palabras si se pasa. "Volver al texto
 * original" lo repone aquí; se guarda con "Guardar cambios".
 */
export function EditorTextos({ seccionId, iniciales }: { seccionId: string; iniciales: Record<string, string> }) {
  const router = useRouter();
  const seccion = SECCIONES_TEXTOS.find((s) => s.id === seccionId)!;
  const [valores, setValores] = useState(iniciales);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [guardando, iniciar] = useTransition();
  const cambios = seccion.textos.some((d) => valores[d.clave] !== iniciales[d.clave]);
  const pasados = seccion.textos.some((d) => valores[d.clave].length > d.limite);

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (pasados) {
      toast.error("Hay un texto que se pasa del largo permitido. Acórtelo para poder guardar.");
      return;
    }
    iniciar(async () => {
      const r = await guardarTextos(seccionId, valores);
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
      <Panel>
        <div className="flex flex-col divide-y divide-border">
          {seccion.textos.map((def) => (
            <CampoEditable
              key={def.clave}
              def={def}
              valor={valores[def.clave]}
              error={errores[def.clave]}
              alCambiar={(v) => {
                setValores((vs) => ({ ...vs, [def.clave]: v }));
                setErrores((es) => ({ ...es, [def.clave]: "" }));
              }}
            />
          ))}
        </div>
      </Panel>
      <BarraGuardar visible={cambios} guardando={guardando} alDescartar={() => setValores(iniciales)} />
    </form>
  );
}

function CampoEditable({ def, valor, error, alCambiar }: { def: DefTexto; valor: string; error?: string; alCambiar: (v: string) => void }) {
  const id = `texto-${def.clave.replace(/\./g, "-")}`;
  const pasado = valor.length - def.limite;
  const largo = def.limite > 80 || def.lineas;
  const esOriginal = valor === def.porDefecto;
  const problema = error || (pasado > 0 ? `Se pasó por ${pasado} ${pasado === 1 ? "letra" : "letras"}.` : "");
  const descripciones = [def.ayuda && `${id}-ayuda`, `${id}-contador`].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-2 py-6 first:pt-0 last:pb-0">
      <label htmlFor={id} className="font-bold">
        {def.nombre}
      </label>
      {def.ayuda && (
        <p id={`${id}-ayuda`} className="-mt-1 text-muted-foreground">
          {def.ayuda}
        </p>
      )}
      {largo ? (
        <Textarea
          id={id}
          rows={def.lineas ? 4 : 3}
          value={valor}
          aria-invalid={problema ? true : undefined}
          aria-describedby={descripciones}
          onChange={(e) => alCambiar(e.target.value)}
          className={problema ? "border-destructive" : undefined}
        />
      ) : (
        <Input
          id={id}
          value={valor}
          aria-invalid={problema ? true : undefined}
          aria-describedby={descripciones}
          onChange={(e) => alCambiar(e.target.value)}
          className={problema ? "border-destructive" : undefined}
        />
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p id={`${id}-contador`} className={problema ? "font-bold text-destructive" : "text-muted-foreground"}>
          {problema || `${valor.length} de ${def.limite} letras`}
        </p>
        {!esOriginal && (
          <Button type="button" variant="fantasma" className="px-3" onClick={() => alCambiar(def.porDefecto)}>
            <RotateCcwIcon aria-hidden="true" />
            Volver al texto original
          </Button>
        )}
      </div>
    </div>
  );
}
