import { PlusIcon } from "lucide-react";
import Link from "next/link";
import { Mensaje } from "@/components/admin/Campo";
import { EncabezadoPagina } from "@/components/admin/Estructura";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth";
import { urlPublica } from "@/lib/storage";
import { AvisoAlCargar } from "./AvisoAlCargar";
import { ListaProductos, type FilaLista } from "./ListaProductos";

/** Productos del panel (docs/05 §2.4): buscador y una fila por producto, con interruptores. */
export const instant = false;

type FilaBase = {
  id: number;
  slug: string;
  nombre: string;
  activo: boolean;
  destacado: boolean;
  agotado: boolean;
  variantes: { precio_instalado: number }[] | null;
  fotos_producto: { ruta: string; descripcion: string; es_principal: boolean }[] | null;
};

export default async function ProductosPanel({ searchParams }: PageProps<"/admin/productos">) {
  const { supabase } = await requireAdmin();
  const { aviso } = await searchParams;

  // Con sesión de admin, RLS entrega también los ocultos y sus tamaños.
  const { data, error } = await supabase
    .from("productos")
    .select("id, slug, nombre, activo, destacado, agotado, variantes (precio_instalado), fotos_producto (ruta, descripcion, es_principal)")
    .order("creado_en", { ascending: true })
    .returns<FilaBase[]>();

  const filas: FilaLista[] = (data ?? []).map((p) => {
    const principal = (p.fotos_producto ?? []).find((f) => f.es_principal);
    const precios = (p.variantes ?? []).map((v) => v.precio_instalado);
    return {
      id: p.id,
      slug: p.slug,
      nombre: p.nombre,
      activo: p.activo,
      destacado: p.destacado,
      agotado: p.agotado,
      desde: precios.length > 0 ? Math.min(...precios) : null,
      foto: principal ? urlPublica("fotos", principal.ruta) : null,
    };
  });

  return (
    <>
      <EncabezadoPagina
        titulo="Productos"
        descripcion="Lo que se muestra en su catálogo. Los cambios se ven en la página al tiro."
        acciones={
          <Button asChild size="lg">
            <Link href="/admin/productos/nuevo">
              <PlusIcon aria-hidden="true" />
              Agregar producto
            </Link>
          </Button>
        }
      />
      {aviso === "borrado" && <AvisoAlCargar texto="Producto borrado." />}
      {error ? (
        <Mensaje tipo="error">No pudimos cargar los productos. Revise su conexión y recargue la página.</Mensaje>
      ) : (
        <ListaProductos filas={filas} />
      )}
    </>
  );
}
