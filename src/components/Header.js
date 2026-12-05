import { NAV_ITEMS } from '../app/navigation.js';
import { escapeHtml } from '../utils/dom.js';

export function mountHeader(root) {
  const links = NAV_ITEMS.map(
    (item) =>
      `<li><a class="nav-link" href="#${item.path}" data-path="${item.path}">${escapeHtml(
        item.ar,
      )}</a></li>`,
  ).join('');

  root.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="#/" aria-label="HEARTVERSE — الصفحة الرئيسية">
        <span class="brand-mark" aria-hidden="true">❤</span>
        <span class="brand-name">
          <span class="word">HEARTVERSE</span>
          <span class="sub">مختبر القلب التفاعلي</span>
        </span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="فتح قائمة التنقل">
        <span class="nav-toggle-bars" aria-hidden="true"></span>
      </button>
      <nav class="nav-main" id="primary-navigation" aria-label="التنقل الرئيسي">
        <ul class="nav-list">${links}</ul>
      </nav>
    </div>
  `;

  const toggle = root.querySelector('.nav-toggle');
  const nav = root.querySelector('.nav-main');
  const linkEls = Array.from(root.querySelectorAll('.nav-link'));

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'فتح قائمة التنقل');
  }

  function openMenu() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'إغلاق قائمة التنقل');
  }

  toggle.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) closeMenu();
    else openMenu();
  });

  root.addEventListener('click', (event) => {
    if (event.target.closest('.nav-link')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) closeMenu();
  });

  return {
    setActive(path) {
      for (const link of linkEls) {
        if (link.dataset.path === path) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    },
  };
}
