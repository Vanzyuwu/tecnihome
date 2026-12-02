"use client";

import { CheckIcon, ImageUpIcon, RotateCcwIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Panel } from "@/components/admin/Estructura";
import { IconoWhatsApp } from "@/components/BotonWhatsApp";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { TEMAS, type Tema } from "@/lib/temas";
import { SelectorFoto } from "../productos/SelectorFoto";
import { cambiarDescripcionFotoPagina, guardarFotoPagina, guardarTema, type Resultado } from "./acciones";

export type EspacioPanel = {
  id: "portada" | "productos" | "envios" | "contacto";
  nombre: string;
  donde: string;
  url: string;
  descripcion: string;
  propia: boolean;
};

export function EditorApariencia({ temaActual, espacios }: { temaActual: Tema; espacios: EspacioPanel[] }) {
  const router = useRouter();
  const [elegido, setElegido] = useState<Tema>(temaActual);
  const [pendiente, iniciar] = useTransition();

  function ejecutar(accion: () => Promise<Resultado>) {
    return new Promise<{ ok: boolean; error?: string }>((resolver) =>
      iniciar(async () => {
        const r = await accion();
        if (r.ok) {
          toast.success(r.mensaje);
          router.refresh();
        } else toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
        resolver({ ok: r.ok, error: r.ok ? undefined : r.error });
      }),
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Panel titulo="Colores de la página" descripcion="Elija un tema y toque «Usar estos colores». El botón de WhatsApp es verde en todos.">
        <fieldset>
          <legend className="sr-only">Tema de colores</legend>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(Object.keys(TEMAS) as Tema[]).map((tema) => {
              const marcado = elegido === tema;
              return (
                <label
                  key={tema}
                  className={`flex cursor-pointer flex-col gap-3 rounded-tarjeta border-2 p-3 transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                    marcado ? "border-primary bg-primary/5" : "border-border hover:border-input"
                  }`}
                >
                  <input type="radio" name="tema" value={tema} checked={marcado} onChange={() => setElegido(tema)} className="sr-only" />
                  <VistaTema tema={tema} />
                  <span className="flex items-center justify-between gap-2 px-1">
                    <span className="font-bold">{TEMAS[tema]}</span>
                    {temaActual === tema ? (
                      <Badge className="h-auto rounded-full px-3 py-0.5 text-base">En uso</Badge>
                    ) : (
                      marcado && <CheckIcon aria-hidden="true" className="size-6 text-primary" />
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button type="button" size="lg" disabled={pendiente || elegido === temaActual} onClick={() => ejecutar(() => guardarTema(elegido))}>
            Usar estos colores
          </Button>
          {elegido !== temaActual && (
            <Button type="button" variant="fantasma" onClick={() => setElegido(temaActual)}>
              Dejar como estaba
            </Button>
          )}
        </div>
      </Panel>

      <Panel
        titulo="Fotos de la página"
        descripcion="Use fotos más anchas que altas (3:2), con luz natural. Mientras no suba una, se ve una foto provisoria."
      >
        <ul className="grid gap-6 lg:grid-cols-2">
          {espacios.map((e) => (
            <EspacioFoto key={e.id} espacio={e} pendiente={pendiente} ejecutar={ejecutar} />
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/** Mini vista previa real del tema: un trozo de portada con sus colores y el botón verde. */
function VistaTema({ tema }: { tema: Tema }) {
  return (
    <div data-tema={tema} aria-hidden="true" className="overflow-hidden rounded-boton border border-border bg-background">
      <div className="flex flex-col gap-2 bg-secondary p-3">
        <span className="h-2.5 w-3/4 rounded-full bg-primary" />
        <span className="h-2 w-1/2 rounded-full bg-texto/40" />
        <span className="mt-1 flex items-center gap-1.5">
          <span className="flex h-6 items-center gap-1 rounded-md bg-whatsapp px-2 text-white">
            <IconoWhatsApp tamano={14} />
          </span>
          <span className="h-6 w-10 rounded-md border-2 border-primary" />
        </span>
      </div>
      <div className="flex items-center gap-2 p-3">
        <span className="size-5 rounded-full bg-etiqueta" />
        <span className="h-2 flex-1 rounded-full bg-texto/20" />
      </div>
    </div>
  );
}

function EspacioFoto({
  espacio: e,
  pendiente,
  ejecutar,
}: {
  espacio: EspacioPanel;
  pendiente: boolean;
  ejecutar: (accion: () => Promise<Resultado>) => Promise<{ ok: boolean; error?: string }>;
}) {
  const [cambiando, setCambiando] = useState(false);
  const [descripcion, setDescripcion] = useState(e.descripcion);
  const idDesc = `desc-${e.id}`;

  return (
    <li className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="font-bold">{e.nombre}</h3>
        <p className="text-muted-foreground">{e.donde}</p>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-boton bg-neutro">
        <Image src={e.url} alt={e.propia ? e.descripcion : ""} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        <Badge
          variant={e.propia ? "default" : "outline"}
          className={`absolute top-3 left-3 h-auto rounded-full px-3 py-1 text-base shadow ${e.propia ? "" : "bg-background"}`}
        >
          {e.propia ? "Su foto" : "Foto provisoria"}
        </Badge>
      </div>

      {e.propia && !cambiando && (
        <div className="flex flex-col gap-2">
          <label htmlFor={idDesc} className="font-bold">
            ¿Qué se ve en la foto?
          </label>
          <Textarea id={idDesc} rows={2} maxLength={150} value={descripcion} onChange={(ev) => setDescripcion(ev.target.value)} />
          <p className="text-muted-foreground">{descripcion.length} de 150 letras</p>
          {descripcion.trim() !== e.descripcion && (
            <Button
              type="button"
              variant="suave"
              className="self-start"
              disabled={pendiente}
              onClick={() => ejecutar(() => cambiarDescripcionFotoPagina({ espacio: e.id, descripcion }))}
            >
              Guardar descripción
            </Button>
          )}
        </div>
      )}

      {cambiando ? (
        <SelectorFoto
          productoId={null}
          proporcion={3 / 2}
          crearRuta={() => `paginas/${crypto.randomUUID()}.webp`}
          textoBoton="Elegir la foto"
          variante="primario"
          descripcionInicial={e.propia ? e.descripcion : ""}
          alCancelar={() => setCambiando(false)}
          alListo={async ({ ruta, descripcion: d }) => {
            const r = await ejecutar(() => guardarFotoPagina({ espacio: e.id, ruta, descripcion: d }));
            if (r.ok) setCambiando(false);
            return r;
          }}
        />
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="suave" disabled={pendiente} onClick={() => setCambiando(true)}>
            <ImageUpIcon aria-hidden="true" />
            {e.propia ? "Cambiar foto" : "Subir mi foto"}
          </Button>
          {e.propia && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="fantasma" disabled={pendiente}>
                  <RotateCcwIcon aria-hidden="true" />
                  Volver a la provisoria
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-xl">¿Quitar su foto de «{e.nombre}»?</AlertDialogTitle>
                  <AlertDialogDescription className="text-lg text-muted-foreground">
                    Se borra su foto y vuelve a verse la foto provisoria.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>No quitar</AlertDialogCancel>
                  <AlertDialogAction variant="peligro" onClick={() => ejecutar(() => guardarFotoPagina({ espacio: e.id, ruta: null, descripcion: null }))}>
                    Sí, quitar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      )}
    </li>
  );
}
