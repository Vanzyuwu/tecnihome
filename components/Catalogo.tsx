"use client";

import { SearchIcon, SlidersHorizontalIcon, XIcon } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { resumenPrecio } from "@/lib/precios";
import { ZONAS, type Producto, type Zona } from "@/lib/productos-tipos";
import { linkConMensaje, MENSAJE_ASESORIA } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./BotonWhatsApp";
import { TarjetaProducto } from "./TarjetaProducto";

/**
 * Catálogo tipo tienda (docs/04 §3): buscador y filtros a la izquierda,
 * grilla de productos a la derecha. En celular los filtros se abren con un
 * botón "Filtros". Todo se filtra en el navegador (son pocos productos).
 */

type Orden = "menor" | "mayor" | "nombre";

/** Compara por precio. Los "A cotizar" (sin valor) van siempre al final. */
function compararPrecio(a: Producto, b: Producto, sentido: 1 | -1) {
  const [x, y] = [resumenPrecio(a).valor, resumenPrecio(b).valor];
  if (x === null || y === null) return Number(x === null) - Number(y === null);
  return (x - y) * sentido;
}

/** Quita tildes y mayúsculas para que "baño" y "bano" encuentren lo mismo. */
const normalizar = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

type FiltroZona = Zona | "Otro";
const NOMBRE_ZONA: Record<FiltroZona, string> = { WC: "En el WC", Ducha: "En la ducha", Tina: "En la tina", Otro: "Otros lugares" };

export function Catalogo({ productos }: { productos: Producto[] }) {
  const id = useId();
  const [busqueda, setBusqueda] = useState("");
  const [zonas, setZonas] = useState<FiltroZona[]>([]);
  // "Otros lugares" solo aparece si algún producto tiene un lugar escrito por el dueño.
  const opcionesZona: FiltroZona[] = productos.some((p) => p.zonaOtra) ? [...ZONAS, "Otro"] : ZONAS;
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [orden, setOrden] = useState<Orden>("menor");
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);

  const resultado = useMemo(() => {
    const q = normalizar(busqueda.trim());
    const lista = productos.filter((p) => {
      if (soloDisponibles && p.agotado) return false;
      if (zonas.length > 0 && !zonas.some((z) => (z === "Otro" ? Boolean(p.zonaOtra) : p.zonas.includes(z)))) return false;
      if (q && !normalizar(`${p.nombre} ${p.descripcion} ${p.idealPara.join(" ")} ${p.zonaOtra ?? ""}`).includes(q)) return false;
      return true;
    });
    return lista.sort((a, b) =>
      orden === "nombre"
        ? a.nombre.localeCompare(b.nombre, "es")
        : orden === "menor"
          ? compararPrecio(a, b, 1)
          : compararPrecio(a, b, -1),
    );
  }, [productos, busqueda, zonas, soloDisponibles, orden]);

  const filtrosActivos = zonas.length + (soloDisponibles ? 1 : 0) + (busqueda.trim() ? 1 : 0);

  function limpiar() {
    setBusqueda("");
    setZonas([]);
    setSoloDisponibles(false);
  }

  function alternarZona(z: FiltroZona) {
    setZonas((actual) => (actual.includes(z) ? actual.filter((x) => x !== z) : [...actual, z]));
  }

  const casilla = "size-6 shrink-0 cursor-pointer rounded accent-[var(--color-titulo)]";
  const etiquetaCasilla = "flex min-h-12 cursor-pointer items-center gap-3 text-lg";

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
      {/* ── Buscador y filtros ── */}
      <aside aria-label="Buscar y filtrar productos" className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
        <h2 className="sr-only">Buscar y filtrar</h2>
        {/* Buscador: siempre visible */}
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-buscar`} className="font-bold">
            Buscar producto
          </label>
          <div className="relative">
            <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-6 -translate-y-1/2 text-primary" />
            <input
              id={`${id}-buscar`}
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej.: barra, tina"
              className="min-h-14 w-full rounded-boton border-2 border-input bg-background pr-4 pl-12 text-lg placeholder:text-texto/70 focus-visible:border-primary"
            />
          </div>
        </div>

        {/* Celular: botón para abrir los filtros */}
        <Button
          variant="contorno"
          className="justify-between lg:hidden"
          aria-expanded={filtrosAbiertos}
          aria-controls={`${id}-filtros`}
          onClick={() => setFiltrosAbiertos((a) => !a)}
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontalIcon aria-hidden="true" />
            Filtros{filtrosAbiertos ? "" : zonas.length + (soloDisponibles ? 1 : 0) > 0 ? ` (${zonas.length + (soloDisponibles ? 1 : 0)})` : ""}
          </span>
          <span className="font-normal">{filtrosAbiertos ? "Cerrar" : "Abrir"}</span>
        </Button>

        <div
          id={`${id}-filtros`}
          className={`${filtrosAbiertos ? "flex" : "hidden"} flex-col gap-6 rounded-tarjeta border border-border bg-background p-5 sombra-tarjeta lg:flex`}
        >
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-2 font-bold">¿Dónde lo necesita?</legend>
            {opcionesZona.map((z) => (
              <label key={z} className={etiquetaCasilla}>
                <input type="checkbox" checked={zonas.includes(z)} onChange={() => alternarZona(z)} className={casilla} />
                {NOMBRE_ZONA[z]}
              </label>
            ))}
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-orden`} className="font-bold">
              Ordenar por
            </label>
            <select
              id={`${id}-orden`}
              value={orden}
              onChange={(e) => setOrden(e.target.value as Orden)}
              className="min-h-12 w-full cursor-pointer rounded-boton border-2 border-input bg-background px-3 text-lg"
            >
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
              <option value="nombre">Nombre (A a la Z)</option>
            </select>
          </div>

          <label className={etiquetaCasilla}>
            <input type="checkbox" checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} className={casilla} />
            Solo productos disponibles
          </label>

          {filtrosActivos > 0 && (
            <Button variant="link" className="self-start px-0" onClick={limpiar}>
              <XIcon aria-hidden="true" />
              Limpiar filtros
            </Button>
          )}
        </div>
      </aside>

      {/* ── Resultados ── */}
      <div className="flex flex-col gap-5">
        {/* Título solo para lectores de pantalla: ordena la estructura (h1 → h2 → h3) */}
        <h2 className="sr-only">Lista de productos</h2>
        <p aria-live="polite" className="border-b border-border pb-4 font-bold">
          {resultado.length === 1 ? "1 producto" : `${resultado.length} productos`}
          {filtrosActivos > 0 && <span className="font-normal text-muted-foreground"> (con filtros)</span>}
        </p>

        {resultado.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {resultado.map((p) => (
              <li key={p.slug}>
                <TarjetaProducto producto={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-tarjeta border-2 border-dashed border-input p-6">
            <p className="titulo-3">No encontramos productos con esos filtros.</p>
            <p>Pruebe con otra palabra o limpie los filtros. También puede preguntarnos directamente.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="contorno" onClick={limpiar}>
                <XIcon aria-hidden="true" />
                Limpiar filtros
              </Button>
              <Button asChild variant="whatsapp">
                <a href={linkConMensaje(MENSAJE_ASESORIA)} target="_blank" rel="noopener noreferrer">
                  <IconoWhatsApp />
                  Preguntar por WhatsApp
                  <span className="sr-only">(se abre WhatsApp)</span>
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
