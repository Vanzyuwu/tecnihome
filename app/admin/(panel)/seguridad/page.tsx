import { EncabezadoPagina } from "@/components/admin/Estructura";
import { celularesRegistrados, requireAdmin } from "@/lib/auth";
import { Celulares } from "./Celulares";

/** Seguridad (tarea 2.3): verificación en dos pasos con el celular. */
export const instant = false;

export default async function SeguridadPanel() {
  const { user } = await requireAdmin();
  const celulares = celularesRegistrados(user).map((f) => ({
    id: f.id,
    nombre: f.friendly_name || "Celular",
    desde: new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "America/Santiago" }).format(new Date(f.created_at)),
  }));

  return (
    <>
      <EncabezadoPagina
        titulo="Seguridad"
        descripcion="Con la verificación en dos pasos, para entrar se necesita la contraseña y un código de su celular. Así nadie entra aunque adivine la contraseña."
      />
      <Celulares celulares={celulares} />
    </>
  );
}
