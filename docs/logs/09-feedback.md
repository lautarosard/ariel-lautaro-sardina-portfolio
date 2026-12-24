# Etapa 9: menos texto visible y mejor orientación

Fecha: 2026-12-23. Rama: `stage-9-feedback`.

## Cambios

- "Cómo está hecho" es un `<details>` cerrado por defecto, sin JavaScript; las tecnologías quedan visibles. Adentro, dos columnas desde 768 px y texto de 16 px.
- Párrafos más cortos en es y en, con el texto aprobado.
- Barra de progreso lima de 3 px en el header y sección actual subrayada en el menú, con `aria-current="location"`.
- Fechas de experiencia y formación en peso normal, color secundario y `tabular-nums`.

## Decisiones

- El título (`h4`) queda fuera del `summary`, oculto a la vista: dentro, los lectores de pantalla pierden el encabezado.
- El menú es la fuente de las secciones: el script las toma de sus links.
- Una sección pasa a ser la actual al llegar al 40 % de la pantalla; la primera, recién cuando el hero salió. Al final de la página, la última.
- `CLAUDE.md` (local, no versionado) decía que las dos capas se veían sin clic; se actualizó.

## Verificación

- es y en, claro y oscuro, a 360, 390, 768, 1280 y 1920 px: sin scroll horizontal, 0 fallas.
- Progreso en 0 %, 50 % y 100 %, y sección actual, con los bloques cerrados y abiertos.
- Ningún párrafo supera 4 líneas a 360 px, en es ni en en.
- `<details>`: Enter, espacio y toque en ambos extremos de la fila. Alto: 56 px.
- Sin JavaScript: barra invisible, ninguna sección marcada, los bloques se pueden abrir.
- `format:check`, `check`, `test` y `build`: OK.

## Limitaciones

- **En el celular el subrayado casi no se ve:** el menú se va con el scroll. La barra de progreso sí queda fija.
- En pantallas muy altas, ir a "Experiencia" puede llegar al final de la página y marcar "Contacto".

## No verificado

- Teléfono real, Safari, Firefox y lector de pantalla. Lighthouse no se volvió a correr.
