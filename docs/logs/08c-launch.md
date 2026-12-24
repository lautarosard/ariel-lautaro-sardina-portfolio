# Lanzamiento

Fecha: 2026-12-23. Rama: `stage-8c-launch`, desde `main` con la etapa 8 integrada.

## Qué se hizo

- `indexable` en `true`. Es el único cambio de código.

## Verificación

- `format:check`, `check` (0 errores), `test` (47/47) y `build`: OK.
- Build: `/` y `/en/` sin `noindex`; `robots.txt`, sitemap, canonical y `hreflang` usan `https://ariel-lautaro-sardina-portfolio.vercel.app`. La 404 conserva su `noindex`.
- Producción con `main`, antes de este cambio: headers de `vercel.json` presentes, caché `immutable` en los assets, imágenes para compartir, CV y 404 responden bien.

## Pendiente

- Mergear esta rama para que el sitio se pueda indexar.
- Después del merge: comprobar `robots.txt`, `sitemap.xml` y la falta de `noindex` en producción.
- Las pruebas en teléfono real listadas en `08-launch.md`.

## Google Search Console

- Rama `stage-8d-search-console`. Meta `google-site-verification` en el `<head>` de `/` y `/en/` (no en la 404), con el valor junto a `indexable`. Es público.
- `check` (0 errores) y `build`: OK; la etiqueta está en el HTML generado de las dos páginas.
- **Pendiente:** mergear, verificar la propiedad en Search Console y enviar `sitemap.xml`.
