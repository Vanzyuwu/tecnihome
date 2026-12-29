import { expect, test, type Page } from "@playwright/test";

// La misma cuenta inventada de tests/supabase-simulado.mjs: no existe en la base real.
const DUENO = { correo: "dueno@prueba.test", contrasena: "clave-de-prueba-123" };

async function entrar(page: Page, contrasena = DUENO.contrasena) {
  await page.getByLabel("Correo").fill(DUENO.correo);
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
