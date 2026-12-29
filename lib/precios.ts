import type { Producto, Variante, VarianteConPrecio } from "./productos-tipos";

/** Precios en pesos chilenos, enteros, con IVA incluido. */
export function formatearPrecio(pesos: number) {
  return `$${pesos.toLocaleString("es-CL")}`;
}

/** Deja solo las variantes con los dos precios (la base garantiza que van juntos). */
export function conPrecio(variantes: Variante[]): VarianteConPrecio[] {
  return variantes.filter((v): v is VarianteConPrecio => v.precio_solo !== null && v.precio_instalado !== null);
}

const minimo = (valores: number[]) => (valores.length > 0 ? Math.min(...valores) : null);

/**
 * Lo que se muestra como precio de un producto en tarjetas, ficha y panel:
 * - normal: "Instalado" (o "Instalado desde") y "solo el producto";
 * - a medida: "Valor referencial" por su unidad, o "A cotizar" (valor null).
 */
export function resumenPrecio({ aMedida, unidadPrecio, variantes }: Pick<Producto, "aMedida" | "unidadPrecio" | "variantes">) {
  const varias = variantes.length > 1;
  if (aMedida) {
    const valor = minimo(variantes.flatMap((v) => v.precio_referencia ?? []));
    const etiqueta = valor === null ? "Precio" : varias ? "Valor referencial desde" : "Valor referencial";
    return { etiqueta, valor, unidad: valor === null ? null : unidadPrecio, solo: null };
  }
  const precios = conPrecio(variantes);
  return {
    etiqueta: varias ? "Instalado desde" : "Instalado",
    valor: minimo(precios.map((v) => v.precio_instalado)),
    unidad: null,
    solo: minimo(precios.map((v) => v.precio_solo)),
  };
}
