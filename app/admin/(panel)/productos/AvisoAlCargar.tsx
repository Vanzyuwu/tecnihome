"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

/**
 * Muestra un aviso flotante que llega por la URL (?aviso=...) después de
 * crear o borrar, y limpia la URL para que no se repita al recargar.
 */
export function AvisoAlCargar({ texto }: { texto: string }) {
  const router = useRouter();
  const ruta = usePathname();
  useEffect(() => {
    toast.success(texto);
    router.replace(ruta, { scroll: false });
  }, [texto, router, ruta]);
  return null;
}
