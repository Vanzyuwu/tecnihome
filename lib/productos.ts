import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheTag } from "next/cache";
import { duracionBase } from "./cache";
import type { Ilustracion, Producto, Variante, Zona } from "./productos-tipos";
import { urlPublica } from "./storage";
import { supabaseEnv } from "./supabase/env";

/** Etiqueta de caché: el panel la invalida con updateTag() al guardar (RNF-32). */
export const TAG_PRODUCTOS = "productos";

// Con "*": así una columna nueva no bota la página si su migración aún no corre.
const COLUMNAS = "*, variantes (*), fotos_producto (id, ruta, descripcion, es_principal, orden)";

/** Fila tal como llega de Supabase. Las columnas de productos a medida pueden faltar. */
type Fila = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  material: string | null;
  medidas: string | null;
  zonas: Zona[] | null;
  zona_otra: string | null;
  ideal_para: string[] | null;
  ilustracion: Ilustracion | null;
  agotado: boolean;
  destacado: boolean;
  a_medida?: boolean;
  unidad_precio?: string | null;
  manual_pdf: string | null;
  variantes: (Omit<Variante, "precio_referencia"> & { precio_referencia?: number | null; orden: number })[] | null;
  fotos_producto: { id: number; ruta: string; descripcion: string; es_principal: boolean; orden: number }[] | null;
};

/**
 * Productos visibles en la página, leídos como un visitante cualquiera
 * (publishable key, sin sesión): RLS ya entrega solo productos y variantes
 * activos. Queda en caché hasta que el panel guarde un cambio.
 */
export async function obtenerProductos(): Promise<Producto[]> {
  "use cache";
  cacheTag(TAG_PRODUCTOS);
  duracionBase();

  const { url, publishableKey } = supabaseEnv();
  const supabase = createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("productos")
    .select(COLUMNAS)
    .eq("activo", true)
    .order("creado_en", { ascending: true })
    .returns<Fila[]>();

  // A propósito: Next conserva la última copia buena (ver lib/cache.ts).
  if (error) throw new Error(`No se pudieron leer los productos: ${error.message}`);

  return (
    data
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        nombre: p.nombre,
        descripcion: p.descripcion,
        idealPara: p.ideal_para ?? [],
        zonas: p.zonas ?? [],
        zonaOtra: p.zona_otra,
        material: p.material,
        medidas: p.medidas,
        ilustracion: p.ilustracion,
        agotado: p.agotado,
        destacado: p.destacado,
        aMedida: p.a_medida ?? false,
        unidadPrecio: p.unidad_precio ?? null,
        variantes: [...(p.variantes ?? [])]
          .sort((a, b) => a.orden - b.orden || a.id - b.id)
          .map(({ id, nombre, precio_solo, precio_instalado, precio_referencia, carga_maxima_kg }) => ({
            id,
            nombre,
            precio_solo,
            precio_instalado,
            precio_referencia: precio_referencia ?? null,
            carga_maxima_kg,
          })),
        fotos: [...(p.fotos_producto ?? [])]
          .sort((a, b) => Number(b.es_principal) - Number(a.es_principal) || a.orden - b.orden || a.id - b.id)
          .map((f) => ({ id: f.id, url: urlPublica("fotos", f.ruta), descripcion: f.descripcion, principal: f.es_principal })),
        manualUrl: p.manual_pdf ? urlPublica("manuales", p.manual_pdf) : null,
      }))
      // Sin tamaños no hay precio que mostrar: no sale en la página.
      .filter((p) => p.variantes.length > 0)
  );
}

export async function buscarProducto(slug: string) {
  return (await obtenerProductos()).find((p) => p.slug === slug);
}
