/**
 * Horario de atención (RF-08): lunes a viernes de 9:00 a 19:00,
 * hora de America/Santiago. Por ahora no considera feriados.
 */
export function estaFueraDeHorario(fecha = new Date()) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Santiago",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(fecha);

  const dia = partes.find((p) => p.type === "weekday")?.value;
  const hora = Number(partes.find((p) => p.type === "hour")?.value);

  const finDeSemana = dia === "Sat" || dia === "Sun";
  return finDeSemana || hora < 9 || hora >= 19;
}
