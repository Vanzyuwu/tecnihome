"use client";

import { ImageUpIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { AreaTexto } from "@/components/admin/AreaTexto";
import { Mensaje } from "@/components/admin/Campo";
import { Button } from "@/components/ui/button";
import { esquemaDescripcionFoto } from "@/lib/esquemas/producto";
import { prepararFoto, rutaNueva, subirArchivo, type FotoPreparada } from "@/lib/navegador/subir";

/**
 * Elegir una foto (docs/05 §3), paso a paso:
 * 1) tipo, 2) se redibuja a WebP, 3) aviso de recorte si no es 4:3,
 * 4) descripción obligatoria, 5) subida con avance en %.
 * Con `productoId` null (producto aún sin crear) no sube: entrega la foto
 * preparada y el editor la sube al crear el producto.
 */

const TOLERANCIA = 0.05;

export type FotoElegida = { ruta: string | null; descripcion: string; foto: FotoPreparada };

type Paso =
  | { tipo: "inicio" }
  | { tipo: "revisar"; foto: FotoPreparada; recorte: "alta" | "ancha" | null; aceptoRecorte: boolean }
  | { tipo: "subiendo"; porcentaje: number };

export function SelectorFoto({
  productoId,
  textoBoton,
  descripcionInicial = "",
  variante = "suave",
  alListo,
  alCancelar,
  proporcion = 4 / 3,
  crearRuta,
}: {
  productoId: number | null;
  textoBoton: string;
  descripcionInicial?: string;
  variante?: "suave" | "primario";
  alListo: (elegida: FotoElegida) => Promise<{ ok: boolean; error?: string }>;
  alCancelar?: () => void;
  /** Ancho / alto del espacio: 4:3 en productos, 3:2 en las fotos de página. */
  proporcion?: number;
  /** Para fotos que no son de un producto (Apariencia): arma la ruta en Storage. */
  crearRuta?: () => string;
}) {
  const id = useId();
  const refArchivo = useRef<HTMLInputElement>(null);
  const [paso, setPaso] = useState<Paso>({ tipo: "inicio" });
  const [descripcion, setDescripcion] = useState(descripcionInicial);
  const [error, setError] = useState<string | null>(null);
  const [errorDescripcion, setErrorDescripcion] = useState<string | undefined>();

  function limpiarArchivo() {
    if (refArchivo.current) refArchivo.current.value = "";
  }

  function cancelar() {
    if (paso.tipo === "revisar") URL.revokeObjectURL(paso.foto.vistaPrevia);
    setPaso({ tipo: "inicio" });
    setErrorDescripcion(undefined);
    setError(null);
    limpiarArchivo();
    alCancelar?.();
  }

  async function alElegir(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setError(null);
    try {
      const foto = await prepararFoto(archivo);
      const diferencia = (foto.ancho / foto.alto - proporcion) / proporcion;
      const recorte = Math.abs(diferencia) <= TOLERANCIA ? null : diferencia < 0 ? "alta" : "ancha";
      setPaso({ tipo: "revisar", foto, recorte, aceptoRecorte: recorte === null });
    } catch {
      setError("Este archivo no es una foto que podamos usar. Elija una foto JPG, PNG o WebP.");
      limpiarArchivo();
    }
  }

  async function guardar() {
    if (paso.tipo !== "revisar") return;
    const leida = esquemaDescripcionFoto.safeParse(descripcion);
    if (!leida.success) {
      setErrorDescripcion(leida.error.issues[0].message);
      document.getElementById(`${id}-descripcion`)?.focus();
      return;
    }
    const { foto } = paso;
    let ruta: string | null = null;

    if (productoId !== null || crearRuta) {
      ruta = crearRuta ? crearRuta() : rutaNueva(productoId!, "webp");
      setPaso({ tipo: "subiendo", porcentaje: 0 });
      try {
        await subirArchivo("fotos", ruta, foto.archivo, (porcentaje) => setPaso({ tipo: "subiendo", porcentaje }));
      } catch (e) {
        setPaso({ tipo: "revisar", foto, recorte: null, aceptoRecorte: true });
        setError(
          e instanceof Error && e.message === "sin-sesion"
            ? "Su sesión terminó. Vuelva a entrar al panel."
            : "No pudimos subir la foto. Revise su conexión e intente de nuevo.",
        );
        return;
      }
    }

    const r = await alListo({ ruta, descripcion: leida.data, foto });
    if (!r.ok) {
      setPaso({ tipo: "revisar", foto, recorte: null, aceptoRecorte: true });
      setError(r.error ?? "No pudimos guardar la foto. Intente de nuevo.");
      return;
    }
    // En modo "producto nuevo" la vista previa la sigue usando el editor.
    if (ruta !== null) URL.revokeObjectURL(foto.vistaPrevia);
    setPaso({ tipo: "inicio" });
    setDescripcion("");
    limpiarArchivo();
  }

  return (
    <div className="flex flex-col gap-4">
      {error && <Mensaje tipo="error">{error}</Mensaje>}

      {/* El input queda siempre montado para poder abrirlo desde el botón. */}
      <input
        ref={refArchivo}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={alElegir}
      />

      {paso.tipo === "inicio" && (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant={variante} onClick={() => refArchivo.current?.click()}>
            <ImageUpIcon aria-hidden="true" />
            {textoBoton}
          </Button>
          {alCancelar && (
            <Button type="button" variant="fantasma" onClick={cancelar}>
              Cancelar
            </Button>
          )}
        </div>
      )}

      {paso.tipo === "revisar" && (
        <div className="flex flex-col gap-4 rounded-boton border-2 border-primary bg-background p-4">
          {paso.foto.achicada && <Mensaje tipo="info">Achicamos su foto para que cargue rápido. Se ve igual.</Mensaje>}

          <VistaRecorte foto={paso.foto} proporcion={proporcion} />
          {paso.recorte && (
            <p>
              {paso.recorte === "alta" ? "Su foto es más alta que el espacio." : "Su foto es más ancha que el espacio."} Se
              verá la parte marcada; lo de afuera se recorta.
            </p>
          )}

          {paso.recorte && !paso.aceptoRecorte ? (
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={() => setPaso({ ...paso, aceptoRecorte: true })}>
                Usar así
              </Button>
              <Button
                type="button"
                variant="suave"
                onClick={() => {
                  URL.revokeObjectURL(paso.foto.vistaPrevia);
                  setPaso({ tipo: "inicio" });
                  limpiarArchivo();
                  refArchivo.current?.click();
                }}
              >
                Elegir otra foto
              </Button>
            </div>
          ) : (
            <>
              <AreaTexto
                id={`${id}-descripcion`}
                etiqueta="¿Qué se ve en la foto?"
                ayuda="Obligatorio. Ejemplo: «Barra de 60 cm instalada junto al WC». Lo escuchan quienes no ven la foto."
                maximo={150}
                rows={2}
                value={descripcion}
                onChange={(e) => {
                  setDescripcion(e.target.value);
                  setErrorDescripcion(undefined);
                }}
                error={errorDescripcion}
              />
              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={guardar}>
                  {productoId === null && !crearRuta ? "Agregar foto" : "Guardar foto"}
                </Button>
                <Button type="button" variant="fantasma" onClick={cancelar}>
                  Cancelar
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {paso.tipo === "subiendo" && (
        <div className="flex flex-col gap-2" role="status">
          <p className="font-bold">Subiendo foto… {paso.porcentaje} %</p>
          <div className="h-3 overflow-hidden rounded-full bg-panel" aria-hidden="true">
            <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${paso.porcentaje}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

/** Muestra la foto entera con el área visible (centrada) marcada y lo demás oscurecido. */
function VistaRecorte({ foto, proporcion: objetivo }: { foto: FotoPreparada; proporcion: number }) {
  const proporcion = foto.ancho / foto.alto;
  const altoVisible = proporcion < objetivo ? proporcion / objetivo : 1;
  const anchoVisible = proporcion > objetivo ? objetivo / proporcion : 1;
  const margenY = ((1 - altoVisible) / 2) * 100;
  const margenX = ((1 - anchoVisible) / 2) * 100;

  return (
    <div
      className="relative mx-auto w-full max-w-sm overflow-hidden rounded-boton bg-neutro"
      style={{ aspectRatio: `${foto.ancho} / ${foto.alto}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:), no pasa por next/image */}
      <img src={foto.vistaPrevia} alt="Vista previa de la foto elegida" className="size-full object-cover" />
      {(margenX > 0 || margenY > 0) && (
        <div
          aria-hidden="true"
          className="absolute rounded-sm border-4 border-white shadow-[0_0_0_9999px_rgb(0_0_0/0.55)]"
          style={{ top: `${margenY}%`, bottom: `${margenY}%`, left: `${margenX}%`, right: `${margenX}%` }}
        />
      )}
    </div>
  );
}
