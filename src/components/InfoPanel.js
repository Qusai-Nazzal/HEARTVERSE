import { escapeHtml } from '../utils/dom.js';

export function renderInfoPanel(container, structure) {
  if (!structure) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="mb-0">اختر تركيبًا من النموذج أو من القائمة لعرض معلوماته.</p>
      </div>`;
    return;
  }

  const colorClass =
    structure.color === 'rich' ? 'badge--rich' : structure.color === 'low' ? 'badge--low' : 'badge--muted';

  container.innerHTML = `
    <div class="info-panel">
      <div class="ip-head">
        <p class="ip-ar mb-0">${escapeHtml(structure.ar)}</p>
        <span class="ip-en">${escapeHtml(structure.en)}</span>
      </div>
      <div class="tag-list">
        <span class="badge ${colorClass}">${structure.category === 'valve' ? 'صمام' : structure.category === 'vessel' ? 'وعاء دموي' : structure.category === 'chamber' ? 'غرفة قلبية' : structure.category === 'layer' ? 'طبقة جدارية' : 'تركيب'}</span>
      </div>
      <dl class="meta-list">
        <div><dt>الوظيفة</dt><dd>${escapeHtml(structure.fn)}</dd></div>
        <div><dt>الموضع</dt><dd>${escapeHtml(structure.position)}</dd></div>
        <div><dt>العلاقة بتدفق الدم</dt><dd>${escapeHtml(structure.flow)}</dd></div>
      </dl>
      ${
        structure.related
          ? `<div class="control-group"><span class="control-label">روابط مرتبطة</span>
              <div class="continue-grid">
                ${structure.related
                  .map(
                    (link) =>
                      `<a class="continue-link" href="#${escapeHtml(link.path)}"><span>${escapeHtml(
                        link.label,
                      )}</span><span class="arrow" aria-hidden="true">←</span></a>`,
                  )
                  .join('')}
              </div></div>`
          : ''
      }
    </div>`;
}
