"use client";

import { ArrowDownIcon, ArrowUpIcon, EllipsisVerticalIcon, EyeIcon, EyeOffIcon, MessageCircleQuestionIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Mensaje } from "@/components/admin/Campo";
import { Panel } from "@/components/admin/Estructura";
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
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ENLACES_PREGUNTA, type Enlace, type Pregunta } from "@/lib/textos";
import { borrarPregunta, cambiarVisiblePregunta, guardarPregunta, moverPregunta, type Resultado } from "../acciones";

const SIN_ENLACE = "ninguno";

export function ListaPreguntas({ iniciales, errorCarga }: { iniciales: Pregunta[]; errorCarga: boolean }) {
  const router = useRouter();
  const [pendiente, iniciar] = useTransition();
  const [editando, setEditando] = useState<number | "nueva" | null>(null);
  const [aBorrar, setABorrar] = useState<Pregunta | null>(null);
  const lista = iniciales;

  function ejecutar(accion: () => Promise<Resultado>, alTerminar?: () => void) {
    iniciar(async () => {
      const r = await accion();
      if (r.ok) {
        toast.success(r.mensaje);
        alTerminar?.();
        router.refresh();
      } else toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
    });
  }

  if (errorCarga) return <Mensaje tipo="error">No pudimos cargar las preguntas. Revise su conexión y recargue la página.</Mensaje>;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button type="button" size="lg" onClick={() => setEditando("nueva")} disabled={editando === "nueva"}>
          <PlusIcon aria-hidden="true" />
          Agregar pregunta
        </Button>
      </div>

      {editando === "nueva" && (
        <Panel titulo="Pregunta nueva">
          <FormularioPregunta alCancelar={() => setEditando(null)} alGuardado={() => setEditando(null)} />
        </Panel>
      )}

      {lista.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-tarjeta border border-dashed border-input bg-background px-6 py-14 text-center">
          <MessageCircleQuestionIcon aria-hidden="true" className="size-12 text-primary" />
          <p className="text-xl font-bold">Todavía no hay preguntas</p>
          <p className="max-w-[45ch] text-muted-foreground">Mientras no haya ninguna visible, la sección no aparece en el inicio.</p>
        </div>
      ) : (
        <ol className="overflow-hidden rounded-tarjeta border border-border bg-background shadow-[0_1px_2px_rgb(31_42_68/0.06)]">
          {lista.map((p, i) => (
            <li key={p.id} className="border-b border-border p-4 last:border-b-0 sm:p-5">
              {editando === p.id ? (
                <FormularioPregunta pregunta={p} alCancelar={() => setEditando(null)} alGuardado={() => setEditando(null)} />
              ) : (
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="precio flex size-10 shrink-0 items-center justify-center rounded-full bg-panel text-lg">
                    {i + 1}
                  </span>
                  <div className={`flex min-w-0 flex-1 flex-col gap-1 ${p.visible ? "" : "opacity-70"}`}>
                    <p className="font-bold">{p.pregunta}</p>
                    <p className="line-clamp-2 text-muted-foreground">{p.respuesta}</p>
                    {!p.visible && (
                      <Badge variant="outline" className="mt-1 h-auto w-fit rounded-full px-3 py-0.5 text-base">
                        Oculta
                      </Badge>
                    )}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button type="button" variant="suave" size="icono" disabled={pendiente} aria-label={`Opciones de la pregunta ${i + 1}`}>
                        <EllipsisVerticalIcon aria-hidden="true" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => setEditando(p.id)}>
                        <PencilIcon aria-hidden="true" />
                        Editar
                      </DropdownMenuItem>
                      {i > 0 && (
                        <DropdownMenuItem onSelect={() => ejecutar(() => moverPregunta(p.id, "subir"))}>
                          <ArrowUpIcon aria-hidden="true" />
                          Mover hacia arriba
                        </DropdownMenuItem>
                      )}
                      {i < lista.length - 1 && (
                        <DropdownMenuItem onSelect={() => ejecutar(() => moverPregunta(p.id, "bajar"))}>
                          <ArrowDownIcon aria-hidden="true" />
                          Mover hacia abajo
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onSelect={() => ejecutar(() => cambiarVisiblePregunta(p.id, !p.visible))}>
                        {p.visible ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
                        {p.visible ? "Ocultar de la página" : "Mostrar en la página"}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onSelect={() => setABorrar(p)}>
                        <Trash2Icon aria-hidden="true" />
                        Borrar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}

      <AlertDialog open={aBorrar !== null} onOpenChange={(abierto) => !abierto && setABorrar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl">¿Borrar la pregunta «{aBorrar?.pregunta}»?</AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-muted-foreground">
              No se puede deshacer. Si solo quiere sacarla de la página por un tiempo, use «Ocultar de la página».
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No borrar</AlertDialogCancel>
            <AlertDialogAction
              variant="peligro"
              onClick={() => {
                if (aBorrar) ejecutar(() => borrarPregunta(aBorrar.id));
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

function FormularioPregunta({ pregunta, alCancelar, alGuardado }: { pregunta?: Pregunta; alCancelar: () => void; alGuardado: () => void }) {
  const router = useRouter();
  const [texto, setTexto] = useState(pregunta?.pregunta ?? "");
  const [respuesta, setRespuesta] = useState(pregunta?.respuesta ?? "");
  const [enlace, setEnlace] = useState<string>(pregunta?.enlace ?? SIN_ENLACE);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [guardando, iniciar] = useTransition();
  const id = pregunta ? `p${pregunta.id}` : "nueva";

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    iniciar(async () => {
      const r = await guardarPregunta(pregunta?.id ?? null, {
        pregunta: texto,
        respuesta,
        enlace: enlace === SIN_ENLACE ? null : (enlace as Enlace),
      });
      if (!r.ok) {
        setErrores(r.errores ?? {});
        toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
        return;
      }
      toast.success(r.mensaje);
      alGuardado();
      router.refresh();
    });
  }

  return (
    <form onSubmit={guardar} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-pregunta`} className="font-bold">
          Pregunta
        </label>
        <Input
          id={`${id}-pregunta`}
          value={texto}
          maxLength={120}
          aria-invalid={errores.pregunta ? true : undefined}
          aria-describedby={`${id}-pregunta-info`}
          onChange={(e) => setTexto(e.target.value)}
        />
        <p id={`${id}-pregunta-info`} className={errores.pregunta ? "font-bold text-destructive" : "text-muted-foreground"}>
          {errores.pregunta || `${texto.length} de 120 letras`}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-respuesta`} className="font-bold">
          Respuesta
        </label>
        <Textarea
          id={`${id}-respuesta`}
          rows={4}
          maxLength={600}
          value={respuesta}
          aria-invalid={errores.respuesta ? true : undefined}
          aria-describedby={`${id}-respuesta-info`}
          onChange={(e) => setRespuesta(e.target.value)}
        />
        <p id={`${id}-respuesta-info`} className={errores.respuesta ? "font-bold text-destructive" : "text-muted-foreground"}>
          {errores.respuesta || `${respuesta.length} de 600 letras`}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-enlace`} className="font-bold">
          Link para saber más <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <p className="-mt-1 text-muted-foreground">Lleva a la parte de «Envíos e instalación» que lo explica.</p>
        <Select value={enlace} onValueChange={setEnlace}>
          <SelectTrigger id={`${id}-enlace`} className="sm:max-w-md">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={SIN_ENLACE}>Sin link</SelectItem>
            {Object.entries(ENLACES_PREGUNTA).map(([valor, { texto }]) => (
              <SelectItem key={valor} value={valor}>
                {texto}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={guardando}>
          {guardando ? "Guardando…" : pregunta ? "Guardar pregunta" : "Agregar pregunta"}
        </Button>
        <Button type="button" variant="fantasma" onClick={alCancelar}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
