(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var menu = document.getElementById('menu-principal');
  var menuToggle = document.getElementById('menu-toggle');
  var progress = document.getElementById('scroll-progress');
  var year = document.getElementById('year');

  function actualizarScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 40);

    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
    }
  }

  function cerrarMenu() {
    if (!menu || !menuToggle) return;
    menu.classList.remove('abierto');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      menuToggle.setAttribute('aria-expanded', String(abierto));
      menuToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    menu.querySelectorAll('a').forEach(function (enlace) {
      enlace.addEventListener('click', cerrarMenu);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) cerrarMenu();
    });
  }

  window.addEventListener('scroll', actualizarScroll, { passive: true });
  actualizarScroll();

  if (year) year.textContent = String(new Date().getFullYear());

  var enlaces = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  var secciones = enlaces
    .map(function (enlace) { return document.querySelector(enlace.getAttribute('href')); })
    .filter(Boolean);

  function marcarActivo(id) {
    enlaces.forEach(function (enlace) {
      if (enlace.getAttribute('href') === '#' + id) enlace.setAttribute('aria-current', 'true');
      else enlace.removeAttribute('aria-current');
    });
  }

  function mostrarRevelados() {
    document.querySelectorAll('.reveal').forEach(function (elemento) {
      elemento.classList.add('is-visible');
    });
  }

  if ('IntersectionObserver' in window) {
    var observadorNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) marcarActivo(entrada.target.id);
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    secciones.forEach(function (seccion) { observadorNav.observe(seccion); });

    var observadorReveal = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observadorReveal.unobserve(entrada.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (elemento) {
      observadorReveal.observe(elemento);
    });
  } else {
    mostrarRevelados();
  }

  var galeria = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var indice = 0;
  var anteriorFoco = null;

  function mostrarFoto() {
    if (!lightboxImg || galeria.length === 0) return;
    var boton = galeria[indice];
    var imagen = boton.querySelector('img');
    lightboxImg.src = boton.dataset.src || imagen.src;
    lightboxImg.alt = imagen.alt;
    if (lightboxCaption) lightboxCaption.textContent = imagen.alt;
  }

  function abrirLightbox(i) {
    if (!lightbox) return;
    indice = i;
    anteriorFoco = document.activeElement;
    mostrarFoto();
    lightbox.hidden = false;
    document.body.classList.add('lightbox-abierto');
    if (lightboxClose) lightboxClose.focus();
  }

  function cerrarLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-abierto');
    if (anteriorFoco && typeof anteriorFoco.focus === 'function') anteriorFoco.focus();
  }

  galeria.forEach(function (boton, i) {
    boton.addEventListener('click', function () { abrirLightbox(i); });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', cerrarLightbox);

  var prev = document.getElementById('lightbox-prev');
  var next = document.getElementById('lightbox-next');
  if (prev) {
    prev.addEventListener('click', function () {
      indice = (indice - 1 + galeria.length) % galeria.length;
      mostrarFoto();
    });
  }
  if (next) {
    next.addEventListener('click', function () {
      indice = (indice + 1) % galeria.length;
      mostrarFoto();
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (evento) {
      if (evento.target === lightbox) cerrarLightbox();
    });
  }

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      cerrarMenu();
      if (lightbox && !lightbox.hidden) cerrarLightbox();
    }
    if (lightbox && lightbox.hidden) return;
    if (evento.key === 'ArrowRight' && next) next.click();
    if (evento.key === 'ArrowLeft' && prev) prev.click();
  });
})();
