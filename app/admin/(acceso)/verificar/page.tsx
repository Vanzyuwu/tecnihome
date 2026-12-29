import { redirect } from "next/navigation";
import { cerrarSesion } from "@/app/admin/(panel)/acciones";
import { Button } from "@/components/ui/button";
import { celularesRegistrados } from "@/lib/auth";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { FormularioCodigo } from "./FormularioCodigo";

/** Segundo paso para entrar (tarea 2.3): el código de la app del celular. */
export const instant = false;

export default async function PaginaVerificar({ searchParams }: PageProps<"/admin/verificar">) {
  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  if (celularesRegistrados(user).length === 0) redirect("/admin");
  const { volver } = await searchParams;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo-1">Escriba el código de su celular</h1>
      <p>Abra en su celular la app donde registró el panel (por ejemplo, Google Authenticator) y copie los 6 números de Tecnihome.</p>
      <FormularioCodigo volver={typeof volver === "string" ? volver : ""} />
      <form action={cerrarSesion}>
        <Button type="submit" variant="link" className="px-0">
          Entrar con otra cuenta
        </Button>
      </form>
      <p className="text-muted-foreground">¿Perdió el celular? Pídale ayuda a quien mantiene la página.</p>
    </div>
  );
}
