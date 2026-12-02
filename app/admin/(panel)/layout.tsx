import { ExternalLinkIcon, LogOutIcon } from "lucide-react";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { MenuPanel } from "@/components/admin/MenuPanel";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth";
import { cerrarSesion } from "./acciones";

/**
 * Marco del panel: verifica admin (además de proxy.ts) ANTES de mostrar nada,
 * con encabezado ("Ver mi página" y "Cerrar sesión" siempre visibles) y menú.
 */
export const metadata: Metadata = {
  title: "Panel | Tecnihome ayudando con sentido",
  robots: { index: false, follow: false },
};

/**
 * El panel es privado y depende de cada sesión: no se prefetchea ni se
 * valida como navegación instantánea (docs de Next: route segment "instant").
 */
export const instant = false;

export default function LayoutPanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-secondary/60">
      <Suspense fallback={<p className="contenedor py-10 text-xl">Cargando el panel…</p>}>
        <PanelVerificado>{children}</PanelVerificado>
      </Suspense>
    </div>
  );
}

async function PanelVerificado({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <>
      <header className="border-b border-border bg-background">
        <div className="contenedor flex flex-wrap items-center justify-between gap-3 py-3">
          <Logo />
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="link" className="px-2">
              <a href="/" target="_blank" rel="noopener noreferrer">
                Ver mi página
                <ExternalLinkIcon aria-hidden="true" className="size-5" />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </Button>
            <form action={cerrarSesion}>
              <Button type="submit" variant="contorno">
                <LogOutIcon aria-hidden="true" />
                Cerrar sesión
              </Button>
            </form>
          </div>
        </div>
      </header>
      <div className="contenedor grid flex-1 gap-6 py-6 lg:grid-cols-[16rem_1fr] lg:gap-10 lg:py-10">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <MenuPanel />
        </div>
        <main id="contenido">{children}</main>
      </div>
    </>
  );
}
