// Controla el menú desplegable de la navegación en pantallas pequeñas.
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const toggle = nav?.querySelector('.nav_toggle');
  const links = nav?.querySelector('.navbar_link');
  if (!nav || !toggle || !links) return;

  const mobileView = window.matchMedia('(max-width: 720px)');
  const closeMenu = () => {
    nav.classList.remove('menu-abierto');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  };

  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('menu-abierto');
    toggle.setAttribute('aria-expanded', String(abierto));
    toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  mobileView.addEventListener('change', closeMenu);
});
