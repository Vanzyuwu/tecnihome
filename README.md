# Tecnihome ayudando con sentido

Página web de un negocio familiar que vende e instala accesorios de seguridad para personas con movilidad reducida (barras de baño, barras de tina y rebaje de tina), pensada para adultos mayores y sus familias.

Es un **catálogo con cotización por WhatsApp**: no hay carrito, pago en línea ni cuentas de clientes. El dueño administra productos, variantes, fotos, manuales, reseñas y colores desde un panel privado en `/admin`.

> 🚧 En construcción (30 de noviembre al 4 de diciembre de 2026).

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 |
| Base de datos, login y archivos | Supabase (PostgreSQL con RLS, Auth y Storage) |
| Validación | Zod |
| Hosting | Vercel |

## Accesibilidad

Es un requisito, no un extra: tipografía Atkinson Hyperlegible, texto de 18 px como mínimo, botones de 48 px de alto con texto, contraste de 4,5:1 o más, diseño mobile-first y lenguaje simple.

## Correr en local

Necesitas Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local   # y completa los valores de Supabase
npm run dev
```

Abre http://localhost:3000.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run start` | Sirve la versión compilada |
| `npm run lint` | Revisa el código con ESLint |

## Estructura

```
app/(publico)/        páginas públicas
app/admin/            panel del dueño
components/           componentes reutilizables (ej. BotonWhatsApp)
lib/                  lógica compartida: Supabase, WhatsApp, temas
supabase/migrations/  tablas y reglas de seguridad (RLS) en SQL
docs/                 requerimientos, diseño y plan del proyecto
```

## Documentación

La planificación completa está en [`docs/`](docs/):

- [Requerimientos](docs/01_requerimientos.md): qué debe hacer la página.
- [Diseño y arquitectura](docs/02_diseno_y_arquitectura.md): cómo se construye.
- [Plan y pendientes](docs/03_plan_y_pendientes.md): cuándo se hace cada cosa.

## Seguridad

- Registro público desactivado: solo existe la cuenta del dueño.
- RLS activado en todas las tablas; para escribir hay que estar en la tabla `admins`.
- La *secret key* de Supabase nunca llega al navegador.
- `/admin` se protege en `proxy.ts` y otra vez en cada server action.
- Las claves viven en `.env.local` (fuera de git) y en las variables de entorno de Vercel.

## Autor

Felipe, Ingeniero en Informática · GitHub [@Vanzyuwu](https://github.com/Vanzyuwu)
