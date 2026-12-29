"use client";

import { useActionState } from "react";
import { Campo, Mensaje } from "@/components/admin/Campo";
import { Button } from "@/components/ui/button";
import { verificarCodigo, type EstadoFormulario } from "../acciones";

export function FormularioCodigo({ volver }: { volver: string }) {
  const [estado, accion, enviando] = useActionState<EstadoFormulario, FormData>(verificarCodigo, {});
  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      <input type="hidden" name="volver" value={volver} />
      {estado.error && <Mensaje tipo="error">{estado.error}</Mensaje>}
      <Campo
        id="codigo"
        name="codigo"
        etiqueta="Código de 6 números"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={7}
        autoFocus
        required
        error={estado.errores?.codigo}
      />
      <Button type="submit" size="lg" disabled={enviando}>
        {enviando ? "Revisando…" : "Entrar"}
      </Button>
    </form>
  );
}
