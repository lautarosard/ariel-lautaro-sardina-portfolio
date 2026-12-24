# Etapa 8b: galería de capturas, visor y copy aprobado

Fecha: 2026-12-23. Rama: `stage-8-launch`. La indexación sigue apagada.

## Qué se hizo

- Una galería compartida para los dos casos, sobre fondo de marca, en lugar de la composición anterior.
- Visor: abre con la imagen entera y un botón pasa a "Ver en detalle" y vuelve.
- Copy aprobado: lugar vendido, cobro de abonos, experiencia freelance, duplicados de expedientes y álbum.
- Las listas de tecnologías se separan con espacio, sin puntos.

## Decisiones

- Cada figura crece según la proporción de su imagen, así las alturas coinciden sin medidas fijas.
- Recorte nuevo, `records-history-dialog.png` (802, 236, 1276x1328), para la miniatura del historial. Sale de una captura aprobada; el visor abre la original completa.
- El punto separador se conserva en la frase de disponibilidad y en el footer, que no son listas de tecnologías.
- "Ver en detalle": un píxel de imagen por píxel de pantalla y al menos 1,5 veces la vista ajustada. Arranca centrada en horizontal.
- La imagen abre el visor con el mouse o el dedo, pero la única parada de teclado es "Ampliar imagen".

## Verificación

- `format:check`, `check` (0 errores), `test` (47/47) y `build`: OK.
- es y en, claro y oscuro, a 360, 390, 768, 1024, 1280 y 1920 px: sin scroll horizontal ni imágenes superpuestas o deformadas; desde 768 px, mismo borde superior y altura en cada galería (diferencia máxima 0,02 px).
- Visor con mouse, teclado y toque simulado: ajuste, detalle, reinicio al reabrir, Escape, botón, clic afuera, foco de vuelta, scroll de fondo bloqueado y "Cerrar" visible. Sin JavaScript, los links abren la imagen.
- Firefox 162 y WebKit 27.2: visor, detalle centrado y foco, OK.
- Lighthouse local, `/` y `/en/`: Performance 99 a 100, Accessibility y Best Practices 100, CLS 0; SEO 69 por el `noindex`.

## Problemas

- La vista en detalle tomaba el ancho dibujado en lugar del real y, con movimiento reducido, no quedaba centrada. Corregido.

## No verificado

- Teléfono real: zoom con dos dedos y desplazamiento. Safari real. Lector de pantalla.

## Pendiente

- Revisión y merge de la rama.
- Lanzamiento, solo cuando Lautaro lo pida: rama nueva desde `main`, `indexable` en `true` y comprobar el build.
