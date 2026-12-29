"use client";

import { ChevronRightIcon, PackageIcon, SearchIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { FilaInterruptor } from "@/components/admin/FilaInterruptor";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cambiarInterruptor } from "./acciones";

export type FilaLista = {
  id: number;
  slug: string;
  nombre: string;
  activo: boolean;
  destacado: boolean;
  agotado: boolean;
  /** Ya en palabras: "Instalado $75.000", "A cotizar"… */
  precio: string;
  foto: string | null;
};

type CampoInterruptor = "activo" | "destacado" | "agotado";
const INTERRUPTORES: { campo: CampoInterruptor; texto: string }[] = [
  { campo: "activo", texto: "Visible en la página" },
  { campo: "destacado", texto: "En el inicio" },
  { campo: "agotado", texto: "Agotado" },
];

const normalizar = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function ListaProductos({ filas: iniciales }: { filas: FilaLista[] }) {
  const [filas, setFilas] = useState(iniciales);
  const [busqueda, setBusqueda] = useState("");
  const [pendiente, iniciar] = useTransition();

  // Next guarda esta pantalla al navegar: cuando el servidor manda datos
  // nuevos (otra foto, otro precio), se usan esos y no los de la primera visita.
  const [base, setBase] = useState(iniciales);
  if (base !== iniciales) {
    setBase(iniciales);
    setFilas(iniciales);
  }

  const visibles = filas.filter((f) => normalizar(f.nombre).includes(normalizar(busqueda.trim())));

  function cambiar(id: number, campo: CampoInterruptor, valor: boolean) {
    const nombre = filas.find((f) => f.id === id)?.nombre ?? "";
    setFilas((fs) => fs.map((f) => (f.id === id ? { ...f, [campo]: valor } : f)));
    iniciar(async () => {
      const r = await cambiarInterruptor({ productoId: id, campo, valor });
      if (r.ok) {
        toast.success(`${nombre}: guardado.`);
      } else {
        setFilas((fs) => fs.map((f) => (f.id === id ? { ...f, [campo]: !valor } : f)));
        toast.error(r.error ?? "No pudimos guardar. Intente de nuevo.");
      }
    });
  }

  if (filas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-tarjeta border border-dashed border-input bg-background px-6 py-14 text-center">
        <PackageIcon aria-hidden="true" className="size-12 text-primary" />
        <p className="text-xl font-bold">Todavía no hay productos</p>
        <p className="max-w-[45ch] text-muted-foreground">
          Toque «Agregar producto» para crear el primero. Puede subir sus fotos ahí mismo.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-md">
        <label htmlFor="buscar-producto" className="sr-only">
          Buscar producto
        </label>
        <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-6 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="buscar-producto"
          type="search"
          placeholder="Buscar producto"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="pl-12"
        />
      </div>

      <p aria-live="polite" className="text-muted-foreground">
        {busqueda.trim()
          ? `${visibles.length} ${visibles.length === 1 ? "producto encontrado" : "productos encontrados"}`
          : `${filas.length} ${filas.length === 1 ? "producto" : "productos"}`}
      </p>

      {visibles.length === 0 ? (
        <p className="rounded-tarjeta border border-border bg-background p-6">No hay productos con ese nombre.</p>
      ) : (
        <ul className="overflow-hidden rounded-tarjeta border border-border bg-background shadow-[0_1px_2px_rgb(31_42_68/0.06)]">
          {visibles.map((f) => (
            <li
              key={f.id}
              className="grid gap-4 border-b border-border p-4 last:border-b-0 sm:p-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-8"
            >
              <Link href={`/admin/productos/${f.id}`} className="group flex items-center gap-4 rounded-boton">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-boton bg-neutro">
                  {f.foto ? (
                    <Image src={f.foto} alt="" fill sizes="80px" className="object-cover" />
                  ) : (
                    <PackageIcon aria-hidden="true" className="absolute inset-0 m-auto size-8 text-muted-foreground" />
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-xl font-bold group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                    {f.nombre}
                  </span>
                  <span>{f.precio}</span>
                  <span className="flex flex-wrap gap-2">
                    <Badge variant={f.activo ? "default" : "outline"} className="h-auto rounded-full px-3 py-0.5 text-base">
                      {f.activo ? "Visible" : "Oculto"}
                    </Badge>
                    {!f.foto && (
                      <Badge variant="outline" className="h-auto rounded-full px-3 py-0.5 text-base">
                        Sin foto
                      </Badge>
                    )}
                  </span>
                </span>
                <ChevronRightIcon aria-hidden="true" className="size-6 shrink-0 text-primary lg:hidden" />
                <span className="sr-only">Editar</span>
              </Link>

              <div role="group" aria-label={`Opciones de ${f.nombre}`} className="flex flex-col border-t border-border pt-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                {INTERRUPTORES.map(({ campo, texto }) => (
                  <FilaInterruptor
                    key={campo}
                    texto={texto}
                    activo={f[campo]}
                    deshabilitado={pendiente}
                    alCambiar={(v) => cambiar(f.id, campo, v)}
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
