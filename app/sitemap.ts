import type { MetadataRoute } from "next";
import { obtenerProductos } from "@/lib/productos";
import { SITE_URL } from "@/lib/whatsapp";

/** Mapa del sitio para buscadores (tarea 4.5): páginas públicas y productos visibles. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productos = await obtenerProductos();
  const rutas = ["", "/productos", "/despacho-e-instalacion", "/contacto", ...productos.map((p) => `/productos/${p.slug}`)];
  return rutas.map((ruta) => ({ url: `${SITE_URL}${ruta}` }));
}
