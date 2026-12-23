# Portfolio de Lautaro Sardina

Código del portfolio publicado en
[ariel-lautaro-sardina-portfolio.vercel.app](https://ariel-lautaro-sardina-portfolio.vercel.app/),
en español (`/`) y en inglés (`/en/`).

Es una sola página para dos lectores: quien tiene un negocio y busca a alguien que le resuelva un
problema, y quien evalúa cómo programo. Por eso cada caso de estudio tiene dos capas a la vista: el
problema, la solución y el resultado en lenguaje llano, y después cómo está hecho.

Tiene dos demos interactivas, con datos inventados:

- **Mapa de sala:** un teatro esquemático donde elegir un palco lo bloquea entero. Se usa con mouse,
  dedo o teclado.
- **Detector de duplicados:** reconoce un número de expediente escrito de cualquier forma.

## Decisiones técnicas

| Decisión                                                                 | Por qué                                                                                                         |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Astro con salida estática                                                | El contenido está en el HTML: se lee sin JavaScript y no hay servidor que mantener.                             |
| React solo en las dos demos, hidratadas al entrar en pantalla            | Son lo único con estado real. Menú, tema, copiar email y ampliar imágenes son scripts cortos.                   |
| La lógica de las demos en archivos `.ts` aparte                          | Se prueba con Vitest sin montar componentes.                                                                    |
| Textos en un diccionario tipado por idioma                               | Una traducción incompleta no compila, y los tests comparan estructura y marcadores.                             |
| Un solo HTML por idioma, con su URL                                      | El selector es un link común; nunca se redirige según el navegador.                                             |
| Tokens semánticos de Tailwind 4 con `light-dark()`                       | Cada color se define una vez para los dos temas. Un test controla el script que aplica el tema antes de pintar. |
| `<dialog>` nativo para ampliar capturas, que sin JavaScript es un link   | El navegador resuelve el foco y la tecla Escape.                                                                |
| Fuentes locales, sin librerías de UI, íconos ni animaciones              | Menos peso, ningún pedido a terceros.                                                                           |
| Las capturas pasan por las herramientas de imagen de Astro (AVIF y WebP) | Cada pantalla baja el tamaño que necesita y los PNG originales no se publican.                                  |

## Estructura

```
src/data/es.ts, en.ts    todos los textos visibles, un archivo por idioma
src/data/types.ts        la forma que tienen que cumplir
src/data/portfolio.ts    datos que no cambian con el idioma, links y el interruptor de indexación
src/components/          secciones y piezas en Astro
src/components/demos/    islas de React, con su lógica en .ts aparte
src/assets/screenshots/  capturas de los sistemas, con datos ficticios
src/layouts/Base.astro   head, SEO, Open Graph, JSON-LD y script del tema
src/pages/               la página en los dos idiomas, 404, robots.txt y sitemap
src/styles/              tokens de diseño y lógica del tema
scripts/social/          genera la imagen para compartir y el ícono de Apple
public/cv/               CV en español e inglés
docs/logs/               qué se hizo y por qué, etapa por etapa
vercel.json              headers de seguridad y caché
```

## Comandos

Requiere Node 22.23.4 o posterior (solo versiones pares) y pnpm, en la versión que fija
`packageManager`.

```sh
pnpm install
pnpm dev
```

| Comando             | Qué hace                                                       |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Servidor de desarrollo                                         |
| `pnpm build`        | Build estático en `dist/`                                      |
| `pnpm preview`      | Sirve el build                                                 |
| `pnpm check`        | Chequeo de tipos de Astro y TypeScript                         |
| `pnpm test`         | Tests con Vitest                                               |
| `pnpm format`       | Formatea con Prettier                                          |
| `pnpm format:check` | Verifica el formato                                            |
| `pnpm social`       | Regenera las imágenes de `public/`; usa un Chrome o Edge local |

## Cómo editar el contenido

- **Un texto:** cambiarlo en `src/data/es.ts` y en `src/data/en.ts`. El español es la fuente.
- **Email, teléfono, links, stacks o repositorios:** `src/data/portfolio.ts`.
- **El CV:** reemplazar los PDF de `public/cv/` sin cambiarles el nombre.
- **El título del inicio o los colores:** después de cambiarlos, correr `pnpm social`.
- **Indexación en buscadores:** `indexable` en `src/data/portfolio.ts`. Apagado, las páginas llevan
  `noindex` y no hay sitemap; prendido, se genera el sitemap y `robots.txt` apunta a él.
