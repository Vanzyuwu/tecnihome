import { Mensaje } from "@/components/admin/Campo";
import { FormularioLogin } from "./FormularioLogin";

/** Ingreso al panel (RF-15). Fuera del proxy. */
const AVISOS: Record<string, { tipo: "exito" | "error" | "info"; texto: string }> = {
  permiso: { tipo: "error", texto: "Esta cuenta no tiene acceso al panel." },
  configuracion: { tipo: "error", texto: "El panel todavía no está configurado. Avísele a quien hizo la página." },
  salio: { tipo: "exito", texto: "Cerró sesión. Hasta pronto." },
};

/** Lee el aviso de la URL en cada visita; no se valida como navegación instantánea. */
export const instant = false;

export default async function PaginaLogin({ searchParams }: PageProps<"/admin/login">) {
  const parametros = await searchParams;
  const clave = (parametros.error ?? parametros.aviso) as string | undefined;
  const aviso = clave ? AVISOS[clave] : undefined;
  const volver = typeof parametros.volver === "string" ? parametros.volver : "";

  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo-1">Entrar al panel</h1>
      {aviso && <Mensaje tipo={aviso.tipo}>{aviso.texto}</Mensaje>}
      <FormularioLogin volver={volver} />
    </div>
  );
}
