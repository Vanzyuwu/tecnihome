/**
 * DATOS DE EJEMPLO (solo mientras no exista la base de datos).
 * Productos y precios: docs/03_plan_y_pendientes.md, "Productos del lanzamiento".
 * Fotos: muestras de Unsplash, SOLO para desarrollo; se reemplazan por las
 * fotos reales del dueño antes de publicar.
 * El martes estos datos pasan a Supabase (tablas `productos` y `variantes`)
 * y este archivo se borra. No se inventan datos: lo que no sabemos queda vacío.
 */

export type Variante = {
  nombre: string;
  precio_solo: number;
  precio_instalado: number;
  /** Dato del fabricante. Si no existe, la ficha no lo muestra. */
  carga_maxima_kg?: number;
};

export type Producto = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  idealPara: string[];
  material?: string;
  medidas?: string;
  foto: { src: string; alt: string };
  agotado: boolean;
  destacado: boolean;
  variantes: Variante[];
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400`;

export const FOTO_PORTADA = {
  src: unsplash("photo-1656646523588-e5e2575e2ec3"),
  alt: "Baño con una barra de seguridad instalada junto al WC",
};

export const PRODUCTOS_EJEMPLO: Producto[] = [
  {
    slug: "barra-de-bano",
    nombre: "Barra de seguridad para baño",
    nombreCorto: "Barra de seguridad",
    descripcion:
      "Un punto firme para afirmarse al entrar a la ducha, al sentarse o al pararse del WC.",
    idealPara: ["Ducha", "WC"],
    foto: {
      src: unsplash("photo-1656646523834-dd1cc57d33c9"),
      alt: "Barra de seguridad de acero instalada junto a un WC",
    },
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 35000, precio_instalado: 75000 }],
  },
  {
    slug: "barra-plegable-para-tina",
    nombre: "Barra plegable para tina",
    nombreCorto: "Barra plegable",
    descripcion:
      "Se baja para afirmarse y se levanta cuando no se usa, para dejar libre el paso.",
    idealPara: ["Junto a la tina", "Baños pequeños"],
    material: "Acero inoxidable",
    foto: {
      src: unsplash("photo-1656646523653-fffffc75b0e5"),
      alt: "Barra plegable levantada contra la pared de un baño",
    },
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 45000, precio_instalado: 85000 }],
  },
  {
    slug: "rebaje-de-tina",
    nombre: "Rebaje de tina antideslizante",
    nombreCorto: "Rebaje de tina",
    descripcion:
      "Rebajamos el borde de la tina y lo cubrimos con fibra de vidrio antideslizante. Así entrar ya no es un salto.",
    idealPara: ["Tinas altas", "Rodillas o caderas delicadas"],
    material: "Fibra de vidrio antideslizante",
    foto: {
      src: unsplash("photo-1620626011761-996317b8d101"),
      alt: "Tina blanca en un baño iluminado",
    },
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 180000, precio_instalado: 320000 }],
  },
];

export function buscarProducto(slug: string) {
  return PRODUCTOS_EJEMPLO.find((p) => p.slug === slug);
}
