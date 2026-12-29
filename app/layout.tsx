import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Figtree } from "next/font/google";
import localFont from "next/font/local";
import { TEMA_POR_DEFECTO } from "@/lib/temas";
import "./globals.css";

// next/font descarga la fuente al compilar y la sirve desde nuestro dominio
// (más rápido y sin pedirle nada a Google desde el navegador del visitante).
const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  display: "swap",
});

// Solo para los precios: Atkinson dibuja siempre el cero tachado y no tiene
// una variante sin tachar. Figtree combina bien y su cero es simple.
const figtree = Figtree({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

// Solo los dígitos 0-9 de Figtree (unicode-range): Atkinson dibuja el cero
// tachado ("1Ø días", "9:ØØ"), que confunde. Con esta fuente delante, el
// navegador toma de Figtree solo los números y todo lo demás de Atkinson.
const digitos = localFont({
  src: [
    { path: "./fuentes/figtree-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fuentes/figtree-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-digitos",
  display: "swap",
  preload: true,
  declarations: [{ prop: "unicode-range", value: "U+0030-0039" }],
  // Sin fuente de respaldo: el respaldo automático (Arial) no lleva
  // unicode-range y se tomaría para TODO el texto en vez de Atkinson.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // Para que la imagen al compartir tenga la dirección completa del sitio.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Tecnihome ayudando con sentido",
  description:
    "Barras de seguridad y accesorios para personas con movilidad reducida, con instalación en la Región Metropolitana.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Tema base. El tema que elige el dueño se aplica en la parte pública
  // (app/(publico)/layout.tsx); el panel queda siempre con el de base.
  return (
    <html
      lang="es-CL"
      data-tema={TEMA_POR_DEFECTO}
      data-insignia={process.env.INSIGNIA_NETLIFY === "1" ? "" : undefined}
      className={`${atkinson.variable} ${figtree.variable} ${digitos.variable}`}
    >
      <body className="flex min-h-dvh flex-col antialiased">{children}</body>
    </html>
  );
}
