"use client";

import { EllipsisVerticalIcon, PencilIcon, PlusIcon, QuoteIcon, ShieldCheckIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Mensaje } from "@/components/admin/Campo";
import { Panel } from "@/components/admin/Estructura";
import { FilaInterruptor } from "@/components/admin/FilaInterruptor";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { borrarResena, cambiarVisibleResena, guardarResena } from "./acciones";

export type ResenaPanel = { id: number; nombre: string; comuna: string; texto: string; visible: boolean };

export function ListaResenas({ iniciales, errorCarga }: { iniciales: ResenaPanel[]; errorCarga: boolean }) {
  const router = useRouter();
  const [lista, setLista] = useState(iniciales);
  const [editando, setEditando] = useState<number | "nueva" | null>(null);
  const [aBorrar, setABorrar] = useState<ResenaPanel | null>(null);
  const [pendiente, iniciar] = useTransition();

  // Cuando el servidor manda datos nuevos (después de guardar), se usan esos.
  const [base, setBase] = useState(iniciales);
  if (base !== iniciales) {
    setBase(iniciales);
    setLista(iniciales);
  }

  function cambiarVisible(r: ResenaPanel, visible: boolean) {
    setLista((ls) => ls.map((x) => (x.id === r.id ? { ...x, visible } : x)));
    iniciar(async () => {
      const res = await cambiarVisibleResena(r.id, visible);
      if (res.ok) toast.success(res.mensaje);
      else {
        setLista((ls) => ls.map((x) => (x.id === r.id ? { ...x, visible: !visible } : x)));
        toast.error(res.error ?? "No pudimos guardar. Intente de nuevo.");
      }
    });
  }

  if (errorCarga) return <Mensaje tipo="error">No pudimos cargar las reseñas. Revise su conexión y recargue la página.</Mensaje>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3 rounded-tarjeta border-2 border-primary/30 bg-background p-4 sm:p-5">
        <ShieldCheckIcon aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-primary" />
        <p>
          <span className="font-bold">Publique solo reseñas que el cliente le autorizó.</span> Use su nombre o sus iniciales, como
          prefiera el cliente, y nunca su dirección ni su teléfono.
        </p>
      </div>

      <div>
        <Button type="button" size="lg" onClick={() => setEditando("nueva")} disabled={editando === "nueva"}>
          <PlusIcon aria-hidden="true" />
          Agregar reseña
        </Button>
      </div>

      {editando === "nueva" && (
        <Panel titulo="Reseña nueva">
          <FormularioResena alCancelar={() => setEditando(null)} alGuardado={() => setEditando(null)} />
        </Panel>
      )}

      {lista.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-tarjeta border border-dashed border-input bg-background px-6 py-14 text-center">
          <QuoteIcon aria-hidden="true" className="size-12 text-primary" />
          <p className="text-xl font-bold">Todavía no hay reseñas</p>
          <p className="max-w-[48ch] text-muted-foreground">
            Cuando un cliente quede contento, pídale permiso para publicar lo que le dijo y agréguelo aquí.
          </p>
        </div>
      ) : (
        <ul className="overflow-hidden rounded-tarjeta border border-border bg-background shadow-[0_1px_2px_rgb(31_42_68/0.06)]">
          {lista.map((r) => (
            <li key={r.id} className="border-b border-border p-4 last:border-b-0 sm:p-5">
              {editando === r.id ? (
                <FormularioResena resena={r} alCancelar={() => setEditando(null)} alGuardado={() => setEditando(null)} />
              ) : (
                <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-8">
                  <div className="flex items-start gap-3">
                    <div className={`flex min-w-0 flex-1 flex-col gap-1 ${r.visible ? "" : "opacity-70"}`}>
                      <p className="font-bold">
                        {r.nombre} <span className="font-normal text-muted-foreground">· {r.comuna}</span>
                      </p>
                      <p className="line-clamp-3">«{r.texto}»</p>
                      {!r.visible && (
                        <Badge variant="outline" className="mt-1 h-auto w-fit rounded-full px-3 py-0.5 text-base">
                          Oculta
                        </Badge>
                      )}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button type="button" variant="suave" size="icono" disabled={pendiente} aria-label={`Opciones de la reseña de ${r.nombre}`}>
                          <EllipsisVerticalIcon aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setEditando(r.id)}>
                          <PencilIcon aria-hidden="true" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => setABorrar(r)}>
                          <Trash2Icon aria-hidden="true" />
                          Borrar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="border-t border-border pt-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <FilaInterruptor texto="Visible en el inicio" activo={r.visible} deshabilitado={pendiente} alCambiar={(v) => cambiarVisible(r, v)} />
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <AlertDialog open={aBorrar !== null} onOpenChange={(abierto) => !abierto && setABorrar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl">¿Borrar la reseña de {aBorrar?.nombre}?</AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-muted-foreground">
              No se puede deshacer. Si solo quiere sacarla del inicio por un tiempo, apague «Visible en el inicio».
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No borrar</AlertDialogCancel>
            <AlertDialogAction
              variant="peligro"
              onClick={() => {
                const r = aBorrar;
                setABorrar(null);
                if (!r) return;
                iniciar(async () => {
                  const res = await borrarResena(r.id);
                  if (res.ok) {
                    toast.success(res.mensaje);
                    router.refresh();
                  } else toast.error(res.error ?? "No pudimos borrar. Intente de nuevo.");
                });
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

function FormularioResena({ resena, alCancelar, alGuardado }: { resena?: ResenaPanel; alCancelar: () => void; alGuardado: () => void }) {
  const router = useRouter();
  const [nombre, setNombre] = useState(resena?.nombre ?? "");
  const [comuna, setComuna] = useState(resena?.comuna ?? "");
  const [texto, setTexto] = useState(resena?.texto ?? "");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [guardando, iniciar] = useTransition();
  const id = resena ? `r${resena.id}` : "nueva";

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    iniciar(async () => {
      const r = await guardarResena(resena?.id ?? null, { nombre, comuna, texto });
      if (!r.ok) {
        setErrores(r.errores ?? {});
        toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
        requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${id}-form [aria-invalid='true']`)?.focus());
        return;
      }
      toast.success(r.mensaje);
      alGuardado();
      router.refresh();
    });
  }

  const info = (campo: string, largo: number, max: number) => (
    <p id={`${id}-${campo}-info`} className={errores[campo] ? "font-bold text-destructive" : "text-muted-foreground"}>
      {errores[campo] || `${largo} de ${max} letras`}
    </p>
  );

  return (
    <form id={`${id}-form`} onSubmit={guardar} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-nombre`} className="font-bold">
            Nombre o iniciales
          </label>
          <Input
            id={`${id}-nombre`}
            value={nombre}
            maxLength={40}
            placeholder="María G."
            aria-invalid={errores.nombre ? true : undefined}
            aria-describedby={`${id}-nombre-info`}
            onChange={(e) => setNombre(e.target.value)}
          />
          {info("nombre", nombre.length, 40)}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-comuna`} className="font-bold">
            Comuna
          </label>
          <Input
            id={`${id}-comuna`}
            value={comuna}
            maxLength={40}
            placeholder="Ñuñoa"
            aria-invalid={errores.comuna ? true : undefined}
            aria-describedby={`${id}-comuna-info`}
            onChange={(e) => setComuna(e.target.value)}
          />
          {info("comuna", comuna.length, 40)}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-texto`} className="font-bold">
          Lo que dijo el cliente
        </label>
        <Textarea
          id={`${id}-texto`}
          rows={4}
          maxLength={400}
          value={texto}
          aria-invalid={errores.texto ? true : undefined}
          aria-describedby={`${id}-texto-info`}
          onChange={(e) => setTexto(e.target.value)}
        />
        {info("texto", texto.length, 400)}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={guardando}>
          {guardando ? "Guardando…" : resena ? "Guardar reseña" : "Agregar reseña"}
        </Button>
        <Button type="button" variant="fantasma" onClick={alCancelar}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
