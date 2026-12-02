import { notFound } from "next/navigation";
import { EncabezadoPagina, Panel } from "@/components/admin/Estructura";
import { SECCIONES_PANEL } from "@/components/admin/secciones";
import { requireAdmin } from "@/lib/auth";

/**
 * Página provisoria para las secciones del panel que se construyen en las
 * partes siguientes (textos, reseñas, cotizaciones, apariencia).
 * Cuando cada una exista con su propia carpeta, esa ruta tiene prioridad.
 */
export const instant = false;

export default async function SeccionEnConstruccion({ params }: PageProps<"/admin/[seccion]">) {
  await requireAdmin();
  const { seccion } = await params;
  const datos = SECCIONES_PANEL.find((s) => s.href === `/admin/${seccion}`);
  if (!datos) notFound();

  return (
    <>
      <EncabezadoPagina titulo={datos.texto} descripcion={datos.detalle} />
      <Panel>
        <p>Esta sección se está construyendo y estará lista pronto.</p>
      </Panel>
    </>
  );
}
