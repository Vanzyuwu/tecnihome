import { CalendarCheckIcon, HouseIcon, MapPinIcon, PhoneIcon, UserIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BannerPagina } from "@/components/BannerPagina";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { TituloSeccion } from "@/components/TituloSeccion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FOTO_CONTACTO } from "@/lib/datos-ejemplo";
import { obtenerHorario, obtenerTextos } from "@/lib/contenido";
import { hora, textoHorario } from "@/lib/horario";
import { LINK_LLAMAR, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Contacto (RF-12): WhatsApp y llamada al mismo número, horario, cobertura
 * y quién vende. Sin redes sociales por ahora (el dueño no tiene).
 */

export const metadata: Metadata = {
  title: "Contacto | Tecnihome ayudando con sentido",
  description:
    "Escríbanos por WhatsApp o llámenos al +56 9 7381 2422. Instalamos en toda la Región Metropolitana y enviamos a todo Chile.",
};

export default async function PaginaContacto() {
  const [textos, horario] = await Promise.all([obtenerTextos(), obtenerHorario()]);
  const horarioTexto = textoHorario(horario);
  const minuscula = horarioTexto.charAt(0).toLowerCase() + horarioTexto.slice(1);

  return (
    <>
      <BannerPagina
        titulo="Contacto"
        bajada={`${textos["contacto.bajada"]} Atendemos ${minuscula}.`}
        foto={FOTO_CONTACTO}
        posicionFoto="center 30%"
      />

      {/* Las dos formas de contactarnos */}
      <section aria-labelledby="titulo-formas">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-formas" bajada="Es el mismo número para WhatsApp y para llamadas.">
            ¿Cómo prefiere contactarnos?
          </TituloSeccion>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="gap-4 p-6 sm:p-8">
              <h3 className="titulo-3">Por WhatsApp</h3>
              <p>
                Es la forma más rápida. Puede mandarnos una foto del baño.{" "}
                {textos["atencion.respuesta"]} dentro del horario.
              </p>
              <BotonWhatsApp texto="Escribir por WhatsApp" mensaje={MENSAJE_GENERAL} className="w-full sm:w-auto sm:self-start" />
            </Card>
            <Card className="gap-4 p-6 sm:p-8">
              <h3 className="titulo-3">Por teléfono</h3>
              <p>
                Si prefiere conversar, llámenos y le explicamos todo por
                teléfono.
              </p>
              <Button asChild variant="contorno" size="lg" className="w-full sm:w-auto sm:self-start">
                <a href={LINK_LLAMAR}>
                  <PhoneIcon aria-hidden="true" />
                  Llamar al <span className="precio">{WHATSAPP_VISIBLE}</span>
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Datos útiles */}
      <section aria-labelledby="titulo-datos" className="bg-secondary">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-datos">Antes de escribirnos</TituloSeccion>
          <div className="grid gap-4 md:grid-cols-2">
            <Dato icono={<CalendarCheckIcon aria-hidden="true" className="size-7" />} titulo="Horario de atención">
              {horarioTexto}. Si nos escribe fuera de horario, le respondemos el
              próximo día de atención desde las {hora(horario.inicio)}.
            </Dato>
            <Dato icono={<MapPinIcon aria-hidden="true" className="size-7" />} titulo="Dónde atendemos">
              Instalamos en toda la Región Metropolitana y enviamos a todo Chile
              por Starken.{" "}
              <Link href="/despacho-e-instalacion" className="inline-flex min-h-12 items-center font-bold text-primary underline underline-offset-4">
                Ver envíos e instalación
              </Link>
            </Dato>
            <Dato icono={<HouseIcon aria-hidden="true" className="size-7" />} titulo="No tenemos local">
              Vamos a su casa a instalar, o le enviamos el producto a su
              domicilio. No hay retiro en persona.
            </Dato>
            <Dato icono={<UserIcon aria-hidden="true" className="size-7" />} titulo="Quién vende">
              {/* TODO(dueño): agregar el nombre del dueño cuando lo envíe (sin RUT). */}
              Tecnihome ayudando con sentido: una persona natural con 10 años de
              experiencia instalando en casas.
            </Dato>
          </div>
        </div>
      </section>
    </>
  );
}

function Dato({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <Card className="gap-2 p-6">
      <span className="text-primary">{icono}</span>
      <h3 className="titulo-3">{titulo}</h3>
      <p>{children}</p>
    </Card>
  );
}
