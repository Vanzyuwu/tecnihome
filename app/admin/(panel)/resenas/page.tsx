import { EncabezadoPagina } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import { ListaResenas, type ResenaPanel } from "./ListaResenas";

/** Reseñas (RF-31, docs/05 §2.7): agregar, editar, ocultar y borrar. */
export const instant = false;

export default async function ResenasPanel() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("resenas")
    .select("id, nombre, comuna, texto, visible")
    .order("creado_en", { ascending: false });

  return (
    <>
      <EncabezadoPagina
        titulo="Reseñas"
        descripcion="Opiniones de sus clientes. Se muestran en el inicio, las más nuevas primero. Si no hay ninguna visible, la sección no aparece."
      />
      <ListaResenas iniciales={(data ?? []) as ResenaPanel[]} errorCarga={Boolean(error)} />
    </>
  );
}
