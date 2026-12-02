import { ExternalLinkIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { EncabezadoPagina } from "@/components/admin/Estructura";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth";
import { SECCIONES_TEXTOS } from "@/lib/textos";
import { EditorTextos } from "./EditorTextos";

/** Editar una sección de textos (docs/05 §2.6, ejemplo "Portada"). */
export const instant = false;

export default async function EditarSeccionTextos({ params }: PageProps<"/admin/textos/[seccion]">) {
  const { supabase } = await requireAdmin();
  const { seccion: idSeccion } = await params;
  const seccion = SECCIONES_TEXTOS.find((s) => s.id === idSeccion);
  if (!seccion) notFound();

  const { data } = await supabase
    .from("textos")
    .select("clave, valor")
    .in(
      "clave",
      seccion.textos.map((d) => d.clave),
    );
  const guardados = Object.fromEntries((data ?? []).map((t) => [t.clave, t.valor]));
  const valores = Object.fromEntries(seccion.textos.map((d) => [d.clave, guardados[d.clave] ?? d.porDefecto]));

  return (
    <>
      <EncabezadoPagina
        volver={{ href: "/admin/textos", texto: "Textos" }}
        titulo={`${seccion.titulo}${seccion.titulo === "Textos de la página" ? ` · ${seccion.pagina}` : ""}`}
        descripcion={`Página: ${seccion.pagina}. Solo texto: los saltos de línea se respetan.`}
        acciones={
          <Button asChild variant="suave">
            <a href={seccion.verEn} target="_blank" rel="noopener noreferrer">
              <ExternalLinkIcon aria-hidden="true" />
              Ver en la página
              <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
          </Button>
        }
      />
      <EditorTextos key={JSON.stringify(valores)} seccionId={seccion.id} iniciales={valores} />
    </>
  );
}
