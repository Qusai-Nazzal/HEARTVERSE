import { FEATURE_CARDS } from '../app/navigation.js';
import { createModelViewer } from '../components/ModelViewer.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml } from '../utils/dom.js';

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <span class="eyebrow">Interactive Heart Laboratory</span>
          <h1 class="hero-title" id="hero-title">HEARTVERSE</h1>
          <p class="hero-ar">اكتشف. تعلّم. جرّب.</p>
          <p class="hero-lede">
            رحلة تفاعلية عبر القلب البشري: استكشف تشريحه ثلاثي الأبعاد، تابع دورة القلب وتدفق الدم،
            افهم الإشارة الكهربائية، وجرّب في مختبر افتراضي. كل شيء في مكان واحد.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/explore">ابدأ رحلتك — Start Your Journey</a>
            <button class="btn btn-secondary" type="button" data-action="jump-sections">استكشف الأقسام</button>
          </div>
          <p class="hero-note">
            <span aria-hidden="true">⚠</span>
            نماذج وأصوات وقيم تعليمية مبسّطة — ليست أداة تشخيص أو علاج.
          </p>
        </div>
        <div class="hero-visual" id="hero-viewer" aria-label="نموذج ثلاثي الأبعاد للقلب الخارجي"></div>
      </section>

      <section class="section" aria-labelledby="what-title">
        <div class="section-head">
          <div>
            <h2 id="what-title">ماذا ستستكشف؟</h2>
            <p class="muted small mb-0">تسعة مسارات مترابطة تُكوّن رحلة تعلّم واحدة.</p>
          </div>
        </div>
        <div class="grid grid-3" id="explore-sections">
          ${FEATURE_CARDS.map(
            (card) => `
            <a class="feature-card" href="#${card.path}">
              <span class="fc-index">${escapeHtml(card.index)}</span>
              <span class="fc-icon" aria-hidden="true">${card.icon}</span>
              <h3>${escapeHtml(card.ar)}</h3>
              <p class="english-term">${escapeHtml(card.en)}</p>
              <p>${escapeHtml(card.desc)}</p>
              <span class="fc-cta">افتح القسم ←</span>
            </a>`,
          ).join('')}
        </div>
      </section>

      <section class="section">
        <div class="card card--glass" style="padding:var(--space-6)">
          <div class="grid grid-sidebar" style="align-items:center">
            <div>
              <span class="eyebrow" style="font-family:var(--font-latin);font-size:var(--fs-xs);letter-spacing:.2em;color:var(--color-accent-deep);font-weight:800">ONE HEARTBEAT</span>
              <h2 class="mt-3">نبضة واحدة، أجهزة متعددة</h2>
              <p class="muted">
                نبضة القلب ليست حدثًا واحدًا؛ إنها تنسيق بين النشاط الكهربائي، والانقباض العضلي، وضغوط
                الدم وتدفقه، والأصوات الناتجة عن إغلاق الصمامات. شاهد هذه الطبقات الأربع على خط زمني واحد.
              </p>
              <a class="btn btn-dark" href="#/one-heartbeat">شاهد التزامن بين الأجهزة</a>
            </div>
            <div class="track-grid" aria-hidden="true">
              ${[
                ['كهربائي', 'Electrical', '#42C8E8', '10%', '38%'],
                ['ميكانيكي', 'Mechanical', '#E45D68', '24%', '46%'],
                ['ديناميكي', 'Hemodynamic', '#4D91B8', '30%', '40%'],
                ['صوتي', 'Acoustic', '#C98A1A', '23%', '3%'],
              ]
                .map(
                  ([ar, en, color, left, width]) => `
                <div class="track">
                  <span class="track-name">${ar}<span class="en">${en}</span></span>
                  <span class="track-lane"><span class="track-event" style="inset-inline-start:${left};width:${width};background:${color}"></span></span>
                </div>`,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="note note--warning">
          <span class="note-icon" aria-hidden="true">⚠</span>
          <p><strong>إخلاء مسؤولية تعليمي:</strong> HEARTVERSE مشروع تعليمي مدرسي. النماذج ثلاثية الأبعاد مبسّطة، والأصوات اصطناعية تعليمية، والقيم المعروضة توضيحية وليست قياسات سريرية أو توصيات طبية.</p>
        </div>
      </section>

      ${continueLearning([
        { label: 'ابدأ بالتشريح ثلاثي الأبعاد', path: '/explore' },
        { label: 'شاهد دورة القلب', path: '/cardiac-cycle' },
        { label: 'جرّب مختبر القلب', path: '/cardiolab' },
      ])}
    </div>
  `;

  root.querySelector('[data-action="jump-sections"]').addEventListener('click', () => {
    root.querySelector('#explore-sections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  let viewer = null;
  let elapsed = 0;
  viewer = createModelViewer({
    mount: root.querySelector('#hero-viewer'),
    label: 'القلب — نموذج تعليمي مبسّط',
    hint: 'اسحب للدوران · مرّر للتكبير · نموذج مبسّط',
    autoRotate: false,
    build: () => {
      const heart = createHeartModel({ mode: 'external', detail: true });
      heart.group.rotation.y = -0.2;
      return {
        group: heart.group,
        dispose: () => heart.dispose(),
        update: (delta) => {
          elapsed += delta;
          heart.group.rotation.y = -0.2 + Math.sin(elapsed * 0.45) * 0.16;
          heart.group.position.y = -0.05 + Math.sin(elapsed * 1.7) * 0.012;
          const pulse = 1 + Math.sin(elapsed * 1.7) * 0.012;
          heart.group.scale.setScalar(pulse);
        },
      };
    },
  });

  return () => {
    if (viewer) viewer.dispose();
  };
}
