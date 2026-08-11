# Tu Quiebra 2.0

Reconstrucción de [tuquiebra.cl](https://tuquiebra.cl) en Next.js 15 (App Router) con TypeScript estricto, Tailwind CSS v4, Framer Motion y Supabase.

El rediseño es **solo de UX/UI**: todos los textos del sitio vigente se conservan literalmente. Están centralizados en `src/lib/content/` y verificados uno a uno contra el HTML servido (243/243 textos presentes).

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 · App Router · React 19 |
| Lenguaje | TypeScript (strict) |
| Estilos | Tailwind CSS v4 (`@theme` en `globals.css`) |
| Animación | Framer Motion 11 |
| Datos | Supabase (Postgres + RLS) |
| Deploy | Vercel |

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # ya viene con las credenciales del proyecto "tuquiebra"
npm run dev                  # http://localhost:3000
```

Comandos disponibles: `dev`, `build`, `start`, `lint`, `typecheck`.

## Variables de entorno

| Variable | Requerida | Descripción |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Sí | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Sí | Clave publicable. Basta para el formulario: la tabla `leads` solo permite `INSERT`. |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Si se define, tiene prioridad. Nunca exponer en el cliente. |

## Estructura

```
src/
├─ app/
│  ├─ page.tsx                  Home
│  ├─ servicios/[slug]/         4 páginas de servicio (SSG)
│  ├─ blog/[slug]/              2 artículos (SSG)
│  ├─ contacto/                 Formulario
│  ├─ actions/contacto.ts       Server Action + validación Zod
│  ├─ sitemap.ts · robots.ts
│  └─ globals.css               Design tokens y microinteracciones
├─ components/
│  ├─ layout/                   Header, Footer, ScrollProgress, WhatsAppFab
│  ├─ sections/                 Bloques de página
│  ├─ motion/Reveal.tsx         Primitivas de animación al scroll
│  └─ ui/                       Button, SectionHeading
└─ lib/
   ├─ content/                  ⚠️ Texto literal del sitio original
   ├─ site.ts                   Marca, navegación y datos de contacto
   └─ supabase.ts               Cliente server-only
```

## Base de datos

Migración en `supabase/migrations/`. La tabla `public.leads` tiene RLS activo con una única política: `INSERT` para `anon`. La lectura solo es posible desde el panel de Supabase o con la service role key.

```sql
select nombre, email, telefono, servicio, mensaje, created_at
from leads order by created_at desc;
```

## Preservación de SEO

- Redirects 301 desde todas las URLs del WordPress original (`next.config.ts`).
- `sitemap.xml` y `robots.txt` generados.
- JSON-LD: `LegalService`, `FAQPage`, `Service`, `BlogPosting`.
- Los paneles de tabs y las respuestas del acordeón permanecen siempre en el DOM, de modo que ningún texto queda oculto a los buscadores.

## Diseño

- Paleta: negro profundo (`#08080a`) + dorado de marca (`#E1BB66`, extraído del logo original).
- Tipografía: Fraunces (display) e Inter (texto).
- Microinteracciones: barra de progreso de lectura, reveals escalonados al scroll, halo que sigue al cursor en las cards, brillo diagonal en botones, subrayado progresivo en el menú, pill animada en los tabs, FAB de WhatsApp que se expande.
- Accesibilidad: navegación por teclado, `aria` en tabs y acordeón, skip link, y respeto completo de `prefers-reduced-motion`.

## Despliegue en Vercel

1. `git remote add origin <repo>` y `git push -u origin main`.
2. Importar el repositorio en Vercel (detecta Next.js automáticamente).
3. Cargar las variables de entorno de `.env.example`.
4. Apuntar el dominio `tuquiebra.cl` al proyecto.
