# Street Racing Motoparts · Web

Landing de Street Racing Motoparts (repuestos originales KTM en Argentina, envíos a todo el país).
Hecha con [Astro](https://astro.build): sitio estático, una sola página responsive para escritorio y móvil.

## Requisitos
- Node.js 20 o superior y npm

## Comandos
| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor local en http://localhost:4321 con recarga automática |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm run preview` | Sirve `dist/` para probar el resultado final |

## Estructura
```
src/
├── config.ts               Links de WhatsApp e Instagram, nombre y teléfono
├── layouts/Layout.astro    Meta tags, Open Graph, JSON-LD, fuentes
├── pages/                  index (página principal), 404 y robots.txt
├── components/             Header, Hero (carrusel) y Footer
├── assets/carousel/        Fotos del carrusel en webp
└── styles/global.css       Colores, fuentes y variables
public/                     Logos, íconos, imagen para redes, .htaccess y manifiesto
docs/seo-ia.md              Plan de SEO para buscadores de IA (pendientes)
```

## Publicar en Hostinger
1. **Compilar con el dominio** (activa canonical, datos estructurados, sitemap y `robots.txt` con sitemap):
   ```
   SITE_URL=https://tudominio.com.ar npm run build
   ```
   Sin `SITE_URL` el sitio funciona igual, pero esas partes quedan desactivadas.
2. **Comprimir el contenido de `dist/`** (no la carpeta, sino lo que tiene adentro, incluido `.htaccess`):
   ```
   cd dist && zip -r ../street-racing-hostinger.zip . -x '.DS_Store'
   ```
3. En **hPanel → Administrador de archivos**, abrí `public_html`. Borrá los archivos de ejemplo que traiga Hostinger (por ejemplo `default.php`).
4. Subí el zip a `public_html` y **extraelo ahí**.
5. Verificá que `index.html` y `.htaccess` queden **directamente en `public_html`**, sin subcarpeta. Si no ves `.htaccess`, activá "mostrar archivos ocultos".
6. Comprobá que el **SSL esté activo** para el dominio. El `.htaccess` redirige todo a HTTPS y, sin SSL, la página no abre.
7. Abrí el sitio y probá: los botones de WhatsApp, el link de Instagram y una URL inexistente (debe mostrar la página 404).

### Unificar con o sin `www`
Editá `public/.htaccess`, descomentá el bloque de redirección que corresponda, poné el dominio y volvé a compilar.

### Después de publicar
- Dar de alta el sitio en **Google Search Console** y **Bing Webmaster Tools** y enviar `https://tudominio.com.ar/sitemap-index.xml`.
- Revisar `docs/seo-ia.md` para los próximos pasos de SEO.

## Cómo se actualiza
1. Textos de contacto: `src/config.ts`. Textos de la portada: `src/components/Hero.astro`.
2. Fotos del carrusel: agregá el `.webp` en `src/assets/carousel/` y sumalo a la lista `slides` de `Hero.astro` (con su descripción `alt` y su punto de enfoque).
3. Compilar de nuevo y volver a subir `dist/` a Hostinger.

## Notas
- Marcas: KTM es una marca de terceros. La web no se presenta como concesionario oficial.
- Se verificó con Lighthouse: SEO 100, accesibilidad 100, buenas prácticas 100, rendimiento 99.
