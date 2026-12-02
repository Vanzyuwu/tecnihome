import { EncabezadoPagina } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import { ESPACIOS_FOTO } from "@/lib/contenido";
import { FOTO_CATALOGO, FOTO_CONTACTO, FOTO_ENVIOS, FOTO_PORTADA } from "@/lib/datos-ejemplo";
import { urlPublica } from "@/lib/storage";
import { esTema, TEMA_POR_DEFECTO } from "@/lib/temas";
import { EditorApariencia, type EspacioPanel } from "./EditorApariencia";

/** Apariencia (RF-25, docs/05 §2.9): colores de la página y sus 4 fotos grandes. */
export const instant = false;

const ESPACIOS: Record<(typeof ESPACIOS_FOTO)[number], { nombre: string; donde: string; provisoria: string }> = {
  portada: { nombre: "Foto grande del inicio", donde: "Arriba de todo en el inicio, detrás del título.", provisoria: FOTO_PORTADA.src },
  productos: { nombre: "Banner de Productos", donde: "Arriba de la página «Productos y precios».", provisoria: FOTO_CATALOGO.src },
  envios: { nombre: "Banner de Envíos", donde: "Arriba de «Envíos, instalación y pagos».", provisoria: FOTO_ENVIOS.src },
  contacto: { nombre: "Banner de Contacto", donde: "Arriba de la página «Contacto».", provisoria: FOTO_CONTACTO.src },
};

export default async function AparienciaPanel() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("configuracion")
    .select(
      "tema, foto_portada, foto_portada_descripcion, foto_productos, foto_productos_descripcion, foto_envios, foto_envios_descripcion, foto_contacto, foto_contacto_descripcion",
    )
    .eq("id", 1)
    .maybeSingle();
  const fila = (data ?? {}) as Record<string, string | null>;

  const espacios: EspacioPanel[] = ESPACIOS_FOTO.map((id) => {
    const ruta = fila[`foto_${id}`];
    return {
      id,
      ...ESPACIOS[id],
      url: ruta ? urlPublica("fotos", ruta) : ESPACIOS[id].provisoria,
      descripcion: ruta ? (fila[`foto_${id}_descripcion`] ?? "") : "",
      propia: Boolean(ruta),
    };
  });

  return (
    <>
      <EncabezadoPagina titulo="Apariencia" descripcion="Los colores de su página y sus fotos grandes. Los cambios se ven al tiro." />
      <EditorApariencia key={JSON.stringify(fila)} temaActual={esTema(fila.tema) ? fila.tema : TEMA_POR_DEFECTO} espacios={espacios} />
    </>
  );
}
