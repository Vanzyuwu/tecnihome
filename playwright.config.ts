import { defineConfig, devices } from "@playwright/test";

/**
 * Pruebas de punta a punta (tarea 4.2). Compilan la página de verdad y la
 * corren contra un Supabase simulado (tests/supabase-simulado.mjs): nunca
 * tocan la base real. En el computador usan Microsoft Edge, ya instalado;
 * en GitHub, Chromium.
 */
const PUERTO = 3200;
const navegador = process.env.CI ? {} : { channel: "msedge" };

export default defineConfig({
  testDir: "tests",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: `http://localhost:${PUERTO}`, locale: "es-CL", trace: "retain-on-failure" },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"], ...navegador } },
    { name: "celular", use: { ...devices["Pixel 7"], ...navegador, viewport: { width: 375, height: 812 } }, testIgnore: /panel/ },
  ],
  webServer: [
    { command: "node tests/supabase-simulado.mjs", url: "http://localhost:54399/_pedidos", reuseExistingServer: !process.env.CI },
    {
      command: `npm run build && npx next start -p ${PUERTO}`,
      url: `http://localhost:${PUERTO}`,
      timeout: 180_000,
      reuseExistingServer: !process.env.CI,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: "http://localhost:54399",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "clave-publica-de-prueba",
        NEXT_PUBLIC_SITE_URL: `http://localhost:${PUERTO}`,
        SUPABASE_SECRET_KEY: "",
        CLICS_SECRETO: "",
        INSIGNIA_NETLIFY: "1",
      },
    },
  ],
});
