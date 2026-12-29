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
  /** Null en los productos a medida (se cotizan con visita). */
  precio_solo: number | null;
  precio_instalado: number | null;
  /** Solo en productos a medida: valor referencial. Null = "A cotizar". */
  precio_referencia: number | null;
  /** Dato del fabricante. Si no existe, la ficha no lo muestra. */
  carga_maxima_kg: number | null;
};

/** Variante de un producto normal: siempre tiene los dos precios. */
export type VarianteConPrecio = Variante & { precio_solo: number; precio_instalado: number };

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
  /** Se cotiza con visita a terreno: no tiene "solo" ni "instalado". */
  aMedida: boolean;
  /** Unidad del valor referencial, ej. "metro lineal". */
  unidadPrecio: string | null;
  variantes: Variante[];
  /** La principal va primero. */
  fotos: Foto[];
  manualUrl: string | null;
};
