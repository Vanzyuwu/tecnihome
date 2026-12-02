/**
 * Textos editables de la página (docs/05 §4): fuente única de claves,
 * nombres en el panel, dónde aparecen, límites y texto por defecto.
 * Sin "server-only": el panel (navegador) también lo usa.
 *
 * La tabla `textos` solo guarda lo que el dueño cambió; si una clave no
 * está, se usa el texto por defecto de aquí. Solo texto plano.
 * El número de WhatsApp NO es editable (lib/whatsapp.ts).
 */

export type DefTexto = {
  clave: string;
  nombre: string;
  ayuda: string;
  limite: number;
  porDefecto: string;
  /** Una línea por punto (se muestra como lista con viñetas). */
  lineas?: boolean;
};

export type SeccionTextos = {
  id: string;
  pagina: "Inicio" | "Envíos e instalación" | "Contacto" | "Todas las páginas";
  titulo: string;
  detalle: string;
  /** Dónde verla en la página pública. */
  verEn: string;
  textos: DefTexto[];
};

export const SECCIONES_TEXTOS: SeccionTextos[] = [
  {
    id: "portada",
    pagina: "Inicio",
    titulo: "Portada",
    detalle: "Título grande, texto de abajo y las 3 líneas con ✓",
    verEn: "/",
    textos: [
      {
        clave: "inicio.titulo",
        nombre: "Título grande del inicio",
        ayuda: "Aparece arriba de todo, en letras grandes.",
        limite: 70,
        porDefecto: "Barras de seguridad para el baño, instaladas en su casa",
      },
      {
        clave: "inicio.subtitulo",
        nombre: "Texto bajo el título",
        ayuda: "Explica en una o dos frases qué hace usted.",
        limite: 200,
        porDefecto:
          "Para bañarse y usar el WC sin miedo a caerse. Instalamos en toda la Región Metropolitana y enviamos a todo Chile.",
      },
      { clave: "inicio.confianza_1", nombre: "Línea con ✓ (1)", ayuda: "Bajo los botones. Corta.", limite: 40, porDefecto: "10 años instalando" },
      { clave: "inicio.confianza_2", nombre: "Línea con ✓ (2)", ayuda: "Bajo los botones. Corta.", limite: 40, porDefecto: "Garantía de 6 meses" },
      { clave: "inicio.confianza_3", nombre: "Línea con ✓ (3)", ayuda: "Bajo los botones. Corta.", limite: 40, porDefecto: "Precios con IVA incluido" },
    ],
  },
  {
    id: "pasos",
    pagina: "Inicio",
    titulo: "Cómo funciona",
    detalle: "Los 3 pasos, con su título y su texto",
    verEn: "/",
    textos: [
      { clave: "pasos.1.titulo", nombre: "Paso 1: título", ayuda: "", limite: 45, porDefecto: "Escríbanos o llámenos" },
      {
        clave: "pasos.1.texto",
        nombre: "Paso 1: texto",
        ayuda: "",
        limite: 180,
        porDefecto: "Cuéntenos qué necesita. Si puede, mándenos una foto del baño.",
      },
      { clave: "pasos.2.titulo", nombre: "Paso 2: título", ayuda: "", limite: 45, porDefecto: "Le confirmamos el precio y el día" },
      {
        clave: "pasos.2.texto",
        nombre: "Paso 2: texto",
        ayuda: "",
        limite: 180,
        porDefecto:
          "Usted paga por transferencia, en efectivo o con link de pago con tarjeta, antes de la instalación o el envío.",
      },
      { clave: "pasos.3.titulo", nombre: "Paso 3: título", ayuda: "", limite: 45, porDefecto: "Lo instalamos o se lo enviamos" },
      {
        clave: "pasos.3.texto",
        nombre: "Paso 3: texto",
        ayuda: "",
        limite: 180,
        porDefecto:
          "En la Región Metropolitana vamos a su casa en hasta 10 días hábiles. A regiones se lo enviamos por Starken, con su manual.",
      },
    ],
  },
  {
    id: "envios",
    pagina: "Envíos e instalación",
    titulo: "Textos de la página",
    detalle: "Banner, instalación, envíos a regiones y pagos",
    verEn: "/despacho-e-instalacion",
    textos: [
      {
        clave: "envios.bajada",
        nombre: "Texto del banner",
        ayuda: "Bajo el título «Envíos, instalación y pagos».",
        limite: 220,
        porDefecto:
          "Instalamos en su casa en toda la Región Metropolitana y enviamos a todo Chile. Aquí le explicamos paso a paso cómo funciona, cómo pagar y qué cubre la garantía.",
      },
      {
        clave: "envios.instalacion",
        nombre: "Instalación en la Región Metropolitana",
        ayuda: "Primer párrafo de esa parte.",
        limite: 300,
        porDefecto:
          "Vamos a su casa, en cualquier comuna de la Región Metropolitana, y le dejamos el producto instalado. No tenemos local: todo se coordina en su domicilio.",
      },
      {
        clave: "envios.regiones",
        nombre: "Envíos a regiones",
        ayuda: "Primer párrafo de esa parte.",
        limite: 300,
        porDefecto:
          "Si vive fuera de la Región Metropolitana, le enviamos el producto a su domicilio para que lo instale usted o alguien de confianza.",
      },
      {
        clave: "envios.pagos",
        nombre: "Cómo pagar",
        ayuda: "Primer párrafo de esa parte.",
        limite: 300,
        porDefecto:
          "El pago se acuerda por WhatsApp y se hace antes del envío o de la instalación. Todos los precios incluyen IVA.",
      },
    ],
  },
  {
    id: "garantia",
    pagina: "Envíos e instalación",
    titulo: "Garantía y cambios",
    detalle: "Duración, qué cubre, cambios y visita técnica",
    verEn: "/despacho-e-instalacion#garantia",
    textos: [
      {
        clave: "garantia.duracion",
        nombre: "Duración de la garantía",
        ayuda: "Solo la duración, por ejemplo «6 meses». Se usa en «Garantía de 6 meses».",
        limite: 20,
        porDefecto: "6 meses",
      },
      {
        clave: "garantia.cubre",
        nombre: "Qué cubre la garantía",
        ayuda: "Un punto por línea (aprete Enter para el siguiente).",
        limite: 300,
        lineas: true,
        porDefecto: "Cubre el producto.\nCubre también la instalación.\nSi algo falla dentro de ese plazo, escríbanos y lo revisamos.",
      },
      {
        clave: "garantia.cambios",
        nombre: "Cuándo se cambia un producto",
        ayuda: "Va después de «Le cambiamos el producto si:». Un punto por línea.",
        limite: 300,
        lineas: true,
        porDefecto: "Llega dañado.\nNo es lo que usted buscaba.",
      },
      {
        clave: "garantia.visita_tecnica",
        nombre: "Visita técnica fuera de garantía",
        ayuda: "Si cambia la duración de la garantía, revise también este texto.",
        limite: 200,
        // TODO(dueño): confirmar esta redacción.
        porDefecto: "Si algo falla después de los 6 meses, la visita técnica cuesta $60.000.",
      },
    ],
  },
  {
    id: "contacto",
    pagina: "Contacto",
    titulo: "Textos de la página",
    detalle: "Texto del banner",
    verEn: "/contacto",
    textos: [
      {
        clave: "contacto.bajada",
        nombre: "Texto del banner de Contacto",
        ayuda: "El horario se agrega solo, después de este texto.",
        limite: 200,
        porDefecto: "Le responde directamente el técnico. Escríbanos o llámenos.",
      },
    ],
  },
  {
    id: "atencion",
    pagina: "Todas las páginas",
    titulo: "Tiempo de respuesta",
    detalle: "La frase «Le respondemos en minutos»",
    verEn: "/contacto",
    textos: [
      {
        clave: "atencion.respuesta",
        nombre: "Frase sobre el tiempo de respuesta",
        ayuda: "Aparece en el pie de página, la barra de contacto y Contacto. Sin punto final.",
        limite: 80,
        porDefecto: "Le respondemos en minutos",
      },
    ],
  },
];

