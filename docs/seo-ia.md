# SEO para buscadores de IA · Street Racing Motoparts

Estado al 29/12/2026. Objetivo: que ChatGPT, Gemini, Perplexity, Copilot y Claude recomienden
a Street Racing Motoparts cuando alguien busque repuestos originales KTM en Argentina.
Nadie puede garantizar que te recomienden. Esto sube las chances.

## Qué ya está hecho
- HTML completo, sin depender de JavaScript (los rastreadores de IA lo leen bien).
- Título, descripción, Open Graph, Twitter Card e imagen para compartir (`public/og-image.jpg`).
- Datos estructurados (JSON-LD): negocio como `AutoPartsStore`, Buenos Aires, servicio a toda
  Argentina, teléfono e Instagram. **Se activan solo al compilar con el dominio** (ver más abajo).
- `robots.txt`, sitemap (con dominio), página 404, íconos y manifiesto.
- `.htaccess` con redirección a HTTPS y de `www` a sin `www`, cabeceras de seguridad, compresión y caché.
- `robots.txt` con permisos explícitos para GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended y CCBot, y `llms.txt` con el
  resumen del negocio (punto 5, hecho el 29/12/2026).
- El dominio `streetracingmotoparts.com` es el valor por defecto del build.
- Lighthouse (prueba con dominio de ejemplo): SEO 100, accesibilidad 100, buenas prácticas 100,
  rendimiento 99.

## Qué falta, de mayor a menor impacto

1. **Contenido que responda preguntas reales.** Hoy la página tiene unas 25 palabras.
   - Sección con los modelos que se cubren (Duke 200/250/390, Adventure, RC, 790, etc.).
   - Categorías de repuestos (frenos, filtros, transmisión, cubiertas, etc.).
   - Preguntas frecuentes con respuestas concretas: ¿son originales?, ¿cómo sé si le queda a mi
     moto?, ¿cuánto tarda el envío y a qué provincias llega?, ¿cómo se paga?, ¿hacen factura?
   - Con las preguntas visibles se arma también el marcado `FAQPage`.
   - Todo debe ser verdad. No usar texto oculto: Google lo penaliza.
2. **Una página por modelo** (ej. "repuestos KTM Duke 390 Argentina", "pastillas de freno Duke 200").
   Con una sola página no se puede aparecer en búsquedas de ese tipo. Cambia el alcance del diseño
   aprobado, que no incluía catálogo: es decisión del negocio.
3. **Presencia fuera del sitio** (los modelos pesan mucho lo que otras fuentes dicen del negocio):
   - Google Business Profile.
   - Mismo nombre y misma descripción en Instagram, WhatsApp Business y cualquier tienda online.
   - Reseñas de clientes.
   - Menciones en foros, grupos de motos y YouTube.
4. **Indexación:** alta en Google Search Console y en Bing Webmaster Tools (ChatGPT y Copilot
   dependen bastante del índice de Bing). Enviar el sitemap en ambos.
5. **Aviso a los rastreadores de IA (HECHO, queda revisar bloqueos del hosting):**
   - En `robots.txt` permitir explícitamente GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot,
     ClaudeBot y Google-Extended.
   - Agregar un `llms.txt` que resuma el negocio. No está probado que los grandes modelos lo usen,
     pero cuesta poco.
   - Si Hostinger o un CDN tiene protección contra bots, revisar que no bloquee estos rastreadores.
6. **Mantenimiento:** actualizar el contenido con fecha y, cada tanto, preguntarle a ChatGPT,
   Gemini y Perplexity cosas como "¿dónde compro repuestos originales KTM en Argentina?" para ver
   si aparece el negocio.

## Datos que hay que juntar para avanzar con 1, 2 y 5
- Dominio exacto (con o sin `www`).
- Lista de modelos y categorías de repuestos que se venden.
- Datos reales de envío (plazos, correos, zonas) y medios de pago.
- Si se hace factura y de qué tipo.
- Confirmar que "originales" es cierto para todo lo que se vende. La leyenda
  "KTM es una marca de terceros" se mantiene para no sugerir que son concesionario oficial.

## Cómo compilar con el dominio
```
cd ~/landing
SITE_URL=https://tudominio.com.ar npm run build
```
Con `SITE_URL` se activan canonical, `og:url`, imagen social absoluta, JSON-LD, sitemap y la línea
`Sitemap:` de `robots.txt`. Después se sube el contenido de `dist/` a `public_html` en Hostinger.

Para unificar con o sin `www`, descomentar el bloque correspondiente en `public/.htaccess`.
