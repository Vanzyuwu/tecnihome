import { BarChart3Icon, HouseIcon, PackageIcon, PaletteIcon, ShieldCheckIcon, StarIcon, TypeIcon } from "lucide-react";

/**
 * Secciones del panel (docs/05 §1). Íconos siempre con texto.
 * Vive aparte de MenuPanel ("use client") para que las páginas del servidor
 * puedan recorrer la lista: lo que exporta un archivo de cliente llega al
 * servidor como una referencia, no como el arreglo.
 */
export const SECCIONES_PANEL = [
  { href: "/admin/productos", texto: "Productos", detalle: "Precios, fotos y manuales", Icono: PackageIcon },
  { href: "/admin/textos", texto: "Textos de la página", detalle: "Títulos, preguntas y horario", Icono: TypeIcon },
  { href: "/admin/resenas", texto: "Reseñas", detalle: "Opiniones de sus clientes", Icono: StarIcon },
  { href: "/admin/cotizaciones", texto: "Cotizaciones", detalle: "Cuántas consultas por WhatsApp", Icono: BarChart3Icon },
  { href: "/admin/apariencia", texto: "Apariencia", detalle: "Colores y fotos de la página", Icono: PaletteIcon },
  { href: "/admin/seguridad", texto: "Seguridad", detalle: "Código del celular para entrar", Icono: ShieldCheckIcon },
];

export const INICIO_PANEL = { href: "/admin", texto: "Inicio del panel", Icono: HouseIcon };
