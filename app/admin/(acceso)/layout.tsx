import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Logo } from "@/components/Logo";

/** Marco de las pantallas de acceso al panel (fuera del proxy). */
export const metadata: Metadata = {
  title: "Panel | Tecnihome ayudando con sentido",
  robots: { index: false, follow: false },
};

/**
 * El panel es privado y depende de cada sesión: no se prefetchea ni se
 * valida como navegación instantánea (docs de Next: route segment "instant").
 */
export const instant = false;

export default function LayoutAcceso({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-secondary">
      <header className="border-b border-border bg-background">
        <div className="contenedor py-3">
          <Logo />
        </div>
      </header>
      <main className="contenedor flex flex-1 items-start justify-center py-10">
        <div className="w-full max-w-[28rem] rounded-imagen border border-border bg-background p-6 sm:p-8">
          <Suspense fallback={<p>Cargando…</p>}>{children}</Suspense>
        </div>
      </main>
    </div>
  );
}
