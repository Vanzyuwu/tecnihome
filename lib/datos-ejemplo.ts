/**
 * DATOS DE EJEMPLO (solo mientras no exista la base de datos).
 * Productos y precios: docs/03_plan_y_pendientes.md, "Productos del lanzamiento".
 * Imágenes: ilustraciones provisorias (components/Ilustraciones.tsx) hasta
 * que lleguen las fotos reales del dueño.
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

export type Zona = "WC" | "Ducha" | "Tina";

export const ZONAS: Zona[] = ["WC", "Ducha", "Tina"];

export type Producto = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  /** La situación que resuelve, en palabras de quien lo necesita. */
  situacion: string;
  idealPara: string[];
  /** Dónde se usa: sirve para el filtro "¿Dónde lo necesita?" del catálogo. */
  zonas: Zona[];
  material?: string;
  medidas?: string;
  ilustracion: "barra" | "plegable" | "rebaje";
  agotado: boolean;
  destacado: boolean;
  variantes: Variante[];
};

/**
 * Foto PROVISORIA de la portada (Unsplash, solo mientras no llegue una foto
 * real del dueño instalando). Muestra a quienes usan las barras, en su casa.
 */
export const FOTO_PORTADA = {
  src: "https://images.unsplash.com/photo-1758691031818-02a1e7d90aff?auto=format&fit=crop&w=1920&q=75",
  alt: "Pareja de adultos mayores sonriendo en el living de su casa",
};

/** Foto PROVISORIA del banner del catálogo (distinta a la de la portada). */
export const FOTO_CATALOGO = {
  src: "https://images.unsplash.com/photo-1758686254563-5c5ab338c8b9?auto=format&fit=crop&w=1920&q=75",
  alt: "Señora sonriendo en el living de su casa",
};

/** Foto PROVISORIA del banner de Envíos e instalación (distinta a las demás). */
export const FOTO_ENVIOS = {
  src: "https://images.unsplash.com/photo-1658632302217-984d432b4d38?auto=format&fit=crop&w=1920&q=75",
  alt: "Pareja de adultos mayores en el living de su casa",
};

/** Foto PROVISORIA del banner de Contacto (distinta a las demás). */
export const FOTO_CONTACTO = {
  src: "https://images.unsplash.com/photo-1758686254593-7c4cd55b2621?auto=format&fit=crop&w=1920&q=75",
  alt: "Señora sonriendo en el living de su casa",
};

export const PRODUCTOS_EJEMPLO: Producto[] = [
  {
    slug: "barra-de-bano",
    nombre: "Barra de seguridad para baño",
    nombreCorto: "Barra de seguridad",
    descripcion:
      "Un punto firme para afirmarse al entrar a la ducha, al sentarse o al pararse del WC.",
    situacion: "Le cuesta pararse del WC o entrar a la ducha",
    idealPara: ["ducha", "WC"],
    zonas: ["WC", "Ducha"],
    ilustracion: "barra",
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
    situacion: "Necesita afirmarse junto a la tina sin estorbar el paso",
    idealPara: ["junto a la tina", "baños pequeños"],
    zonas: ["Tina"],
    ilustracion: "plegable",
    material: "Acero inoxidable",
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
    situacion: "Le cuesta pasar la pierna por el borde de la tina",
    idealPara: ["tinas altas", "rodillas o caderas delicadas"],
    zonas: ["Tina"],
    ilustracion: "rebaje",
    material: "Fibra de vidrio antideslizante",
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 180000, precio_instalado: 320000 }],
  },
];

export function buscarProducto(slug: string) {
  return PRODUCTOS_EJEMPLO.find((p) => p.slug === slug);
}
