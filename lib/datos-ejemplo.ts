/**
 * DATOS DE EJEMPLO (solo mientras no exista la base de datos).
 * Salen de docs/03_plan_y_pendientes.md, "Productos del lanzamiento".
 * El martes estos datos pasan a Supabase (tablas `productos` y `variantes`)
 * y este archivo se borra. Las variantes reales las entrega el dueño.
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
  icono: "barra" | "tina" | "rebaje";
  agotado: boolean;
  destacado: boolean;
  variantes: Variante[];
};

export const PRODUCTOS_EJEMPLO: Producto[] = [
  {
    slug: "barra-de-bano",
    nombre: "Barra de seguridad para baño",
    descripcion:
      "Para afirmarse al entrar a la ducha, al sentarse o al pararse del WC.",
    icono: "barra",
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 35000, precio_instalado: 75000 }],
  },
  {
    slug: "barra-plegable-para-tina",
    nombre: "Barra plegable para tina",
    descripcion:
      "De acero inoxidable. Se levanta cuando no se usa y deja libre el paso.",
    icono: "tina",
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 45000, precio_instalado: 85000 }],
  },
  {
    slug: "rebaje-de-tina",
    nombre: "Rebaje de tina antideslizante",
    descripcion:
      "Se corta el borde de la tina y se cubre con fibra de vidrio: entrar ya no es un salto.",
    icono: "rebaje",
    agotado: false,
    destacado: true,
    variantes: [{ nombre: "Estándar", precio_solo: 180000, precio_instalado: 320000 }],
  },
];
