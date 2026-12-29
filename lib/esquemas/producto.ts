import { z } from "zod";

// Red de seguridad: si algún caso no tiene mensaje propio, Zod responde en
// español y no en inglés técnico. Los mensajes propios de abajo mandan.
z.config(z.locales.es());

/**
 * Validación de productos (docs/05 §2.5 y §5). Se usa en el navegador, para
 * avisar antes de enviar, y SIEMPRE de nuevo en el servidor.
 * Los mensajes dicen qué corregir, en palabras simples.
 */

const textoOpcional = (max: number, nombre: string) =>
  z
    .string()
    .trim()
    .max(max, { error: `${nombre}: use ${max} letras o menos.` })
    .transform((t) => (t === "" ? null : t));

const precio = (nombre: string) =>
  z
    .number({ error: `Escriba el ${nombre} solo con números, por ejemplo 35000.` })
    .int({ error: "Escriba el precio sin decimales." })
    .positive({ error: "Escriba un precio mayor a 0." })
    .max(99_999_999, { error: "Ese precio es demasiado alto. Revíselo." });

export const esquemaVariante = z
  .object({
    id: z.number().int().positive().optional(),
    nombre: z
      .string()
      .trim()
      .min(1, { error: "Escriba el nombre del tamaño, por ejemplo «60 cm» o «Estándar»." })
      .max(40, { error: "Use 40 letras o menos." }),
    // Cuáles son obligatorios depende de si el producto es a medida (abajo).
    precio_solo: precio("precio solo el producto").nullable(),
    precio_instalado: precio("precio instalado").nullable(),
    precio_referencia: precio("valor referencial").nullable(),
    carga_maxima_kg: z
      .number({ error: "Escriba la carga solo con números, por ejemplo 120. Si no la sabe, déjela vacía." })
      .int({ error: "Escriba los kilos sin decimales." })
      .positive({ error: "Escriba un número mayor a 0, o deje vacío." })
      .max(1000, { error: "Revise la carga máxima." })
      .nullable(),
  });

export const ZONAS_VALIDAS = ["WC", "Ducha", "Tina"] as const;
export const ILUSTRACIONES = ["barra", "plegable", "rebaje"] as const;

export const esquemaProducto = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, { error: "Escriba el nombre del producto." })
    .max(80, { error: "El nombre debe tener 80 letras o menos." }),
  descripcion: z.string().trim().max(300, { error: "La descripción debe tener 300 letras o menos." }),
  material: textoOpcional(80, "Material"),
  medidas: textoOpcional(80, "Medidas"),
  ideal_para: z
    .array(z.string().trim().min(1).max(40, { error: "Cada «Ideal para» debe tener 40 letras o menos." }))
    .max(6, { error: "Escriba hasta 6 usos." }),
  zonas: z.array(z.enum(ZONAS_VALIDAS)).max(3),
  zona_otra: z
    .string()
    .trim()
    .max(40, { error: "Escriba el lugar en 40 letras o menos." })
    .transform((t) => (t === "" ? null : t))
    .nullable()
    .refine((t) => t === null || t.length >= 2, { error: "Escriba el lugar, por ejemplo «Pasillo»." }),
  ilustracion: z.enum(ILUSTRACIONES).nullable(),
  agotado: z.boolean(),
  destacado: z.boolean(),
  activo: z.boolean(),
  a_medida: z.boolean(),
  unidad_precio: z
    .string()
    .trim()
    .max(30, { error: "Escriba la unidad en 30 letras o menos." })
    .transform((t) => (t === "" ? null : t))
    .nullable()
    .refine((t) => t === null || t.length >= 2, { error: "Escriba la unidad, por ejemplo «metro lineal»." }),
  variantes: z
    .array(esquemaVariante)
    .min(1, { error: "Agregue al menos un tamaño con su precio." })
    .max(12, { error: "Puede tener hasta 12 tamaños." }),
}).superRefine((p, ctx) => {
  if (p.a_medida) return;
  p.variantes.forEach((v, i) => {
    const falta = (campo: "precio_solo" | "precio_instalado", message: string) =>
      ctx.addIssue({ code: "custom", message, path: ["variantes", i, campo] });
    if (v.precio_solo === null) falta("precio_solo", "Escriba el precio solo el producto.");
    if (v.precio_instalado === null) falta("precio_instalado", "Escriba el precio instalado.");
    if (v.precio_solo !== null && v.precio_instalado !== null && v.precio_instalado < v.precio_solo) {
      falta("precio_instalado", "El precio instalado debe ser igual o mayor al precio solo el producto.");
    }
  });
});

export type DatosProducto = z.input<typeof esquemaProducto>;

/** Convierte los problemas de Zod en { "variantes.0.precio_solo": "mensaje" }. */
export function erroresPorCampo(error: z.ZodError) {
  const errores: Record<string, string> = {};
  for (const p of error.issues) {
    const clave = p.path.join(".") || "general";
    errores[clave] ??= p.message;
  }
  return errores;
}

/** "$ 35.000" → 35000. Vacío o sin números → NaN (Zod lo marca). */
export function leerPrecio(texto: string) {
  const solo = texto.replace(/\D/g, "");
  return solo === "" ? Number.NaN : Number(solo);
}

/** Descripción de una foto: obligatoria, 3 a 150 letras. */
export const esquemaDescripcionFoto = z
  .string()
  .trim()
  .min(3, { error: "Escriba qué se ve en la foto, por ejemplo «Barra de 60 cm instalada junto al WC»." })
  .max(150, { error: "La descripción debe tener 150 letras o menos." });

/** Nombre de archivo en Storage: productos/<id>/<uuid>.<ext> (lo arma el panel, nunca el usuario). */
export function rutaValida(productoId: number, ruta: string, extension: "webp" | "pdf") {
  return new RegExp(`^productos/${productoId}/[0-9a-f-]{36}\\.${extension}$`).test(ruta);
}
