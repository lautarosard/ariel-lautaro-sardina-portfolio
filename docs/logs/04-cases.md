# 04 · Casos, entrada y detector de duplicados (23/12/2026)

## Qué se hizo

- Sección `casos`: dos casos con problema, solución y resultado junto a su demo, panel "Cómo está hecho" y "Otros proyectos" al final.
- Entrada ilustrativa en `Ticket.astro`, con QR generado en el build; sigue al mapa mediante `seatmap:select`.
- Detector de duplicados (`DuplicateDetector.tsx`, lógica en `duplicates.ts`).
- `casos` sumado a `builtSections`: aparecen el link del nav y "Ver casos de estudio".
- `qrcode` 1.5.4 y `@types/qrcode` 1.5.6 como devDependencies (aprobadas).

## Decisiones

- **Una sola grilla por caso:** título, cliente y estado, texto y demo comparten columnas.
- **Jerarquía:** el `h3` de cada caso llega a 32 px contra 52 px del `h2`, dentro de la sección y separados por una línea gruesa.
- **Entrada:** ocupa todo el ancho de su columna, con las muescas centradas sobre la línea punteada.
- **Highlights:** una columna en mobile, dos desde 768 px y cuatro desde 1280 px. A 1024 px cuatro quedaban angostas.
- **QR decorativo para lectores de pantalla** (`aria-hidden`): no había texto aprobado para describirlo.
- **`SELECT_EVENT` pasó a `seatEvents.ts`**, para que la entrada no importe código de React.
- **Anuncio del detector:** 800 ms después de dejar de escribir, o al instante con Enter y con los ejemplos.
- **Texto agregado:** `duplicateDetector.initialValue` (el valor inicial pedido) en `portfolio.ts`.

## Verificación

- `git check-ignore`: `docs/references/` ignorado.
- `pnpm install --frozen-lockfile`, `format:check`, `check` (0 errores) y `build`: OK. `pnpm test`: 29 de 29.
- Capturas de página completa a 320, 360, 768, 1024, 1280 y 1920 px, sin scroll horizontal.
- Edge headless: elegir en el mapa cambia la entrada; un lugar vendido no la cambia; los links a `#casos` y `#mapa` llegan.
- QR decodificado (jsQR) a 80 y 145 px: URL de producción.
- Detector: escritura, Enter, botones y solo teclado OK; el estado mantiene su altura; límite de 32 caracteres.
- "Tertulia, fila 3, butaca 27" entra a 320 px.
- Sin JavaScript, todo el contenido de los casos está en el HTML.
- En `dev`, las dos islas hidratan sin avisos.
- JavaScript (gzip): 71,7 KB externos y 2,0 KB inline.
- Lighthouse 13.9.1, mobile y desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 63 (solo `is-crawlable`). CLS 0.
- No se probó en un teléfono real, con lector de pantalla, ni en Safari o Firefox.

## Problemas

- El número de expediente se partía en un guion: ahora las palabras no se cortan.
- Separadores del stack desparejos: corregidos.
- Un error al editar el detector rompió el build; se completó la edición.
- Falsos fallos del entorno de prueba: la captura de página completa achicaba la letra de la entrada, y la pestaña headless quedaba oculta y no hidrataba las islas. En el viewport real y con la pestaña visible funciona.

## Pendiente

- Lautaro: revisar el preview.
- Con JavaScript desactivado, Enter en el campo recarga la página (no envía datos).
- Siguen abiertos de la etapa 2: confirmar el cliente de EventQueue y el permiso para nombrar a Juventus Lyrica.
