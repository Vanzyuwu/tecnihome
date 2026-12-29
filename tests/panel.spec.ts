import { expect, test, type Page } from "@playwright/test";

// La misma cuenta inventada de tests/supabase-simulado.mjs: no existe en la base real.
const DUENO = { correo: "dueno@prueba.test", contrasena: "clave-de-prueba-123" };

async function entrar(page: Page, contrasena = DUENO.contrasena, correo = DUENO.correo) {
  await page.getByLabel("Correo").fill(correo);
  await page.getByLabel("Contraseña", { exact: true }).fill(contrasena);
  await page.getByRole("button", { name: "Entrar" }).click();
}

async function ultimoGuardado(page: Page) {
  const pedidos = await (await page.request.get("http://localhost:54399/_pedidos")).json();
  return pedidos.filter((p: { rpc?: string }) => p.rpc === "guardar_producto").at(-1)?.datos;
}

test("sin sesión no se entra al panel, y una clave mala lo dice en palabras", async ({ page }) => {
  await page.goto("/admin/productos");
  await expect(page).toHaveURL(/\/admin\/login/);
  await entrar(page, "otra-clave");
  await expect(page.getByText("no coinciden")).toBeVisible();
});

test("editar un precio: avisa si es incoherente y guarda el correcto", async ({ page }) => {
  await page.goto("/admin/productos/1");
  await entrar(page);
  const instalado = page.getByLabel("Precio instalado");
  await instalado.fill("1000");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByText("debe ser igual o mayor")).toBeVisible();

  await instalado.fill("80000");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByText("Producto guardado")).toBeVisible();
  const g = await ultimoGuardado(page);
  expect(g.p_id).toBe(1);
  expect(g.p_variantes[0]).toMatchObject({ id: 1, precio_solo: 35000, precio_instalado: 80000, precio_referencia: null });
});

test("un producto a medida se guarda con su unidad y puede quedar «A cotizar»", async ({ page }) => {
  await page.goto("/admin/productos/2");
  await entrar(page);
  await expect(page.getByLabel("El valor es por…")).toHaveValue("metro lineal");
  await expect(page.getByLabel("Precio instalado")).toHaveCount(0);
  await page.getByRole("textbox", { name: /Valor referencial/ }).fill("");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByText("Producto guardado")).toBeVisible();
  const g = await ultimoGuardado(page);
  expect(g.p_datos).toMatchObject({ a_medida: true, unidad_precio: "metro lineal" });
  expect(g.p_variantes[0]).toMatchObject({ precio_solo: null, precio_instalado: null, precio_referencia: null });
});

test("verificación en dos pasos: activar, entrar con código y quitar el celular", async ({ page }) => {
  // También vigila que la política de contenido no bloquee el código QR.
  const bloqueos: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) bloqueos.push(m.text());
  });
  const conDosPasos = () => entrar(page, DUENO.contrasena, "dospasos@prueba.test");
  await page.goto("/admin/seguridad");
  await conDosPasos();
  await expect(page.getByText("está apagada")).toBeVisible();

  // Registrar el celular: un código malo no lo activa.
  await page.getByRole("button", { name: "Registrar mi celular" }).click();
  await page.getByLabel("Nombre del celular").fill("Celular de prueba");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByAltText("Código QR")).toBeVisible();
  const codigo = page.getByLabel("Escriba los 6 números");
  await codigo.fill("000000");
  await page.getByRole("button", { name: "Activar" }).click();
  await expect(page.getByText("no es correcto o ya cambió")).toBeVisible();
  await codigo.fill("123 456");
  await page.getByRole("button", { name: "Activar" }).click();
  await expect(page.getByText("está activada")).toBeVisible();

  // Volver a entrar: la contraseña sola ya no abre ninguna página del panel.
  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await conDosPasos();
  await expect(page).toHaveURL(/\/admin\/verificar/);
  await page.goto("/admin/productos");
  await expect(page).toHaveURL(/\/admin\/verificar/);
  await page.getByLabel("Código de 6 números").fill("999999");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByText("no es correcto o ya cambió")).toBeVisible();
  await page.getByLabel("Código de 6 números").fill("123456");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("heading", { name: /bienvenido/ })).toBeVisible();

  // Cambiar la contraseña también pide el código.
  await page.goto("/admin/restablecer-contrasena?paso=nueva");
  await expect(page.getByLabel("Código de su celular")).toBeVisible();

  await page.goto("/admin/seguridad");
  await page.getByRole("button", { name: /^Quitar/ }).click();
  await page.getByRole("button", { name: "Sí, quitar" }).click();
  await expect(page.getByText("está apagada")).toBeVisible();
  expect(bloqueos).toEqual([]);
});
