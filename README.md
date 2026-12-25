# sergiolopezsoler.github.io

Portfolio personal de Sergio López Soler publicado con GitHub Pages.

Sitio estático con HTML semántico, CSS y JavaScript vanilla, animado con GSAP 3.15.1 y ScrollTrigger servidos localmente desde `vendor/`. Paleta oscura y lujosa en dorado, sin fondos blancos. Incluye portada cinematográfica, banda de habilidades, línea temporal, proyectos, galería con lightbox, traducción ES/EN, cursor decorativo y parallax inverso del puntero.

## Estructura

```text
index.html                  # Contenido, claves data-i18n y bandera de idioma
styles.css                  # Diseño, animaciones, cursor, parallax y responsive
script.js                   # Traducción, menú, scroll, GSAP, cursor, parallax y lightbox
vendor/gsap.min.js          # GSAP 3.15.1 (local)
vendor/ScrollTrigger.min.js # ScrollTrigger 3.15.1 (local)
favicon.svg
assets/sergioweb.jpeg       # Imagen inicial de portada y vista previa (og:image)
assets/185701950.jpg        # Imagen usada en perfil y galería
assets/portada3.jpeg        # Portada del canal de YouTube (Portfolio)
assets/prueba-musica.svg    # Imagen de prueba del apartado de música
assets/unicalendarfotoejemplo.jpeg # Fondo translúcido de UniCalendar
robots.txt
sitemap.xml
```

## Idiomas

- La web se abre en español de forma predeterminada.
- La bandera del Reino Unido del encabezado cambia el contenido a inglés; al estar en inglés se muestra la bandera de España (`ES`) para volver.
- Se intercambian textos, `aria-label`, `alt`, título, descripción y metadatos Open Graph. No se duplica contenido en el HTML.
- La preferencia se guarda en `localStorage` (`sls-idioma`).

## Interacciones

- Puntero nativo del sistema más un punto de color y un aro transparente decorativos que lo siguen con suavidad.
- Solo el fondo de la portada sigue al puntero (`data-parallax`); las fotos destacadas flotan con animación propia.
- Animaciones con GSAP/ScrollTrigger: portada, revelados al hacer scroll, tarjetas, líneas temporales, galería y clips de imagen, más movimiento ambiental continuo de fondos, orbes y distinción de la banda.
- Botones magnéticos y tarjetas con inclinación sutil al pasar el ratón.
- Galería con lightbox y fundido; las historias (viajes en familia, media maratón, lectura y música) aparecen al pinchar, en el pie de la foto; la de lectura incluye el enlace de invitación a Goodreads; navegación con teclado (`Esc`, `Tab` con trampa de foco y flechas).
- Las pastillas de la banda son focables y su explicación se asocia al elemento con `aria-describedby`; `aria-label` de navegación y pie también cambia con el idioma.
- Si GSAP no carga, se mantiene una versión funcional con `IntersectionObserver`.

## Secciones

- Inicio: portada ligera con imagen de fondo, degradado y dos acciones.
- 01 Quien soy: dos párrafos concretos y datos destacados.
- Pasarela de habilidades: banda animada entre Quien soy y Mi formación, con pastillas grandes y ventanita explicativa al pasar el cursor.
- 02 Mi formación: grado e inglés C1 de Cambridge.
- 03 Mi trayectoria: experiencia de verano de 2025.
- 04 Lo que sé hacer: competencias por categorías.
- 05 Portfolio: UniCalendar (primer proyecto, open source) y la tarjeta del canal «Podcast Informática» con fondo rojo y logo de YouTube.
- 06 Reconocimientos: certificación, club de ajedrez y UniCalendar.
- 07 Experiencias y aficiones: galería con lightbox (viajes en familia, media maratón, lectura y música) y club de ajedrez.
- 08 Contacto: correo, LinkedIn, GitHub, Instagram y YouTube.

## Notas

- Las secciones sin contenido real (publicaciones y testimonios) no se muestran.
- El formulario de contacto no se ha añadido: no hay un servicio de envío configurado. El enlace de email funciona con `mailto:`.
- `assets/sergioweb.jpeg` (1440×1920, 203 KB) es la versión ligera de la foto inicial de portada, con el sujeto aclarado y el fondo oscurecido mediante máscara suave, más brillo en CSS y un velo radial que protege el centro.
- Las imágenes de prueba `assets/185701950.jpg` (200×200 px, perfil y galería) y `assets/prueba-musica.svg` están pendientes de sustituir por fotos reales.
- Se respeta `prefers-reduced-motion`: las animaciones y el cursor decorativo se desactivan si el sistema lo pide.
