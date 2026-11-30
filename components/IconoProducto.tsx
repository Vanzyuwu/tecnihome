/**
 * Dibujo simple del producto, usado mientras no lleguen las fotos reales.
 * No usamos fotos sacadas de internet en la página publicada.
 */
export function IconoProducto({ tipo }: { tipo: "barra" | "tina" | "rebaje" }) {
  const comun = {
    viewBox: "0 0 120 80",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "h-24 w-36",
  };

  if (tipo === "barra") {
    return (
      <svg {...comun}>
        {/* pared con dos soportes y la barra */}
        <rect x="18" y="30" width="16" height="20" rx="4" />
        <rect x="86" y="30" width="16" height="20" rx="4" />
        <path d="M34 40h52" strokeWidth={9} />
      </svg>
    );
  }

  if (tipo === "tina") {
    return (
      <svg {...comun}>
        {/* soporte en la pared y barra levantada en ángulo */}
        <rect x="14" y="44" width="16" height="22" rx="4" />
        <path d="M30 55h20l40-34" strokeWidth={8} />
        <path d="M10 72h100" />
      </svg>
    );
  }

  return (
    <svg {...comun}>
      {/* tina con el borde rebajado */}
      <path d="M10 30h36v18h28V30h36v26a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14Z" />
      <path d="M50 18l10 10 10-10" />
    </svg>
  );
}
