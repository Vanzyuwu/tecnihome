"use client";

import { useEffect } from "react";

/**
 * Registra cada clic en un link de WhatsApp (RF-13), en toda la parte
 * pública, sin tocar cada botón: escucha los clics de la página y, si es un
 * link a wa.me, manda un aviso en segundo plano con sendBeacon. WhatsApp se
 * abre igual, al instante (RNF-26). No se envía nada del visitante.
 *
 * Los links de cotización llevan data-clic-tipo="producto" y los ids del
 * producto, el tamaño y la opción; los de orientación, "asesoria".
 */
export function RegistroClics() {
  useEffect(() => {
    function alClic(e: MouseEvent) {
      if (e.button > 1) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!link) return;
      const d = link.dataset;
      const numero = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : null);
      const datos = {
        tipo: d.clicTipo === "producto" || d.clicTipo === "asesoria" ? d.clicTipo : "general",
        productoId: numero(d.clicProducto),
        varianteId: numero(d.clicVariante),
        opcion: d.clicOpcion === "solo" || d.clicOpcion === "instalado" ? d.clicOpcion : null,
      };
      try {
        navigator.sendBeacon("/api/clics", new Blob([JSON.stringify(datos)], { type: "text/plain" }));
      } catch {
        // Si el navegador no puede, no pasa nada: lo importante es que se abra WhatsApp.
      }
    }
    document.addEventListener("click", alClic, true);
    document.addEventListener("auxclick", alClic, true);
    return () => {
      document.removeEventListener("click", alClic, true);
      document.removeEventListener("auxclick", alClic, true);
    };
  }, []);
  return null;
}
