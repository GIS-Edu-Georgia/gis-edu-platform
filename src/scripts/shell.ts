// Mobile menu and language switcher behavior shared by every page.
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const nav = document.getElementById('site-nav');

const setMenu = (open: boolean) => {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) ?? '');
  nav.classList.toggle('is-open', open);
};

toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
nav?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false);
});

// Keep filters and the anchor when switching language.
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]')) {
  const target = link.getAttribute('href') ?? '';
  link.addEventListener('click', () => {
    link.href = target + location.search + location.hash;
  });
}
