"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Campo, Mensaje } from "@/components/admin/Campo";
import { Button } from "@/components/ui/button";
import { iniciarSesion, type EstadoFormulario } from "../acciones";

export function FormularioLogin({ volver }: { volver: string }) {
  const [estado, accion, enviando] = useActionState<EstadoFormulario, FormData>(iniciarSesion, {});
  const [verContrasena, setVerContrasena] = useState(false);

  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      <input type="hidden" name="volver" value={volver} />
      {estado.error && <Mensaje tipo="error">{estado.error}</Mensaje>}
      <Campo id="correo" name="correo" type="email" etiqueta="Correo" autoComplete="email" required error={estado.errores?.correo} />
      <Campo
        id="contrasena"
        name="contrasena"
        type={verContrasena ? "text" : "password"}
        etiqueta="Contraseña"
        autoComplete="current-password"
        required
        error={estado.errores?.contrasena}
        accesorio={
          <Button type="button" variant="contorno" className="min-h-14 shrink-0 px-4" onClick={() => setVerContrasena((v) => !v)} aria-pressed={verContrasena}>
            {verContrasena ? "Ocultar" : "Mostrar"}
          </Button>
        }
      />
      <Button type="submit" size="lg" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </Button>
      <Link href="/admin/restablecer-contrasena" className="inline-flex min-h-12 w-fit items-center text-primary underline underline-offset-4">
        Olvidé mi contraseña
      </Link>
    </form>
  );
}
