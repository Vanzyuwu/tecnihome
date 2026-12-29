import { expect, test, type Page } from "@playwright/test";

/** La política de contenido (next.config.ts) no debe bloquear nada que la página use. */
function vigilarBloqueos(page: Page) {
  const bloqueos: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) bloqueos.push(m.text());
  });
  return bloqueos;
}

const PAGINAS = ["/", "/productos", "/productos/barra-de-bano", "/productos/pasamanos-de-madera", "/productos/rampa-de-acceso", "/despacho-e-instalacion", "/contacto"];
const mensaje = (href: string | null) => new URL(href!).searchParams.get("text")!;

test("cotizar un producto: pide elegir la opción y arma el mensaje con el precio", async ({ page }) => {
  await page.goto("/productos/barra-de-bano");
  await page.locator("main").getByRole("button", { name: /^Cotizar/ }).first().click();
  await expect(page.getByText("Primero elija cómo lo quiere")).toBeVisible();

  await page.getByRole("radio", { name: /Instalado en su casa/ }).click();
  const link = page.locator("main").getByRole("link", { name: /Cotizar por WhatsApp/ }).first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toContain("https://wa.me/56973812422?");
  expect(mensaje(href)).toContain("Precio: $75.000");
});

test("cotizar solo con el teclado", async ({ page }) => {
  await page.goto("/productos/barra-de-bano");
  await page.getByRole("radio", { name: /Instalado en su casa/ }).focus();
  // Con pausa, como una persona: Radix elige la opción mientras la flecha sigue apretada.
  await page.keyboard.press("ArrowDown", { delay: 80 });
  await expect(page.getByRole("radio", { name: /Solo el producto/ })).toBeChecked();
  await page.keyboard.press("Tab");
  const enfocado = page.locator(":focus");
  await expect(enfocado).toHaveAttribute("href", /wa\.me/);
  expect(mensaje(await enfocado.getAttribute("href"))).toContain("$35.000");
});

test("producto a medida: valor referencial por metro, sin total", async ({ page }) => {
  await page.goto("/productos/pasamanos-de-madera");
  await expect(page.getByText("$160.000 por metro lineal").first()).toBeVisible();
  await expect(page.getByText("se confirma después de una visita")).toBeVisible();
  await expect(page.getByText("Total", { exact: true })).toHaveCount(0);
  const texto = mensaje(await page.getByRole("link", { name: /Pedir visita/ }).first().getAttribute("href"));
  expect(texto).toContain("Pasamanos de madera");
  expect(texto).not.toContain("$");
});

test("producto a medida sin precio: dice «A cotizar» y manda la opción elegida", async ({ page }) => {
  await page.goto("/productos/rampa-de-acceso");
  await page.getByRole("radio", { name: /Madera/ }).click();
  await expect(page.getByText("A cotizar").first()).toBeVisible();
  expect(mensaje(await page.getByRole("link", { name: /Pedir visita/ }).first().getAttribute("href"))).toContain("– Madera");
});

test("catálogo: ordena por precio con los «A cotizar» al final y no muestra ocultos", async ({ page }) => {
  await page.goto("/productos");
  const nombres = page.getByRole("heading", { level: 3 });
  await expect(nombres).toHaveText(["Barra de seguridad para baño", "Pasamanos de madera", "Rebaje de tina antideslizante", "Rampa de acceso"]);
  await page.getByLabel("Buscar producto").fill("bano");
  await expect(nombres).toHaveText(["Barra de seguridad para baño"]);
});

// La primera visita a una dirección nueva responde 200 porque Next ya empezó a
// enviar la página; por eso se revisa lo que se ve y que Google no la guarde.
test("un producto oculto no tiene página: dice que no la encontró, en español", async ({ page }) => {
  await page.goto("/productos/producto-oculto");
  await expect(page.getByRole("heading", { name: "No encontramos esa página" })).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
});

test("ninguna página se desborda ni usa letra de menos de 18 px", async ({ page }) => {
  for (const ruta of PAGINAS) {
    await page.goto(ruta);
    const r = await page.evaluate(() => ({
      sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      chicos: [...document.querySelectorAll<HTMLElement>("body *")]
        .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) && e.offsetParent && !e.closest(".sr-only") && parseFloat(getComputedStyle(e).fontSize) < 18)
        .map((e) => e.textContent!.trim().slice(0, 40)),
    }));
    expect(r, ruta).toEqual({ sobra: 0, chicos: [] });
  }
});

test("en un celular muy angosto todo cabe, y la insignia de Netlify no tapa las barras", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const ruta of PAGINAS) {
    await page.goto(ruta);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), ruta).toBe(320);
    // La insignia ocupa los 64 px de más abajo: ningún botón fijo llega ahí ni se sale.
    const malos = await page.evaluate(() =>
      [...document.querySelectorAll(".fixed:not([inert]) :is(a, button)")]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0 && (r.bottom > innerHeight - 64 || r.right > 320)).length,
    );
    expect(malos, ruta).toBe(0);
  }
});

test("sitemap con los productos visibles y robots sin el panel", async ({ request }) => {
  const mapa = await (await request.get("/sitemap.xml")).text();
  expect(mapa).toContain("/productos/pasamanos-de-madera");
  expect(mapa).not.toContain("producto-oculto");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /admin");
});

test("cabeceras de seguridad, y el registro de clics nunca responde con error", async ({ request }) => {
  const r = await request.get("/");
  expect(r.headers()["x-frame-options"]).toBe("DENY");
  expect(r.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(r.headers()["x-powered-by"]).toBeUndefined();
  // Sin dominio propio con https, los buscadores no deben mostrar la página.
  expect(r.headers()["x-robots-tag"]).toContain("noindex");
  for (const origin of ["null", "basura", "https://otro.cl"]) {
    const clic = await request.post("/api/clics", { headers: { origin }, data: '{"tipo":"general"}' });
    expect(clic.status()).toBe(204);
  }
});

test("la política de contenido no bloquea nada en las páginas públicas", async ({ page }) => {
  const bloqueos = vigilarBloqueos(page);
  for (const ruta of ["/", "/productos", "/productos/barra-de-bano", "/despacho-e-instalacion", "/contacto"]) {
    await page.goto(ruta, { waitUntil: "networkidle" });
  }
  expect(bloqueos).toEqual([]);
});
