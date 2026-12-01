import type { Metadata } from "next";
import Image from "next/image";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Catalogo } from "@/components/Catalogo";
import { FOTO_CATALOGO, PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Catálogo `/productos` (RF-02), tipo tienda: banner grande con foto
 * (estilo mentoracare.cl) y debajo buscador + filtros + grilla.
 * Con datos de ejemplo; el martes los productos vienen de Supabase.
 */

export const metadata: Metadata = {
  title: "Productos y precios | Tecnihome ayudando con sentido",
  description:
    "Barras de seguridad para baño, barra plegable para tina y rebaje de tina, con precios con IVA incluido. Instalación en la Región Metropolitana y envíos a todo Chile.",
};

export default function PaginaProductos() {
  // El martes: solo productos con `activo = true` (lo asegura también la regla RLS).
  const productos = PRODUCTOS_EJEMPLO;

  return (
    <>
      {/* Banner: foto de fondo bajo un velo azul noche (texto blanco con 4,5:1 o más) */}
      <section className="relative isolate overflow-hidden bg-texto text-white">
        <Image
          src={FOTO_CATALOGO.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-texto/80" />
        <div className="contenedor flex flex-col items-center gap-5 py-14 text-center lg:py-20">
          <h1 className="titulo-portada max-w-[40rem] text-white!">Productos y precios</h1>
          <p className="max-w-[38rem] text-xl">
            Barras de seguridad y rebaje de tina, instalados en su casa en la
            Región Metropolitana o enviados a todo Chile. Todos los precios
            incluyen IVA.
          </p>
          <BotonWhatsApp texto="No sé cuál elegir" mensaje={MENSAJE_ASESORIA} />
        </div>
      </section>

      <section aria-label="Catálogo de productos">
        <div className="contenedor py-10 lg:py-14">
          <Catalogo productos={productos} />
        </div>
      </section>
    </>
  );
}
