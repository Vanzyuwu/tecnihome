import { EncabezadoPagina } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import { EditorProducto } from "../EditorProducto";

/**
 * Agregar producto: todo en una pantalla, también las fotos y el manual
 * (quedan en espera y se suben al tocar "Crear producto").
 */
export const instant = false;

export default async function NuevoProducto() {
  await requireAdmin();
  return (
    <>
      <EncabezadoPagina
        volver={{ href: "/admin/productos", texto: "Productos" }}
        titulo="Agregar producto"
        descripcion="Complete los datos, los precios y las fotos. Al final toque «Crear producto»."
      />
      <EditorProducto
        modo="nuevo"
        iniciales={{
          nombre: "",
          descripcion: "",
          material: "",
          medidas: "",
          ideal_para: "",
          zonas: [],
          zona_otra: "",
          hay_zona_otra: false,
          ilustracion: "",
          agotado: false,
          destacado: false,
          activo: true,
          a_medida: false,
          unidad_precio: "",
          variantes: [{ clave: "nueva-1", nombre: "Estándar", precio_solo: "", precio_instalado: "", precio_referencia: "", carga_maxima_kg: "" }],
        }}
      />
    </>
  );
}
