# Academia de Delanteros Eudalio Arriaga

Landing page oficial de la **Academia de Delanteros Eudalio Arriaga**, escuela especializada en la formación técnica de delanteros, extremos y segundas puntas de fútbol en Colombia.

## ¿De qué trata el proyecto?

La página es una **landing page de inscripción** que permite a los interesados completar su perfil técnico para unirse a la academia. Al enviar el formulario, la información del jugador se compone en un mensaje estructurado y se redirige directamente a **WhatsApp** para que el equipo de la academia pueda contactar al aspirante.

### Secciones del formulario

1. **Datos Personales** — nombre, edad, WhatsApp, ubicación y nombre del acudiente (para menores de edad).
2. **Perfil Técnico** — posición en la cancha (#9, #11/#7, #10), pierna hábil, estatura, peso y mayor virtud.
3. **Historia & Mentalidad** — clubes/escuelas anteriores, torneos jugados, referente profesional y objetivo en la academia.

### Características técnicas

- Validación de formulario en el cliente con **Zod**.
- Diseño oscuro con paleta azul marino, dorado (`#f5c518`) y cian (`#06b6d4`).
- Tipografías **Bebas Neue** (títulos) e **Inter** (cuerpo).
- SEO completo: meta tags, Open Graph, Twitter Card, JSON-LD (`SportsOrganization`), `robots.txt` y `sitemap.xml`.
- Favicon personalizado con un balón de fútbol.

## Estructura del proyecto

```text
/
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
└── package.json
```

## Stack

| Tecnología | Uso |
| :--- | :--- |
| [Astro](https://astro.build) | Framework principal (SSG) |
| [Tailwind CSS v4](https://tailwindcss.com) | Estilos utilitarios |
| [Zod](https://zod.dev) | Validación de formulario |

## Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera el sitio de producción en `./dist/` |
| `pnpm preview` | Vista previa del build antes de desplegar |

## Configuración

Antes de desplegar, reemplaza el dominio en los siguientes archivos:

- `astro.config.mjs` → propiedad `site`
- `src/pages/index.astro` → constante `siteUrl`
- `public/robots.txt` → URL del sitemap
- `public/sitemap.xml` → `<loc>` de la URL principal

También actualiza el número de WhatsApp de la academia en `src/pages/index.astro` → constante `WHATSAPP_ACADEMIA` (formato internacional sin `+` ni espacios, ej. `573001234567`).
