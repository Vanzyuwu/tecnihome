"use client";

import { ArrowDownIcon, ArrowUpIcon, EllipsisVerticalIcon, ImageIcon, PencilIcon, RefreshCwIcon, StarIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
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
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import {
  borrarFoto,
  cambiarDescripcionFoto,
  moverFoto,
  registrarFoto,
  reemplazarFoto,
  usarComoPrincipal,
  type Resultado,
} from "./acciones";
import { SelectorFoto, type FotoElegida } from "./SelectorFoto";

/**
 * Fotos de un producto (docs/05 §3): la primera es la principal y hay hasta
 * 8 adicionales. Dos modos:
 * - Producto guardado: cada cambio se guarda al tiro.
 * - Producto nuevo: las fotos quedan en espera y se suben al crearlo.
 */

export const MAX_FOTOS = 9;

/** Foto ya guardada (url pública) o en espera (vista previa local). */
export type FotoVista = { clave: string; id?: number; url: string; descripcion: string };

type AccionFoto =
  | { tipo: "subir" | "bajar" | "principal" | "borrar"; indice: number }
  | { tipo: "descripcion"; indice: number; descripcion: string };

export function FotosProducto(
  props:
    | { modo: "guardado"; productoId: number; fotos: FotoVista[] }
    | {
        modo: "nuevo";
        fotos: FotoVista[];
        alAgregar: (elegida: FotoElegida) => void;
        alCambiar: (accion: AccionFoto) => void;
      },
) {
  const router = useRouter();
  const [pendiente, iniciar] = useTransition();
  const [reemplazando, setReemplazando] = useState<number | null>(null);
  const [aBorrar, setABorrar] = useState<number | null>(null);
  const [editando, setEditando] = useState<number | null>(null);
  const fotos = props.fotos;

  /** Corre una acción del servidor y avisa el resultado con un aviso flotante. */
  async function ejecutar(accion: () => Promise<Resultado>) {
    const r = await accion();
    if (r.ok) {
      toast.success(r.mensaje);
      router.refresh();
    } else {
      toast.error(r.error ?? Object.values(r.errores ?? {})[0] ?? "No pudimos guardar. Intente de nuevo.");
    }
    return { ok: r.ok, error: r.ok ? undefined : r.error };
  }

  function hacer(accion: AccionFoto) {
    if (props.modo === "nuevo") return props.alCambiar(accion);
    const foto = fotos[accion.indice];
    if (!foto?.id) return;
    const id = foto.id;
    iniciar(async () => {
      if (accion.tipo === "subir" || accion.tipo === "bajar") await ejecutar(() => moverFoto(id, accion.tipo as "subir" | "bajar"));
      if (accion.tipo === "principal") await ejecutar(() => usarComoPrincipal(id));
      if (accion.tipo === "borrar") await ejecutar(() => borrarFoto(id));
      if (accion.tipo === "descripcion") {
        const r = await ejecutar(() => cambiarDescripcionFoto({ fotoId: id, descripcion: accion.descripcion }));
        if (r.ok) setEditando(null);
      }
    });
  }

  async function alAgregar(elegida: FotoElegida) {
    if (props.modo === "nuevo") {
      props.alAgregar(elegida);
      return { ok: true };
    }
    return ejecutar(() => registrarFoto({ productoId: props.productoId, ruta: elegida.ruta!, descripcion: elegida.descripcion }));
  }

  const principal = fotos[0];
  const adicionales = fotos.slice(1);
  const productoId = props.modo === "guardado" ? props.productoId : null;

  return (
    <div className="flex flex-col gap-5">
      {principal ? (
        <figure className="flex flex-col gap-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-boton bg-neutro">
            <Image src={principal.url} alt={principal.descripcion} fill sizes="(min-width: 1024px) 384px, 100vw" className="object-cover" unoptimized={props.modo === "nuevo"} />
            <Badge className="absolute top-3 left-3 h-auto rounded-full px-3 py-1 text-base shadow">
              <StarIcon aria-hidden="true" className="size-4!" />
              Principal
            </Badge>
          </div>
          <FilaFoto
            foto={principal}
            indice={0}
            total={fotos.length}
            pendiente={pendiente}
            editando={editando === 0}
            alEditar={() => setEditando(0)}
            alCancelarEdicion={() => setEditando(null)}
            alHacer={hacer}
            alReemplazar={props.modo === "guardado" ? () => setReemplazando(0) : undefined}
            alPedirBorrar={() => setABorrar(0)}
            esPrincipal
          />
          {reemplazando === 0 && productoId !== null && (
            <SelectorFoto
              productoId={productoId}
              textoBoton="Elegir la foto nueva"
              variante="primario"
              descripcionInicial={principal.descripcion}
              alCancelar={() => setReemplazando(null)}
              alListo={async ({ ruta, descripcion }) => {
                const r = await ejecutar(() => reemplazarFoto({ fotoId: principal.id!, ruta: ruta!, descripcion }));
                if (r.ok) setReemplazando(null);
                return r;
              }}
            />
          )}
        </figure>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-boton border-2 border-dashed border-input px-4 py-8 text-center">
          <ImageIcon aria-hidden="true" className="size-10 text-primary" />
          <p className="font-bold">Sin fotos todavía</p>
          <p className="text-muted-foreground">La primera foto que agregue será la principal: la que se ve en el catálogo.</p>
        </div>
      )}

      {adicionales.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="font-bold">Fotos adicionales ({adicionales.length} de {MAX_FOTOS - 1})</p>
          <ol className="flex flex-col divide-y divide-border rounded-boton border border-border">
            {adicionales.map((f, i) => {
              const indice = i + 1;
              return (
                <li key={f.clave} className="flex flex-col gap-3 p-3">
                  <div className="flex items-start gap-3">
                    <span className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md bg-neutro">
                      <Image src={f.url} alt={f.descripcion} fill sizes="96px" className="object-cover" unoptimized={props.modo === "nuevo"} />
                    </span>
                    <FilaFoto
                      foto={f}
                      indice={indice}
                      total={fotos.length}
                      pendiente={pendiente}
                      editando={editando === indice}
                      alEditar={() => setEditando(indice)}
                      alCancelarEdicion={() => setEditando(null)}
                      alHacer={hacer}
                      alReemplazar={props.modo === "guardado" ? () => setReemplazando(indice) : undefined}
                      alPedirBorrar={() => setABorrar(indice)}
                    />
                  </div>
                  {reemplazando === indice && productoId !== null && (
                    <SelectorFoto
                      productoId={productoId}
                      textoBoton="Elegir la foto nueva"
                      variante="primario"
                      descripcionInicial={f.descripcion}
                      alCancelar={() => setReemplazando(null)}
                      alListo={async ({ ruta, descripcion }) => {
                        const r = await ejecutar(() => reemplazarFoto({ fotoId: f.id!, ruta: ruta!, descripcion }));
                        if (r.ok) setReemplazando(null);
                        return r;
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {fotos.length < MAX_FOTOS ? (
        <SelectorFoto
          productoId={productoId}
          textoBoton={fotos.length === 0 ? "Agregar foto principal" : "Agregar otra foto"}
          variante={fotos.length === 0 ? "primario" : "suave"}
          alListo={alAgregar}
        />
      ) : (
        <p className="text-muted-foreground">Llegó al máximo de {MAX_FOTOS} fotos. Borre una para agregar otra.</p>
      )}

      <AlertDialog open={aBorrar !== null} onOpenChange={(abierto) => !abierto && setABorrar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl">¿Borrar esta foto?</AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-muted-foreground">
              {props.modo === "nuevo"
                ? "Se quita de la lista."
                : aBorrar === 0 && fotos.length > 1
                  ? "Se quita de la página y no se puede deshacer. La siguiente foto pasa a ser la principal."
                  : "Se quita de la página y no se puede deshacer."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No borrar</AlertDialogCancel>
            <AlertDialogAction
              variant="peligro"
              onClick={() => {
                if (aBorrar !== null) hacer({ tipo: "borrar", indice: aBorrar });
                setABorrar(null);
              }}
            >
              Sí, borrar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

/** Descripción de una foto y su menú "Opciones" (ordenar, principal, reemplazar, borrar). */
function FilaFoto({
  foto,
  indice,
  total,
  pendiente,
  editando,
  alEditar,
  alCancelarEdicion,
  alHacer,
  alReemplazar,
  alPedirBorrar,
  esPrincipal = false,
}: {
  foto: FotoVista;
  indice: number;
  total: number;
  pendiente: boolean;
  editando: boolean;
  alEditar: () => void;
  alCancelarEdicion: () => void;
  alHacer: (accion: AccionFoto) => void;
  alReemplazar?: () => void;
  alPedirBorrar: () => void;
  esPrincipal?: boolean;
}) {
  const [texto, setTexto] = useState(foto.descripcion);
  const nombre = esPrincipal ? "la foto principal" : `la foto ${indice + 1}`;

  if (editando) {
    const idCampo = `desc-${foto.clave}`;
    return (
      <div className="flex w-full flex-col gap-2">
        <label htmlFor={idCampo} className="font-bold">
          ¿Qué se ve en {nombre}?
        </label>
        <Textarea id={idCampo} rows={2} maxLength={150} value={texto} onChange={(e) => setTexto(e.target.value)} />
        <p className="text-muted-foreground">{texto.length} de 150 letras</p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" disabled={pendiente} onClick={() => alHacer({ tipo: "descripcion", indice, descripcion: texto })}>
            Guardar
          </Button>
          <Button
            type="button"
            variant="fantasma"
            onClick={() => {
              setTexto(foto.descripcion);
              alCancelarEdicion();
            }}
          >
            Cancelar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full min-w-0 items-start justify-between gap-2">
      <p className="min-w-0 pt-2 break-words">{foto.descripcion}</p>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="suave" size="icono" disabled={pendiente} aria-label={`Opciones de ${nombre}`}>
            <EllipsisVerticalIcon aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={alEditar}>
            <PencilIcon aria-hidden="true" />
            Cambiar descripción
          </DropdownMenuItem>
          {!esPrincipal && (
            <DropdownMenuItem onSelect={() => alHacer({ tipo: "principal", indice })}>
              <StarIcon aria-hidden="true" />
              Usar como principal
            </DropdownMenuItem>
          )}
          {!esPrincipal && indice > 1 && (
            <DropdownMenuItem onSelect={() => alHacer({ tipo: "subir", indice })}>
              <ArrowUpIcon aria-hidden="true" />
              Mover hacia arriba
            </DropdownMenuItem>
          )}
          {!esPrincipal && indice < total - 1 && (
            <DropdownMenuItem onSelect={() => alHacer({ tipo: "bajar", indice })}>
              <ArrowDownIcon aria-hidden="true" />
              Mover hacia abajo
            </DropdownMenuItem>
          )}
          {alReemplazar && (
            <DropdownMenuItem onSelect={alReemplazar}>
              <RefreshCwIcon aria-hidden="true" />
              Reemplazar foto
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={alPedirBorrar}>
            <Trash2Icon aria-hidden="true" />
            Borrar foto
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
