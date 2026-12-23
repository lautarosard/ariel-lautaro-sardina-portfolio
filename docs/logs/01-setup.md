# 01 · Setup (23/12/2026)

## Qué se hizo

- Proyecto armado a mano en la raíz: Astro estático, React, Tailwind 4 (plugin de Vite), TypeScript estricto, Vitest y Prettier.
- Esqueleto: `Base.astro`, `index.astro` con un `h1` que usa el token provisorio, carpetas y README.
- Versiones instaladas: astro 7.5.3, @astrojs/react 7.1.11, react y react-dom 19.3.1, tailwindcss y @tailwindcss/vite 4.3.5, typescript 6.0.3, @astrojs/check 0.9.12, vitest 5.1.2, prettier 3.10.3, prettier-plugin-astro 1.1.2, prettier-plugin-tailwindcss 0.8.1, @types/react 19.3.4, @types/react-dom 19.3.0.
- Entorno: Node 26.10.0, pnpm 12.30.1.

## Decisiones

- **`CLAUDE.md` no se versiona** (decisión de Lautaro), aunque el archivo dice que está en el repo.
- **De `docs/` solo se versiona `docs/logs/`.** El `.gitignore` anterior excluía toda la carpeta y no dejaba commitear los logs.
- **Sin commit inicial en `main`:** el repo ya tenía uno, así que el `.gitignore` se actualizó en la rama.
- **`engines.node` = `^22.23.4 || ^24.0.0 || ^26.0.0`:** expresa "solo versiones pares".
- **pnpm:** el global era 9.15.4. Se usó `npm_config_manage_package_manager_versions=true`, que ejecuta la versión de `packageManager` sin cambiar la instalación global.
- **Agregados no pedidos:** `vitest.config.ts` (`passWithNoTests`), `.gitattributes` (finales LF) y `.prettierignore`.

## Verificación

- `git check-ignore`: los tres archivos privados quedan ignorados. El historial previo solo contenía `.gitignore`.
- Isla de prueba con `client:visible`: su HTML apareció en `dist/index.html`; en Edge headless (vía CDP) hidrató y pasó de "Clicks: 0" a "Clicks: 1", sin errores de consola. Después se borró.
- Test temporal de Vitest: 1 pasó. Después se borró.
- Cadena final, desde cero (sin `node_modules` ni `dist`):
  - `pnpm install --frozen-lockfile`: OK.
  - `pnpm format:check`: **falló** la primera vez (`README.md`); tras `pnpm format`, OK.
  - `pnpm check`: 0 errores, 0 warnings, 0 hints.
  - `pnpm test`: "No test files found", código 0.
  - `pnpm build`: 1 página.
- `dev` y `preview`: HTTP 200.
- Capturas a 360, 768, 1280 y 1920 px: el `h1` se ve y no hay scroll horizontal.

## Problemas

- Solo el de formato, resuelto.

## Pendiente

- Actualizar el pnpm global a 12.30, para no depender de la variable de entorno.
- Antes de publicar (etapa 6): revisar en Vercel el Root Directory (tiene que ser la raíz) y qué versión de pnpm usa (puede requerir `ENABLE_EXPERIMENTAL_COREPACK=1`). No se verificó.
- Para la etapa 2: `contexto-portfolio-cli.md` y `perfil-y-contexto-personal-cli.md` no están en la carpeta del proyecto, y hacen falta para el contenido.
