"use client";

import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Button } from "@/components/ui/button";
import { MENSAJE_GENERAL } from "@/lib/whatsapp";

/**
 * Última red de seguridad: si una página no se pudo armar, se dice en
 * español y queda a mano WhatsApp, que no depende de la base.
 */
export default function PaginaError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="contenedor flex flex-col items-start gap-6 py-16 lg:py-24">
      <h1 className="titulo-hero">No pudimos mostrar esta página</h1>
      <p className="max-w-[36rem] text-xl text-muted-foreground">
        Es un problema nuestro, no suyo. Intente de nuevo en unos minutos o escríbanos por WhatsApp.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button type="button" size="lg" onClick={() => retry()}>
          Intentar de nuevo
        </Button>
        <BotonWhatsApp texto="Escribir por WhatsApp" mensaje={MENSAJE_GENERAL} />
      </div>
    </main>
  );
}
