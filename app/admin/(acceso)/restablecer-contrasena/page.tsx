import Link from "next/link";
import { Mensaje } from "@/components/admin/Campo";
import { FormularioCorreo, FormularioNueva } from "./Formularios";

/**
 * Restablecer contraseña (RF-16). Fuera del proxy.
 * Paso 1: pedir el link por correo. Paso 2 (al volver del correo, ya con
 * sesión de recuperación): escribir la contraseña nueva.
 */
/** Lee el aviso de la URL en cada visita; no se valida como navegación instantánea. */
export const instant = false;

export default async function PaginaRestablecer({ searchParams }: PageProps<"/admin/restablecer-contrasena">) {
  const { paso, error } = await searchParams;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo-1">{paso === "nueva" ? "Crear contraseña nueva" : "Olvidé mi contraseña"}</h1>
      {error === "link" && <Mensaje tipo="error">El link expiró o ya se usó. Pida uno nuevo aquí abajo.</Mensaje>}
      {paso === "nueva" ? <FormularioNueva /> : <FormularioCorreo />}
      <Link href="/admin/login" className="inline-flex min-h-12 w-fit items-center text-primary underline underline-offset-4">
        Volver a entrar al panel
      </Link>
    </div>
  );
}
