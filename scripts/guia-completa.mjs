// Arma docs/guia/guia-completa.pdf: la guía del dueño, un paso por hoja y en
// formato de celular, con fotos reales del panel. Usa el Supabase simulado de
// las pruebas: nunca entra a la base real. Volver a correrlo si cambia el panel:
//   1) npm test                                (deja la página compilada para pruebas)
//   2) bash scripts/guia-completa.sh foto.webp (una foto cualquiera de un producto)
import { readdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const [fotoOrigen, salida = "docs/guia/guia-completa.pdf"] = process.argv.slice(2);
const APP = "http://localhost:3200";
const LINK = "https://tecnihome-prueba.netlify.app/admin"; // cambiar al tener el dominio

const acostada = await sharp(fotoOrigen).resize(1200, 900, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
const parada = await sharp(fotoOrigen).resize(900, 1200, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();

const navegador = await chromium.launch(process.platform === "win32" ? { channel: "msedge" } : {});
const contexto = await navegador.newContext({ viewport: { width: 375, height: 470 }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: "reduce" });
const p = await contexto.newPage();
p.setDefaultTimeout(8000);
await p.route("**/_next/image?*productos*", (r) => r.fulfill({ contentType: "image/jpeg", body: acostada }));

const hojas = [];
const boton = (name, o = {}) => p.getByRole("button", { name, ...o });
const ir = async (ruta) => { await p.goto(APP + ruta); await p.getByRole("heading", { level: 1 }).waitFor(); await p.waitForTimeout(350); };

/** Saca la foto de la pantalla con un cuadro rojo en cada cosa que hay que tocar. */
async function captura(marcas, { mover = true, arriba = 0.42 } = {}) {
  if (mover && marcas[0]) {
    await marcas[0].evaluate((e, a) => { const r = e.getBoundingClientRect(); scrollBy(0, r.top + r.height / 2 - innerHeight * a); }, arriba);
    await p.waitForTimeout(250);
  }
  const cajas = await Promise.all(marcas.map((m) => m.boundingBox()));
  await p.evaluate((cs) => cs.forEach((c) => {
    const d = document.createElement("div");
    d.className = "marca-guia";
    Object.assign(d.style, { position: "fixed", left: `${Math.max(3, c.x - 6)}px`, top: `${Math.max(3, c.y - 6)}px`, width: `${Math.min(c.width + 12, 369 - Math.max(3, c.x - 6))}px`, height: `${c.height + 12}px`, border: "5px solid #d4261c", borderRadius: "14px", boxSizing: "border-box", zIndex: 2147483647, pointerEvents: "none" });
    document.documentElement.append(d);
  }), cajas);
  const png = await p.screenshot({ animations: "disabled" });
  await p.evaluate(() => document.querySelectorAll(".marca-guia").forEach((e) => e.remove()));
  return `data:image/png;base64,${png.toString("base64")}`;
}

let seccion = null;
const abrir = (id, titulo) => { seccion = { id, titulo, pasos: 0 }; hojas.push({ tipo: "seccion", ...seccion, ref: seccion }); };
const paso = async (texto, marcas, nota = "", opciones) => {
  seccion.pasos++;
  hojas.push({ tipo: "paso", s: seccion, n: seccion.pasos, texto, nota, foto: await captura(marcas, opciones) });
};
const inicioPanel = async (nombre) => { await ir("/admin"); return p.getByRole("main").getByRole("link", { name: new RegExp(`^${nombre}`) }); };

// 1. Entrar
abrir("entrar", "Entrar al panel");
await ir("/admin/login");
await paso("Abra el link del panel y escriba <b>su correo</b> y <b>su contraseña</b>.", [p.getByLabel("Correo"), p.getByLabel("Contraseña", { exact: true })], `El link es <a href="${LINK}">este: tóquelo aquí</a>. Para ver lo que escribe, toque <b>Mostrar</b>.`, { arriba: 0.3 });
await paso("Toque <b>Entrar</b>.", [boton("Entrar")]);
await p.getByLabel("Correo").fill("dueno@prueba.test");
await p.getByLabel("Contraseña", { exact: true }).fill("clave-de-prueba-123");
await boton("Entrar").click();
await p.getByRole("heading", { name: /bienvenido/ }).waitFor();
await p.waitForTimeout(400);
await paso("¡Ya está adentro! Si ve esta pantalla, entró bien.", [], "Si se pierde, toque <b>Menú</b> arriba y después <b>Inicio</b>. Vuelve siempre aquí.", { mover: false });

// 2. Precio
const aProductos = async () => paso("Toque <b>Productos</b>.", [await inicioPanel("Productos")]);
const fila = (nombre) => p.getByRole("main").getByRole("link", { name: new RegExp(nombre) }).first();
abrir("precio", "Cambiar un precio");
await aProductos();
await ir("/admin/productos");
await paso("Toque <b>el producto</b> que quiere cambiar.", [fila("Barra de seguridad")], "Toque el nombre, no los botones de Sí y No.");
await ir("/admin/productos/1");
await paso("Baje con el dedo hasta <b>Tamaños y precios</b>.", [p.getByRole("heading", { name: "Tamaños y precios" })], "Si el producto se hace a medida, verá un solo precio: <b>Valor referencial</b>.", { arriba: 0.3 });
const instalado = p.getByLabel("Precio instalado");
await paso("Toque el precio, <b>bórrelo</b> y escriba el nuevo.", [p.getByLabel("Precio solo el producto"), instalado], "Solo números, sin puntos ni signo $. Ponga el precio <b>con IVA</b>.");
await instalado.fill("80000"); await instalado.blur();
await instalado.evaluate((e) => scrollBy(0, e.getBoundingClientRect().top - 210)); await p.waitForTimeout(250);
await paso("Toque <b>Guardar cambios</b>.", [boton("Guardar cambios")], "Si no lo toca, el precio <b>no cambia</b>.", { mover: false });
await boton("Guardar cambios").click();
await p.getByText("Producto guardado").waitFor();
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
await paso("Espere el aviso <b>«Producto guardado»</b>. ¡Listo!", [p.locator("[data-sonner-toast]").first()], "Ahora sí cambió. Para mirarlo, toque <b>Ver en la página</b>.", { mover: false });

// 3. Agregar foto
abrir("foto", "Poner una foto");
await aProductos();
await ir("/admin/productos");
await paso("Toque <b>el producto</b> de la foto.", [fila("Barra de seguridad")]);
await ir("/admin/productos/1");
const agregar = boton("Agregar foto principal");
await paso("Baje casi hasta el final, hasta <b>Fotos</b>.", [p.getByRole("heading", { name: "Fotos", exact: true })], "En el camino pasa por un botón rojo, <b>Borrar producto</b>. Ese <b>no lo toque</b>.", { arriba: 0.3 });
await paso("Toque <b>Agregar foto principal</b> y elija la foto de su celular.", [agregar], "Si el producto ya tiene fotos, el botón dice <b>Agregar otra foto</b>.", { arriba: 0.75 });
const archivo = p.locator('input[type="file"][accept*="webp"]').first();
await archivo.setInputFiles({ name: "foto.jpg", mimeType: "image/jpeg", buffer: parada });
await boton("Usar así").waitFor();
await paso("Si aparece <b>Usar así</b>, tóquelo.", [boton("Usar así")], "Solo sale si la foto no calza bien. Lo oscuro no se verá. Mejor saque las fotos con el celular <b>acostado</b>.", { arriba: 0.7 });
await boton("Usar así").click();
const queSeVe = p.getByLabel("¿Qué se ve en la foto?");
await queSeVe.fill("Barra instalada en un baño"); await queSeVe.blur();
await paso("Escriba <b>qué se ve</b> en la foto.", [queSeVe], "Es obligatorio. Algo corto, como en el ejemplo.");
await paso("Toque <b>Guardar foto</b> y espere sin cerrar.", [boton("Guardar foto")], "La foto ya queda en su página. Aquí no hace falta «Guardar cambios».", { arriba: 0.55 });

// 4. Cambiar o borrar foto
abrir("cambiar-foto", "Cambiar o borrar una foto");
await p.request.get("http://localhost:54399/_oculto?foto");
await ir("/admin/productos/5");
const opciones = boton(/Opciones de la foto principal/);
await paso("Entre al producto y baje hasta <b>Fotos</b>. Toque los <b>tres puntitos</b>.", [opciones], "", { arriba: 0.75 });
await opciones.click(); await p.waitForTimeout(300);
await paso("Toque <b>Reemplazar foto</b> para poner otra, o <b>Borrar foto</b> para sacarla.", [p.getByRole("menuitem", { name: "Reemplazar foto" }), p.getByRole("menuitem", { name: "Borrar foto" })], "Una foto borrada no vuelve. Tendría que subirla de nuevo.", { mover: false });
await p.getByRole("menuitem", { name: "Reemplazar foto" }).click();
await paso("Si va a poner otra, toque <b>Elegir la foto nueva</b>.", [boton("Elegir la foto nueva")], `Lo que sigue es igual a <a href="#foto">poner una foto</a>: escriba qué se ve y toque <b>Guardar foto</b>.`, { arriba: 0.6 });
await p.request.get("http://localhost:54399/_oculto");

// 5. Ocultar y agotado
abrir("ocultar", "Ocultar un producto o marcarlo agotado");
await aProductos();
await ir("/admin/productos");
const interruptor = (t) => p.getByRole("listitem").filter({ hasText: "Barra de seguridad" }).getByRole("switch", { name: new RegExp(t) });
await paso("Para <b>sacarlo</b> de la página, toque <b>Visible en la página</b> hasta que diga <b>No</b>.", [interruptor("Visible")], "Se guarda solo. Para que vuelva, tóquelo de nuevo: <b>Sí</b>.");
await paso("Si <b>no le queda</b>, toque <b>Agotado</b> hasta que diga <b>Sí</b>.", [interruptor("Agotado")], "El producto se sigue viendo, pero avisa que está agotado.");

// 6. Producto nuevo
abrir("nuevo", "Agregar un producto nuevo");
await aProductos();
await ir("/admin/productos");
await paso("Toque <b>Agregar producto</b>.", [p.getByRole("link", { name: "Agregar producto" })]);
await ir("/admin/productos/nuevo");
await p.getByLabel("Nombre del producto").fill("Barra en L");
await p.getByLabel("Descripción", { exact: true }).fill("Para sentarse y pararse del WC con seguridad.");
await p.getByLabel("Descripción", { exact: true }).blur();
await paso("Escriba el <b>nombre</b> y la <b>descripción</b>: para qué sirve.", [p.getByLabel("Nombre del producto"), p.locator("label", { hasText: "Descripción" })], "Donde dice «opcional», puede dejarlo vacío.", { arriba: 0.3 });
const wc = p.locator("label").filter({ hasText: /^WC$/ });
await wc.click();
await paso("Baje y marque <b>dónde se usa</b>.", [wc], "Puede marcar más de uno.");
const solo = p.getByLabel("Precio solo el producto"), inst = p.getByLabel("Precio instalado");
await solo.fill("40000"); await inst.fill("85000"); await inst.blur();
await paso("Baje y escriba <b>los dos precios</b>.", [solo, inst], "Con IVA. Si se hace a medida, como un pasamanos, encienda <b>Se hace a medida, con visita</b>.", { arriba: 0.25 });
await paso("Baje y ponga <b>la foto</b>, igual que antes.", [agregar], `¿No se acuerda? <a href="#foto">Vea cómo poner una foto</a>.`, { arriba: 0.5 });
await paso("Toque <b>Crear producto</b>.", [boton("Crear producto")], "Si falta algo, le sale en rojo. Complételo y toque de nuevo.", { mover: false });

// 7. Reseña
abrir("resena", "Poner lo que dijo un cliente");
await paso("Toque <b>Reseñas</b>.", [await inicioPanel("Reseñas")]);
await ir("/admin/resenas");
await paso("Toque <b>Agregar reseña</b>.", [boton("Agregar reseña")], "Antes, <b>pídale permiso</b> al cliente. Tiene que ser algo que dijo de verdad.", { arriba: 0.6 });
await boton("Agregar reseña").click();
await paso("Escriba el <b>nombre</b> del cliente y su <b>comuna</b>.", [p.getByLabel("Nombre o iniciales"), p.getByLabel("Comuna")], "Nunca ponga su dirección ni su teléfono.", { arriba: 0.35 });
const dijo = p.getByLabel("Lo que dijo el cliente");
await dijo.fill("Aquí va lo que le dijo el cliente, con sus palabras."); await dijo.blur();
await paso("Baje y escriba <b>lo que dijo</b>.", [dijo], "Tal como lo dijo, sin agregarle nada.");
await paso("Toque <b>Agregar reseña</b>, abajo.", [p.locator("form").getByRole("button", { name: "Agregar reseña" })], "Aparece al tiro en el inicio de su página.", { arriba: 0.6 });

// 8. Horario
abrir("horario", "Cambiar el horario");
await paso("Toque <b>Textos de la página</b>.", [await inicioPanel("Textos")]);
await ir("/admin/textos");
await paso("Baje hasta el final y toque <b>Horario de atención</b>.", [p.getByRole("main").getByRole("link", { name: /Horario de atención/ })], "", { arriba: 0.6 });
await ir("/admin/textos/horario");
const sabado = p.locator("label").filter({ hasText: /s[áa]bado/i });
await sabado.click();
await paso("Marque <b>los días</b> que atiende.", [sabado], "Con el visto bueno azul, ese día atiende. Tóquelo otra vez para sacarlo.", { arriba: 0.5 });
await paso("Baje y elija <b>desde</b> y <b>hasta</b> qué hora.", [p.getByLabel("Desde"), p.getByLabel("Hasta")], "", { arriba: 0.3 });
await paso("Toque <b>Guardar cambios</b>.", [boton("Guardar cambios")], "", { mover: false });

// 9. Cotizaciones
abrir("cotizaciones", "Ver cuánta gente le ha cotizado");
await paso("Toque <b>Cotizaciones</b>.", [await inicioPanel("Cotizaciones")]);
await ir("/admin/cotizaciones");
await paso("Aquí ve cuántas veces tocaron el botón de <b>WhatsApp</b>.", [], "Solo es para mirar. Las conversaciones le llegan a su WhatsApp, como siempre.", { mover: false });

// ---------- PDF ----------
const medios = readdirSync(".next/static/media");
const fuente = (re) => readFileSync(`.next/static/media/${medios.find((m) => re.test(m))}`).toString("base64");
const css = `
@font-face{font-family:F;font-weight:400;src:url(data:font/woff2;base64,${fuente(/^figtree_latin_400/)})}
@font-face{font-family:F;font-weight:700;src:url(data:font/woff2;base64,${fuente(/^figtree_latin_700/)})}
@page{size:408px 726px;margin:0}
*{box-sizing:border-box;margin:0}
body{font:400 20px/1.4 F,"Segoe UI",sans-serif;color:#1f2a44;-webkit-print-color-adjust:exact}
.h{width:408px;height:726px;padding:22px 22px 18px;break-after:page;display:flex;flex-direction:column;overflow:hidden;position:relative}
.h:last-child{break-after:auto}
b{font-weight:700} a{color:#1d5aa8;font-weight:700}
.cab{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:16px;line-height:1.25;color:#4a5670;padding-bottom:12px}
.cab span:last-child{white-space:nowrap}
.t{display:flex;gap:12px;align-items:flex-start;font-size:23px;line-height:1.28}
.n{flex:none;width:42px;height:42px;border-radius:50%;background:#1d5aa8;color:#fff;font-weight:700;font-size:24px;display:grid;place-items:center}
.t p{padding-top:5px}
.nota{margin-top:10px;background:#fff6e1;border-radius:12px;padding:9px 13px;font-size:18px;line-height:1.35}
.foto{flex:1;min-height:0;margin-top:14px;display:flex;justify-content:center;align-items:flex-start}
.foto img{max-width:100%;max-height:100%;border:2px solid #c3cad8;border-radius:16px}
.azul{background:#1d5aa8;color:#fff;justify-content:center;gap:22px}
.azul h1{font-size:44px;line-height:1.1} .azul p{font-size:23px}
.azul .cuadro{border:5px solid #ff5a4f;border-radius:14px;padding:12px 16px;font-weight:700}
h2{font-size:31px;line-height:1.15;color:#1d5aa8;margin-bottom:14px}
.ind a{display:flex;align-items:center;gap:12px;color:#1f2a44;text-decoration:none;font-size:20px;line-height:1.2;padding:9px 0;border-bottom:1px solid #dde2ec;min-height:55px}
.ind i{flex:none;font-style:normal;width:32px;height:32px;border-radius:50%;background:#1d5aa8;color:#fff;display:grid;place-items:center;font-size:17px}
.b{padding:11px 0;border-bottom:1px solid #dde2ec} .b:last-of-type{border:0}
.b b:first-child{display:block;font-size:21px}
.volver{margin-top:auto;padding-top:10px;font-size:18px}
.sec{justify-content:center;background:#eaf1fa;gap:14px} .sec h2{font-size:40px;margin:0} .sec .g{font-size:24px;font-weight:700;color:#1d5aa8}
.cas{display:flex;gap:13px;padding:12px 0;border-bottom:1px solid #dde2ec} .cas::before{content:"";flex:none;width:28px;height:28px;border:3px solid #1d5aa8;border-radius:7px;margin-top:1px}
`;
const secciones = hojas.filter((h) => h.tipo === "seccion").map((h) => h.ref);
const volver = `<p class="volver"><a href="#indice">↑ Volver al comienzo</a></p>`;
const html = `<!doctype html><html lang="es-CL"><meta charset="utf-8"><title>Cómo manejar su página | Tecnihome</title><style>${css}</style>
<section class="h azul"><h1><b>Cómo manejar su página</b></h1><p>Paso a paso, con fotos.</p><p class="cuadro">Toque donde vea un cuadro rojo como este.</p><p>Una hoja, un paso. Hágalo con calma: si se equivoca, casi todo se puede arreglar.</p></section>
<section class="h ind" id="indice"><h2><b>¿Qué quiere hacer?</b></h2><p style="font-size:18px;margin-bottom:4px">Toque una línea y salta a esa parte.</p>
${secciones.map((s, i) => `<a href="#${s.id}"><i>${i + 1}</i>${s.titulo}</a>`).join("")}<a href="#problemas"><i>?</i>Tengo un problema</a></section>
<section class="h"><h2><b>Antes de empezar</b></h2>
<div class="b"><b>Guarde siempre</b>Si cambia precios o textos, al final toque <b>Guardar cambios</b>. Si no, no pasa nada.</div>
<div class="b"><b>Los botones Sí / No</b>En la lista de productos se guardan solos, apenas los toca.</div>
<div class="b"><b>El botón rojo «Borrar producto»</b>No lo toque sin hablar con Felipe: no se puede deshacer. Mejor <a href="#ocultar">oculte el producto</a>.</div>
<div class="b"><b>Su contraseña</b>No se la dé a nadie ni la mande por WhatsApp.</div>${volver}</section>
<section class="h"><h2><b>Su primera tarea</b></h2><p style="margin-bottom:6px">Lo que hay que revisar antes de mostrar la página:</p>
<div class="cas"><span>¿Los <a href="#precio">precios</a> están bien? Mírelos uno por uno.</span></div>
<div class="cas"><span>¿Todos los precios tienen el <b>IVA</b> incluido? También la baranda, la barra para WC y el pasamanos.</span></div>
<div class="cas"><span>¿Las <a href="#foto">fotos</a> son de trabajos suyos?</span></div>
<div class="cas"><span>¿El <a href="#horario">horario</a> es el correcto?</span></div>
<div class="cas"><span>¿Tiene clientes contentos? Pídales permiso y ponga <a href="#resena">lo que dijeron</a>.</span></div>
<p style="margin-top:14px">Si algo no sabe, anótelo y dígaselo a Felipe.</p></section>
${hojas.map((h) => h.tipo === "seccion"
  ? `<section class="h sec" id="${h.id}"><p class="g">Parte ${secciones.indexOf(h.ref) + 1}</p><h2><b>${h.titulo}</b></h2><p style="font-size:22px">Son ${h.ref.pasos} pasos.</p></section>`
  : `<section class="h"><div class="cab"><span>${h.s.titulo}</span><span>Paso ${h.n} de ${h.s.pasos}</span></div><div class="t"><span class="n">${h.n}</span><p>${h.texto}</p></div>${h.nota ? `<p class="nota">${h.nota}</p>` : ""}<div class="foto"><img src="${h.foto}"></div>${h.n === h.s.pasos ? volver : ""}</section>`).join("\n")}
<section class="h" id="problemas"><h2><b>Tengo un problema</b></h2>
<div class="b"><b>Me equivoqué y no he guardado</b>Toque <b>Descartar</b>, abajo. Queda como estaba.</div>
<div class="b"><b>Me equivoqué y ya guardé</b>Escriba de nuevo lo correcto y guarde otra vez.</div>
<div class="b"><b>Hay letras rojas</b>Falta algo o está mal escrito. Ahí mismo dice qué es.</div>
<div class="b"><b>Me perdí</b>Toque <b>Menú</b>, arriba, y elija <b>Inicio</b>.</div>
<div class="b"><b>Guardé y no veo el cambio</b>Cierre la página y ábrala de nuevo.</div></section>
<section class="h"><h2><b>No puedo entrar</b></h2>
<div class="b"><b>Dice que no coinciden</b>Toque <b>Mostrar</b> y revise mayúsculas y espacios.</div>
<div class="b"><b>Olvidé la contraseña</b>Toque <b>Olvidé mi contraseña</b> y escriba su correo. Pídalo <b>una sola vez</b> y mire también en spam. Abra el link en el mismo celular.</div>
<div class="b"><b>Nada funciona</b>Llame a Felipe y cuéntele qué dice la pantalla. Si puede, mándele una captura, sin la contraseña.</div>${volver}</section></html>`;
const hoja = await contexto.newPage();
await hoja.setContent(html, { waitUntil: "load" });
await hoja.evaluate(() => document.fonts.ready);
const cortadas = await hoja.evaluate(() => [...document.querySelectorAll(".h")].map((e, i) => (e.scrollHeight > e.clientHeight + 1 ? i + 1 : 0)).filter(Boolean));
if (cortadas.length) console.error("Hojas con texto cortado:", cortadas.join(", "));
await hoja.pdf({ path: salida, width: "408px", height: "726px", printBackground: true, outline: true, tagged: true });
await hoja.setViewportSize({ width: 408, height: 726 });
if (process.env.VISTAS) {
  await hoja.setViewportSize({ width: 408 * 8 + 90, height: 800 });
  await hoja.addStyleTag({ content: "body{display:flex;flex-wrap:wrap;gap:10px;background:#777}.h{background:#fff}.azul{background:#1d5aa8}.sec{background:#eaf1fa}" });
  const total = await hoja.locator(".h").count();
  for (let i = 0; i * 16 < total; i++) {
    await hoja.evaluate((d) => document.querySelectorAll(".h").forEach((e, k) => (e.style.display = k >= d && k < d + 16 ? "" : "none")), i * 16);
    await hoja.screenshot({ path: `${process.env.VISTAS}/guia${i + 1}.png`, fullPage: true, scale: "css" });
  }
  console.log(`${total} hojas`);
}
await navegador.close();
