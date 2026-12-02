import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRightIcon } from "lucide-react";

/**
 * Encabezado de página interna "Tienda clara" (DESIGN.md): ruta arriba,
 * título y bajada a la izquierda, foto 3:2 a la derecha (la que se elige en
 * Apariencia). Sin velo sobre el texto: la foto se ve entera y el texto
 * queda sobre fondo claro (contraste alto siempre).
 */
export function BannerPagina({
  titulo,
  bajada,
  foto,
  posicionFoto = "center",
  children,
}: {
  titulo: string;
  bajada: ReactNode;
  foto: { src: string; alt?: string; propia?: boolean };
  posicionFoto?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-panel">
      <div className="contenedor grid items-center gap-8 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-12">
        <div className="flex flex-col items-start gap-5">
          <nav aria-label="Ruta">
            <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
              <li>
                <Link href="/" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRightIcon className="size-5" />
              </li>
              <li aria-current="page" className="font-bold text-texto">
                {titulo}
              </li>
            </ol>
          </nav>
          <h1 className="titulo-hero">{titulo}</h1>
          <p className="max-w-[40rem] text-xl text-muted-foreground">{bajada}</p>
          {children}
        </div>
        {/* En celular la foto (decorativa) no se muestra: el contenido queda arriba. */}
        <div className="relative hidden aspect-[21/9] overflow-hidden rounded-imagen bg-neutro sombra-tarjeta sm:block lg:aspect-[3/2]">
          <Image
            src={foto.src}
            alt={foto.propia ? (foto.alt ?? "") : ""}
            fill
            preload
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
            style={{ objectPosition: posicionFoto }}
          />
        </div>
      </div>
    </section>
  );
}
