# Etapa 5: servicios, experiencia y contacto

Fecha: 2026-12-23. Rama: `stage-5-sections`.

## Qué se hizo

- Preparación para la etapa 6: colores a tokens semánticos (`background`, `link`, `on-brand`, `on-accent`, `accent-soft`), idioma a `portfolio.ts`, y el detector ya no usa `<form>`, así Enter no recarga sin JavaScript.
- Secciones `servicios`, `experiencia` y `contacto`, footer dentro del bloque de contacto y baja del footer temporal. La navegación muestra los cuatro links.

## Decisiones

- Servicios en subgrilla para alinear títulos, textos y links; en tablet cada servicio usa dos columnas.
- El link del CV depende de que exista `public/cv/CV_Lautaro_Sardina.pdf` al compilar.
- "Copiar email" es un script chico. Sin JavaScript el botón no se muestra. Si falla, selecciona el email y lo dice en pantalla.
- En menos de 768 px la navegación ocupa su propia fila, y la primera queda libre para los dos selectores de la etapa 6.
- La lista de stack de los casos pasó a `TagList.astro` y se reutiliza en experiencia.
- Textos nuevos, a revisar: los dos links de servicios (del pedido) y el aviso "No se pudo copiar. El email quedó seleccionado."
- `theme-color` vive en `src/styles/theme.ts` porque una meta no puede leer variables CSS; repite el valor de `--color-brand`.

## Verificación

- `pnpm format:check`: OK. `pnpm check`: 0 errores, 0 warnings. `pnpm test`: 29/29. `pnpm build`: OK.
- Auditoría de tokens: capturas antes y después a 360, 1280, con foco en el mapa y con un resultado "nuevo", 0 píxeles de diferencia.
- Edge headless a 320, 360, 768, 1024, 1280 y 1920: sin scroll horizontal ni errores de consola. Anclas con título visible, sin anclas rotas ni ids repetidos. Un `h1`, landmarks `header`, `nav`, `main`, `footer`.
- Copiado: exitoso, sin API de portapapeles y con permiso rechazado.
- Teclado: 21 paradas, todas con foco visible.
- CV: con un archivo temporal aparecen 2 links; sin él, 0. El temporal se borró.
- JavaScript (gzip): 71,7 KB externos y 2,0 KB inline. HTML: 12,4 KB.
- Lighthouse local, móvil y escritorio: Performance, Accessibility y Best Practices 100; SEO 63 solo por el `noindex`; CLS 0.
- No probado: teléfono real, lector de pantalla, Safari, Firefox.

## Problemas

- Un comentario mal ubicado en `Header.astro` rompió el primer build; corregido.
- El título de contacto dejaba una línea corta a 1280 y el link al mapa tenía 18 px de alto; corregidos.

## Pendiente

- Resueltos: EventQueue se hizo para Fundación Puerta 18, y hay permiso para nombrar a Juventus Lyrica.
- CV: hay un PDF en `public/cv/` sin versionar y con otro nombre. Falta decidir si se renombra y se publica.
- Etapa 6: tema oscuro, versión en inglés y los dos selectores.
