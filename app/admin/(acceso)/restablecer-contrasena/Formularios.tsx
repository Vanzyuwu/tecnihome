"use client";

import { useActionState } from "react";
import { Campo, Mensaje } from "@/components/admin/Campo";
import { Button } from "@/components/ui/button";
import { enviarLinkRestablecer, guardarContrasenaNueva, type EstadoFormulario } from "../acciones";

/** Paso 1: pedir el link por correo. */
export function FormularioCorreo() {
  const [estado, accion, enviando] = useActionState<EstadoFormulario, FormData>(enviarLinkRestablecer, {});
  if (estado.ok) return <Mensaje tipo="exito">{estado.ok}</Mensaje>;
  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      <p>Escriba su correo y le mandamos un link para crear una contraseña nueva.</p>
      <Campo id="correo" name="correo" type="email" etiqueta="Correo" autoComplete="email" required error={estado.errores?.correo} />
      <Button type="submit" size="lg" disabled={enviando}>
        {enviando ? "Enviando…" : "Enviar link"}
      </Button>
    </form>
  );
}

/** Paso 2: escribir la contraseña nueva. */
export function FormularioNueva({ pideCodigo }: { pideCodigo: boolean }) {
  const [estado, accion, enviando] = useActionState<EstadoFormulario, FormData>(guardarContrasenaNueva, {});
  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      {estado.error && <Mensaje tipo="error">{estado.error}</Mensaje>}
      <Campo
        id="contrasena"
        name="contrasena"
        type="password"
        etiqueta="Contraseña nueva"
        ayuda="Use 12 letras o números como mínimo. Puede ser una frase, por ejemplo: barras para el baño 2026."
        autoComplete="new-password"
        required
        error={estado.errores?.contrasena}
      />
      <Campo id="repetir" name="repetir" type="password" etiqueta="Repita la contraseña" autoComplete="new-password" required error={estado.errores?.repetir} />
      {pideCodigo && (
        <Campo
          id="codigo"
          name="codigo"
          etiqueta="Código de su celular"
          ayuda="Los 6 números que muestra la app donde registró el panel."
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          required
          error={estado.errores?.codigo}
        />
      )}
      <Button type="submit" size="lg" disabled={enviando}>
        {enviando ? "Guardando…" : "Guardar contraseña"}
      </Button>
    </form>
  );
}
