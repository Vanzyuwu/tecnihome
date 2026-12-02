"use client";

import { FileTextIcon, FileUpIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { rutaNueva, subirArchivo } from "@/lib/navegador/subir";
import { borrarProducto, guardarManual } from "./acciones";

export const PESO_MAXIMO_PDF = 10 * 1024 * 1024;

/** Revisa que sea un PDF de 10 MB o menos. Devuelve el problema en palabras, o null. */
export function problemaPdf(archivo: File) {
  if (archivo.type !== "application/pdf") return "El manual debe ser un archivo PDF.";
  if (archivo.size > PESO_MAXIMO_PDF) return "El PDF pesa más de 10 MB. Pídale al fabricante una versión más liviana.";
  return null;
}

const megas = (bytes: number) => `${(bytes / 1024 / 1024).toLocaleString("es-CL", { maximumFractionDigits: 1 })} MB`;

/**
 * Manual de instalación en PDF (docs/05 §2.5, bloque 4).
 * Producto guardado: se sube y guarda al tiro. Producto nuevo: queda en
 * espera (`alElegirPendiente`) y se sube al crear el producto.
 */
export function ManualProducto(
  props:
    | { modo: "guardado"; productoId: number; manualUrl: string | null }
    | { modo: "nuevo"; pendiente: File | null; alElegirPendiente: (archivo: File | null) => void },
) {
  const router = useRouter();
  const refArchivo = useRef<HTMLInputElement>(null);
  const [porcentaje, setPorcentaje] = useState<number | null>(null);
  const [ocupado, iniciar] = useTransition();

  async function alElegir(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    const problema = problemaPdf(archivo);
    if (problema) return void toast.error(problema);
    if (props.modo === "nuevo") return props.alElegirPendiente(archivo);

    const ruta = rutaNueva(props.productoId, "pdf");
    setPorcentaje(0);
    try {
      await subirArchivo("manuales", ruta, archivo, setPorcentaje);
    } catch {
      setPorcentaje(null);
      return void toast.error("No pudimos subir el manual. Revise su conexión e intente de nuevo.");
    }
    setPorcentaje(null);
    iniciar(async () => {
      const r = await guardarManual({ productoId: props.productoId, ruta });
      if (r.ok) {
        toast.success(r.mensaje);
        router.refresh();
      } else toast.error(r.error ?? "No pudimos guardar el manual.");
    });
  }

  function quitar() {
    if (props.modo === "nuevo") return props.alElegirPendiente(null);
    iniciar(async () => {
      const r = await guardarManual({ productoId: props.productoId, ruta: null });
      if (r.ok) {
        toast.success(r.mensaje);
        router.refresh();
      } else toast.error(r.error ?? "No pudimos quitar el manual.");
    });
  }

  const tiene = props.modo === "guardado" ? Boolean(props.manualUrl) : Boolean(props.pendiente);

  return (
    <div className="flex flex-col gap-4">
      <input ref={refArchivo} type="file" accept="application/pdf" className="sr-only" onChange={alElegir} tabIndex={-1} aria-hidden="true" />

      {tiene ? (
        <div className="flex items-center gap-3 rounded-boton border border-border p-3">
          <FileTextIcon aria-hidden="true" className="size-8 shrink-0 text-primary" />
          <div className="flex min-w-0 flex-col">
            <span className="font-bold">Manual de instalación</span>
            <span className="text-muted-foreground">
              {props.modo === "nuevo" && props.pendiente ? `${props.pendiente.name} · ${megas(props.pendiente.size)}` : "PDF guardado"}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-muted-foreground">Sin manual. Si lo agrega, se puede abrir desde la ficha del producto.</p>
      )}

      {porcentaje !== null ? (
        <div className="flex flex-col gap-2" role="status">
          <p className="font-bold">Subiendo manual… {porcentaje} %</p>
          <div className="h-3 overflow-hidden rounded-full bg-panel" aria-hidden="true">
            <div className="h-full bg-primary" style={{ width: `${porcentaje}%` }} />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="suave" disabled={ocupado} onClick={() => refArchivo.current?.click()}>
            <FileUpIcon aria-hidden="true" />
            {tiene ? "Reemplazar" : "Agregar manual"}
          </Button>
          {props.modo === "guardado" && props.manualUrl && (
            <Button asChild variant="fantasma">
              <a href={props.manualUrl} target="_blank" rel="noopener noreferrer">
                Ver <span className="sr-only">el manual (se abre en otra pestaña)</span>
              </a>
            </Button>
          )}
          {tiene && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="fantasma" disabled={ocupado}>
                  Quitar
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-xl">¿Quitar el manual?</AlertDialogTitle>
                  <AlertDialogDescription className="text-lg text-muted-foreground">
                    {props.modo === "nuevo" ? "Se quita de la lista." : "Se borra el archivo y deja de verse en la ficha."}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>No quitar</AlertDialogCancel>
                  <AlertDialogAction variant="peligro" onClick={quitar}>
                    Sí, quitar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      )}
    </div>
  );
}

/** Zona de peligro (docs/05 §2.5): ocultar se ofrece antes que borrar. */
export function BorrarProducto({
  productoId,
  nombre,
  cantidadFotos,
  tieneManual,
}: {
  productoId: number;
  nombre: string;
  cantidadFotos: number;
  tieneManual: boolean;
}) {
  const [pendiente, iniciar] = useTransition();
  const extras = [
    cantidadFotos > 0 && (cantidadFotos === 1 ? "su foto" : `sus ${cantidadFotos} fotos`),
    tieneManual && "su manual",
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-[60ch]">
        Si solo quiere sacarlo de la página por un tiempo, apague «Visible en la página». Borrar no se puede deshacer.
      </p>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button type="button" variant="peligro" disabled={pendiente} className="shrink-0">
            <Trash2Icon aria-hidden="true" />
            {pendiente ? "Borrando…" : "Borrar producto"}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl">¿Borrar «{nombre}»?</AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-muted-foreground">
              {extras.length > 0 && `Se borran también ${extras.join(" y ")}. `}Esto no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No borrar</AlertDialogCancel>
            <AlertDialogAction
              variant="peligro"
              onClick={() =>
                iniciar(async () => {
                  const r = await borrarProducto(productoId);
                  if (r && !r.ok) toast.error(r.error ?? "No pudimos borrar el producto.");
                })
              }
            >
              Sí, borrar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
