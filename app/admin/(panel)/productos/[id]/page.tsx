import { ExternalLinkIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { EncabezadoPagina, Panel } from "@/components/admin/Estructura";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth";
import { urlPublica } from "@/lib/storage";
import { AvisoAlCargar } from "../AvisoAlCargar";
import { EditorProducto, type DatosFormulario } from "../EditorProducto";
import { BorrarProducto } from "../ManualYBorrar";

/** Editar producto (docs/05 §2.5). */
export const instant = false;

type ProductoBase = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  material: string | null;
  medidas: string | null;
  zonas: string[];
  zona_otra: string | null;
  ideal_para: string[];
  ilustracion: string | null;
  agotado: boolean;
  destacado: boolean;
  activo: boolean;
  a_medida?: boolean;
  unidad_precio?: string | null;
  manual_pdf: string | null;
  variantes: { id: number; nombre: string; precio_solo: number | null; precio_instalado: number | null; precio_referencia?: number | null; carga_maxima_kg: number | null; orden: number }[];
  fotos_producto: { id: number; ruta: string; descripcion: string; es_principal: boolean; orden: number }[];
};

export default async function EditarProducto({ params, searchParams }: PageProps<"/admin/productos/[id]">) {
  const { supabase } = await requireAdmin();
  const [{ id }, { aviso }] = await Promise.all([params, searchParams]);
  if (!/^\d+$/.test(id)) notFound();

  const { data: p } = await supabase
    .from("productos")
    .select("*, variantes (*), fotos_producto (*)")
    .eq("id", Number(id))
    .returns<ProductoBase[]>()
    .maybeSingle();
  if (!p) notFound();

  const iniciales: DatosFormulario = {
    nombre: p.nombre,
    descripcion: p.descripcion,
    material: p.material ?? "",
    medidas: p.medidas ?? "",
    ideal_para: p.ideal_para.join(", "),
    zonas: p.zonas,
    zona_otra: p.zona_otra ?? "",
    hay_zona_otra: Boolean(p.zona_otra),
    ilustracion: p.ilustracion ?? "",
    agotado: p.agotado,
    destacado: p.destacado,
    activo: p.activo,
    a_medida: p.a_medida ?? false,
    unidad_precio: p.unidad_precio ?? "",
    variantes: [...p.variantes]
      .sort((a, b) => a.orden - b.orden || a.id - b.id)
      .map((v) => ({
        clave: String(v.id),
        id: v.id,
        nombre: v.nombre,
        precio_solo: v.precio_solo?.toLocaleString("es-CL") ?? "",
        precio_instalado: v.precio_instalado?.toLocaleString("es-CL") ?? "",
        precio_referencia: v.precio_referencia?.toLocaleString("es-CL") ?? "",
        carga_maxima_kg: v.carga_maxima_kg ? String(v.carga_maxima_kg) : "",
      })),
  };

  const fotos = [...p.fotos_producto]
    .sort((a, b) => Number(b.es_principal) - Number(a.es_principal) || a.orden - b.orden || a.id - b.id)
    .map((f) => ({ clave: String(f.id), id: f.id, url: urlPublica("fotos", f.ruta), descripcion: f.descripcion }));

  return (
    <>
      <EncabezadoPagina
        volver={{ href: "/admin/productos", texto: "Productos" }}
        titulo={p.nombre}
        insignias={
          <Badge variant={p.activo ? "default" : "outline"} className="h-auto rounded-full px-3 py-1 text-base">
            {p.activo ? "Visible en la página" : "Oculto"}
          </Badge>
        }
        acciones={
          p.activo && (
            <Button asChild variant="suave">
              <a href={`/productos/${p.slug}`} target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon aria-hidden="true" />
                Ver en la página
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </Button>
          )
        }
      />
      {aviso === "creado" && <AvisoAlCargar texto="Producto creado." />}

      <EditorProducto
        key={`${p.id}-${fotos.length}`}
        modo="guardado"
        productoId={p.id}
        iniciales={iniciales}
        fotos={fotos}
        manualUrl={p.manual_pdf ? urlPublica("manuales", p.manual_pdf) : null}
        zonaPeligro={
          <Panel id="borrar" titulo="Borrar producto" peligro>
            <BorrarProducto productoId={p.id} nombre={p.nombre} cantidadFotos={fotos.length} tieneManual={Boolean(p.manual_pdf)} />
          </Panel>
        }
      />
    </>
  );
}
