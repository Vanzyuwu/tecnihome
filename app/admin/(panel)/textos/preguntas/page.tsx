import { EncabezadoPagina } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import type { Pregunta } from "@/lib/textos";
import { ListaPreguntas } from "./ListaPreguntas";

/** Preguntas frecuentes del inicio (docs/05 §2.6). */
export const instant = false;

export default async function PreguntasPanel() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("preguntas_frecuentes")
    .select("id, pregunta, respuesta, orden, visible, enlace")
    .order("orden")
    .order("id");

  return (
    <>
      <EncabezadoPagina
        volver={{ href: "/admin/textos", texto: "Textos" }}
        titulo="Preguntas frecuentes"
        descripcion="Aparecen en el inicio, en este orden. Ocultar una la saca de la página sin borrarla."
      />
      <ListaPreguntas iniciales={(data ?? []) as Pregunta[]} errorCarga={Boolean(error)} />
    </>
  );
}