export const TODAS_LAS_DEFS = SECCIONES_TEXTOS.flatMap((s) => s.textos);
const POR_CLAVE = new Map(TODAS_LAS_DEFS.map((d) => [d.clave, d]));

export function defTexto(clave: string) {
  return POR_CLAVE.get(clave);
}

/** Textos por defecto, como { clave: texto }. */
export const TEXTOS_POR_DEFECTO: Record<string, string> = Object.fromEntries(TODAS_LAS_DEFS.map((d) => [d.clave, d.porDefecto]));

export type Textos = Record<string, string>;

/** "Línea 1\nLínea 2" → ["Línea 1", "Línea 2"] (sin líneas vacías). */
export function lineas(texto: string) {
  return texto
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Enlaces fijos que puede llevar una pregunta frecuente (a la página de Envíos). */
export const ENLACES_PREGUNTA = {
  instalacion: { href: "/despacho-e-instalacion#instalacion", texto: "Ver cómo es la instalación" },
  regiones: { href: "/despacho-e-instalacion#regiones", texto: "Ver envíos a regiones" },
  pagos: { href: "/despacho-e-instalacion#pagos", texto: "Ver formas de pago" },
  garantia: { href: "/despacho-e-instalacion#garantia", texto: "Ver garantía y cambios" },
} as const;

export type Enlace = keyof typeof ENLACES_PREGUNTA;

export type Pregunta = {
  id: number;
  pregunta: string;
  respuesta: string;
  orden: number;
  visible: boolean;
  enlace: Enlace | null;
};
