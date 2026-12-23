# 02 · Cimientos (23/12/2026)

## Qué se hizo

- Contenido tipado en `src/data/portfolio.ts` (ya aprobado) como única fuente de texto visible.
- Tokens en `@theme`: colores, tipografía fluida, márgenes y ancho de 1240 px. Sin modo oscuro.
- Archivo (eje de ancho) e Instrument Sans (`@fontsource-variable/*` 5.3.1), con preload de los dos archivos latin y fuentes de respaldo ajustadas por métricas.
- `Base.astro` con SEO, OpenGraph, Twitter, JSON-LD y skip link; `Band`, `Button`, favicon SVG propio.
- Página temporal en `index.astro`. `site` apunta a la URL de producción.

## Decisiones

- **Se agregó `a11y.skipLink` a `portfolio.ts`:** no había texto para el skip link y no va hardcodeado. No se cambió ningún texto existente.
- **LinkedIn y GitHub se muestran como URL sin `https://`:** sale de los datos, sin texto nuevo.
- **El color de `theme-color` se repite en `Base.astro`:** un meta tag no puede leer variables CSS.
- **`@theme static`:** emite todos los tokens aunque todavía no se usen.
- **pnpm global actualizado a 12.30.1** con `pnpm setup`, que agregó su carpeta al PATH de usuario. Reemplaza la variable de entorno usada en la etapa 1.

## Verificación

- `git check-ignore`: los tres archivos privados están ignorados.
- `pnpm install --frozen-lockfile`, `format:check`, `check` (0 errores) y `build`: OK. `pnpm test`: sin archivos de test, código 0.
- `dist/index.html`: textos presentes, `noindex`, canonical correcto, JSON-LD parsea, un `h1`, sin `og:image` ni scripts externos.
- Edge headless: capturas a 320, 360, 768, 1024, 1280 y 1920 px. A 360×640 el botón de WhatsApp se ve sin scroll. Orden de Tab correcto y foco visible. Hover, active y reduced motion comprobados (botón secundario y bandas claras, en una página temporal ya borrada).
- Contraste: todos los pares de texto en uso dan 4,72:1 o más.
- Lighthouse 13.9.1, mobile y desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 63 (solo falla `is-crawlable`, por `noindex`). CLS 0.
- No se probó en un teléfono real, ni en Safari o Firefox.

## Problemas

Encontrados en las capturas y corregidos: anillo de foco del skip link invisible sobre azul; bajada de más de 70 caracteres por línea a 768 px; scroll horizontal a 320 px; estado `active` de los links con contraste insuficiente.

Sin resolver: a 320 px (menos que el rango pedido) "automatizaciones" se parte sin guion en Edge headless.

## Para revisar en el contenido (no se cambió)

- El resultado del caso del teatro está en presente ("quedan en un solo sistema") y puede leerse como que ya está en uso, mientras el estado dice "finalizada y entregada".
- Confirmar que EventQueue corresponde a Fundación Puerta 18.

## Pendiente

- Lautaro: revisar el preview y los dos puntos de contenido.
- Confirmar el permiso para nombrar a Juventus Lyrica antes del lanzamiento.
- Etapa 6: imagen OpenGraph, `seo.indexable` y CV en `public/cv/`.
