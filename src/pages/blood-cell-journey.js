import { createModelViewer } from '../components/ModelViewer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { createBloodJourneyScene } from '../scenes/bloodJourneyScene.js';
import { BLOOD_JOURNEY_STATIONS, BLOOD_JOURNEY_TOTAL } from '../data/bloodJourney.js';
import {
  stationAtProgress,
  progressForStationIndex,
  stationIndexAtProgress,
} from '../simulations/bloodJourney.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

const JOURNEY_SECONDS = 34;

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'رحلة خلية الدم الحمراء',
        en: 'Follow a Red Blood Cell',
        lede: 'تتبّع خلية دم حمراء واحدة عبر الدورة الرئوية والجهازية بين 15 محطة، من أنسجة الجسم إلى الرئتين ثم عودتها.',
        breadcrumbLabel: 'رحلة خلية الدم',
      })}

      <div class="grid grid-sidebar">
        <div>
          <div id="journey-viewer"></div>
          <div class="card mt-4">
            <div id="journey-controls"></div>
            <div class="toolbar mt-3">
              <button type="button" class="btn btn-ghost btn-sm" data-act="prev">→ المحطة السابقة</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="next">المحطة التالية ←</button>
              <label class="switch-row" style="margin-inline-start:auto;gap:.5rem;padding:0">
                <span class="small">التوقف عند كل محطة</span>
                <span class="switch">
                  <input type="checkbox" id="stop-at-station" checked aria-label="التوقف عند كل محطة" />
                  <span class="track" aria-hidden="true"></span>
                </span>
              </label>
            </div>
          </div>
          <div class="note note--info mt-3">
            <span class="note-icon" aria-hidden="true">🎨</span>
            <p><strong>ملاحظة علمية عن اللون:</strong> اللون الأزرق اصطلاح تعليمي لتمييز الدم الأقل تشبعًا بالأكسجين؛ فالدم البشري ليس أزرق في الحقيقة.</p>
          </div>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="station-title">
            <div class="panel-head">
              <h2 id="station-title">المحطة <span id="station-counter">1 / 15</span></h2>
              <span class="badge" id="station-oxygen">—</span>
            </div>
            <div class="panel-body">
              <h3 id="station-ar" class="mb-0">أنسجة الجسم</h3>
              <p class="muted small" id="station-en">Body Tissues</p>
              <p id="station-desc"></p>
              <div class="note note--info">
                <span class="note-icon" aria-hidden="true">⇄</span>
                <p id="station-exchange"></p>
              </div>
            </div>
          </div>

          <div class="card" aria-labelledby="route-title">
            <h3 id="route-title">محطات المسار بالترتيب</h3>
            <ol class="station-list" id="station-list">
              ${BLOOD_JOURNEY_STATIONS.map(
                (station, index) => `
                <li>
                  <button type="button" data-station="${index}">
                    <span class="station-num">${index + 1}</span>
                    <span>${escapeHtml(station.ar)}</span>
                  </button>
                </li>`,
              ).join('')}
            </ol>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="exchange-title">
        <h2 id="exchange-title">تبادل الغازات</h2>
        <p class="muted small">رسم توضيحي متحرك مبسّط. الأسهم تُظهر اتجاه انتقال الغازات، وليست صورة تشريحية دقيقة.</p>
        <div class="exchange-grid">
          <div class="exchange-card" id="exchange-lungs">
            <div class="exchange-head"><strong>في الرئتين</strong><span class="badge badge--rich">أكسجة</span></div>
            <div class="exchange-diagram" aria-hidden="true">
              <span class="exchange-alveolus"></span>
              <span class="exchange-capillary"></span>
              <span class="exchange-dot exchange-dot--o2" style="--delay:0s">O₂</span>
              <span class="exchange-dot exchange-dot--co2" style="--delay:.8s">CO₂</span>
            </div>
            <p class="small">ينتشر الأكسجين من الحويصلات إلى الدم، وينتشر ثاني أكسيد الكربون من الدم إلى الحويصلات ليُطرح مع الزفير.</p>
          </div>
          <div class="exchange-card" id="exchange-tissues">
            <div class="exchange-head"><strong>في أنسجة الجسم</strong><span class="badge badge--low">تسليم الأكسجين</span></div>
            <div class="exchange-diagram" aria-hidden="true">
              <span class="exchange-alveolus exchange-alveolus--cell"></span>
              <span class="exchange-capillary"></span>
              <span class="exchange-dot exchange-dot--o2 exchange-dot--out" style="--delay:0s">O₂</span>
              <span class="exchange-dot exchange-dot--co2 exchange-dot--in" style="--delay:.8s">CO₂</span>
            </div>
            <p class="small">ينتشر الأكسجين من الدم إلى الخلايا، بينما يدخل ثاني أكسيد الكربون من الخلايا إلى الدم.</p>
          </div>
        </div>
      </section>

      ${continueLearning([
        { label: 'شاهد دورة القلب كاملة', path: '/cardiac-cycle' },
        { label: 'استكشف الغرف والصمامات', path: '/explore' },
        { label: 'جرّب مختبر القلب', path: '/cardiolab' },
      ])}
    </div>
  `;

  const counterEl = root.querySelector('#station-counter');
  const oxygenEl = root.querySelector('#station-oxygen');
  const arEl = root.querySelector('#station-ar');
  const enEl = root.querySelector('#station-en');
  const descEl = root.querySelector('#station-desc');
  const exchangeEl = root.querySelector('#station-exchange');
  const listButtons = Array.from(root.querySelectorAll('[data-station]'));
  const stopToggle = root.querySelector('#stop-at-station');
  const exchangeLungs = root.querySelector('#exchange-lungs');
  const exchangeTissues = root.querySelector('#exchange-tissues');

  const state = {
    progress: 0,
    playing: false,
    speed: 1,
    stationIndex: -1,
    scene: null,
  };

  const controls = createSimulationControls({
    mount: root.querySelector('#journey-controls'),
    initialSpeed: 1,
    onToggle(playing) {
      state.playing = playing;
    },
    onRestart() {
      state.progress = 0;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(0);
      setStation(0, true);
      announce('أُعيدت الرحلة إلى المحطة الأولى');
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onScrub(progress) {
      state.progress = progress;
      updateStationFromProgress(true);
    },
  });

  function oxygenBadgeClass(oxygen) {
    return oxygen === 'rich' ? 'badge badge--rich' : 'badge badge--low';
  }

  function setStation(index, force = false) {
    const station = BLOOD_JOURNEY_STATIONS[index];
    if (!station) return;
    state.stationIndex = index;
    counterEl.textContent = `${index + 1} / ${BLOOD_JOURNEY_TOTAL}`;
    oxygenEl.textContent = station.oxygen === 'rich' ? 'دم مؤكسج' : 'دم أقل تشبعًا';
    oxygenEl.className = oxygenBadgeClass(station.oxygen);
    arEl.textContent = station.ar;
    enEl.textContent = station.en;
    descEl.textContent = station.description;
    exchangeEl.textContent = station.exchange;
    listButtons.forEach((button, buttonIndex) => {
      if (buttonIndex === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    if (state.scene) state.scene.setStation(index);

    exchangeLungs.classList.toggle('is-active', station.id === 'lung-capillaries');
    exchangeTissues.classList.toggle(
      'is-active',
      station.id === 'body-tissues' || station.id === 'return-to-tissues',
    );

    if (force) announce(`المحطة ${index + 1}: ${station.ar}`);
  }

  function updateStationFromProgress(force = false) {
    const { index } = stationAtProgress(state.progress);
    if (index !== state.stationIndex || force) {
      setStation(index, force);
    }
    controls.setProgress(state.progress);
  }

  function goToStation(index) {
    const clamped = Math.min(BLOOD_JOURNEY_TOTAL - 1, Math.max(0, index));
    state.progress = progressForStationIndex(clamped);
    state.playing = false;
    controls.setPlaying(false);
    setStation(clamped, true);
    controls.setProgress(state.progress);
  }

  root.querySelector('[data-act="prev"]').addEventListener('click', () => {
    goToStation(state.stationIndex - 1);
  });
  root.querySelector('[data-act="next"]').addEventListener('click', () => {
    goToStation(state.stationIndex + 1);
  });

  listButtons.forEach((button) => {
    button.addEventListener('click', () => {
      goToStation(Number(button.dataset.station));
    });
  });

  stopToggle.addEventListener('change', () => {
    if (stopToggle.checked) announce('سيتم التوقف عند كل محطة أثناء التشغيل');
  });

  let viewer = null;
  viewer = createModelViewer({
    mount: root.querySelector('#journey-viewer'),
    label: 'خلية دم حمراء داخل وعاء شفاف — نموذج تعليمي',
    hint: 'اسحب للدوران · مرّر للتكبير',
    heightClass: 'viewer--tall',
    autoRotate: false,
    build: () => {
      const scene = createBloodJourneyScene();
      state.scene = scene;
      scene.group.rotation.y = -0.25;
      return {
        group: scene.group,
        update: (delta) => {
          if (state.playing) {
            const previousIndex = stationIndexAtProgress(state.progress);
            state.progress = (state.progress + (delta * state.speed) / JOURNEY_SECONDS) % 1;
            const newIndex = stationIndexAtProgress(state.progress);
            if (newIndex !== previousIndex) {
              if (stopToggle.checked) {
                state.progress = progressForStationIndex(newIndex);
                state.playing = false;
                controls.setPlaying(false);
                setStation(newIndex, true);
              } else if (newIndex !== state.stationIndex) {
                setStation(newIndex, true);
              }
            }
            controls.setProgress(state.progress);
          }
          scene.update(delta, state.progress);
        },
        dispose: () => scene.dispose(),
      };
    },
    onReady: () => {
      setStation(0, true);
      updateStationFromProgress(true);
    },
  });

  return () => {
    if (viewer) viewer.dispose();
    controls.destroy();
    state.scene = null;
  };
}
