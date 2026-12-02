const siteHeader = document.querySelector('.site-header');
const siteMenu = siteHeader.querySelector('.site-menu');
const siteNav = siteHeader.querySelector('.site-nav');
const smallScreen = window.matchMedia('(max-width: 980px)');

function setNavigation(open, restoreFocus = false) {
  siteNav.classList.toggle('is-open', open);
  siteMenu.setAttribute('aria-expanded', String(open));
  siteMenu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (restoreFocus) siteMenu.focus();
}

siteMenu.addEventListener('click', () => {
  const open = siteMenu.getAttribute('aria-expanded') !== 'true';
  setNavigation(open);
  if (open) siteNav.querySelector('a').focus();
});

siteNav.addEventListener('click', (event) => {
  if (!smallScreen.matches || !event.target.closest('a')) return;
  setNavigation(false, siteNav.contains(document.activeElement));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    setNavigation(false, true);
  }
});

document.addEventListener('click', (event) => {
  if (!siteHeader.contains(event.target)) setNavigation(false);
});

smallScreen.addEventListener('change', () => setNavigation(false));
siteHeader.classList.add('menu-ready');

document.querySelectorAll('#year').forEach(element => { element.textContent = new Date().getFullYear(); });
