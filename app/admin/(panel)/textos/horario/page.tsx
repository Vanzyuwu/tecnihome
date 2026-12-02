import { EncabezadoPagina } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import { HORARIO_POR_DEFECTO } from "@/lib/horario";
import { EditorHorario } from "./EditorHorario";

/** Horario de atención (docs/05 §2.6): días y horas, con vista previa. */
export const instant = false;

export default async function HorarioPanel() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("configuracion").select("dias_atencion, hora_inicio, hora_termino").eq("id", 1).maybeSingle();
  const horario = data
    ? { dias: data.dias_atencion as number[], inicio: String(data.hora_inicio).slice(0, 5), termino: String(data.hora_termino).slice(0, 5) }
    : HORARIO_POR_DEFECTO;

  return (
    <>
      <EncabezadoPagina
        volver={{ href: "/admin/textos", texto: "Textos" }}
        titulo="Horario de atención"
        descripcion="Se muestra en toda la página, y fuera de este horario la ficha avisa que responderá después."
      />
      <EditorHorario key={JSON.stringify(horario)} iniciales={horario} />
    </>
  );
}
