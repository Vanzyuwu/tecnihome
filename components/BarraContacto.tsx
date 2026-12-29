"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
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
export function BarraContacto({ respuesta, horario }: { respuesta: string; horario: string }) {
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
      className={`fixed inset-x-0 bottom-0 z-40 pb-(--insignia) border-t border-border bg-background/95 xl:hidden shadow-[0_-6px_24px_-12px_rgb(31_42_68/0.35)] backdrop-blur transition-transform duration-200 ${ctaVisible ? "translate-y-full" : "translate-y-0"}`}
    >
      <div className="contenedor flex items-center gap-3 py-3 lg:justify-end">
        <p className="mr-auto hidden lg:block">
          ¿Tiene dudas? {respuesta}, {horario.charAt(0).toLowerCase() + horario.slice(1)}.
        </p>
        <Button asChild variant="whatsapp" size="lg" className="flex-1 lg:flex-none">
          <a href={linkConMensaje(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer">
            <IconoWhatsApp />
            <span className="min-[400px]:hidden">WhatsApp</span>
            <span className="hidden min-[400px]:inline">Cotizar por WhatsApp</span>
            <span className="sr-only">(se abre WhatsApp)</span>
          </a>
        </Button>
        <Button asChild variant="contorno" size="lg" className="px-4">
          <a href={LINK_LLAMAR}>
            <PhoneIcon aria-hidden="true" />
            Llamar
          </a>
        </Button>
      </div>
    </div>
  );
}
