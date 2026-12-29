// Supabase de mentira para las pruebas (tareas 4.1 y 4.2): responde lo justo
// de la API (tablas, login y funciones) con datos fijos en memoria. Así las
// pruebas no tocan la base real ni fallan si el proyecto está pausado.
// Lo que el panel "guarda" queda en GET /_pedidos para revisarlo.
import { createServer } from "node:http";

const PUERTO = 54399;
export const DUENO = { correo: "dueno@prueba.test", contrasena: "clave-de-prueba-123" };
// Cuenta aparte para probar los dos pasos: así no molesta a las otras pruebas.
export const DUENO_2 = { correo: "dospasos@prueba.test", contrasena: DUENO.contrasena };
const CODIGO_BUENO = "123456";
const usuario = { id: "00000000-0000-0000-0000-000000000001", aud: "authenticated", role: "authenticated", email: DUENO.correo, app_metadata: {}, user_metadata: {} };

const usuario2 = { ...usuario, id: "00000000-0000-0000-0000-000000000002", email: DUENO_2.correo, factors: [] };
const usuarios = [usuario, usuario2];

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
  admins: usuarios.map((u) => ({ user_id: u.id })),
};
const OCULTO = tablas.productos.at(-1); // no sale en la página: cambiarlo no afecta a las otras pruebas
const pedidos = [];

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const ahora = () => Math.floor(Date.now() / 1000);
const token = (u, aal) => `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: u.id, role: "authenticated", aal, exp: ahora() + 3600 })}.firmafalsa12`;
const sesion = (u, aal = "aal1") => ({ access_token: token(u, aal), token_type: "bearer", expires_in: 3600, expires_at: ahora() + 3600, refresh_token: "r", user: u });
const leerToken = (req) => {
  const t = req.headers.authorization?.replace("Bearer ", "");
  return t?.endsWith(".firmafalsa12") ? JSON.parse(Buffer.from(t.split(".")[1], "base64url")) : null;
};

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
  // Solo para las pruebas: pone una foto en el producto oculto, o lo deja como al principio.
  if (url.pathname === "/_oculto") {
    const conFoto = url.searchParams.has("foto");
    OCULTO.agotado = false;
    OCULTO.fotos_producto = !conFoto ? [] : [{ id: 1, producto_id: OCULTO.id, ruta: "productos/5/prueba.webp", descripcion: "Foto de prueba", es_principal: true, orden: 1 }];
    return responder(200, {});
  }
  if (url.pathname === "/auth/v1/token") {
    const { email, password } = JSON.parse(cuerpo);
    const u = usuarios.find((x) => x.email === email);
    if (!u || password !== DUENO.contrasena) return responder(400, { code: "invalid_credentials", message: "Invalid login credentials" });
    return responder(200, sesion(u));
  }
  const sesionActual = leerToken(req);
  const quien = usuarios.find((u) => u.id === sesionActual?.sub);
  if (url.pathname === "/auth/v1/user") return quien ? responder(200, quien) : responder(401, { message: "sin sesión" });
  const mfa = url.pathname.match(/^\/auth\/v1\/factors(?:\/([^/]+)(?:\/(challenge|verify))?)?$/);
  if (mfa && quien) {
    const factor = quien.factors.find((f) => f.id === mfa[1]);
    if (!mfa[1]) {
      const nuevo = { id: crypto.randomUUID(), friendly_name: JSON.parse(cuerpo).friendly_name, factor_type: "totp", status: "unverified", created_at: new Date().toISOString() };
      quien.factors.push(nuevo);
      return responder(200, { id: nuevo.id, type: "totp", friendly_name: nuevo.friendly_name, totp: { qr_code: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'><path d='M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0z'/></svg>", secret: "CLAVEDEPRUEBA", uri: "otpauth://x" } });
    }
    if (mfa[2] === "challenge") return responder(200, { id: "desafio", type: "totp", expires_at: ahora() + 300 });
    if (mfa[2] === "verify") {
      if (JSON.parse(cuerpo).code !== CODIGO_BUENO) return responder(422, { code: "mfa_verification_failed", message: "Invalid TOTP code entered" });
      factor.status = "verified";
      return responder(200, sesion(quien, "aal2"));
    }
    quien.factors = quien.factors.filter((f) => f !== factor);
    return responder(200, { id: mfa[1] });
  }
  if (url.pathname === "/auth/v1/logout") return responder(204);

  const rpc = url.pathname.match(/^\/rest\/v1\/rpc\/(\w+)$/)?.[1];
  if (rpc) {
    const datos = JSON.parse(cuerpo || "{}");
    pedidos.push({ rpc, datos });
    return responder(200, rpc === "guardar_producto" ? (datos.p_id ?? OCULTO.id) : null);
  }
  const tabla = url.pathname.match(/^\/rest\/v1\/(\w+)$/)?.[1];
  if (!tabla || !(tabla in tablas)) return responder(404, { message: "no existe" });
  if (!["GET", "HEAD"].includes(req.method)) {
    pedidos.push({ tabla, metodo: req.method, datos: cuerpo ? JSON.parse(cuerpo) : null });
    if (tabla === "productos" && req.method === "PATCH") {
      // Solo "agotado": si el oculto pasara a visible, fallarían las pruebas de la página.
      const { agotado } = JSON.parse(cuerpo);
      if (agotado !== undefined) for (const f of filtrar(tablas.productos, url.searchParams)) f.agotado = agotado;
    }
    return responder(204);
  }
  const filas = filtrar(tablas[tabla], url.searchParams);
  const uno = req.headers.accept?.includes("vnd.pgrst.object");
  if (uno) return filas[0] ? responder(200, filas[0]) : responder(406, { code: "PGRST116", message: "0 filas" });
  responder(200, filas, { "content-range": `0-${filas.length}/${filas.length}` });
}).listen(PUERTO, () => console.log(`Supabase simulado en ${PUERTO}`));
