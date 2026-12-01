import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Banner de página interna (estilo mentoracare.cl): foto de fondo bajo un
 * velo azul noche al 80 % (texto blanco con 4,5:1 o más sobre cualquier
 * foto), título y bajada centrados, y una acción opcional.
 * Cada página usa una foto distinta: nunca la misma imagen en dos lugares.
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
  foto: { src: string };
  posicionFoto?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-texto text-white">
      <Image
        src={foto.src}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: posicionFoto }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-texto/80" />
      <div className="contenedor flex flex-col items-center gap-5 py-14 text-center lg:py-20">
        <h1 className="titulo-portada max-w-[40rem] text-white!">{titulo}</h1>
        <p className="max-w-[40rem] text-xl">{bajada}</p>
        {children}
      </div>
    </section>
  );
}
