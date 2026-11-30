/**
 * Links de WhatsApp (docs/02_diseno_y_arquitectura.md, sección 3).
 * El número va fijo en el código: nunca se lee de la base de datos,
 * así nadie puede cambiarlo aunque logre escribir en ella.
 */
export const WHATSAPP = "56973812422";

/** Dirección del sitio, sin "/" al final. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const MENSAJE_GENERAL =
  "Hola, vengo desde la página web y quiero hacer una consulta.";

export const MENSAJE_ASESORIA =
  "Hola, no sé qué producto necesito. ¿Me pueden orientar?";

/** Número para mostrar en pantalla (el link usa WHATSAPP). */
export const WHATSAPP_VISIBLE = "+56 9 7381 2422";

/** Consulta por un producto desde su tarjeta (antes de elegir opción). */
export function mensajeConsultaProducto(nombre: string) {
  return `Hola, me interesa este producto: *${nombre}*. ¿Me pueden cotizar?`;
}

export type Opcion = "solo" | "instalado";

/** Arma el link wa.me con el mensaje codificado. */
export function linkConMensaje(mensaje: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/** Link para cotizar un producto, con su variante, opción y precio (RF-05, RF-26). */
export function linkCotizacion(
  producto: { nombre: string; slug: string },
  variante: { nombre: string } | null, // null si el producto tiene una sola variante
  opcion: Opcion,
  precio: number,
) {
  const url = `${SITE_URL}/productos/${producto.slug}`;
  const mensaje =
    `Hola, quiero cotizar este producto:\n` +
    `*${producto.nombre}*${variante ? ` – ${variante.nombre}` : ""}\n` +
    `Opción: ${opcion === "instalado" ? "con instalación" : "solo el accesorio"}\n` +
    `Precio: $${precio.toLocaleString("es-CL")}\n` +
    `Lo vi aquí: ${url}`;
  return linkConMensaje(mensaje);
}
