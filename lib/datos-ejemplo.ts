/**
 * DATOS DE EJEMPLO (solo mientras no exista la base de datos).
 * Productos y precios: docs/03_plan_y_pendientes.md, "Productos del lanzamiento".
 * Fotos: muestras de Unsplash, SOLO para desarrollo; se reemplazan por las
 * fotos reales del dueño antes de publicar.
 * El martes estos datos pasan a Supabase (tablas `productos` y `variantes`).
 */

export type Variante = {
  nombre: string;
  precio_solo: number;
  precio_instalado: number;
};

export type Producto = {
  slug: string;
  nombre: string;
  descripcion: string;
  idealPara: string[];
  foto: { src: string; alt: string };
  agotado: boolean;
  destacado: boolean;
  variantes: Variante[];
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200`;

export const FOTOS_EJEMPLO = {
  portada: {
    src: unsplash("photo-1758691031818-02a1e7d90aff"),
    alt: "Pareja de adultos mayores sonriendo en el sofá de su casa",
  },
  bano: {
    src: unsplash("photo-1656646523588-e5e2575e2ec3"),
    alt: "Baño amplio con una barra de seguridad junto al WC",
  },
  asesoria: {
    src: unsplash("photo-1758686254563-5c5ab338c8b9"),
    alt: "Señora sonriendo en el living de su casa",
  },
};

export const PRODUCTOS_EJEMPLO: Producto[] = [
  {
    slug: "barra-de-bano",
    nombre: "Barra de seguridad para baño",
    descripcion:
      "Un punto firme para afirmarse al entrar a la ducha, al sentarse o al pararse del WC.",
    idealPara: ["Ducha", "WC", "Pasillos"],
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
    nombre: "Barra plegable de acero inoxidable",
    descripcion:
      "Se baja para afirmarse y se levanta cuando no se usa, para dejar libre el paso.",
    idealPara: ["Junto a la tina", "Baños pequeños"],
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
    descripcion:
      "Rebajamos el borde de la tina y lo cubrimos con fibra de vidrio: entrar deja de ser un salto.",
    idealPara: ["Tinas altas", "Rodillas o caderas delicadas"],
    foto: {
      src: unsplash("photo-1620626011761-996317b8d101"),
      alt: "Tina blanca en un baño iluminado",
    },
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 180000, precio_instalado: 320000 }],
  },
];
