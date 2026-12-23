# 03 · Hero y demo del mapa de sala (23/12/2026)

## Qué se hizo

- Correcciones de contenido aprobadas en el caso del teatro (estado, problema, resultado y `resultLabel`): el sitio no sugiere que el sistema esté en uso.
- Hero con header, mensaje, WhatsApp, disponibilidad y mapa; footer chico con email, LinkedIn y GitHub.
- Demo del mapa: geometría en `seatGeometry.ts` (174 lugares), lógica en `seatLogic.ts`, isla `SeatMap.tsx` con `client:visible`.
- `docs/references/` agregado a `.gitignore`.

## Decisiones

- **Flechas según los arcos:** izquierda y derecha recorren la fila; arriba y abajo pasan al arco siguiente por el ángulo más cercano. La búsqueda por distancia en x/y se salía de la fila y, con algunas variantes, dejaba lugares inalcanzables.
- **`builtSections` en `portfolio.ts`:** el nav y "Ver casos de estudio" aparecen cuando la sección se agrega ahí. Hoy no se muestra ninguno.
- **El `h1` escala con su columna** (`min(token, 10.4cqi)`): "automatizaciones" entra entera desde 320 px. A 360 px queda en 33,7 px, apenas bajo el mínimo de 34.
- **Textos agregados:** `seatMap.focusStates` (estado del lugar enfocado, para lectores de pantalla) y `seatMap.stage`.
- **El mapa usa `role="application"`** con una sola parada de Tab y una región viva para el foco.
- **Ocupación:** hash del id de cada lugar, así es igual en cada build.
- **Selección expuesta** como evento `seatmap:select` y atributo `data-selected-name`, para la etapa 4.

## Verificación

- `pnpm install --frozen-lockfile`, `format:check`, `check` (0 errores) y `build`: OK. `pnpm test`: 14 de 14.
- Capturas en Edge headless a 320, 360×640, 768, 1024, 1280×720 y 1920 px, sin scroll horizontal. A 1280×720 entra todo, incluida la leyenda. A 360×640 se ven el `h1` y el botón.
- Clic, toque simulado a 360 px y recorrido completo con teclado: OK, sin errores de consola. En `dev`, sin avisos de hidratación.
- JavaScript (gzip): 69,4 KB externos (React 66,8; mapa 2,6) y 2,0 KB inline.
- Lighthouse 13.9.1, mobile y desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 63 (solo `is-crawlable`, por `noindex`). CLS 0.
- No se probó en un teléfono real, con un lector de pantalla, ni en Safari o Firefox.

## Problemas

- Dos palcos no se alcanzaban con las flechas. Lo detectó un test; resuelto con la navegación por arcos.
- En las capturas: línea vacía entre mensaje y leyenda, escenario muy abultado y corte feo de la línea de disponibilidad. Resueltos.

## Pendiente

- Lautaro: probar el mapa en un teléfono y, si puede, con un lector de pantalla.
- Etapa 4: sumar `casos` a `builtSections` y usar `resultLabel ?? caseLabels.result`.
