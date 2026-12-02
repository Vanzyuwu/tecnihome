/**
 * Tipos de productos que usan la página pública y el panel.
 * Sin "server-only": los componentes del navegador también los importan.
 * Los datos vienen de Supabase (lib/productos.ts).
 */

export type Zona = "WC" | "Ducha" | "Tina";
export const ZONAS: Zona[] = ["WC", "Ducha", "Tina"];

export type Ilustracion = "barra" | "plegable" | "rebaje";

export type Variante = {
  id: number;
  nombre: string;
  precio_solo: number;
  precio_instalado: number;
  /** Dato del fabricante. Si no existe, la ficha no lo muestra. */
  carga_maxima_kg: number | null;
};

export type Foto = {
  id: number;
  url: string;
  /** Descripción obligatoria: es el texto alternativo de la foto. */
  descripcion: string;
  principal: boolean;
};

export type Producto = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  idealPara: string[];
  /** Dónde se usa: sirve para el filtro "¿Dónde lo necesita?" del catálogo. */
  zonas: Zona[];
  /** "Otro lugar" escrito por el dueño (ej. "Pasillo"). */
  zonaOtra: string | null;
  material: string | null;
  medidas: string | null;
  /** Dibujo provisorio mientras no haya foto principal. */
  ilustracion: Ilustracion | null;
  agotado: boolean;
  destacado: boolean;
  variantes: Variante[];
  /** La principal va primero. */
  fotos: Foto[];
  manualUrl: string | null;
};
