import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : null;

// Cabeceras de seguridad (docs/02 §7, RNF-25). La política de contenido es
// fija, sin código único por visita: exigirlo obligaría a armar cada página
// en cada visita y se perdería la caché. Todo sale del propio dominio y de
// Supabase; nada más puede cargarse.
const supabaseOrigen = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin : "";
const enDesarrollo = process.env.NODE_ENV === "development"; // la recarga en vivo usa eval y ws:
const POLITICA = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${enDesarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigen}`, // data: = código QR; blob: = vista previa al subir
  `connect-src 'self' ${supabaseOrigen}${enDesarrollo ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
// Se pide a los buscadores que no muestren la página hasta poner
// MOSTRAR_EN_GOOGLE = "1" (netlify.toml), cuando el dueño haya revisado precios
// y fotos. En local o en la dirección de Netlify no se muestra nunca.
const sitio = process.env.NEXT_PUBLIC_SITE_URL ?? "";
const esProvisoria = process.env.MOSTRAR_EN_GOOGLE !== "1" || !sitio.startsWith("https://") || new URL(sitio).hostname.endsWith(".netlify.app");
const CABECERAS = [
  ...(esProvisoria ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
  { key: "Content-Security-Policy", value: POLITICA },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }, // solo tiene efecto con https
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // El plan gratis de Netlify pone una insignia abajo a la derecha: con "1" las
  // barras fijas le dejan espacio (netlify.toml). Queda fijo al compilar.
  env: { INSIGNIA_NETLIFY: process.env.INSIGNIA_NETLIFY ?? "" },
  headers: async () => [{ source: "/:path*", headers: CABECERAS }],
  cacheComponents: true,
  images: {
    remotePatterns: [
      // Fotos que sube el dueño (bucket público "fotos" de Supabase).
      ...(supabaseHost ? [{ protocol: "https" as const, hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : []),
      // Solo para las fotos PROVISORIAS de las páginas (lib/datos-ejemplo.ts).
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
