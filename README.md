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
assets/185701950.jpg        # Imagen usada en portada, perfil y galería
assets/portada3.jpeg        # Portada del canal de YouTube (Portfolio y aficiones)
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
- Galería con lightbox y fundido; las historias (viajes en familia, media maratón y lectura) aparecen al pinchar, en el pie de la foto; navegación con teclado (`Esc` y flechas).
- Si GSAP no carga, se mantiene una versión funcional con `IntersectionObserver`.

## Secciones

- Inicio: portada con imagen de fondo, degradado y acciones.
- Sobre mí: biografía y datos destacados.
- Trayectoria: experiencia de verano de 2025.
- Habilidades: banda animada con ventanita explicativa al pasar el cursor y competencias por categorías.
- Proyectos: UniCalendar (primer proyecto, open source) y el canal «Podcast Informática».
- Formación: grado e inglés C1 de Cambridge.
- Logros: certificación, club de ajedrez y UniCalendar.
- Experiencias y aficiones: galería con lightbox, club de ajedrez y canal de YouTube «Podcast Informática» con amigos en una sola sección.
- Contacto: correo, LinkedIn, GitHub e Instagram.

## Notas

- Las secciones sin contenido real (publicaciones y testimonios) no se muestran.
- El formulario de contacto no se ha añadido: no hay un servicio de envío configurado. El enlace de email funciona con `mailto:`.
- La imagen `assets/185701950.jpg` es la facilitada para todas las imágenes. Su resolución es 200×200 px; conviene sustituirla por una versión de alta resolución para la portada y la galería.
- Se respeta `prefers-reduced-motion`: las animaciones y el cursor decorativo se desactivan si el sistema lo pide.
