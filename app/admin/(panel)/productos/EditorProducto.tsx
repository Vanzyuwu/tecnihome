"use client";

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { toast } from "sonner";
import { AreaTexto } from "@/components/admin/AreaTexto";
import { Panel } from "@/components/admin/Estructura";
import { FilaInterruptor } from "@/components/admin/FilaInterruptor";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { erroresPorCampo, esquemaProducto, ILUSTRACIONES, leerPrecio, ZONAS_VALIDAS } from "@/lib/esquemas/producto";
import { rutaNueva, subirArchivo } from "@/lib/navegador/subir";
import { cambiarInterruptor, guardarManual, guardarProducto, registrarFoto } from "./acciones";
import { FotosProducto, type FotoVista } from "./FotosProducto";
import { ManualProducto } from "./ManualYBorrar";
import type { FotoElegida } from "./SelectorFoto";

/**
 * Editor de producto (docs/05 §2.5), para crear y para editar.
 * Columna principal: Información, ¿Dónde se usa? y Tamaños y precios.
 * Columna lateral: Estado, Fotos, Manual y Dibujo provisorio.
 * Barra de guardar fija abajo cuando hay cambios (o siempre, al crear).
 * Valida en el navegador para avisar al tiro; el servidor vuelve a validar.
 */

export type VarianteFormulario = {
  clave: string;
  id?: number;
  nombre: string;
  precio_solo: string;
  precio_instalado: string;
  precio_referencia: string;
  carga_maxima_kg: string;
};

export type DatosFormulario = {
  nombre: string;
  descripcion: string;
  material: string;
  medidas: string;
  ideal_para: string;
  zonas: string[];
  zona_otra: string;
  hay_zona_otra: boolean;
  ilustracion: string;
  agotado: boolean;
  destacado: boolean;
  activo: boolean;
  a_medida: boolean;
  unidad_precio: string;
  variantes: VarianteFormulario[];
};

const NOMBRES_DIBUJO: Record<(typeof ILUSTRACIONES)[number], string> = {
  barra: "Barra de seguridad",
  plegable: "Barra plegable",
  rebaje: "Rebaje de tina",
};
const NOMBRES_ZONA: Record<(typeof ZONAS_VALIDAS)[number], string> = { WC: "WC", Ducha: "Ducha", Tina: "Tina" };
const SIN_DIBUJO = "ninguno";

const formatoMiles = (texto: string) => {
  const n = leerPrecio(texto);
  return Number.isNaN(n) ? "" : n.toLocaleString("es-CL");
};

const nuevaVariante = (): VarianteFormulario => ({
  clave: crypto.randomUUID(),
  nombre: "",
  precio_solo: "",
  precio_instalado: "",
  precio_referencia: "",
  carga_maxima_kg: "",
});

type Props = {
  iniciales: DatosFormulario;
  zonaPeligro?: ReactNode;
} & (
  | { modo: "nuevo" }
  | { modo: "guardado"; productoId: number; fotos: FotoVista[]; manualUrl: string | null }
);

