const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('[data-page]')];
const dialog = document.querySelector('#unavailable-dialog');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentPage = 'home';
let changeVersion = 0;

async function showPage() {
  const nextPage = location.hash === '#contact' ? 'contact' : 'home';
  const version = ++changeVersion;
  if (nextPage === currentPage) {
    pages.forEach(page => page.classList.remove('leaving'));
    return;
  }
  const oldPage = document.getElementById(currentPage);
  oldPage.classList.remove('entering');
  oldPage.classList.add('leaving');
  if (!reducedMotion.matches) await new Promise(resolve => setTimeout(resolve, 200));
  if (version !== changeVersion) return;
  pages.forEach(page => {
    page.hidden = page.id !== nextPage;
    page.classList.remove('leaving', 'entering');
  });
  const next = document.getElementById(nextPage);
  next.classList.add('entering');
  currentPage = nextPage;
  navLinks.forEach(link => {
    if (link.dataset.page === nextPage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = nextPage === 'contact' ? '联系我们' : '虹焰 Neonflare';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const heading = next.querySelector('h1');
  heading.setAttribute('tabindex', '-1');
  heading.focus({ preventScroll: true });
}

document.querySelectorAll('[data-unavailable]').forEach(button => {
  button.addEventListener('click', () => dialog.showModal());
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
document.querySelector('#year').textContent = new Date().getFullYear();
window.addEventListener('hashchange', showPage);
showPage();
