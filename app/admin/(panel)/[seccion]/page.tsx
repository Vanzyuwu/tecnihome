import { notFound } from "next/navigation";
import { Mensaje } from "@/components/admin/Campo";
import { SECCIONES_PANEL } from "@/components/admin/secciones";
import { requireAdmin } from "@/lib/auth";

/**
 * Página provisoria para las secciones del panel que se construyen en las
 * partes siguientes (productos, textos, reseñas, cotizaciones, apariencia).
 * Cuando cada una exista con su propia carpeta, esa ruta tiene prioridad.
 */
/** Privado y por sesión: se arma en cada visita, sin validar navegación instantánea. */
export const instant = false;

export default async function SeccionEnConstruccion({ params }: PageProps<"/admin/[seccion]">) {
  await requireAdmin();
  const { seccion } = await params;
  const datos = SECCIONES_PANEL.find((s) => s.href === `/admin/${seccion}`);
  if (!datos) notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo-1">{datos.texto}</h1>
      <Mensaje tipo="info">Esta sección se está construyendo y estará lista pronto.</Mensaje>
    </div>
  );
}
