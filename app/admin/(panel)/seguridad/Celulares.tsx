"use client";

import { PlusIcon, ShieldAlertIcon, ShieldCheckIcon, SmartphoneIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Campo, Mensaje } from "@/components/admin/Campo";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { confirmarRegistro, empezarRegistro, quitarCelular } from "./acciones";

type Celular = { id: string; nombre: string; desde: string };
type Paso = { tipo: "lista" } | { tipo: "nombre" } | { tipo: "codigo"; id: string; qr: string; clave: string };

export function Celulares({ celulares }: { celulares: Celular[] }) {
  const router = useRouter();
  const [paso, setPaso] = useState<Paso>({ tipo: "lista" });
  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState<string>();
  const [ocupado, iniciar] = useTransition();
  const activa = celulares.length > 0;

  function volver() {
    setPaso({ tipo: "lista" });
    setNombre("");
    setCodigo("");
    setError(undefined);
  }

  function empezar(e: React.FormEvent) {
    e.preventDefault();
    iniciar(async () => {
      const r = await empezarRegistro(nombre);
      if (!r.ok) return setError(r.error);
      setError(undefined);
      setPaso({ tipo: "codigo", id: r.id, qr: r.qr, clave: r.clave });
    });
  }

  function confirmar(e: React.FormEvent) {
    e.preventDefault();
    if (paso.tipo !== "codigo") return;
    const { id } = paso;
    iniciar(async () => {
      const r = await confirmarRegistro(id, codigo);
      if (!r.ok) return setError(r.error);
      toast.success("Listo. Desde ahora se pide el código para entrar.");
      volver();
      router.refresh();
    });
  }

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex items-start gap-3 rounded-tarjeta border-2 border-primary/30 bg-background p-5">
        {activa ? (
          <ShieldCheckIcon aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-primary" />
        ) : (
          <ShieldAlertIcon aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-destructive" />
        )}
        <p>
          <span className="font-bold">{activa ? "La verificación en dos pasos está activada." : "La verificación en dos pasos está apagada."}</span>{" "}
          {celulares.length === 1
            ? "Agregue un segundo celular de confianza: si pierde este, podrá entrar con el otro."
            : activa
              ? "Puede entrar con cualquiera de estos celulares."
              : "Registre su celular para activarla. Toma unos 2 minutos."}
        </p>
      </div>

      {activa && (
        <Panel titulo="Celulares registrados">
          <ul className="flex flex-col divide-y divide-border">
            {celulares.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                <span className="flex items-center gap-3">
                  <SmartphoneIcon aria-hidden="true" className="size-7 shrink-0 text-primary" />
                  <span className="flex flex-col">
                    <span className="font-bold">{c.nombre}</span>
                    <span className="text-muted-foreground">Desde el {c.desde}</span>
                  </span>
                </span>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button type="button" variant="suave" disabled={ocupado}>
                      Quitar <span className="sr-only">{c.nombre}</span>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-xl">¿Quitar «{c.nombre}»?</AlertDialogTitle>
                      <AlertDialogDescription className="text-lg text-muted-foreground">
                        {celulares.length === 1
                          ? "Es el único. La verificación en dos pasos se apaga y se podrá entrar solo con la contraseña."
                          : "Ese celular ya no servirá para entrar."}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>No quitar</AlertDialogCancel>
                      <AlertDialogAction
                        variant="peligro"
                        onClick={() =>
                          iniciar(async () => {
                            const r = await quitarCelular(c.id);
                            if (!r.ok) return void toast.error(r.error);
                            toast.success("Celular quitado.");
                            router.refresh();
                          })
                        }
                      >
                        Sí, quitar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {paso.tipo === "lista" && (
        <Button type="button" size="lg" className="self-start" onClick={() => setPaso({ tipo: "nombre" })}>
          <PlusIcon aria-hidden="true" />
          {activa ? "Agregar otro celular" : "Registrar mi celular"}
        </Button>
      )}

      {paso.tipo === "nombre" && (
        <Panel titulo="Paso 1 de 2: póngale un nombre">
          <form onSubmit={empezar} noValidate className="flex flex-col gap-5">
            <Campo
              id="nombre-celular"
              etiqueta="Nombre del celular"
              ayuda="Para reconocerlo después. Ejemplo: Celular de Felipe."
              value={nombre}
              maxLength={40}
              onChange={(e) => setNombre(e.target.value)}
              error={error}
            />
            <Botones ocupado={ocupado} texto="Continuar" alCancelar={volver} />
          </form>
        </Panel>
      )}

      {paso.tipo === "codigo" && (
        <Panel titulo="Paso 2 de 2: conecte la app">
          <form onSubmit={confirmar} noValidate className="flex flex-col gap-5">
            <ol className="flex list-decimal flex-col gap-2 pl-6">
              <li>En el celular, instale una app de códigos, por ejemplo Google Authenticator.</li>
              <li>En la app, toque el botón + y elija escanear un código QR.</li>
              <li>Apunte la cámara a este cuadro.</li>
            </ol>
            {/* eslint-disable-next-line @next/next/no-img-element -- QR que entrega Supabase como data:, no pasa por next/image */}
            <img src={paso.qr} alt="Código QR para la app del celular" width={220} height={220} className="rounded-boton border border-border bg-white p-3" />
            <details>
              <summary className="min-h-12 cursor-pointer py-2 text-primary underline underline-offset-4">No puedo escanear el código</summary>
              <p>
                En la app, elija «Ingresar clave» y escriba: <span className="font-bold break-all">{paso.clave}</span>
              </p>
            </details>
            <Campo
              id="codigo-celular"
              etiqueta="Escriba los 6 números que muestra la app"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={7}
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              error={error}
            />
            <Mensaje tipo="info">Tenga la app abierta: el código cambia cada 30 segundos.</Mensaje>
            <Botones ocupado={ocupado} texto="Activar" alCancelar={volver} />
          </form>
        </Panel>
      )}
    </div>
  );
}

function Botones({ ocupado, texto, alCancelar }: { ocupado: boolean; texto: string; alCancelar: () => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="submit" size="lg" disabled={ocupado}>
        {ocupado ? "Un momento…" : texto}
      </Button>
      <Button type="button" size="lg" variant="fantasma" onClick={alCancelar}>
        Cancelar
      </Button>
    </div>
  );
}
