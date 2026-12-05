import { REFERENCE_GROUPS, DISCLAIMER } from '../data/references.js';
import { pageIntro, continueLearning, disclaimerNote } from '../components/PageIntro.js';
import { escapeHtml } from '../utils/dom.js';

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'المراجع والشفافية',
        en: 'References & Transparency',
        lede: 'مصادر المحتوى العلمي، وتراخيص المكتبات، وتوضيح صريح لحدود النماذج ثلاثية الأبعاد والأصوات الاصطناعية.',
        breadcrumbLabel: 'المراجع',
      })}

      ${disclaimerNote(DISCLAIMER)}

      <div class="card card--flat mt-4">
        <div class="grid grid-3">
          <div class="stat"><span class="stat-label">مجموعات المراجع</span><span class="stat-value">${REFERENCE_GROUPS.length}</span></div>
          <div class="stat"><span class="stat-label">نماذج ثلاثية الأبعاد</span><span class="stat-value">إجرائية</span><span class="stat-unit">Three.js</span></div>
          <div class="stat"><span class="stat-label">أصوات القلب</span><span class="stat-value">اصطناعية</span><span class="stat-unit">Web Audio</span></div>
        </div>
      </div>

      ${REFERENCE_GROUPS.map(
        (group) => `
        <section class="section" aria-labelledby="ref-${group.id}">
          <div class="section-head">
            <div>
              <h2 id="ref-${group.id}">${escapeHtml(group.ar)}</h2>
              <p class="english-term mb-0">${escapeHtml(group.en)}</p>
            </div>
          </div>
          <div class="grid grid-2">
            ${group.items
              .map(
                (item) => `
              <article class="card">
                <h3 class="h4">${escapeHtml(item.title)}</h3>
                <p class="small muted">${escapeHtml(item.org)}</p>
                <p class="small">${escapeHtml(item.note)}</p>
                <div class="tag-list">
                  ${item.license ? `<span class="badge badge--muted">${escapeHtml(item.license)}</span>` : ''}
                  ${
                    item.url
                      ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">فتح المصدر <span aria-hidden="true">↗</span></a>`
                      : '<span class="badge">داخلي</span>'
                  }
                </div>
              </article>`,
              )
              .join('')}
          </div>
        </section>`,
      ).join('')}

      <section class="section" aria-labelledby="limits-title">
        <h2 id="limits-title">حدود الاستخدام</h2>
        <div class="grid grid-2">
          <div class="card card--flat">
            <h3 class="h4">النماذج ثلاثية الأبعاد</h3>
            <p class="small mb-0">النماذج مبنية إجرائيًا (procedural) لأغراض الشرح المدرسي. الأشكال مبسّطة ولا تعكس دقة تشريحية أو نسبًا حقيقية، ولا تصلح للاستخدام السريري أو التدريبي.</p>
          </div>
          <div class="card card--flat">
            <h3 class="h4">الأصوات والقيم</h3>
            <p class="small mb-0">أصوات S1 وS2 واللغط مولّدة اصطناعيًا عبر Web Audio API. الأرقام (المعدل، النتاج القلبي، الضغوط) تعليمية وتوضيحية فقط وليست قياسات فردية.</p>
          </div>
        </div>
      </section>

      ${continueLearning([
        { label: 'ابدأ من الرئيسية', path: '/' },
        { label: 'استكشف التشريح', path: '/explore' },
        { label: 'جرّب التحدي', path: '/challenge' },
      ])}
    </div>
  `;

  return () => {};
}