export function EditorProducto(props: Props) {
  const router = useRouter();
  const [datos, setDatos] = useState(props.iniciales);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cambios, setCambios] = useState(false);
  const [guardando, iniciar] = useTransition();
  const [progreso, setProgreso] = useState<string | null>(null);
  // Solo al crear: fotos y manual en espera, se suben después de crear el producto.
  const [fotosNuevas, setFotosNuevas] = useState<(FotoVista & { elegida: FotoElegida })[]>([]);
  const [manualNuevo, setManualNuevo] = useState<File | null>(null);
  const esNuevo = props.modo === "nuevo";

  // Next guarda esta pantalla al navegar: si el producto cambió en otra parte
  // (por ejemplo en la lista), se usan los datos nuevos para no guardar encima
  // los viejos. Lo que esté escrito y sin guardar no se toca.
  const [base, setBase] = useState(props.iniciales);
  if (!cambios && base !== props.iniciales) {
    setBase(props.iniciales);
    setDatos(props.iniciales);
  }

  useEffect(() => {
    if (!cambios && !(esNuevo && fotosNuevas.length > 0)) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [cambios, esNuevo, fotosNuevas.length]);

  function poner<K extends keyof DatosFormulario>(campo: K, valor: DatosFormulario[K]) {
    setDatos((d) => ({ ...d, [campo]: valor }));
    setCambios(true);
  }
  const ponerVariante = (clave: string, campo: keyof VarianteFormulario, valor: string) =>
    poner("variantes", datos.variantes.map((v) => (v.clave === clave ? { ...v, [campo]: valor } : v)));
  function moverVariante(i: number, paso: -1 | 1) {
    const lista = [...datos.variantes];
    [lista[i], lista[i + paso]] = [lista[i + paso], lista[i]];
    poner("variantes", lista);
  }

  function descartar() {
    setDatos(props.iniciales);
    setErrores({});
    setCambios(false);
  }

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    const entrada = {
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      material: datos.material,
      medidas: datos.medidas,
      ideal_para: datos.ideal_para.split(",").map((t) => t.trim()).filter(Boolean),
      zonas: datos.zonas,
      zona_otra: datos.hay_zona_otra ? datos.zona_otra : null,
      ilustracion: datos.ilustracion === "" ? null : datos.ilustracion,
      agotado: datos.agotado,
      destacado: datos.destacado,
      // Al crear nace oculto; si pidió mostrarlo, se enciende después de subir las fotos.
      activo: esNuevo ? false : datos.activo,
      a_medida: datos.a_medida,
      unidad_precio: datos.a_medida ? datos.unidad_precio : null,
      variantes: datos.variantes.map((v) => ({
        id: v.id,
        nombre: v.nombre,
        // A medida: solo el valor referencial, y puede ir vacío ("A cotizar").
        precio_solo: datos.a_medida ? null : leerPrecio(v.precio_solo),
        precio_instalado: datos.a_medida ? null : leerPrecio(v.precio_instalado),
        precio_referencia: !datos.a_medida || v.precio_referencia.trim() === "" ? null : leerPrecio(v.precio_referencia),
        carga_maxima_kg: v.carga_maxima_kg.trim() === "" ? null : leerPrecio(v.carga_maxima_kg),
      })),
    };

    const mostrarErrores = (lista: Record<string, string>, texto: string) => {
      setErrores(lista);
      toast.error(texto);
      // Lleva al primer campo con problema.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
    };

    const leido = esquemaProducto.safeParse(entrada);
    if (!leido.success) return mostrarErrores(erroresPorCampo(leido.error), "Revise los campos marcados en rojo.");

    iniciar(async () => {
      const r = await guardarProducto(esNuevo ? null : props.productoId, entrada);
      if (!r.ok) return mostrarErrores(r.errores ?? {}, r.error ?? "No pudimos guardar. Intente de nuevo.");
      setErrores({});
      setCambios(false);

      if (!esNuevo || !r.id) {
        toast.success(r.mensaje);
        return router.refresh();
      }

      // Producto recién creado: subir lo que quedó en espera, en orden (la primera es la principal).
      const id = r.id;
      let fallas = 0;
      for (const [i, f] of fotosNuevas.entries()) {
        setProgreso(`Subiendo foto ${i + 1} de ${fotosNuevas.length}…`);
        try {
          const ruta = rutaNueva(id, "webp");
          await subirArchivo("fotos", ruta, f.elegida.foto.archivo, () => {});
          const rf = await registrarFoto({ productoId: id, ruta, descripcion: f.descripcion });
          if (!rf.ok) fallas++;
        } catch {
          fallas++;
        }
      }
      if (manualNuevo) {
        setProgreso("Subiendo el manual…");
        try {
          const ruta = rutaNueva(id, "pdf");
          await subirArchivo("manuales", ruta, manualNuevo, () => {});
          if (!(await guardarManual({ productoId: id, ruta })).ok) fallas++;
        } catch {
          fallas++;
        }
      }
      if (datos.activo) {
        const rv = await cambiarInterruptor({ productoId: id, campo: "activo", valor: true });
        if (!rv.ok) toast.info("El producto quedó oculto: " + (rv.error ?? "agregue una foto principal para mostrarlo."));
      }
      setProgreso(null);
      fotosNuevas.forEach((f) => URL.revokeObjectURL(f.url));
      // Deja el formulario en blanco para el próximo producto.
      descartar();
      setFotosNuevas([]);
      setManualNuevo(null);
      if (fallas > 0) toast.error(`Producto creado, pero ${fallas === 1 ? "un archivo no se subió" : `${fallas} archivos no se subieron`}. Intente agregarlos de nuevo.`);
      router.push(`/admin/productos/${id}?aviso=creado`);
    });
  }

  const error = (clave: string) => errores[clave];
  const verBarra = esNuevo || cambios || guardando;

  const fotosVista: FotoVista[] = props.modo === "guardado" ? props.fotos : fotosNuevas;

  return (
    <form onSubmit={guardar} noValidate className={verBarra ? "pb-28" : undefined}>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        {/* Columna principal */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel id="informacion" titulo="Información">
            <div className="flex flex-col gap-6">
              <CampoTexto
                id="nombre"
                etiqueta="Nombre del producto"
                ayuda="Así aparece en la página."
                value={datos.nombre}
                maxLength={80}
                alCambiar={(v) => poner("nombre", v)}
                error={error("nombre")}
              />
              <AreaTexto
                id="descripcion"
                etiqueta="Descripción"
                ayuda="Para qué sirve, en palabras simples."
                maximo={300}
                value={datos.descripcion}
                onChange={(e) => poner("descripcion", e.target.value)}
                error={error("descripcion")}
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <CampoTexto id="material" etiqueta="Material" opcional value={datos.material} maxLength={80} alCambiar={(v) => poner("material", v)} error={error("material")} />
                <CampoTexto id="medidas" etiqueta="Medidas" opcional value={datos.medidas} maxLength={80} alCambiar={(v) => poner("medidas", v)} error={error("medidas")} />
              </div>
              <CampoTexto
                id="ideal-para"
                etiqueta="Ideal para"
                opcional
                ayuda="Sepárelos con comas. Ejemplo: ducha, WC, baños pequeños."
                value={datos.ideal_para}
                alCambiar={(v) => poner("ideal_para", v)}
                error={error("ideal_para") ?? Object.entries(errores).find(([k]) => k.startsWith("ideal_para."))?.[1]}
              />
            </div>
          </Panel>

          <Panel id="zonas" titulo="¿Dónde se usa?" descripcion="Sirve para el filtro del catálogo. Marque todos los que correspondan.">
            <fieldset className="flex flex-col gap-4">
              <legend className="sr-only">¿Dónde se usa?</legend>
              <div className="flex flex-wrap gap-3">
                {ZONAS_VALIDAS.map((zona) => (
                  <Opcion
                    key={zona}
                    texto={NOMBRES_ZONA[zona]}
                    marcada={datos.zonas.includes(zona)}
                    alCambiar={(m) => poner("zonas", m ? [...datos.zonas, zona] : datos.zonas.filter((z) => z !== zona))}
                  />
                ))}
                <Opcion texto="Otro lugar" marcada={datos.hay_zona_otra} alCambiar={(m) => poner("hay_zona_otra", m)} />
              </div>
              {datos.hay_zona_otra && (
                <CampoTexto
                  id="zona-otra"
                  etiqueta="¿Cuál otro lugar?"
                  ayuda="Ejemplo: pasillo, escalera, dormitorio."
                  value={datos.zona_otra}
                  maxLength={40}
                  alCambiar={(v) => poner("zona_otra", v)}
                  error={error("zona_otra")}
                />
              )}
            </fieldset>
          </Panel>

          <Panel
            id="precios"
            titulo="Tamaños y precios"
            descripcion="Precios con IVA incluido. Si el producto tiene un solo tamaño, deje una sola fila."
          >
            {error("variantes") && <p className="mb-4 font-bold text-destructive">{error("variantes")}</p>}
            <div className="mb-5 flex flex-col gap-4">
              <FilaInterruptor
                texto="Se hace a medida, con visita"
                ayuda="Para pasamanos, rampas y similares. Muestra un valor referencial o «A cotizar»."
                activo={datos.a_medida}
                alCambiar={(v) => poner("a_medida", v)}
              />
              {datos.a_medida && (
                <CampoTexto
                  id="unidad-precio"
                  etiqueta="El valor es por…"
                  opcional
                  ayuda="Ejemplo: metro lineal. Si es por el producto completo, déjelo vacío."
                  value={datos.unidad_precio}
                  maxLength={30}
                  alCambiar={(v) => poner("unidad_precio", v)}
                  error={error("unidad_precio")}
                />
              )}
            </div>
            <ol className="flex flex-col gap-4">
              {datos.variantes.map((v, i) => {
                const base = `variantes.${i}`;
                const n = i + 1;
                const varias = datos.variantes.length > 1;
                return (
                  <li key={v.clave} className="rounded-boton border border-border bg-panel/50 p-4">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <p className="font-bold">{varias ? `Tamaño ${n}` : "Tamaño único"}</p>
                      {varias && (
                        <div className="flex gap-1">
                          <Button type="button" variant="fantasma" size="icono" disabled={i === 0} onClick={() => moverVariante(i, -1)} aria-label={`Subir tamaño ${n}`}>
                            <ArrowUpIcon aria-hidden="true" />
                          </Button>
                          <Button type="button" variant="fantasma" size="icono" disabled={i === datos.variantes.length - 1} onClick={() => moverVariante(i, 1)} aria-label={`Bajar tamaño ${n}`}>
                            <ArrowDownIcon aria-hidden="true" />
                          </Button>
                          <Button type="button" variant="fantasma" size="icono" onClick={() => poner("variantes", datos.variantes.filter((x) => x.clave !== v.clave))} aria-label={`Quitar tamaño ${n}`}>
                            <Trash2Icon aria-hidden="true" className="text-destructive" />
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CampoTexto
                        id={`v${v.clave}-nombre`}
                        etiqueta="Nombre del tamaño"
                        ayuda="Ej.: 60 cm, o «Estándar»."
                        value={v.nombre}
                        maxLength={40}
                        alCambiar={(t) => ponerVariante(v.clave, "nombre", t)}
                        error={error(`${base}.nombre`)}
                      />
                      <CampoTexto
                        id={`v${v.clave}-carga`}
                        etiqueta="Carga máxima"
                        opcional
                        ayuda="En kilos. Dato del fabricante."
                        inputMode="numeric"
                        sufijo="kg"
                        value={v.carga_maxima_kg}
                        alCambiar={(t) => ponerVariante(v.clave, "carga_maxima_kg", t)}
                        error={error(`${base}.carga_maxima_kg`)}
                      />
                      {datos.a_medida ? (
                        <CampoTexto
                          id={`v${v.clave}-referencia`}
                          etiqueta="Valor referencial"
                          opcional
                          ayuda="Vacío = «A cotizar»."
                          inputMode="numeric"
                          prefijo="$"
                          value={v.precio_referencia}
                          alCambiar={(t) => ponerVariante(v.clave, "precio_referencia", t)}
                          alSalir={(t) => ponerVariante(v.clave, "precio_referencia", formatoMiles(t))}
                          error={error(`${base}.precio_referencia`)}
                        />
                      ) : (
                        <>
                          <CampoTexto
                            id={`v${v.clave}-solo`}
                            etiqueta="Precio solo el producto"
                            inputMode="numeric"
                            prefijo="$"
                            value={v.precio_solo}
                            alCambiar={(t) => ponerVariante(v.clave, "precio_solo", t)}
                            alSalir={(t) => ponerVariante(v.clave, "precio_solo", formatoMiles(t))}
                            error={error(`${base}.precio_solo`)}
                          />
                          <CampoTexto
                            id={`v${v.clave}-instalado`}
                            etiqueta="Precio instalado"
                            inputMode="numeric"
                            prefijo="$"
                            value={v.precio_instalado}
                            alCambiar={(t) => ponerVariante(v.clave, "precio_instalado", t)}
                            alSalir={(t) => ponerVariante(v.clave, "precio_instalado", formatoMiles(t))}
                            error={error(`${base}.precio_instalado`)}
                          />
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            {datos.variantes.length < 12 && (
              <Button type="button" variant="suave" className="mt-4" onClick={() => poner("variantes", [...datos.variantes, nuevaVariante()])}>
                <PlusIcon aria-hidden="true" />
                Agregar otro tamaño
              </Button>
            )}
          </Panel>

          {props.zonaPeligro}
        </div>

        {/* Columna lateral */}
        <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-24">
          <Panel id="estado" titulo="Estado">
            <div className="flex flex-col">
              <FilaInterruptor
                texto="Visible en la página"
                ayuda={esNuevo ? "Necesita al menos una foto o un dibujo." : undefined}
                activo={datos.activo}
                alCambiar={(v) => poner("activo", v)}
                error={error("activo")}
              />
              <FilaInterruptor texto="Destacado en el inicio" activo={datos.destacado} alCambiar={(v) => poner("destacado", v)} />
              <FilaInterruptor texto="Agotado" activo={datos.agotado} alCambiar={(v) => poner("agotado", v)} />
            </div>
          </Panel>

          <Panel id="fotos" titulo="Fotos" descripcion="Use fotos más anchas que altas (4:3).">
            {props.modo === "guardado" ? (
              <FotosProducto key={fotosVista.length} modo="guardado" productoId={props.productoId} fotos={fotosVista} />
            ) : (
              <FotosProducto
                modo="nuevo"
                fotos={fotosVista}
                alAgregar={(elegida) =>
                  setFotosNuevas((fs) => [
                    ...fs,
                    { clave: crypto.randomUUID(), url: elegida.foto.vistaPrevia, descripcion: elegida.descripcion, elegida },
                  ])
                }
                alCambiar={(accion) =>
                  setFotosNuevas((fs) => {
                    const lista = [...fs];
                    const i = accion.indice;
                    if (accion.tipo === "borrar") URL.revokeObjectURL(lista.splice(i, 1)[0].url);
                    if (accion.tipo === "subir" && i > 1) [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]];
                    if (accion.tipo === "bajar" && i < lista.length - 1) [lista[i + 1], lista[i]] = [lista[i], lista[i + 1]];
                    if (accion.tipo === "principal") lista.unshift(lista.splice(i, 1)[0]);
                    if (accion.tipo === "descripcion") lista[i] = { ...lista[i], descripcion: accion.descripcion.trim() };
                    return lista;
                  })
                }
              />
            )}
          </Panel>

          <Panel id="manual" titulo="Manual de instalación" descripcion="PDF de hasta 10 MB.">
            {props.modo === "guardado" ? (
              <ManualProducto modo="guardado" productoId={props.productoId} manualUrl={props.manualUrl} />
            ) : (
              <ManualProducto modo="nuevo" pendiente={manualNuevo} alElegirPendiente={setManualNuevo} />
            )}
          </Panel>

          <Panel id="dibujo" titulo="Dibujo provisorio" descripcion="Se muestra solo mientras el producto no tenga foto.">
            <label htmlFor="ilustracion" className="sr-only">
              Dibujo provisorio
            </label>
            <Select value={datos.ilustracion || SIN_DIBUJO} onValueChange={(v) => poner("ilustracion", v === SIN_DIBUJO ? "" : v)}>
              <SelectTrigger id="ilustracion">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SIN_DIBUJO}>Ninguno</SelectItem>
                {ILUSTRACIONES.map((i) => (
                  <SelectItem key={i} value={i}>
                    {NOMBRES_DIBUJO[i]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Panel>
        </div>
      </div>

      {/* Barra de guardar: fija abajo mientras haya algo por guardar. */}
      {verBarra && (
        <div className="fixed inset-x-0 bottom-0 z-40 pb-(--insignia) border-t border-border bg-background/95 shadow-[0_-4px_16px_rgb(31_42_68/0.08)] backdrop-blur lg:left-72">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
            <p className="font-bold" role="status">
              {progreso ?? (guardando ? "Guardando…" : esNuevo ? "Producto nuevo, sin guardar" : "Tiene cambios sin guardar")}
            </p>
            <div className="flex flex-1 justify-end gap-2 sm:flex-none">
              {!esNuevo && (
                <Button type="button" variant="fantasma" className="px-2 sm:px-5" disabled={guardando} onClick={descartar}>
                  Descartar
                </Button>
              )}
              <Button type="submit" size="lg" disabled={guardando} className="flex-1 px-2 sm:flex-none sm:px-6">
                {guardando ? "Guardando…" : esNuevo ? "Crear producto" : "Guardar cambios"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

/** Campo de una línea con etiqueta visible, ayuda, error y prefijo/sufijo opcional. */
function CampoTexto({
  id,
  etiqueta,
  ayuda,
  error,
  opcional,
  prefijo,
  sufijo,
  value,
  alCambiar,
  alSalir,
  maxLength,
  inputMode,
}: {
  id: string;
  etiqueta: string;
  ayuda?: string;
  error?: string;
  opcional?: boolean;
  prefijo?: string;
  sufijo?: string;
  value: string;
  alCambiar: (valor: string) => void;
  alSalir?: (valor: string) => void;
  maxLength?: number;
  inputMode?: "numeric";
}) {
  const descripciones = [ayuda && `${id}-ayuda`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-bold">
        {etiqueta}
        {opcional && <span className="font-normal text-muted-foreground"> (opcional)</span>}
      </label>
      {ayuda && (
        <p id={`${id}-ayuda`} className="-mt-1 text-muted-foreground">
          {ayuda}
        </p>
      )}
      <div className="relative">
        {prefijo && (
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-bold">
            {prefijo}
          </span>
        )}
        <Input
          id={id}
          value={value}
          maxLength={maxLength}
          inputMode={inputMode}
          aria-invalid={error ? true : undefined}
          aria-describedby={descripciones}
          onChange={(e) => alCambiar(e.target.value)}
          onBlur={alSalir ? (e) => alSalir(e.target.value) : undefined}
          className={`${prefijo ? "pl-9" : ""} ${sufijo ? "pr-12" : ""} ${error ? "border-destructive" : ""}`}
        />
        {sufijo && (
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground">
            {sufijo}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="font-bold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Casilla grande tipo "ficha": toda la ficha se puede tocar. */
function Opcion({ texto, marcada, alCambiar }: { texto: string; marcada: boolean; alCambiar: (marcada: boolean) => void }) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-boton border-2 px-4 transition-colors duration-150 ${
        marcada ? "border-primary bg-primary/5" : "border-border hover:border-input"
      }`}
    >
      <Checkbox checked={marcada} onCheckedChange={(v) => alCambiar(v === true)} />
      {texto}
    </label>
  );
}
