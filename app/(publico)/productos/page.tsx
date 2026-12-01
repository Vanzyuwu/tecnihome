import type { Metadata } from "next";
import { BannerPagina } from "@/components/BannerPagina";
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
      <BannerPagina
        titulo="Productos y precios"
        bajada="Barras de seguridad y rebaje de tina, instalados en su casa en la Región Metropolitana o enviados a todo Chile. Todos los precios incluyen IVA."
        foto={FOTO_CATALOGO}
      >
        <BotonWhatsApp texto="No sé cuál elegir" mensaje={MENSAJE_ASESORIA} />
      </BannerPagina>

      <section aria-label="Catálogo de productos">
        <div className="contenedor py-10 lg:py-14">
          <Catalogo productos={productos} />
        </div>
      </section>
    </>
  );
}
