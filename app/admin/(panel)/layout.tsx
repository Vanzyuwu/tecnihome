import { ExternalLinkIcon, LogOutIcon } from "lucide-react";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { MenuCelular, MenuLateral } from "@/components/admin/MenuPanel";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { requireAdmin } from "@/lib/auth";
import { cerrarSesion } from "./acciones";

/**
 * Marco del panel: verifica admin (además de proxy.ts) ANTES de mostrar nada.
 * Barra superior blanca con "Ver mi página" y "Cerrar sesión" siempre a mano;
 * menú lateral en computador y cajón en celular; contenido sobre fondo neutro.
 */
export const metadata: Metadata = {
  title: "Panel | Tecnihome ayudando con sentido",
  robots: { index: false, follow: false },
};

/** El panel es privado y depende de cada sesión: no se valida como navegación instantánea. */
export const instant = false;

export default function LayoutPanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-panel pb-(--insignia)">
      <Suspense fallback={<p className="px-4 py-10 text-xl sm:px-8">Cargando el panel…</p>}>
        <PanelVerificado>{children}</PanelVerificado>
      </Suspense>
      <Toaster />
    </div>
  );
}

async function PanelVerificado({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <MenuCelular />
            {/* En celular no cabe junto a los botones: empujaba toda la pantalla. */}
            <div className="hidden sm:block">
              <Logo />
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="fantasma" className="px-3">
              <a href="/" target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon aria-hidden="true" />
                <span className="hidden sm:inline">Ver mi página</span>
                <span className="sr-only sm:hidden">Ver mi página</span>
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </Button>
            <form action={cerrarSesion}>
              <Button type="submit" variant="suave" className="px-3 sm:px-4">
                <LogOutIcon aria-hidden="true" />
                <span className="hidden sm:inline">Cerrar sesión</span>
                <span className="sr-only sm:hidden">Cerrar sesión</span>
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden w-72 shrink-0 border-r border-border bg-background lg:block">
          <div className="sticky top-[4.5rem] p-4">
            <MenuLateral />
          </div>
        </aside>
        <main id="contenido" className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-10">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </>
  );
}
