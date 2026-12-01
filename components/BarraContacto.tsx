"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconoTelefono } from "./Iconos";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_GENERAL } from "@/lib/whatsapp";

/**
 * Barra de contacto fija abajo, en todas las páginas (RF-07).
 * - En el inicio aparece cuando el botón "Cotizar por WhatsApp" de la
 *   portada (#cta-portada) sale de la pantalla, para no mostrar dos botones
 *   verdes a la vez.
 * - En la ficha de producto no se muestra: la reemplaza la barra con el
 *   precio elegido (FichaCotizar).
 */
export function BarraContacto() {
  const ruta = usePathname();
  // Parte en "visible" para que al cargar el inicio no aparezcan dos botones.
  const [ctaEnPantalla, setCtaEnPantalla] = useState(true);
  const ctaVisible = ruta === "/" && ctaEnPantalla;

  useEffect(() => {
    const cta = document.getElementById("cta-portada");
    if (!cta) return;
    const observador = new IntersectionObserver(([e]) => setCtaEnPantalla(e.isIntersecting));
    observador.observe(cta);
    return () => observador.disconnect();
  }, [ruta]);

  if (ruta.startsWith("/productos/")) return null;

  return (
    <div
      inert={ctaVisible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-texto/10 bg-fondo/95 shadow-[0_-6px_24px_-12px_rgb(31_42_68/0.35)] backdrop-blur transition-transform duration-200 ${ctaVisible ? "translate-y-full" : "translate-y-0"}`}
    >
      <div className="contenedor flex items-center gap-3 py-3 lg:justify-end">
        <p className="mr-auto hidden lg:block">
          ¿Tiene dudas? Le respondemos en minutos, de lunes a viernes de 9:00 a 19:00.
        </p>
        <a
          href={linkConMensaje(MENSAJE_GENERAL)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-lg font-bold text-white hover:bg-whatsapp-hover lg:flex-none"
        >
          <IconoWhatsApp tamano={26} />
          <span className="min-[400px]:hidden">WhatsApp</span>
          <span className="hidden min-[400px]:inline">Cotizar por WhatsApp</span>
          <span className="sr-only">(se abre WhatsApp)</span>
        </a>
        <a
          href={LINK_LLAMAR}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-titulo bg-fondo px-4 text-lg font-bold text-titulo hover:bg-seccion"
        >
          <IconoTelefono />
          Llamar
        </a>
      </div>
    </div>
  );
}
