import { createModelViewer } from '../components/ModelViewer.js';
import { createConditionScene } from '../scenes/conditionScene.js';
import { createAudioPlayer } from '../components/AudioPlayer.js';
import { HEART_CONDITIONS, CONDITION_BY_ID } from '../data/heartConditions.js';
import { SOUND_PRESETS, createHeartSoundSynth } from '../simulations/heartAudio.js';
import { ecgSampleAt } from '../simulations/electricalSignal.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'أمراض القلب',
        en: 'Heart Conditions',
        lede: 'مقارنات تعليمية مبسّطة بين الحالة الطبيعية وخمس حالات قلبية. الصفحة للفهم العام فقط — وليست للتشخيص أو تقييم الخطر الشخصي.',
        breadcrumbLabel: 'أمراض القلب',
      })}

      <div class="note note--danger mb-4">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p><strong>ليست أداة تشخيص:</strong> هذه النماذج والمقارنات توضيحية ومبسّطة جدًا. لا تستخدم هذه الصفحة لاستنتاج إصابتك أو خطرك الشخصي، ولا لتقييم أي عرض. راجع مختصًا للرعاية الطبية.</p>
      </div>

      <ul class="condition-selector" role="group" aria-label="اختيار حالة قلبية">
        ${HEART_CONDITIONS.map(
          (condition, index) => `
          <li><button type="button" data-condition="${condition.id}" aria-pressed="${index === 0}">
            <span aria-hidden="true">${condition.icon}</span> ${escapeHtml(condition.ar)}
            <span class="english-term">${escapeHtml(condition.en)}</span>
          </button></li>`,
        ).join('')}
      </ul>

      <div class="grid grid-sidebar">
        <div>
          <div id="condition-viewer"></div>
          <p class="small muted mt-3 mb-0">
            مقارنة ثلاثية الأبعاد تعليمية: يسار/يمين (الوضع الطبيعي مقابل الحالة). النموذج مبسّط ولا يمثّل
            درجة إصابة حقيقية.
          </p>
        </div>
        <aside class="card panel" aria-labelledby="condition-title">
          <div class="panel-head">
            <h2 id="condition-title">—</h2>
            <span class="badge badge--danger" id="condition-badge">حالة</span>
          </div>
          <div class="panel-body">
            <p class="muted small mb-2" id="condition-en"></p>
            <p id="condition-summary"></p>
            <dl class="meta-list">
              <div><dt>الآلية</dt><dd id="condition-mechanism"></dd></div>
              <div><dt>تأثيرها على التدفق</dt><dd id="condition-effect"></dd></div>
            </dl>
            <div class="continue-grid mt-4" id="condition-links"></div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="compare-title">
        <h2 id="compare-title">مقارنة مباشرة</h2>
        <div class="compare-grid">
          <div class="compare-cell">
            <div class="compare-title">الوضع الطبيعي</div>
            <div class="compare-body">
              <p class="small mb-0" id="normal-text">التدفق يمر عبر صمام/وعاء طبيعي نسبيًا مع فتح وإغلاق مناسبين.</p>
            </div>
          </div>
          <div class="compare-cell">
            <div class="compare-title" id="condition-compare-title">الحالة</div>
            <div class="compare-body">
              <p class="small mb-0" id="condition-compare-text"></p>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="arrhythmia-panel" hidden aria-labelledby="arrhythmia-title">
        <div class="card">
          <h2 id="arrhythmia-title">أمثلة ECG تعليمية</h2>
          <p class="muted small">الفرق بين تغيّر الانتظام وتغيّر المعدل. الرسوم توضيحية مولّدة، وليست تشخيصًا.</p>
          <canvas class="ecg-canvas" id="arrhythmia-ecg" role="img" aria-label="مقارنة تخطيط قلب منتظم وغير منتظم"></canvas>
          <div class="legend mt-3">
            <span class="legend-item"><span class="swatch" style="background:#2F9E74"></span> نظم منتظم (توضيحي)</span>
            <span class="legend-item"><span class="swatch" style="background:#E45D68"></span> فواصل غير منتظمة (توضيحي)</span>
          </div>
        </div>
      </section>

      <section class="section" id="murmur-panel" hidden aria-labelledby="murmur-sound-title">
        <div class="grid grid-sidebar">
          <div id="murmur-audio"></div>
          <div class="card">
            <h2 id="murmur-sound-title">اللغط القلبي</h2>
            <p>اللغط صوت إضافي يرتبط غالبًا بتدفق مضطرب، وقد يرافق تضيّقًا أو قصورًا في الصمام. الصوت هنا اصطناعي تعليمي.</p>
            <a class="btn btn-sm btn-ghost" href="#/heart-sounds">اذهب إلى مكتبة أصوات القلب</a>
          </div>
        </div>
      </section>

      <div class="note note--warning mt-5">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p>لا تقدّم HEARTVERSE تشخيصًا أو توصية علاجية أو تقييم خطر. جميع الأوصاف مبسّطة لأهداف تعليمية.</p>
      </div>

      ${continueLearning([
        { label: 'شاهد الصمامات في الدورة', path: '/cardiac-cycle' },
        { label: 'اسمع S1 و S2 واللغط', path: '/heart-sounds' },
        { label: 'جرّب مقاومة التدفق', path: '/cardiolab' },
      ])}
    </div>
  `;

  const selectorButtons = Array.from(root.querySelectorAll('[data-condition]'));
  const viewerMount = root.querySelector('#condition-viewer');
  const titleEl = root.querySelector('#condition-title');
  const badgeEl = root.querySelector('#condition-badge');
  const enEl = root.querySelector('#condition-en');
  const summaryEl = root.querySelector('#condition-summary');
  const mechanismEl = root.querySelector('#condition-mechanism');
  const effectEl = root.querySelector('#condition-effect');
  const linksEl = root.querySelector('#condition-links');
  const compareTitleEl = root.querySelector('#condition-compare-title');
  const compareTextEl = root.querySelector('#condition-compare-text');
  const arrhythmiaPanel = root.querySelector('#arrhythmia-panel');
  const arrhythmiaEcg = root.querySelector('#arrhythmia-ecg');
  const murmurPanel = root.querySelector('#murmur-panel');

  const synth = createHeartSoundSynth();
  let murmurPlayer = null;
  let viewer = null;
  let currentCondition = null;

  function drawArrhythmiaEcg() {
    const ctx = arrhythmiaEcg.getContext('2d');
    const rect = arrhythmiaEcg.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    arrhythmiaEcg.width = Math.max(1, Math.floor(rect.width * dpr));
    arrhythmiaEcg.height = Math.max(1, Math.floor(rect.height * dpr));
    const width = arrhythmiaEcg.width;
    const height = arrhythmiaEcg.height;
    ctx.fillStyle = '#0f2537';
    ctx.fillRect(0, 0, width, height);

    const drawTrace = (baseline, irregular, color) => {
      ctx.beginPath();
      let x = 0;
      while (x <= width) {
        const progress = x / width;
        let localProgress;
        if (!irregular) {
          localProgress = (progress * 3) % 1;
        } else {
          const wobble = Math.sin(progress * 19) * 0.18 + Math.sin(progress * 7) * 0.12;
          localProgress = (progress * 3 + wobble) % 1;
        }
        const y = baseline - ecgSampleAt(localProgress) * height * 0.22;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += 1;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.4, dpr * 1.1);
      ctx.stroke();
    };

    drawTrace(height * 0.3, false, '#2F9E74');
    drawTrace(height * 0.72, true, '#E45D68');
    ctx.font = `${Math.max(11, dpr * 10)}px "Segoe UI", sans-serif`;
    ctx.fillStyle = '#8fd9b6';
    ctx.fillText('منتظم', 8, height * 0.12);
    ctx.fillStyle = '#f3a6ac';
    ctx.fillText('غير منتظم', 8, height * 0.54);
  }

  let arrhythmiaObserver = null;

  function showCondition(id) {
    const condition = CONDITION_BY_ID[id];
    if (!condition) return;
    currentCondition = id;

    selectorButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.condition === id));
    });

    titleEl.textContent = condition.ar;
    enEl.textContent = condition.en;
    badgeEl.textContent = condition.en;
    summaryEl.textContent = condition.summary;
    mechanismEl.textContent = condition.mechanism;
    effectEl.textContent = condition.effect;
    compareTitleEl.textContent = condition.ar;
    compareTextEl.textContent = condition.summary;
    linksEl.innerHTML = condition.links
      .map(
        (link) =>
          `<a class="continue-link" href="#${link.path}"><span>${escapeHtml(link.label)}</span><span class="arrow" aria-hidden="true">←</span></a>`,
      )
      .join('');

    arrhythmiaPanel.hidden = !condition.ecg;
    murmurPanel.hidden = id !== 'murmur';

    if (condition.ecg) {
      if (arrhythmiaObserver) arrhythmiaObserver.disconnect();
      arrhythmiaObserver = new ResizeObserver(drawArrhythmiaEcg);
      arrhythmiaObserver.observe(arrhythmiaEcg);
      drawArrhythmiaEcg();
    }

    if (murmurPlayer) {
      murmurPlayer.destroy();
      murmurPlayer = null;
    }
    const murmurMount = root.querySelector('#murmur-audio');
    if (id === 'murmur') {
      murmurPlayer = createAudioPlayer({
        mount: murmurMount,
        synth,
        preset: SOUND_PRESETS.murmur,
        note: 'مثال توضيحي للحالة',
      });
    } else {
      murmurMount.innerHTML = '';
    }

    if (viewer) {
      viewer.dispose();
      viewer = null;
    }
    viewer = createModelViewer({
      mount: viewerMount,
      label: `مقارنة: ${condition.ar} — نموذج تعليمي`,
      hint: 'اسحب للدوران · مرّر للتكبير · قارن الطبيعي بالحالة',
      heightClass: 'viewer--tall',
      build: () => {
        const scene = createConditionScene(id);
        return {
          group: scene.group,
          update: (delta) => scene.update(delta),
          dispose: () => scene.dispose(),
        };
      },
    });

    announce(`الحالة: ${condition.ar}`);
  }

  selectorButtons.forEach((button) => {
    button.addEventListener('click', () => showCondition(button.dataset.condition));
  });

  showCondition('stenosis');

  return () => {
    if (arrhythmiaObserver) arrhythmiaObserver.disconnect();
    if (viewer) viewer.dispose();
    if (murmurPlayer) murmurPlayer.destroy();
    synth.dispose();
    currentCondition = null;
  };
}
