import { z } from "zod";

/** Código de la app del celular: 6 números. Se aceptan espacios ("123 456"). */
export const esquemaCodigo = z
  .string()
  .transform((t) => t.replace(/\s/g, ""))
  .pipe(z.string().regex(/^\d{6}$/, { error: "Escriba los 6 números que muestra la app de su celular." }));
