import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Figtree } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Tecnihome ayudando con sentido",
  description:
    "Barras de seguridad y accesorios para personas con movilidad reducida, con instalación en la Región Metropolitana.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Por ahora el tema es fijo ("Cálido"). El miércoles se leerá de la tabla
  // `configuracion`, con "Cálido" como respaldo si la base no responde.
  return (
    <html lang="es-CL" data-tema={TEMA_POR_DEFECTO} className={`${atkinson.variable} ${figtree.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">{children}</body>
    </html>
  );
}
