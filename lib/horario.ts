/**
 * Horario de atención (RF-08), hora de America/Santiago. Lo elige el dueño
 * en el panel (tabla `configuracion`). Por ahora no considera feriados.
 * Sin "server-only": lo usan también componentes del navegador.
 */

export type Horario = {
  /** 1 = lunes … 7 = domingo */
  dias: number[];
  /** "09:00" */
  inicio: string;
  /** "19:00" */
  termino: string;
};

export const HORARIO_POR_DEFECTO: Horario = { dias: [1, 2, 3, 4, 5], inicio: "09:00", termino: "19:00" };

export const NOMBRES_DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

/** "09:00:00" o "09:00" → "9:00" */
export function hora(texto: string) {
  const [h, m] = texto.split(":");
  return `${Number(h)}:${m ?? "00"}`;
}

/** [1,2,3,4,5] → "lunes a viernes"; [1,3,5] → "lunes, miércoles y viernes". */
export function textoDias(dias: number[]) {
  const orden = [...new Set(dias)].filter((d) => d >= 1 && d <= 7).sort((a, b) => a - b);
  if (orden.length === 0) return "";
  if (orden.length === 7) return "todos los días";
  // Tramos seguidos: 1-5 → "lunes a viernes".
  const tramos: number[][] = [];
  for (const d of orden) {
    const ultimo = tramos.at(-1);
    if (ultimo && d === ultimo.at(-1)! + 1) ultimo.push(d);
    else tramos.push([d]);
  }
  const partes = tramos.map((t) =>
    t.length >= 3 ? `${NOMBRES_DIAS[t[0] - 1]} a ${NOMBRES_DIAS[t.at(-1)! - 1]}` : t.map((d) => NOMBRES_DIAS[d - 1]).join(", "),
  );
  const plano = partes.join(", ").split(", ");
  return plano.length > 1 ? `${plano.slice(0, -1).join(", ")} y ${plano.at(-1)}` : plano[0];
}

/** "Lunes a viernes, de 9:00 a 19:00" */
export function textoHorario(h: Horario) {
  const dias = textoDias(h.dias);
  const frase = `${dias}, de ${hora(h.inicio)} a ${hora(h.termino)}`;
  return frase.charAt(0).toUpperCase() + frase.slice(1);
}

/** ¿Ahora mismo está fuera del horario de atención? */
export function estaFueraDeHorario(h: Horario, fecha = new Date()) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Santiago",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(fecha);
  const dias: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  const dia = dias[partes.find((p) => p.type === "weekday")?.value ?? ""];
  const minutos = Number(partes.find((p) => p.type === "hour")?.value) * 60 + Number(partes.find((p) => p.type === "minute")?.value);
  const aMinutos = (t: string) => {
    const [hh, mm] = t.split(":").map(Number);
    return hh * 60 + (mm || 0);
  };
  return !h.dias.includes(dia) || minutos < aMinutos(h.inicio) || minutos >= aMinutos(h.termino);
}
