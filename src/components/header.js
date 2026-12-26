import { escapeHtml } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Creations', href: '#creations' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' }
];

export function renderHeader(profile) {
  const navLinks = NAV_ITEMS.map(
    (item) => `<a class="nav-link" href="${item.href}">${escapeHtml(item.label)}</a>`
  ).join('');

  const mobileLinks = NAV_ITEMS.map(
    (item) => `
      <a class="mobile-drawer-link" href="${item.href}">
        <span>${escapeHtml(item.label)}</span>
        ${renderIcon('arrow-up-right', 'lucide')}
      </a>
    `
  ).join('');

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand" aria-label="${escapeHtml(profile.name)} home">
          <span class="brand-mark">&gt;_</span>
          <span>${escapeHtml(profile.name)}</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${navLinks}
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="term-trigger"
            id="open-terminal-btn"
            aria-label="Open mini terminal (shortcut: backtick key)"
          >
            ${renderIcon('terminal', 'lucide')}
            <span>Terminal</span>
            <kbd class="kbd">\`</kbd>
          </button>

          <button
            type="button"
            class="mobile-menu-btn"
            id="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            ${renderIcon('menu', 'lucide')}
          </button>
        </div>
      </div>

      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
        <div class="mobile-drawer-links">
          ${mobileLinks}
        </div>
      </nav>
    </header>
  `;
}

export function initHeader() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!menuBtn || !drawer) return;

  function setMenu(open) {
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.innerHTML = renderIcon(open ? 'x' : 'menu', 'lucide');
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setMenu(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
}
