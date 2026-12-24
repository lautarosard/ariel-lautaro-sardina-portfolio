# Etapa 8: QA final y preparación del lanzamiento

Fecha: 2026-12-23. Rama: `stage-8-launch`. La indexación queda apagada.

## Qué se hizo

- Imagen para compartir en los dos idiomas (`public/social/`), generada con `pnpm social`, y apple-touch-icon.
- Interruptor `indexable` para `noindex`, `robots.txt` y sitemap con `hreflang`.
- Página 404 en dos idiomas, `vercel.json` y README nuevo.
- Limpieza: restos del armado inicial (`builtSections`, `passWithNoTests`, `.gitkeep`, token sin uso).

## Decisiones

- El sitemap y `robots.txt` son rutas propias, sin dependencias. Apagado, no se genera sitemap y el rastreo sigue permitido para que se vea el `noindex`.
- La imagen se genera con el modo headless de Chrome o Edge y toma título, colores y mapa del propio código.
- Se conserva el respaldo "CV en español" si falta el PDF en inglés: hoy no se usa, pero evita un link roto.

## Verificación

- `pnpm install --frozen-lockfile`, `format:check`, `check` (0 errores), `test` (47/47) y `build`: OK.
- `indexable` en los dos estados: etiquetas, `robots.txt` y sitemap correctos.
- `hreflang` es-AR, en y x-default, recíprocos, en el build y en producción.
- JSON-LD comparado con el vocabulario de schema.org: sin problemas.
- Links externos: responden 200. WhatsApp lleva el mensaje correcto en cada idioma.
- CV: enlazan este sitio y no mencionan Bricks, C#, .NET, SQL Server ni MongoDB.
- Capturas es y en, claro y oscuro, a 360, 768, 1280 y 1920 px: sin scroll horizontal ni imágenes rotas.
- Firefox 162 y WebKit 27.2 (Playwright temporal, fuera del proyecto): diseño, selectores, las dos demos y ampliar imágenes, OK.
- Teclado: foco visible en todas las paradas. 200% y 320 px sin cortes. Movimiento reducido respetado.
- Lighthouse local con indexación prendida, `/` y `/en/`, móvil y escritorio: 100 en las cuatro categorías.
- Producción: los assets con hash ya salen con caché de un año e `immutable`.

## Historial del repositorio

- 51 commits revisados antes de esta etapa terminada: sin secretos, IPs, rutas locales ni datos del organismo (búsqueda por términos genéricos). No hay archivos privados en ninguna versión.
- Los commits llevan el email personal del autor.
- Versiones anteriores del CV, con datos ya corregidos, siguen en el historial. No se reescribió nada.

## Problemas

- WebKit (port de Windows) descarga dos veces las fuentes precargadas y lo avisa en consola. No se pudo comprobar en Safari real.

## Ajustes de una revisión del sitio

- Botones del inicio a todo el ancho debajo de 480 px.
- `DotList` reemplaza a `TagList`: ningún renglón empieza ni termina con "·", en stacks, disponibilidad y footer.
- Inicio en escritorio: 32 px arriba y 28 px abajo del texto; a 1280x720 la banda termina en 699 px.
- Entrada: el texto va agrupado y el tamaño del lugar depende del ancho disponible y de su parte más larga. Los nombres largos entran de 320 a 1920 px; con ellos la entrada puede crecer un poco en pantallas intermedias.

## Probar en un teléfono real

- Elegir lugares en el mapa con el dedo.
- Ampliar cada captura, desplazarla, hacer zoom con dos dedos y cerrarla (iPhone y Android).
- Escribir en el detector con el teclado abierto.
- Cambiar tema e idioma, y revisar que no parpadee al recargar.
- Descargar los dos CV.
- Botón de WhatsApp: que abra la app con el mensaje.
- "Copiar email".
- Mandarse el link por WhatsApp y ver la vista previa.

## Pendiente

- Aprobar o descartar los cambios de texto propuestos.
- Confirmar los headers de `vercel.json` en un deploy.
- Aprobar el lanzamiento: poner `indexable` en `true`.
