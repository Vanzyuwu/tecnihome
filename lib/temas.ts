/**
 * Temas de color que el dueño puede elegir (RF-25).
 * Los colores de cada tema viven en app/globals.css (bloques [data-tema]);
 * aquí solo están sus identificadores y nombres para mostrar.
 */
export const TEMAS = {
  calido: "Cálido",
  calma: "Calma",
  fresco: "Fresco",
  energia: "Energía",
} as const;

export type Tema = keyof typeof TEMAS;

export const TEMA_POR_DEFECTO: Tema = "calido";

export function esTema(valor: unknown): valor is Tema {
  return typeof valor === "string" && valor in TEMAS;
}
