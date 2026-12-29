// Supabase de mentira para las pruebas (tareas 4.1 y 4.2): responde lo justo
// de la API (tablas, login y funciones) con datos fijos en memoria. Así las
// pruebas no tocan la base real ni fallan si el proyecto está pausado.
// Lo que el panel "guarda" queda en GET /_pedidos para revisarlo.
import { createServer } from "node:http";

const PUERTO = 54399;
export const DUENO = { correo: "dueno@prueba.test", contrasena: "clave-de-prueba-123" };
const usuario = { id: "00000000-0000-0000-0000-000000000001", aud: "authenticated", role: "authenticated", email: DUENO.correo, app_metadata: {}, user_metadata: {} };

const variante = (id, producto_id, nombre, x) => ({ id, producto_id, nombre, precio_solo: null, precio_instalado: null, precio_referencia: null, carga_maxima_kg: null, orden: id, activo: true, ...x });
const producto = (id, slug, nombre, x) => ({
  id, slug, nombre, descripcion: `Descripción de ${nombre}.`, material: null, medidas: null, zonas: [], zona_otra: null, ideal_para: [],
  ilustracion: "barra", agotado: false, destacado: true, activo: true, a_medida: false, unidad_precio: null, manual_pdf: null,
  creado_en: `2026-12-0${id}T00:00:00Z`, fotos_producto: [], ...x,
});
const tablas = {
  productos: [
    producto(1, "barra-de-bano", "Barra de seguridad para baño", { zonas: ["WC", "Ducha"], variantes: [variante(1, 1, "Estándar", { precio_solo: 35000, precio_instalado: 75000 })] }),
    producto(2, "pasamanos-de-madera", "Pasamanos de madera", { a_medida: true, unidad_precio: "metro lineal", zona_otra: "Escaleras", variantes: [variante(2, 2, "Estándar", { precio_referencia: 160000 })] }),
    producto(3, "rampa-de-acceso", "Rampa de acceso", { a_medida: true, zona_otra: "Entrada", variantes: [variante(3, 3, "Hormigón"), variante(4, 3, "Madera")] }),
    producto(4, "rebaje-de-tina", "Rebaje de tina antideslizante", { zonas: ["Tina"], ilustracion: "rebaje", variantes: [variante(5, 4, "Estándar", { precio_solo: 180000, precio_instalado: 320000 })] }),
    producto(5, "producto-oculto", "Producto oculto", { activo: false, variantes: [variante(6, 5, "Estándar", { precio_solo: 1000, precio_instalado: 2000 })] }),
  ],
  configuracion: [{ id: 1, tema: "calido", dias_atencion: [1, 2, 3, 4, 5], hora_inicio: "09:00:00", hora_termino: "19:00:00" }],
  preguntas_frecuentes: [{ id: 1, pregunta: "¿Instalan en mi comuna?", respuesta: "En toda la Región Metropolitana.", orden: 1, visible: true, enlace: "instalacion" }],
  textos: [], resenas: [], clics: [], fotos_producto: [],
  admins: [{ user_id: usuario.id }],
};
const pedidos = [];

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const token = () => `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: usuario.id, role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600 })}.firma`;

function filtrar(filas, params) {
  for (const [campo, regla] of params) {
    if (["select", "order", "limit", "offset", "columns"].includes(campo)) continue;
    const [, op, valor] = regla.match(/^(\w+)\.(.*)$/) ?? [];
    if (op === "eq") filas = filas.filter((f) => String(f[campo]) === valor);
    if (op === "like") filas = filas.filter((f) => String(f[campo]).startsWith(valor.replace("%", "")));
    if (op === "in") filas = filas.filter((f) => valor.slice(1, -1).split(",").includes(String(f[campo])));
  }
  return filas;
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PUERTO}`);
  let cuerpo = "";
  for await (const parte of req) cuerpo += parte;
  const responder = (codigo, datos, extra = {}) => {
    res.writeHead(codigo, { "content-type": "application/json", ...extra });
    res.end(datos === undefined || req.method === "HEAD" ? undefined : JSON.stringify(datos));
  };

  if (url.pathname === "/_pedidos") return responder(200, pedidos);
  if (url.pathname === "/auth/v1/token") {
    const { email, password } = JSON.parse(cuerpo);
    if (email !== DUENO.correo || password !== DUENO.contrasena) return responder(400, { code: "invalid_credentials", message: "Invalid login credentials" });
    return responder(200, { access_token: token(), token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: "r", user: usuario });
  }
  if (url.pathname === "/auth/v1/user") return req.headers.authorization?.endsWith(".firma") ? responder(200, usuario) : responder(401, { message: "sin sesión" });
  if (url.pathname === "/auth/v1/logout") return responder(204);

  const rpc = url.pathname.match(/^\/rest\/v1\/rpc\/(\w+)$/)?.[1];
  if (rpc) {
    const datos = JSON.parse(cuerpo || "{}");
    pedidos.push({ rpc, datos });
    return responder(200, rpc === "guardar_producto" ? (datos.p_id ?? 99) : null);
  }
  const tabla = url.pathname.match(/^\/rest\/v1\/(\w+)$/)?.[1];
  if (!tabla || !(tabla in tablas)) return responder(404, { message: "no existe" });
  if (!["GET", "HEAD"].includes(req.method)) {
    pedidos.push({ tabla, metodo: req.method, datos: cuerpo ? JSON.parse(cuerpo) : null });
    return responder(204);
  }
  const filas = filtrar(tablas[tabla], url.searchParams);
  const uno = req.headers.accept?.includes("vnd.pgrst.object");
  if (uno) return filas[0] ? responder(200, filas[0]) : responder(406, { code: "PGRST116", message: "0 filas" });
  responder(200, filas, { "content-range": `0-${filas.length}/${filas.length}` });
}).listen(PUERTO, () => console.log(`Supabase simulado en ${PUERTO}`));
