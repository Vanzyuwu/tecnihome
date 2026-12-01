"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Configuración de Motion para toda la parte pública:
 * - reducedMotion="user": si la persona pidió "reducir movimiento" en su
 *   teléfono o computador, las animaciones se apagan.
 * - LazyMotion + domAnimation: carga solo lo necesario (unos 15 KB en vez
 *   de ~35 KB), para cuidar la velocidad en celulares de gama baja.
 */
export function Proveedores({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.18, ease: "easeOut" }}>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
