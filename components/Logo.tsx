import Link from "next/link";

/**
 * Logo PROVISORIO (el dueño entrega el real esta semana):
 * una casa con una barra de apoyo, más el nombre del negocio.
 */
export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    // Sin aria-label: el nombre del link es el mismo texto que se ve
    // (así lo encuentra también quien maneja el computador por voz).
    <Link href="/" className="flex w-fit min-w-0 items-center gap-2 sm:gap-3">
      <span
        aria-hidden="true"
        className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${claro ? "bg-white text-titulo" : "bg-titulo text-white"}`}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 15 16 6l11 9" />
          <path d="M8 13v13h16V13" />
          <path d="M12 20h8" strokeWidth="3.4" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`text-2xl font-bold ${claro ? "text-white" : "text-titulo"}`}>Tecnihome</span>{" "}
        <span className={claro ? "text-white" : "text-texto"}>ayudando con sentido</span>
      </span>
    </Link>
  );
}
