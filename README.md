# Portfolio de Lautaro Sardina

Portfolio de una sola página, con salida estática. Hecho con Astro, React (solo para las demos
interactivas), Tailwind CSS 4 y TypeScript.

## Requisitos

- Node 22.23.4 o posterior, solo versiones pares.
- pnpm 12.30 (la versión exacta está en `packageManager`). No se usa npm ni yarn.

## Comandos

```sh
pnpm install
```

| Comando             | Qué hace                               |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Servidor de desarrollo                 |
| `pnpm build`        | Build estático en `dist/`              |
| `pnpm preview`      | Sirve el build                         |
| `pnpm check`        | Chequeo de tipos de Astro y TypeScript |
| `pnpm test`         | Tests con Vitest                       |
| `pnpm format`       | Formatea con Prettier                  |
| `pnpm format:check` | Verifica el formato                    |

## Estructura

```
src/data/              textos y datos tipados
src/components/        secciones en Astro
src/components/demos/  islas de React, con la lógica en archivos .ts aparte
src/layouts/           layout base
src/pages/             páginas
src/styles/            Tailwind y tokens de diseño
public/cv/             CV en PDF
docs/logs/             un log por etapa
```
