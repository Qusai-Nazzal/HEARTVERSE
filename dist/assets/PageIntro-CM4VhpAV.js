import{e as a}from"./index-BumqXa6c.js";function c({ar:n,en:e,lede:s,breadcrumbLabel:i="الصفحة",homeLabel:t="الرئيسية"}){return`
    <div class="page-hero">
      <nav class="breadcrumb" aria-label="مسار التنقل">
        <a href="#/">${t}</a>
        <span class="sep" aria-hidden="true">/</span>
        <span aria-current="page">${a(i)}</span>
      </nav>
      <h1 class="page-title">${a(n)}<span class="en">${a(e)}</span></h1>
      <p class="page-lede">${a(s)}</p>
    </div>
  `}function p(n){return`
    <section class="section" aria-labelledby="continue-title">
      <h2 id="continue-title">تابع التعلّم</h2>
      <p class="muted small">روابط سياقية إلى صفحات مرتبطة بهذا الموضوع.</p>
      <div class="continue-grid">
        ${n.map(e=>`
          <a class="continue-link" href="#${a(e.path)}">
            <span>${a(e.label)}</span>
            <span class="arrow" aria-hidden="true">←</span>
          </a>`).join("")}
      </div>
    </section>
  `}function l(n){return`<div class="note note--warning mt-4"><span class="note-icon" aria-hidden="true">⚠</span><p>${a(n)}</p></div>`}export{p as c,l as d,c as p};
