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
assets/perfil.jpg           # Fotografía personal (01 Quien soy)
assets/viaje.jpg            # Viajes en familia (galería)
assets/camino-santiago.jpg  # Camino de Santiago, 300 km (segunda foto de la historia de viajes)
assets/ajedrez-pequeno-1.jpg # Torneo de ajedrez de pequeño (tarjeta de ajedrez)
assets/ajedrez-pequeno-2.jpg # Otro torneo de ajedrez de pequeño
assets/ajedrez-instituto.jpg # Ajedrez en el instituto
assets/185701950.jpg        # Imagen usada en dos fotos de galería todavía sin foto propia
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
- Galería con lightbox y fundido; las historias (viajes en familia, media maratón, lectura y música) aparecen al pinchar, en el pie de la foto; la historia de viajes incluye una segunda foto del Camino de Santiago (300 km) que se recorre con las flechas del lightbox sin mostrarse como casilla separada; la de lectura incluye el enlace de invitación a Goodreads; navegación con teclado (`Esc`, `Tab` con trampa de foco y flechas).
- Las pastillas de la banda son focables, muestran el aviso «Coloque el cursor sobre una habilidad para ampliarla» y su explicación se asocia al elemento con `aria-describedby`; `aria-label` de navegación y pie también cambia con el idioma.
- Si GSAP no carga, se mantiene una versión funcional con `IntersectionObserver`.

## Secciones

- Inicio: portada ligera con imagen de fondo, degradado y dos acciones.
- 01 Quien soy: dos párrafos concretos y datos destacados.
- Pasarela de habilidades: banda animada entre Quien soy y Mi formación, con pastillas grandes y ventanita explicativa al pasar el cursor.
- 02 Mi formación: grado en curso e inglés C1 de Cambridge con fondo de bandera del Reino Unido.
- 03 Mi trayectoria: experiencia de verano de 2025.
- 04 Lo que sé hacer: conocimientos técnicos, herramientas y práctica de la carrera.
- 05 Portfolio: UniCalendar (primer proyecto, open source) y la tarjeta del canal «Podcast Informática» con portada 16:9, fondo rojo y logo de YouTube.
- 06 Reconocimientos: club de ajedrez y UniCalendar; hueco reservado para futuras distinciones (matrículas de honor, premio de TFG, noticias).
- 07 Experiencias y aficiones: galería con lightbox (viajes en familia con subfoto del Camino de Santiago, media maratón, lectura y música) y tarjeta de ajedrez con fotos de torneos de pequeño y del instituto, afición desde la infancia y club fundado en la universidad.
- 08 Contacto: correo, LinkedIn, GitHub, Instagram y YouTube, cada uno con su logo de color y fondo de marca.

## Notas

- Las secciones sin contenido real (publicaciones y testimonios) no se muestran.
- El formulario de contacto no se ha añadido: no hay un servicio de envío configurado. El enlace de email funciona con `mailto:`.
- `assets/sergioweb.jpeg` (1440×1920, 203 KB) es la versión ligera de la foto inicial de portada, con el sujeto aclarado y el fondo oscurecido mediante máscara suave, más brillo en CSS y un velo radial que protege el centro.
- Las imágenes de prueba `assets/185701950.jpg` (200×200 px, en dos fotos de galería) y `assets/prueba-musica.svg` están pendientes de sustituir por fotos reales.
- Se respeta `prefers-reduced-motion`: las animaciones y el cursor decorativo se desactivan si el sistema lo pide.
