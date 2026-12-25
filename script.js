(function () {
  "use strict";

  var textos = {
    es: {
      title: "Sergio López Soler | Ingeniería Informática",
      metaDesc: "Portfolio personal de Sergio López Soler: proyectos, formación, experiencias y aficiones de Ingeniería Informática en la Universidad de Almería.",
      ogTitle: "Sergio López Soler | Ingeniería Informática",
      ogDesc: "Proyectos, formación y experiencias de un estudiante de Ingeniería Informática en la UAL.",
      langLabel: "Switch to English",
      langCode: "EN",
      skip: "Saltar al contenido",
      navAria: "Navegación principal",
      brandAria: "Volver al inicio",
      footerNavAria: "Enlaces del pie de página",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      navInicio: "Inicio",
      navSobre: "Quien soy",
      navFormacion: "Mi formación",
      navTrayectoria: "Mi trayectoria",
      navHabilidades: "Lo que sé hacer",
      navProyectos: "Portfolio",
      navExperiencias: "Experiencias y aficiones",
      navContacto: "Contacto",
      heroSubtitle: "Estudiante de Grado en Ingeniería Informática · Universidad de Almería",
      heroBtn1: "Conóceme",
      heroBtn2: "Contactar",
      aboutEyebrow: "01 / Quien soy",
      aboutTitle: "Un poco sobre mí",
      aboutP1: "Soy Sergio, estudiante de Grado en Ingeniería Informática en la Universidad de Almería, actualmente en segundo curso. Me interesa la ingeniería del software y los sistemas informáticos; en la carrera he trabajado con Java, C, SQL, UML y Git.",
      aboutP2: "Ahora estoy consolidando los contenidos de segundo curso y manteniendo UniCalendar, mi primer proyecto personal: una herramienta para organizar asignaturas, horarios, horas de estudio y metas, publicada en GitHub bajo licencia MIT.",
      factLocation: "Ubicación",
      factLocationVal: "Almería, España",
      factOccupation: "Ocupación",
      factOccupationVal: "Estudiante de Grado",
      factEducation: "Formación",
      factEducationVal: "Ingeniería Informática · UAL",
      factFocus: "Interés principal",
      factFocusVal: "Software y sistemas",
      factStatus: "Estado",
      factStatusVal: "Trabajando en nuevos proyectos",
      marqueeLabel: "Habilidades y tecnologías principales",
      marqueeHint: "Coloque el cursor sobre una habilidad para ampliarla",
      sOS: "Sistemas Operativos",
      sEDA: "Estructuras de Datos y Algoritmos",
      tipJava: "He trabajado con Java en proyectos de la carrera: orientación a objetos, estructuras de datos y programas de consola. Es el lenguaje con el que más he practicado la lógica y el diseño de clases.",
      tipC: "Uso C para acercarme a la máquina: memoria, punteros, arrays y gestión manual de recursos. Me ayuda a entender cómo se comporta un programa por debajo de las capas altas.",
      tipSQL: "Trabajo con bases de datos relacionales: consultas, joins, normalización y diseño de esquemas. Lo uso tanto en ejercicios académicos como para guardar y consultar datos de mis proyectos.",
      tipUML: "Uso diagramas UML (clases, secuencia y casos de uso) para planificar antes de programar y documentar la arquitectura de un sistema, sobre todo con Visual Paradigm.",
      tipLinux: "Manejo entornos Linux y la terminal a diario: permisos, procesos, scripts y herramientas de desarrollo. Me resulta cómodo tanto para practicar como para desplegar proyectos.",
      tipGit: "Uso Git para llevar el control de versiones: ramas, commits, fusiones y resolución de conflictos. Es la base de mi flujo de trabajo, tanto individual como en equipo.",
      tipGitHub: "Publico y mantengo mis proyectos en GitHub, incluido UniCalendar: releases, issues, GitHub Pages y workflows de publicación automatizada.",
      tipNode: "Con Node.js desarrollo herramientas y servidores en JavaScript, incluida la aplicación local de UniCalendar. Me permite reutilizar el mismo lenguaje en cliente y servidor.",
      tipJS: "JavaScript es el lenguaje que uso para la lógica de la web y de mis aplicaciones: interfaces interactivas, persistencia local y sincronización con servicios externos.",
      tipHTML: "Es la base de cada interfaz que construyo: estructura semántica, accesibilidad y formularios. Cuido que el contenido esté bien organizado y sea usable en cualquier dispositivo.",
      tipOS: "He trabajado con diferentes sistemas operativos: Windows y Linux. Estoy acostumbrado a su uso y entiendo su procesamiento interno, con hilos, semáforos, buses y el uso de memoria.",
      tipEDA: "He cursado Estructuras de Datos y Algoritmos: listas, pilas, colas, árboles, grafos y análisis de complejidad. Es la base para elegir cómo representar la información y resolver problemas de forma eficiente.",
      sDB: "Bases de Datos",
      sOO: "Orientación a objetos",
      sSQL: "Consultas SQL",
      sUML: "Diagramas UML",
      sMem: "Gestión de memoria",
      trayEyebrow: "03 / Mi trayectoria",
      trayTitle: "Mi trayectoria",
      expMeta: "EXPERIENCIA 01 · Verano de 2025",
      expRole: "Hotel · Camarero de buffet y personal de mantenimiento",
      expPlace: "España",
      expDesc: "Desde los 17 años experimentando en el mundo laboral. Era el único menor en la plantilla.",
      skillsEyebrow: "04 / Lo que sé hacer",
      skillsTitle: "Lo que sé hacer",
      skillCat1: "Conocimientos técnicos",
      skillCat1Desc: "Programación, modelado y fundamentos de sistemas.",
      skillCat2: "Herramientas y software",
      skillCat2Desc: "Entornos y herramientas que uso habitualmente.",
      skillCat3: "Práctica de la carrera",
      skillCat3Desc: "Proyectos y ejercicios de la Universidad de Almería, de la programación al diseño de sistemas.",
      projEyebrow: "05 / Portfolio",
      projTitle: "Cosas que he creado",
      projMeta: "PROYECTO 01 · Mi primer proyecto · 2026",
      projDesc: "Mi primer proyecto y el que guarda un lugar especial en mi corazón. Empezó como una herramienta personal para organizar asignaturas, horarios, horas de estudio, metas y rutina semanal, y acabó publicándose sin datos personales para que cualquiera pueda descargarlo y configurarlo desde cero. Me he ayudado de la IA, pero aprendiendo cada paso que se hacía: no fue un atajo, fue una forma de entender y construir yo mismo cada pieza.",
      projRoleLabel: "Mi participación",
      projRole: "Autor y mantenedor",
      projTechLabel: "Tecnologías",
      projResultLabel: "Resultado",
      projResult: "Proyecto público bajo licencia MIT",
      projBtnCode: "Ver código",
      projBtnZip: "Descargar ZIP",
      eduEyebrow: "02 / Mi formación",
      eduTitle: "Mi formación",
      eduMeta1: "En curso · 2.º curso",
      eduTitle1: "Grado en Ingeniería Informática",
      eduDesc1: "Base consolidada de primer y segundo curso, con foco en programación e ingeniería del software.",
      eduTitle2: "Inglés C1 · Cambridge",
      eduDesc2: "Certificate in Advanced English (CAE).",
      achEyebrow: "06 / Reconocimientos",
      achTitle: "Algunos logros",
      ach1Title: "Club de ajedrez",
      ach1Desc: "Fundador del Club Ingeniería Informática Almería, un punto de encuentro para jugar y compartir intereses.",
      ach2Desc: "Proyecto personal publicado como open source bajo licencia MIT.",
      comboEyebrow: "07 / Experiencias y aficiones",
      comboTitle: "Momentos y pasiones",
      comboLead: "Viajes en familia, media maratón, lectura, música y ajedrez.",
      gallery1: "Abrir fotografía de viajes en familia",
      gallery2: "Abrir fotografía de media maratón",
      gallery3: "Abrir fotografía de lectura",
      gallery4: "Abrir imagen de música",
      galleryAlt1: "Viajes en familia",
      galleryAlt2: "Media maratón",
      galleryAlt3: "Lectura",
      galleryAlt4: "Música",
      galleryCap1: "Viajes en familia\nMi familia me ha hecho ser quien soy. Viajar juntos nos da momentos de calidad: desconectar, conocer lugares nuevos y llevarme historias que se quedan para siempre.",
      galleryCap2: "Media maratón\nUno de mis retos deportivos más especiales: correr una media maratón. Entrenar, sostener el ritmo y cruzar la meta me enseñó que la constancia pesa más que la velocidad.",
      galleryCap3: "Lectura\nUn hábito que estoy intentando recuperar. Siempre he sido más de letras que de números; la informática me ha sorprendido siendo una ingeniería lógica. Tengo cuenta en Goodreads: si quieres, añádeme con la invitación de abajo.",
      goodreadsInvite: "Añádeme en Goodreads",
      galleryCap4: "Música\nHábito perdido por la falta de tiempo y la distancia cuando empecé la carrera. Era trompeta en dos bandas de música al mismo tiempo, Turre y Mojácar.",
      interestAlt: "Afición: ajedrez",
      chessLabel: "Ajedrez",
      chessSliderAria: "Fotos de ajedrez",
      chessPhoto1: "Torneo de ajedrez de pequeño",
      chessPhoto2: "Ajedrez en el instituto",
      chessDot1: "Ver torneo de ajedrez de pequeño",
      chessDot2: "Ver ajedrez en el instituto",
      interestTitle: "Fundado el Club Ingeniería Informática Almería",
      interestDesc: "Juego al ajedrez desde pequeño y en el instituto gané torneos; ese hobby me acompañó hasta la universidad y acabó convirtiéndose en el Club Ingeniería Informática Almería. Empezó como un juego entre amigos, pero nos sirvió para conocer a personas con nuestros mismos intereses y metas. También subimos Elo, pero me quedo con los ratos y la comunidad que construimos.",
      chessLink: "Visitar el club",
      youtubeAlt: "Portada del canal Podcast Informática",
      youtubeLabel: "YouTube",
      youtubeTitle: "Podcast Informática",
      youtubeDesc: "Un canal que llevo con amigos: hablamos de informática con vigor, compartimos lo que aprendemos y comentamos el día a día de la carrera.",
      youtubeLink: "Visitar el canal",
      contactEyebrow: "08 / Contacto",
      contactTitle: "¿Hablamos?",
      footerDesc: "Portfolio personal de Sergio López Soler · Ingeniería Informática, UAL.",
      backTop: "Volver arriba",
      lbLabel: "Galería de fotografías",
      lbClose: "Cerrar galería",
      lbPrev: "Fotografía anterior",
      lbNext: "Fotografía siguiente"
    },
    en: {
      title: "Sergio López Soler | Computer Engineering",
      metaDesc: "Personal portfolio of Sergio López Soler: projects, education, experiences and interests in Computer Engineering at the University of Almería.",
      ogTitle: "Sergio López Soler | Computer Engineering",
      ogDesc: "Projects, education and experiences of a Computer Engineering student at UAL.",
      langLabel: "Switch to Spanish",
      langCode: "ES",
      skip: "Skip to content",
      navAria: "Main navigation",
      brandAria: "Back to start",
      footerNavAria: "Footer links",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      navInicio: "Home",
      navSobre: "Who I am",
      navFormacion: "My education",
      navTrayectoria: "My journey",
      navHabilidades: "What I can do",
      navProyectos: "Portfolio",
      navExperiencias: "Experiences & interests",
      navContacto: "Contact",
      heroSubtitle: "Computer Engineering undergraduate · University of Almería",
      heroBtn1: "Meet me",
      heroBtn2: "Get in touch",
      aboutEyebrow: "01 / Who I am",
      aboutTitle: "A little about me",
      aboutP1: "I'm Sergio, a Computer Engineering undergraduate at the University of Almería, currently in my second year. I'm interested in software engineering and computer systems; during my degree I have worked with Java, C, SQL, UML and Git.",
      aboutP2: "Right now I'm consolidating my second-year coursework and maintaining UniCalendar, my first personal project: a tool to organise subjects, schedules, study hours and goals, published on GitHub under the MIT licence.",
      factLocation: "Location",
      factLocationVal: "Almería, Spain",
      factOccupation: "Occupation",
      factOccupationVal: "Undergraduate student",
      factEducation: "Education",
      factEducationVal: "Computer Engineering · UAL",
      factFocus: "Main interest",
      factFocusVal: "Software and systems",
      factStatus: "Status",
      factStatusVal: "Working on new projects",
      marqueeLabel: "Main skills and technologies",
      marqueeHint: "Hover over a skill to expand it",
      sOS: "Operating Systems",
      sEDA: "Data Structures and Algorithms",
      tipJava: "I have used Java in coursework: object-oriented programming, data structures and console applications. It is the language I have practised logic and class design with the most.",
      tipC: "I use C to get closer to the machine: memory, pointers, arrays and manual resource management. It helps me understand what a program does underneath higher-level layers.",
      tipSQL: "I work with relational databases: queries, joins, normalisation and schema design, both in academic exercises and to store and query data in my own projects.",
      tipUML: "I use UML diagrams (class, sequence and use case) to plan before coding and to document a system's architecture, mostly with Visual Paradigm.",
      tipLinux: "I use Linux and the terminal daily: permissions, processes, scripts and development tools, both for studying and for deploying projects.",
      tipGit: "I use Git for version control: branches, commits, merges and conflict resolution. It is the foundation of my workflow, solo and in teams.",
      tipGitHub: "I publish and maintain my projects on GitHub, including UniCalendar: releases, issues, GitHub Pages and automated publishing workflows.",
      tipNode: "With Node.js I build tools and servers in JavaScript, including UniCalendar's local app. It lets me use the same language on both client and server.",
      tipJS: "JavaScript drives the logic of my web apps and interfaces: interactive UI, local persistence and syncing with external services.",
      tipHTML: "It is the foundation of every interface I build: semantic structure, accessibility and forms, keeping content well organised and usable on any device.",
      tipOS: "I have worked with different operating systems: Windows and Linux. I am used to working with them and I understand their internal operation, with threads, semaphores, buses and memory management.",
      tipEDA: "I have studied Data Structures and Algorithms: lists, stacks, queues, trees, graphs and complexity analysis. It is the foundation for choosing how to represent information and solve problems efficiently.",
      sDB: "Databases",
      sOO: "Object-oriented programming",
      sSQL: "SQL queries",
      sUML: "UML diagrams",
      sMem: "Memory management",
      trayEyebrow: "03 / My journey",
      trayTitle: "My journey",
      expMeta: "WORK EXPERIENCE 01 · Summer 2025",
      expRole: "Hotel · Buffet waiter and maintenance staff",
      expPlace: "Spain",
      expDesc: "I've been getting hands-on work experience since I was 17. I was the youngest person on the team.",
      skillsEyebrow: "04 / What I can do",
      skillsTitle: "What I can do",
      skillCat1: "Technical knowledge",
      skillCat1Desc: "Programming, modelling and systems fundamentals.",
      skillCat2: "Tools and software",
      skillCat2Desc: "Environments and tools I use regularly.",
      skillCat3: "Coursework practice",
      skillCat3Desc: "Projects and exercises at the University of Almería, from programming to system design.",
      projEyebrow: "05 / Portfolio",
      projTitle: "Things I've built",
      projMeta: "PROJECT 01 · My first project · 2026",
      projDesc: "My first project, and the one that holds a special place in my heart. It began as a personal tool to organise subjects, schedules, study hours, goals and a weekly routine, and ended up published without personal data so anyone can download it and set it up from scratch. I used AI to help me along the way, but I learned every single step as I went: it wasn't a shortcut, it was a way to understand and build each piece myself.",
      projRoleLabel: "My role",
      projRole: "Author and maintainer",
      projTechLabel: "Technologies",
      projResultLabel: "Outcome",
      projResult: "Public project under the MIT licence",
      projBtnCode: "View code",
      projBtnZip: "Download ZIP",
      eduEyebrow: "02 / My education",
      eduTitle: "My education",
      eduMeta1: "Ongoing · 2nd year",
      eduTitle1: "Computer Engineering degree",
      eduDesc1: "Solid foundations from the first and second year, focused on programming and software engineering.",
      eduTitle2: "C1 English · Cambridge",
      eduDesc2: "Certificate in Advanced English (CAE).",
      achEyebrow: "06 / Recognition",
      achTitle: "Some achievements",
      ach1Title: "Chess club",
      ach1Desc: "Founder of Club Ingeniería Informática Almería, a place to play and meet people with shared interests.",
      ach2Desc: "Personal project released as open source under the MIT licence.",
      comboEyebrow: "07 / Experiences & interests",
      comboTitle: "Moments and passions",
      comboLead: "Family trips, half marathon, reading, music and chess.",
      gallery1: "Open family trips photo",
      gallery2: "Open half marathon photo",
      gallery3: "Open reading photo",
      gallery4: "Open music image",
      galleryAlt1: "Family trips",
      galleryAlt2: "Half marathon",
      galleryAlt3: "Reading",
      galleryAlt4: "Music",
      galleryCap1: "Family trips\nMy family has made me who I am. Travelling together gives us quality time: switching off, discovering new places and bringing home stories that stay with me.",
      galleryCap2: "Half marathon\nOne of my most meaningful sporting challenges: running a half marathon. Training, holding the pace and crossing the finish line taught me that consistency matters more than speed.",
      galleryCap3: "Reading\nA habit I'm trying to pick back up. I've always been more into words than numbers; computer science surprised me as a logical kind of engineering. I'm on Goodreads: feel free to add me with the invite link below.",
      goodreadsInvite: "Add me on Goodreads",
      galleryCap4: "Music\nA habit I lost to lack of time and distance when I started university. I played trumpet in two bands at the same time, in Turre and Mojácar.",
      interestAlt: "Interest: chess",
      chessLabel: "Chess",
      chessSliderAria: "Chess photos",
      chessPhoto1: "Chess tournament when I was a child",
      chessPhoto2: "Chess at secondary school",
      chessDot1: "Show childhood chess tournament",
      chessDot2: "Show secondary school chess",
      interestTitle: "Founded Club Ingeniería Informática Almería",
      interestDesc: "I've played chess since I was a child and won tournaments at secondary school; the hobby followed me to university and eventually became Club Ingeniería Informática Almería. It started as a game between friends, and it helped us meet people who share our interests and goals. We climbed the Elo ladder too, but what I keep are the good times and the community we built.",
      chessLink: "Visit the club",
      youtubeAlt: "Podcast Informática channel cover",
      youtubeLabel: "YouTube",
      youtubeTitle: "Podcast Informática",
      youtubeDesc: "A channel I run with friends: we talk about computer science with real energy, share what we are learning and chat about student life.",
      youtubeLink: "Visit the channel",
      contactEyebrow: "08 / Contact",
      contactTitle: "Let's talk?",
      footerDesc: "Personal portfolio of Sergio López Soler · Computer Engineering, UAL.",
      backTop: "Back to top",
      lbLabel: "Photo gallery",
      lbClose: "Close gallery",
      lbPrev: "Previous photo",
      lbNext: "Next photo"
    }
  };

  function seleccionar(selector, raiz) {
    return Array.prototype.slice.call((raiz || document).querySelectorAll(selector));
  }

  var guardado = null;
  try {
    guardado = window.localStorage.getItem("sls-idioma");
  } catch (error) {
    guardado = null;
  }

  var idioma = guardado === "en" ? "en" : "es";
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var tienePunteroFino = !!(window.matchMedia && window.matchMedia("(any-pointer: fine), (pointer: fine), (hover: hover)").matches);
  var soloTacto = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches && !tienePunteroFino);
  var efectosPuntero = !reduceMotion && !soloTacto;
  var gsap = window.gsap || null;
  var ScrollTrigger = window.ScrollTrigger || null;
  var gsapActivo = !!(gsap && ScrollTrigger && !reduceMotion);

  var header = document.getElementById("site-header");
  var menu = document.getElementById("menu-principal");
  var menuToggle = document.getElementById("menu-toggle");
  var langToggle = document.getElementById("lang-toggle");
  var langCode = document.getElementById("lang-code");
  var flagUk = document.getElementById("flag-uk");
  var flagEs = document.getElementById("flag-es");
  var progressBar = document.getElementById("scroll-progress");
  var year = document.getElementById("year");
  var sections = seleccionar("section[id]");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxLink = document.getElementById("lightbox-link");
  var lightboxClose = document.getElementById("lightbox-close");
  var marquee = document.querySelector(".marquee");
  var tooltip = document.getElementById("skill-tooltip");
  var tooltipTitulo = document.getElementById("skill-tooltip-title");
  var tooltipTexto = document.getElementById("skill-tooltip-text");
  var pillActiva = null;

  function setMenuLabel(abierto) {
    if (!menuToggle) return;
    var valor = textos[idioma][abierto ? "menuClose" : "menuOpen"];
    if (typeof valor === "string") menuToggle.setAttribute("aria-label", valor);
  }

  function aplicarIdioma(nuevoIdioma) {
    idioma = nuevoIdioma === "en" ? "en" : "es";
    var dic = textos[idioma];

    document.documentElement.lang = idioma;
    document.title = dic.title;

    seleccionar("[data-i18n]").forEach(function (elemento) {
      var valor = dic[elemento.getAttribute("data-i18n")];
      if (typeof valor === "string") elemento.textContent = valor;
    });

    seleccionar("[data-i18n-aria]").forEach(function (elemento) {
      var valor = dic[elemento.getAttribute("data-i18n-aria")];
      if (typeof valor === "string") elemento.setAttribute("aria-label", valor);
    });

    seleccionar("[data-i18n-alt]").forEach(function (elemento) {
      var valor = dic[elemento.getAttribute("data-i18n-alt")];
      if (typeof valor === "string") elemento.setAttribute("alt", valor);
    });

    seleccionar("[data-i18n-caption]").forEach(function (elemento) {
      var valor = dic[elemento.getAttribute("data-i18n-caption")];
      if (typeof valor === "string") elemento.setAttribute("data-caption-texto", valor);
    });

    seleccionar("[data-i18n-link-label]").forEach(function (elemento) {
      var valor = dic[elemento.getAttribute("data-i18n-link-label")];
      if (typeof valor === "string") elemento.setAttribute("data-link-texto", valor);
    });

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dic.metaDesc);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dic.ogTitle);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dic.ogDesc);

    if (langToggle) {
      langToggle.setAttribute("aria-label", dic.langLabel);
      langToggle.setAttribute("title", dic.langLabel);
    }
    if (langCode) langCode.textContent = dic.langCode;
    if (flagUk) flagUk.toggleAttribute("hidden", idioma === "en");
    if (flagEs) flagEs.toggleAttribute("hidden", idioma !== "en");

    setMenuLabel(!!menu && menu.classList.contains("abierto"));

    if (lightbox && !lightbox.hidden) mostrarFoto(false);
    if (tooltip && pillActiva) {
      var claveActiva = pillActiva.getAttribute("data-i18n-tip");
      if (claveActiva && typeof dic[claveActiva] === "string") {
        if (tooltipTitulo) tooltipTitulo.textContent = pillActiva.textContent;
        if (tooltipTexto) tooltipTexto.textContent = dic[claveActiva];
      }
    }

    try {
      window.localStorage.setItem("sls-idioma", idioma);
    } catch (error) {
      /* Preferencia no persistida (modo privado o file://). */
    }
  }

  aplicarIdioma(idioma);

  function actualizarScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 40);

    /* Barra de progreso de scroll */
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }

    /* Resaltar sección visible */
    sections.forEach(seccion => {
      const rect = seccion.getBoundingClientRect();
      const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
      if (isVisible) {
        seccion.classList.add('seccion-activa');
      } else {
        seccion.classList.remove('seccion-activa');
      }
    });
  }

  function cerrarMenu() {
    if (!menu || !menuToggle) return;
    menu.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
    setMenuLabel(false);
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      menuToggle.setAttribute("aria-expanded", String(abierto));
      setMenuLabel(abierto);
    });

    seleccionar("a", menu).forEach(function (enlace) {
      enlace.addEventListener("click", cerrarMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) cerrarMenu();
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      aplicarIdioma(idioma === "es" ? "en" : "es");
      if (gsapActivo && ScrollTrigger) {
        window.requestAnimationFrame(function () {
          ScrollTrigger.refresh();
        });
      }
    });
  }

  window.addEventListener("scroll", actualizarScroll, { passive: true });
  actualizarScroll();

  if (year) year.textContent = String(new Date().getFullYear());

  var enlacesNav = seleccionar('.nav-links a[href^="#"]');
  var seccionesNav = enlacesNav
    .map(function (enlace) { return document.querySelector(enlace.getAttribute("href")); })
    .filter(Boolean);

  function marcarActivo(id) {
    enlacesNav.forEach(function (enlace) {
      if (enlace.getAttribute("href") === "#" + id) enlace.setAttribute("aria-current", "true");
      else enlace.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    var observadorNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) marcarActivo(entrada.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    seccionesNav.forEach(function (seccion) { observadorNav.observe(seccion); });
  }

  /* El contenido es visible por defecto; las animaciones son un extra. */

  var galeria = seleccionar(".gallery-item");
  var indice = 0;
  var anteriorFoco = null;
  var lightboxCerrando = false;

  function mostrarFoto(animar) {
    if (!lightboxImg || galeria.length === 0) return;
    var boton = galeria[indice];
    var imagen = boton.querySelector("img");
    if (!imagen) return;

    lightboxImg.src = boton.getAttribute("data-src") || imagen.src;
    lightboxImg.alt = imagen.alt;
    var ancho = imagen.getAttribute("width");
    var alto = imagen.getAttribute("height");
    if (ancho && alto) {
      lightboxImg.setAttribute("width", ancho);
      lightboxImg.setAttribute("height", alto);
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = boton.getAttribute("data-caption-texto") || imagen.alt;
    }
    if (lightboxLink) {
      var enlace = boton.getAttribute("data-link");
      if (enlace) {
        lightboxLink.setAttribute("href", enlace);
        lightboxLink.textContent = boton.getAttribute("data-link-texto") || "";
        lightboxLink.hidden = false;
      } else {
        lightboxLink.removeAttribute("href");
        lightboxLink.hidden = true;
      }
    }

    if (animar && gsapActivo) {
      gsap.killTweensOf(lightboxImg);
      gsap.fromTo(lightboxImg,
        { opacity: 0.5, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }

  function abrirLightbox(i) {
    if (!lightbox || lightboxCerrando) return;
    indice = i;
    anteriorFoco = document.activeElement;
    mostrarFoto(false);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-abierto");

    if (gsapActivo) {
      gsap.killTweensOf(lightbox);
      gsap.fromTo(lightbox,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      );
      mostrarFoto(true);
    }

    if (lightboxClose) lightboxClose.focus();
  }

  function cerrarLightbox() {
    if (!lightbox || lightbox.hidden || lightboxCerrando) return;

    function finalizar() {
      lightbox.hidden = true;
      lightboxCerrando = false;
      document.body.classList.remove("lightbox-abierto");
      if (anteriorFoco && typeof anteriorFoco.focus === "function") anteriorFoco.focus();
    }

    if (gsapActivo) {
      lightboxCerrando = true;
      gsap.killTweensOf(lightbox);
      gsap.to(lightbox, { opacity: 0, duration: 0.26, ease: "power2.in", onComplete: finalizar });
    } else {
      finalizar();
    }
  }

  galeria.forEach(function (boton, i) {
    boton.addEventListener("click", function () { abrirLightbox(i); });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", cerrarLightbox);

  var prev = document.getElementById("lightbox-prev");
  var next = document.getElementById("lightbox-next");
  if (prev) {
    prev.addEventListener("click", function () {
      indice = (indice - 1 + galeria.length) % galeria.length;
      mostrarFoto(true);
    });
  }
  if (next) {
    next.addEventListener("click", function () {
      indice = (indice + 1) % galeria.length;
      mostrarFoto(true);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (evento) {
      if (evento.target === lightbox) cerrarLightbox();
    });
  }

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      cerrarMenu();
      if (lightbox && !lightbox.hidden) {
        evento.preventDefault();
        cerrarLightbox();
      }
      return;
    }
    if (!lightbox || lightbox.hidden || lightboxCerrando) return;
    if (evento.key === "Tab") {
      var enfocables = seleccionar("button, a[href]", lightbox).filter(function (el) {
        return !el.hidden && el.getClientRects().length > 0;
      });
      if (enfocables.length > 0) {
        var primero = enfocables[0];
        var ultimo = enfocables[enfocables.length - 1];
        if (evento.shiftKey && document.activeElement === primero) {
          evento.preventDefault();
          ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault();
          primero.focus();
        }
      }
      return;
    }
    if (evento.key === "ArrowRight" && next) next.click();
    if (evento.key === "ArrowLeft" && prev) prev.click();
  });

  var cursorDot = document.getElementById("cursor-dot");
  var cursorRing = document.getElementById("cursor-ring");
  var parallaxEls = seleccionar("[data-parallax]");
  var efectosActivos = efectosPuntero && (cursorDot || cursorRing || parallaxEls.length > 0);
  var px = window.innerWidth / 2;
  var py = window.innerHeight / 2;
  var rx = px;
  var ry = py;
  var sx = 0;
  var sy = 0;
  var frame = null;

  function animarPuntero() {
    rx += (px - rx) * 0.18;
    ry += (py - ry) * 0.18;
    sx += ((px / window.innerWidth - 0.5) * 2 - sx) * 0.14;
    sy += ((py / window.innerHeight - 0.5) * 2 - sy) * 0.14;

    if (cursorDot) cursorDot.style.transform = "translate3d(" + px + "px," + py + "px,0) translate(-50%,-50%)";
    if (cursorRing) cursorRing.style.transform = "translate3d(" + rx + "px," + ry + "px,0) translate(-50%,-50%)";

    parallaxEls.forEach(function (elemento) {
      var fuerza = parseFloat(elemento.getAttribute("data-parallax")) || 0;
      elemento.style.setProperty("--mx", (-sx * fuerza).toFixed(2) + "px");
      elemento.style.setProperty("--my", (-sy * fuerza).toFixed(2) + "px");
      elemento.style.setProperty("--mr", (-sx * fuerza * 0.06).toFixed(2) + "deg");
    });

    frame = window.requestAnimationFrame(animarPuntero);
  }

  function pausarPuntero() {
    document.body.classList.remove("cursor-activo", "cursor-press");
    if (frame) {
      window.cancelAnimationFrame(frame);
      frame = null;
    }
  }

  if (efectosActivos) {
    var eventoMovimiento = "onpointermove" in window ? "pointermove" : "mousemove";
    document.addEventListener(eventoMovimiento, function (evento) {
      px = evento.clientX;
      py = evento.clientY;
      document.body.classList.add("cursor-activo");

      var objetivo = evento.target;
      if (objetivo && objetivo.closest) {
        document.body.classList.toggle("cursor-interactivo", !!objetivo.closest("a, button, .card, .contact-card"));
        document.body.classList.toggle("cursor-claro", !!objetivo.closest(".hero, .section-dark, .lightbox"));
      }

      if (!frame) frame = window.requestAnimationFrame(animarPuntero);
    }, { passive: true });

    function presionar(presionado) {
      document.body.classList.toggle("cursor-press", presionado);
    }
    document.addEventListener("pointerdown", function () { presionar(true); });
    document.addEventListener("pointerup", function () { presionar(false); });
    document.addEventListener("pointercancel", function () { presionar(false); });
    document.addEventListener("mousedown", function () { presionar(true); });
    document.addEventListener("mouseup", function () { presionar(false); });

    document.documentElement.addEventListener("mouseleave", pausarPuntero);
    document.documentElement.addEventListener("mouseenter", function () {
      if (!frame) frame = window.requestAnimationFrame(animarPuntero);
    });
    window.addEventListener("blur", pausarPuntero);
  }

  function iniciarAnimaciones() {
    if (!gsapActivo) return;

    document.documentElement.classList.add("gsap-activo");
    gsap.registerPlugin(ScrollTrigger);

    var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".linea-titulo > span", { yPercent: 115, opacity: 0, duration: 1.05, stagger: 0.12 })
      .from(".hero-subtitle", { y: 22, opacity: 0, duration: 0.8 }, "-=0.68")
      .from(".hero-actions .btn", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.44");

    gsap.from(".hero-bg-image", { scale: 1.2, opacity: 0.25, duration: 2.4, ease: "power2.out" });

    seleccionar(".section-head").forEach(function (head) {
      var hijos = Array.prototype.slice.call(head.children);
      gsap.fromTo(hijos,
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: head, start: "top 92%", once: true }
        }
      );
    });

    seleccionar(".grid-3, .contact-links").forEach(function (grid) {
      var hijos = Array.prototype.slice.call(grid.children);
      gsap.fromTo(hijos,
        { y: 34, autoAlpha: 0, scale: 0.97 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: grid, start: "top 92%", once: true }
        }
      );
    });

    seleccionar(".timeline").forEach(function (linea) {
      var hijos = Array.prototype.slice.call(linea.children);
      gsap.fromTo(hijos,
        { x: -34, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: linea, start: "top 90%", once: true }
        }
      );
    });

    seleccionar(".project-media, .interest-media").forEach(function (media) {
      gsap.fromTo(media,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.25,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: { trigger: media, start: "top 92%", once: true }
        }
      );
    });

    seleccionar(".project-body, .interest-copy").forEach(function (bloque) {
      var hijos = Array.prototype.slice.call(bloque.children);
      gsap.fromTo(hijos,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: bloque, start: "top 90%", once: true }
        }
      );
    });

    var galeriaEl = document.getElementById("galeria");
    if (galeriaEl) {
      gsap.fromTo(Array.prototype.slice.call(galeriaEl.children),
        { y: 24, scale: 0.92, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: galeriaEl, start: "top 92%", once: true }
        }
      );
    }

    var scrollHero = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero-bg-image", { yPercent: 16, ease: "none", scrollTrigger: scrollHero });

    if (efectosPuntero) {
      seleccionar(".magnet").forEach(function (boton) {
        boton.addEventListener("mousemove", function (evento) {
          var rect = boton.getBoundingClientRect();
          var dx = evento.clientX - (rect.left + rect.width / 2);
          var dy = evento.clientY - (rect.top + rect.height / 2);
          gsap.to(boton, { x: dx * 0.32, y: dy * 0.4, duration: 0.4, ease: "power3.out" });
        });
        boton.addEventListener("mouseleave", function () {
          gsap.to(boton, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
        });
      });

      seleccionar(".card, .contact-card").forEach(function (tarjeta) {
        tarjeta.addEventListener("mousemove", function (evento) {
          var rect = tarjeta.getBoundingClientRect();
          var nx = (evento.clientX - rect.left) / rect.width - 0.5;
          var ny = (evento.clientY - rect.top) / rect.height - 0.5;
          gsap.to(tarjeta, {
            rotationY: nx * 11,
            rotationX: ny * -11,
            transformPerspective: 900,
            duration: 0.45,
            ease: "power2.out"
          });
        });
        tarjeta.addEventListener("mouseleave", function () {
          gsap.to(tarjeta, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" });
        });
      });
    }

    function asegurarVisibilidad() {
      seleccionar(".linea-titulo > span, .hero-subtitle, .hero-actions .btn, .section-head > *, .grid-3 > *, .contact-links > *, .timeline > *, .project-media, .interest-media, .project-body > *, .interest-copy > *, .gallery > *").forEach(function (el) {
        var estilo = window.getComputedStyle(el);
        if (parseFloat(estilo.opacity) < 0.05) {
          gsap.set(el, { clearProps: "all" });
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.transform = "none";
        }
      });
    }

    window.addEventListener("load", function () {
      ScrollTrigger.refresh();
      window.setTimeout(asegurarVisibilidad, 800);
      window.setTimeout(asegurarVisibilidad, 2500);
    });
    ScrollTrigger.refresh();
    window.setTimeout(asegurarVisibilidad, 3000);
  }

  function ocultarTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove("is-visible");
    tooltip.hidden = true;
    pillActiva = null;
  }

  function mostrarTooltip(pill) {
    if (!tooltip) return;
    var clave = pill.getAttribute("data-i18n-tip");
    var texto = clave ? textos[idioma][clave] : null;
    if (typeof texto !== "string") return;

    pillActiva = pill;
    if (tooltipTitulo) tooltipTitulo.textContent = pill.textContent;
    if (tooltipTexto) tooltipTexto.textContent = texto;
    tooltip.hidden = false;

    var rect = pill.getBoundingClientRect();
    var ancho = tooltip.offsetWidth;
    var alto = tooltip.offsetHeight;
    var margen = 12;
    var izquierda = Math.min(Math.max(margen, rect.left + rect.width / 2 - ancho / 2), window.innerWidth - ancho - margen);
    var arriba = rect.top - alto - 12;
    if (arriba < margen) arriba = rect.bottom + 12;
    tooltip.style.left = Math.round(izquierda) + "px";
    tooltip.style.top = Math.round(arriba) + "px";
    window.requestAnimationFrame(function () {
      tooltip.classList.add("is-visible");
    });
  }

  if (marquee && tooltip) {
    marquee.addEventListener("pointerover", function (evento) {
      if (evento.pointerType && evento.pointerType !== "mouse") return;
      var pill = evento.target && evento.target.closest ? evento.target.closest(".marquee-pill") : null;
      if (pill && pill !== pillActiva) mostrarTooltip(pill);
    });
    marquee.addEventListener("pointerout", function (evento) {
      if (evento.pointerType && evento.pointerType !== "mouse") return;
      var pill = evento.target && evento.target.closest ? evento.target.closest(".marquee-pill") : null;
      if (!pill) return;
      var siguiente = evento.relatedTarget && evento.relatedTarget.closest ? evento.relatedTarget.closest(".marquee-pill") : null;
      if (siguiente === pill) return;
      ocultarTooltip();
    });
    marquee.addEventListener("focusin", function (evento) {
      var pill = evento.target && evento.target.closest ? evento.target.closest(".marquee-pill") : null;
      if (pill) mostrarTooltip(pill);
    });
    marquee.addEventListener("focusout", ocultarTooltip);
    marquee.addEventListener("click", function (evento) {
      var pill = evento.target && evento.target.closest ? evento.target.closest(".marquee-pill") : null;
      if (!pill) return;
      if (pillActiva === pill && !tooltip.hidden) ocultarTooltip();
      else mostrarTooltip(pill);
    });
    window.addEventListener("scroll", ocultarTooltip, { passive: true });
    window.addEventListener("resize", ocultarTooltip);
  }

  var chessSlider = document.querySelector(".chess-slider");
  if (chessSlider) {
    var chessSlides = seleccionar(".chess-slide", chessSlider);
    var chessDots = seleccionar(".chess-dot", chessSlider);
    var chessIndice = 0;
    var chessTemporizador = null;

    function mostrarChess(i) {
      chessIndice = (i + chessSlides.length) % chessSlides.length;
      chessSlides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === chessIndice);
        slide.setAttribute("aria-hidden", String(n !== chessIndice));
      });
      chessDots.forEach(function (dot, n) {
        dot.classList.toggle("is-active", n === chessIndice);
        dot.setAttribute("aria-pressed", String(n === chessIndice));
      });
    }

    function reiniciarChess() {
      if (chessTemporizador) window.clearInterval(chessTemporizador);
      chessTemporizador = null;
      if (reduceMotion || chessSlides.length < 2 || document.hidden) return;
      chessTemporizador = window.setInterval(function () {
        mostrarChess(chessIndice + 1);
      }, 4500);
    }

    chessDots.forEach(function (dot, n) {
      dot.addEventListener("click", function () {
        mostrarChess(n);
        reiniciarChess();
      });
    });
    chessSlider.addEventListener("mouseenter", function () {
      if (chessTemporizador) window.clearInterval(chessTemporizador);
    });
    chessSlider.addEventListener("mouseleave", reiniciarChess);
    chessSlider.addEventListener("focusin", function () {
      if (chessTemporizador) window.clearInterval(chessTemporizador);
    });
    chessSlider.addEventListener("focusout", reiniciarChess);
    document.addEventListener("visibilitychange", reiniciarChess);
    mostrarChess(0);
    reiniciarChess();
  }

  iniciarAnimaciones();
})();
