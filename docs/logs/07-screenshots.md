# Etapa 7: capturas, links a repositorios y header

Fecha: 2026-12-23. Rama: `stage-7-screenshots`.

## Qué se hizo

- Cuatro capturas aprobadas en los casos, entre el resultado y "Cómo está hecho", con vista ampliada en un `<dialog>`.
- Header fijo y contorno blanco en el lugar elegido del mapa.
- Soporte para "Ver código en GitHub" en los proyectos secundarios. No se publicó ningún link.

## Decisiones

- Abonos: panel a todo el ancho y el teléfono encima de la parte vacía de su menú. Expedientes: listado a todo el ancho y el historial abajo, con el texto a un costado.
- En pantallas chicas se muestra un recorte hecho con CSS; la vista ampliada muestra todo. A cambio, el navegador baja un archivo más grande que el recorte.
- En móvil queda fija solo la fila del nombre y los selectores. La navegación está dos veces en el HTML (una visible por tamaño), para no alterar el orden del teclado.
- La carpeta de capturas estaba como `Screenshots`; pasó a minúscula porque Vercel distingue mayúsculas.
- En oscuro las capturas no se atenúan, para no alterar sus colores; las separa un borde fino.
- Token nuevo `backdrop` para el fondo del diálogo.

## Repositorios

- Álbum digital: revisado (archivos actuales e historial). No se encontraron credenciales, pero quedó sin link a la espera de una confirmación que se pidió fuera de este repositorio.
- EventQueue: no pasó la revisión. Se lanza sin link, por decisión de Lautaro.

## Textos alternativos (aprobados en los dos idiomas)

- Panel: "Pantalla de administración con el plano de platea: butacas libres, ocupadas y reservadas en distintos colores, dos elegidas en la fila 7 y, al costado, el total, los datos del abonado y la opción de reservar por 72 horas."
  - "Admin screen with the stalls seating plan: free, sold and held seats in different colours, two seats picked in row 7 and, alongside, the total, the subscriber’s details and the option to reserve for 72 hours."
- Teléfono: "Vista de celular con las filas 3 a 9 de la platea, dos butacas marcadas en la fila 7, la referencia de estados y, abajo, el total y el botón Continuar."
  - "Phone screen showing rows 3 to 9 of the stalls, two seats marked in row 7, a key to the seat states and, at the bottom, the total and a continue button."
- Listado: "Tabla filtrada por la palabra «insumos», con ocho registros: fecha, números, motivo, área de destino, reingresos, quién lo cargó y botones para reingresar, editar, eliminar y ver el historial."
  - "Table filtered by the word “insumos” (supplies), with eight records: date, numbers, subject, destination area, re-entries, who entered each one, and buttons to re-enter, edit, delete and view the history."
- Historial: "Ventana de historial con cinco movimientos en orden: creación, modificaciones y reingresos, cada uno con fecha, hora, usuario y el valor anterior y el nuevo."
  - "History window with five events in order: creation, changes and re-entries, each with date, time, user and the old and new values."

## Verificación

- `pnpm format:check`, `check` (0 errores), `test` (43/43) y `build`: OK. `dist` no tiene ningún PNG.
- Los cuatro PNG no traen metadatos y sus datos son ficticios.
- Edge headless: ampliar y cerrar las cuatro con mouse, teclado y toque simulado, con foco de vuelta; anclas con título visible; 30 paradas con Tab y Shift+Tab sin foco tapado; CLS 0; sin JavaScript el link abre la imagen; sin errores ni advertencias de hidratación.
- Imágenes, recorriendo toda la página: 295 KB a 360 px y 305 KB a 1280 px (densidad 1); 757 KB y 601 KB en pantallas de alta densidad. Al cargar: 1 KB a 360 y 120 KB a 1280.
- JavaScript (gzip): 71,1 KB externos y 2,3 KB inline.
- Lighthouse local, `/` y `/en/`, móvil y escritorio: Performance, Accessibility y Best Practices 100; SEO 66 por el `noindex`; CLS 0.
- Búsqueda de datos del organismo en código, `dist`, nombres de archivo y commits: sin resultados, con términos genéricos.
- No probado: teléfono real (incluido el paneo y el zoom), lector de pantalla, Safari y Firefox.

## Problemas

- El teléfono tapaba el botón de ampliar del panel y la página se corría 27 px al abrir el diálogo; corregidos.
- Los toques simulados fallaron en una secuencia; probados por separado funcionan.

## Corrección de contenido posterior (aprobada)

- El sistema del teatro usa Mercado Pago Checkout Pro, no Checkout Bricks. Cambió el primer destacado técnico del caso de abonos, en los dos idiomas. Los archivos privados de contexto todavía dicen Bricks: vale la corrección.
- `format:check`, `check` (0 errores), `test` (43/43) y `build`: OK. En código y `dist` (HTML, JS y CSS) no quedan menciones a Bricks ni a pagos sin redirección. Texto revisado a 360, 768, 1280 y 1920 px, sin scroll horizontal.

## Cierre de la revisión

- CV nuevos en español e inglés: ninguno menciona Bricks. `/` enlaza el español y `/en/` el inglés con "Download CV (PDF)"; los PDF de `dist` son idénticos a los de `public/cv/`.
- "Principal" e "Idioma" aprobados.
- La sección "Structure" de `CLAUDE.md` (no versionado) refleja el proyecto real.
- `format:check`, `check` (0 errores), `test` (43/43) y `build`: OK.

## Pendiente

- La dirección del sitio impresa en los dos CV no es la de este proyecto; la versión `/en/` de esa dirección responde 404. Corregir antes del lanzamiento.
- Álbum: confirmar si se enlaza.
- El panel muestra precios y el plano de la sala: confirmar que el teatro está de acuerdo si todavía no son públicos.
- Etapa 8: QA final, imagen de Open Graph, quitar `noindex` y lanzamiento.
