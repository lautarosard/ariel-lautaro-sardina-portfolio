# Etapa 6: tema oscuro, versión en inglés y selectores

Fecha: 2026-12-23. Rama: `stage-6-themes-i18n`.

## Qué se hizo

- CV renombrado a `CV_Lautaro_Sardina.pdf` y publicado.
- Textos en `es.ts` y `en.ts` con un tipo único; valores comunes en `portfolio.ts`.
- `/` y `/en/` salen de una sola ruta, con `lang`, título, descripción, canonical, `hreflang`, Open Graph, JSON-LD y mensaje de WhatsApp por idioma.
- Tema oscuro y los dos selectores en el header.

## Decisiones

- Cada token define claro y oscuro con `light-dark()`. Se agregó `cssTarget` para que el build genere el fallback: sin eso, Safari anterior a 17.5 perdía todos los colores.
- Token nuevo `rule` para las reglas gruesas: en oscuro `ink` es casi blanco y parecía invertido (`#5b6273`, 3,09:1 sobre el fondo).
- Fila resaltada del detector: el acento al 14% en oscuro (35% en claro).
- Los valores oscuros de `CLAUDE.md` se usaron sin cambios.
- Ningún componente tiene reglas propias de oscuro, salvo el botón de tema, que cambia de ícono (sol o luna).
- El script del `<head>` inserta el código de `resolveTheme`, el mismo que prueban los tests.
- El selector de idioma conserva la sección visible o, si se está arriba de todo, la del `#` de la URL.
- En móvil los selectores van en la fila del nombre; a menos de 360 px el nombre ocupa dos líneas.
- En el inglés aprobado solo se cambiaron los placeholders `{seat}` y `{box}` por `{number}`.

## Textos agregados, para revisar

- No faltaba ningún texto en inglés.
- En español, nuevos: "Principal" (nombre de la navegación), "Modo oscuro" (del pedido) e "Idioma".

## Verificación

- `pnpm format:check`, `check` (0 errores), `test` (43/43) y `build`: OK.
- Español claro contra la versión anterior, fuera del header: 11 píxeles a 360 y 2 a 1280, con diferencia de 1 nivel de color.
- Edge headless, sin errores ni advertencias de hidratación: seguir el sistema en vivo, elección guardada, recarga y cambio de idioma sin destello, valor guardado inválido, storage bloqueado, sin JavaScript, cambio de idioma desde distintas secciones, demos en inglés, teclado (26 paradas por idioma) y QR decodificado en oscuro.
- Contraste: todo el texto supera 4,5:1 en ambos temas; controles y foco superan 3:1.
- `dist/en/index.html`: sin textos en español; quedan nombres propios y "Español" en el selector. El JavaScript no incluye textos de ningún idioma.
- JavaScript (gzip): 71,1 KB externos y 2,3 KB inline. HTML: 14,1 KB.
- Lighthouse local, `/` y `/en/`, móvil y escritorio: Performance, Accessibility y Best Practices 100; SEO 63 por el `noindex`; CLS 0.
- No probado: teléfono real, lector de pantalla, Safari (incluido el fallback de color en una versión vieja) y Firefox.

## Problemas

- Las primeras pruebas de tema y de contraste daban resultados vacíos o falsos por errores de los scripts de prueba; se corrigieron y se repitieron.

## Pendiente

- El header no queda fijo, así que con mouse o táctil el selector de idioma solo está a la vista arriba de todo. Decidir si conviene un header fijo.
- Butaca elegida contra butaca libre: 1,58:1 en ambos temas, se distinguen sobre todo por el tono (el texto de estado la nombra). Se puede sumar un contorno.
- CV en inglés: si se agrega `CV_Lautaro_Sardina_EN.pdf`, `/en/` lo usa solo.
- El CV dice "Curso Back-End" y el sitio "Especialización".
- Etapa 7: QA final, imagen de Open Graph, quitar `noindex` y lanzamiento.
