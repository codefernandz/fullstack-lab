// ==========================================================================================================
// Portafolio — Navegación, animaciones de interfaz y formulario de demostración
// ==========================================================================================================
// [1] Aviso principal y cierre
// [2] Navegación responsive y accesible
// [3] Estado visual de la cabecera al hacer scroll
// [4] Navegación activa según la sección visible
// [5] Animaciones de entrada al hacer scroll
// [6] Formulario de contacto en modo demostración
// [7] Año dinámico del pie de página
// [N] Nota técnica: La página es estática; el formulario no envía datos a ningún servidor.
// ==========================================================================================================

'use strict';

/* ==========================================================================================================
   [1] Aviso principal y cierre
   ========================================================================================================== */

// Referencias al aviso superior y a su botón de cierre
const disclaimer = document.getElementById('disclaimer');
const disclaimerClose = document.getElementById('disclaimerClose');

// Elimina el aviso del DOM cuando la persona usuaria pulsa la cruz
disclaimerClose.addEventListener('click', () => {
  disclaimer.remove();
});

/* ==========================================================================================================
   [2] Navegación responsive y accesible
   ========================================================================================================== */

// Botón hamburguesa y lista desplegable del menú móvil
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Abre o cierra el menú manteniendo sincronizados los atributos ARIA
navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') !== 'true';
  navMenu.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

// Al elegir un enlace se cierra el menú en móvil
navMenu.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('.nav-link')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  }
});

// Escape cierra el menú y devuelve el foco al botón hamburguesa
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
    navToggle.focus();
  }
});

/* ==========================================================================================================
   [3] Estado visual de la cabecera al hacer scroll
   ========================================================================================================== */

// Cabecera fija; recibe una clase cuando la página baja más de 10 px
const siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 10);
});

/* ==========================================================================================================
   [4] Navegación activa según la sección visible
   ========================================================================================================== */

// Todas las secciones con id y todos los enlaces de navegación
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

// Marca el enlace correspondiente y actualiza aria-current para lectores de pantalla
const setActiveLink = (sectionId) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

// Observa qué sección cruza la franja central del viewport
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

/* ==========================================================================================================
   [5] Animaciones de entrada al hacer scroll
   ========================================================================================================== */

// Elementos con la clase reveal que aparecen al entrar en pantalla
const revealElements = document.querySelectorAll('.reveal');

// Añade .visible una sola vez y deja de observar cada elemento
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

/* ==========================================================================================================
   [6] Formulario de contacto en modo demostración
   ========================================================================================================== */

// Formulario y zona de estado donde se anuncia el resultado
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// Evita el envío real: valida y muestra un mensaje de mantenimiento
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formStatus.textContent = 'Por favor completa todos los campos correctamente.';
    return;
  }

  formStatus.textContent = 'Formulario en mantenimiento: el mensaje no se ha enviado.';
  contactForm.reset();
});

/* ==========================================================================================================
   [7] Año dinámico del pie de página
   ========================================================================================================== */

// Inserta el año en curso en el copyright del pie
document.getElementById('currentYear').textContent = new Date().getFullYear();
