import { escapeHtml } from '../utils/dom.js';

export function pageIntro({ ar, en, lede, breadcrumbLabel = 'الصفحة', homeLabel = 'الرئيسية' }) {
  return `
    <div class="page-hero">
      <nav class="breadcrumb" aria-label="مسار التنقل">
        <a href="#/">${homeLabel}</a>
        <span class="sep" aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtml(breadcrumbLabel)}</span>
      </nav>
      <h1 class="page-title">${escapeHtml(ar)}<span class="en">${escapeHtml(en)}</span></h1>
      <p class="page-lede">${escapeHtml(lede)}</p>
    </div>
  `;
}

export function sectionHeading({ ar, en, aside = '' }) {
  return `
    <div class="section-head">
      <div>
        <h2>${escapeHtml(ar)}</h2>
        <p class="muted small mb-0">${escapeHtml(en)}</p>
      </div>
      ${aside}
    </div>
  `;
}

export function continueLearning(links) {
  return `
    <section class="section" aria-labelledby="continue-title">
      <h2 id="continue-title">تابع التعلّم</h2>
      <p class="muted small">روابط سياقية إلى صفحات مرتبطة بهذا الموضوع.</p>
      <div class="continue-grid">
        ${links
          .map(
            (link) => `
          <a class="continue-link" href="#${escapeHtml(link.path)}">
            <span>${escapeHtml(link.label)}</span>
            <span class="arrow" aria-hidden="true">←</span>
          </a>`,
          )
          .join('')}
      </div>
    </section>
  `;
}

export function disclaimerNote(text) {
  return `<div class="note note--warning mt-4"><span class="note-icon" aria-hidden="true">⚠</span><p>${escapeHtml(
    text,
  )}</p></div>`;
}
