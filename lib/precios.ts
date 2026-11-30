/** Precios en pesos chilenos, enteros, con IVA incluido. */
export function formatearPrecio(pesos: number) {
  return `$${pesos.toLocaleString("es-CL")}`;
}

/** Precio "desde": el más barato entre las variantes (solo el accesorio). */
export function precioDesde(variantes: { precio_solo: number }[]) {
  return Math.min(...variantes.map((v) => v.precio_solo));
}
