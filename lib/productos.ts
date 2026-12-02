import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import type { Ilustracion, Producto, Zona } from "./productos-tipos";
import { urlPublica } from "./storage";
import { supabaseEnv } from "./supabase/env";

/** Etiqueta de caché: el panel la invalida con updateTag() al guardar (RNF-32). */
export const TAG_PRODUCTOS = "productos";

const COLUMNAS = `
  id, slug, nombre, descripcion, material, medidas, zonas, ideal_para, ilustracion, zona_otra,
  agotado, destacado, manual_pdf, creado_en,
  variantes (id, nombre, precio_solo, precio_instalado, carga_maxima_kg, orden),
  fotos_producto (id, ruta, descripcion, es_principal, orden)
`;

/**
 * Productos visibles en la página, leídos como un visitante cualquiera
 * (publishable key, sin sesión): RLS ya entrega solo productos y variantes
 * activos. Queda en caché hasta que el panel guarde un cambio.
 */
export async function obtenerProductos(): Promise<Producto[]> {
  "use cache";
  cacheTag(TAG_PRODUCTOS);
  cacheLife("days");

  const { url, publishableKey } = supabaseEnv();
  const supabase = createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("productos")
    .select(COLUMNAS)
    .eq("activo", true)
    .order("creado_en", { ascending: true });

  if (error) throw new Error(`No se pudieron leer los productos: ${error.message}`);

  return (
    data
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        nombre: p.nombre,
        descripcion: p.descripcion,
        idealPara: p.ideal_para ?? [],
        zonas: (p.zonas ?? []) as Zona[],
        zonaOtra: p.zona_otra,
        material: p.material,
        medidas: p.medidas,
        ilustracion: p.ilustracion as Ilustracion | null,
        agotado: p.agotado,
        destacado: p.destacado,
        variantes: [...(p.variantes ?? [])]
          .sort((a, b) => a.orden - b.orden || a.id - b.id)
          .map(({ id, nombre, precio_solo, precio_instalado, carga_maxima_kg }) => ({
            id,
            nombre,
            precio_solo,
            precio_instalado,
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
