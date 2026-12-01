/**
 * Ilustraciones PROVISORIAS, mientras no lleguen las fotos reales.
 * Todas comparten la misma paleta neutra (pared de azulejos claros, acero
 * gris, loza blanca) y usan el color del tema solo para las flechas que
 * explican cómo funciona el producto. Nada de baños de revista.
 */

const ACERO_OSCURO = "#6e7a8c";
const LOZA_BORDE = "#a7b1bf";

/** Degradado metálico compartido para tubos y placas. */
function DefsAcero({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-tubo`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4f6f9" />
        <stop offset="0.5" stopColor="#c3cad4" />
        <stop offset="1" stopColor="#8f9aaa" />
      </linearGradient>
      <radialGradient id={`${id}-placa`} cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#f4f6f9" />
        <stop offset="1" stopColor="#aab3c0" />
      </radialGradient>
      <marker id={`${id}-punta`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10Z" fill="var(--color-titulo)" />
      </marker>
    </defs>
  );
}

/** Pared de azulejos y piso, el fondo común de todas las escenas. */
function Pared({ ancho, alto, piso }: { ancho: number; alto: number; piso?: number }) {
  const lineas = [];
  for (let x = 80; x < ancho; x += 80) lineas.push(<path key={`v${x}`} d={`M${x} 0V${piso ?? alto}`} />);
  for (let y = 80; y < (piso ?? alto); y += 80) lineas.push(<path key={`h${y}`} d={`M0 ${y}H${ancho}`} />);
  return (
    <>
      <rect width={ancho} height={alto} fill="var(--color-neutro)" />
      <g stroke="#e0e5ec" strokeWidth="2">{lineas}</g>
      {piso && <rect y={piso} width={ancho} height={alto - piso} fill="#dfe4eb" />}
    </>
  );
}

function Barra({ id, x1, x2, y }: { id: string; x1: number; x2: number; y: number }) {
  return (
    <g>
      <rect x={x1 - 6} y={y + 16} width={x2 - x1 + 12} height="12" rx="6" fill="#1f2a44" opacity="0.07" />
      {[x1, x2].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y} r="24" fill={`url(#${id}-placa)`} stroke={ACERO_OSCURO} strokeWidth="2" />
          <circle cx={cx} cy={y} r="14" fill="#c3cad4" />
        </g>
      ))}
      <rect x={x1} y={y - 12} width={x2 - x1} height="24" rx="12" fill={`url(#${id}-tubo)`} stroke={ACERO_OSCURO} strokeWidth="2" />
      <rect x={x1 + 12} y={y - 7} width={x2 - x1 - 24} height="4" rx="2" fill="#fff" opacity="0.75" />
    </g>
  );
}

const svgProps = (etiqueta: string, ancho: number, alto: number) => ({
  role: "img" as const,
  "aria-label": etiqueta,
  viewBox: `0 0 ${ancho} ${alto}`,
  preserveAspectRatio: "xMidYMid slice",
  className: "block h-full w-full",
});

/** Portada: WC con una barra de seguridad instalada al lado. */
export function IlustracionPortada() {
  const id = "portada";
  return (
    <svg {...svgProps("Ilustración de un WC con una barra de seguridad instalada al lado", 560, 420)}>
      <DefsAcero id={id} />
      <Pared ancho={560} alto={420} piso={340} />
      {/* WC */}
      <g fill="#fff" stroke={LOZA_BORDE} strokeWidth="3" strokeLinejoin="round">
        <rect x="170" y="140" width="130" height="80" rx="12" />
        <rect x="222" y="128" width="26" height="12" rx="4" />
        <rect x="150" y="226" width="170" height="20" rx="10" />
        <path d="M162 246h146c0 46-26 70-46 76v18h-54v-18c-20-6-46-30-46-76Z" />
      </g>
      {/* Barra al lado del WC */}
      <Barra id={id} x1={350} x2={500} y={214} />
    </svg>
  );
}

/** Barra de seguridad para baño, sola, de frente. */
export function IlustracionBarra() {
  const id = "barra";
  return (
    <svg {...svgProps("Ilustración de una barra de seguridad recta de acero", 400, 300)}>
      <DefsAcero id={id} />
      <Pared ancho={400} alto={300} />
      <Barra id={id} x1={90} x2={310} y={150} />
    </svg>
  );
}

/** Barra plegable: abajo para afirmarse, con una flecha que muestra que se levanta. */
export function IlustracionPlegable() {
  const id = "plegable";
  return (
    <svg {...svgProps("Ilustración de una barra plegable que se levanta contra la pared", 400, 300)}>
      <DefsAcero id={id} />
      <Pared ancho={400} alto={300} />
      {/* placa de la pared */}
      <rect x="62" y="92" width="44" height="140" rx="10" fill={`url(#${id}-placa)`} stroke={ACERO_OSCURO} strokeWidth="2" />
      <circle cx="84" cy="110" r="4" fill={ACERO_OSCURO} />
      <circle cx="84" cy="214" r="4" fill={ACERO_OSCURO} />
      {/* barra abajo, en forma de U */}
      <path d="M106 150H300a26 26 0 0 1 0 52H106" fill="none" stroke={ACERO_OSCURO} strokeWidth="26" strokeLinecap="round" />
      <path d="M106 150H300a26 26 0 0 1 0 52H106" fill="none" stroke="#c9d0da" strokeWidth="21" strokeLinecap="round" />
      <path d="M114 145H296" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      {/* flecha: se levanta */}
      <path d="M318 128C318 70 250 44 150 58" fill="none" stroke="var(--color-titulo)" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" markerEnd={`url(#${id}-punta)`} />
    </svg>
  );
}

/** Rebaje de tina: corte de la tina con el borde rebajado y cubierto. */
export function IlustracionRebaje() {
  const id = "rebaje";
  return (
    <svg {...svgProps("Ilustración de una tina vista de lado, con una parte del borde rebajada y cubierta con material antideslizante", 400, 300)}>
      <DefsAcero id={id} />
      <Pared ancho={400} alto={300} piso={250} />
      {/* tina con el borde rebajado al centro */}
      <path
        d="M44 110H150V172H250V110H356V196a44 44 0 0 1-44 44H88a44 44 0 0 1-44-44Z"
        fill="#fff"
        stroke={LOZA_BORDE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="84" y="240" width="22" height="10" rx="3" fill={LOZA_BORDE} />
      <rect x="294" y="240" width="22" height="10" rx="3" fill={LOZA_BORDE} />
      {/* capa antideslizante en el rebaje */}
      <rect x="150" y="172" width="100" height="14" fill="var(--color-etiqueta)" stroke={LOZA_BORDE} strokeWidth="2" />
      <g fill="#1f2a44" opacity="0.25">
        {[162, 178, 194, 210, 226, 242].map((x) => (
          <circle key={x} cx={x} cy="179" r="2" />
        ))}
      </g>
      {/* altura original del borde y flecha hacia abajo */}
      <path d="M150 110H250" stroke={LOZA_BORDE} strokeWidth="3" strokeDasharray="8 7" />
      <path d="M200 120V160" stroke="var(--color-titulo)" strokeWidth="4" strokeLinecap="round" markerEnd={`url(#${id}-punta)`} />
    </svg>
  );
}

const POR_TIPO = {
  barra: IlustracionBarra,
  plegable: IlustracionPlegable,
  rebaje: IlustracionRebaje,
};

export function IlustracionProducto({ tipo }: { tipo: keyof typeof POR_TIPO }) {
  const Componente = POR_TIPO[tipo];
  return <Componente />;
}
