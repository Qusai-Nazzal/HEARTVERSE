import * as THREE from 'three';
import { createModelViewer } from '../components/ModelViewer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { createConductionSystem } from '../scenes/conductionModel.js';
import {
  CONDUCTION_STRUCTURES,
  CONDUCTION_SEQUENCE,
  ECG_WAVES,
  ECG_NOTE,
} from '../data/conductionSystem.js';
import { ecgSampleAt, ecgWaveAt, conductionProgressAt } from '../simulations/electricalSignal.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

const CYCLE_SECONDS = 6;

const WAVE_CENTERS = { p: 0.13, qrs: 0.26, t: 0.49 };

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'القلب الكهربائي',
        en: 'The Electrical Heart',
        lede: 'من العقدة الجيبية الأذينية إلى ألياف بوركنجي: تابع مسار الإشارة الكهربائية داخل قلب ثلاثي الأبعاد، واربطها بموجات تخطيط القلب ECG.',
        breadcrumbLabel: 'القلب الكهربائي',
      })}

      <div class="grid grid-sidebar">
        <div>
          <div id="electrical-viewer"></div>
          <div class="card mt-4">
            <div id="electrical-controls"></div>
            <div class="toolbar mt-3">
              <span class="small muted">التركيب النشط الآن:</span>
              <span class="badge badge--electrical" id="active-structure">—</span>
            </div>
            <div class="progress mt-3"><span id="signal-progress" style="width:0%"></span></div>
            <p class="small muted mt-2 mb-0" id="mechanical-response">الكهربائي يسبق الاستجابة الميكانيكية.</p>
          </div>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="structures-title">
            <div class="panel-head">
              <h2 id="structures-title">مسار التوصيل</h2>
            </div>
            <div class="panel-body">
              <ol class="station-list" id="conduction-list">
                ${CONDUCTION_STRUCTURES.map(
                  (structure) => `
                  <li><button type="button" data-conduction="${structure.id}">
                    <span class="station-num">${structure.order}</span>
                    <span>${escapeHtml(structure.ar)}<span class="english-term" style="display:block">${escapeHtml(structure.en)}</span></span>
                  </button></li>`,
                ).join('')}
              </ol>
            </div>
          </div>

          <div class="card panel" aria-labelledby="conduction-info-title">
            <div class="panel-head"><h2 id="conduction-info-title">معلومات التركيب</h2></div>
            <div class="panel-body" id="conduction-info">
              <div class="empty-state"><p class="mb-0">اختر تركيبًا من القائمة أو انقر عليه في النموذج.</p></div>
            </div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="ecg-title">
        <div class="card">
          <div class="section-head">
            <div>
              <h2 id="ecg-title">تخطيط القلب الكهربائي (ECG)</h2>
              <p class="muted small mb-0">موجة توضيحية مولّدة. اضغط P أو QRS أو T لقراءة معناها.</p>
            </div>
            <div class="seg" role="group" aria-label="اختيار موجة ECG">
              ${ECG_WAVES.map(
                (wave) =>
                  `<button type="button" data-wave="${wave.id}" aria-pressed="false">${wave.en}</button>`,
              ).join('')}
            </div>
          </div>
          <canvas class="ecg-canvas" id="ecg-canvas" role="img" aria-label="تخطيط قلب توضيحي مع موجة P ومركب QRS وموجة T"></canvas>
          <div class="legend mt-3">
            <span class="legend-item"><span class="swatch" style="background:#2F9E74"></span> P — استقطاب الأذينين</span>
            <span class="legend-item"><span class="swatch" style="background:#E45D68"></span> QRS — استقطاب البطينين</span>
            <span class="legend-item"><span class="swatch" style="background:#4D91B8"></span> T — إعادة استقطاب البطينين</span>
          </div>
          <div class="note note--info mt-4" id="wave-explanation">
            <span class="note-icon" aria-hidden="true">ℹ</span>
            <p>اختر موجة لعرض معناها. تذكّر أن ECG تسجيل كهربائي، وليس قياسًا مباشرًا للانقباض الميكانيكي أو الضغط أو تدفق الدم.</p>
          </div>
          <div class="note note--warning mt-3">
            <span class="note-icon" aria-hidden="true">⚠</span>
            <p>${escapeHtml(ECG_NOTE)}</p>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="sequence-title">
        <h2 id="sequence-title">تسلسل الإشارة</h2>
        <ol class="card" style="padding-inline-start:2.4rem">
          ${CONDUCTION_SEQUENCE.map((step) => `<li class="mb-2">${escapeHtml(step)}</li>`).join('')}
        </ol>
      </section>

      ${continueLearning([
        { label: 'شاهد الاستجابة الميكانيكية', path: '/one-heartbeat' },
        { label: 'شاهد دورة القلب', path: '/cardiac-cycle' },
        { label: 'اختبر معرفتك بالكهرباء', path: '/challenge' },
      ])}
    </div>
  `;

  const activeEl = root.querySelector('#active-structure');
  const progressBar = root.querySelector('#signal-progress');
  const mechanicalEl = root.querySelector('#mechanical-response');
  const infoEl = root.querySelector('#conduction-info');
  const ecgCanvas = root.querySelector('#ecg-canvas');
  const waveExplanation = root.querySelector('#wave-explanation');
  const listButtons = Array.from(root.querySelectorAll('[data-conduction]'));
  const waveButtons = Array.from(root.querySelectorAll('[data-wave]'));

  const state = {
    progress: 0,
    playing: false,
    speed: 1,
    activeId: null,
    selectedWave: null,
    conduction: null,
    heart: null,
    raycaster: null,
    pointer: null,
    removeCanvasListeners: null,
    drawEcg: null,
  };

  function renderStructureInfo(id) {
    const structure = CONDUCTION_STRUCTURES.find((item) => item.id === id);
    if (!structure) return;
    infoEl.innerHTML = `
      <div class="info-panel">
        <div class="ip-head">
          <p class="ip-ar mb-0">${escapeHtml(structure.ar)}</p>
          <span class="ip-en">${escapeHtml(structure.en)}</span>
        </div>
        <span class="badge badge--electrical">الترتيب ${structure.order} في المسار</span>
        <dl class="meta-list">
          <div><dt>الوظيفة</dt><dd>${escapeHtml(structure.fn)}</dd></div>
          <div><dt>ملاحظة</dt><dd>${escapeHtml(structure.detail)}</dd></div>
        </dl>
      </div>`;
    listButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.conduction === id));
    });
  }

  listButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.conduction;
      renderStructureInfo(id);
      if (state.conduction) state.conduction.setActive(id);
      announce(`تركيب التوصيل: ${id}`);
    });
  });

  function renderWaveExplanation(waveId) {
    const wave = ECG_WAVES.find((item) => item.id === waveId);
    if (!wave) return;
    waveExplanation.innerHTML = `
      <span class="note-icon" aria-hidden="true" style="color:${wave.color}">${wave.en.split(' ')[0]}</span>
      <p><strong>${escapeHtml(wave.ar)} (${escapeHtml(wave.en)}):</strong> ${escapeHtml(
        wave.meaning,
      )}<br />${escapeHtml(wave.detail)}</p>`;
    waveButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.wave === waveId));
    });
    waveButtons.forEach((button) => {
      button.style.background = button.dataset.wave === waveId ? wave.color : '';
      button.style.color = button.dataset.wave === waveId ? '#fff' : '';
    });
  }

  waveButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const waveId = button.dataset.wave;
      state.selectedWave = waveId;
      state.progress = WAVE_CENTERS[waveId];
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(state.progress);
      renderWaveExplanation(waveId);
      if (state.drawEcg) state.drawEcg();
      announce(`موجة ${waveId}`);
    });
  });

  const controls = createSimulationControls({
    mount: root.querySelector('#electrical-controls'),
    initialSpeed: 1,
    onToggle(playing) {
      state.playing = playing;
    },
    onRestart() {
      state.progress = 0;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(0);
      state.selectedWave = null;
      if (state.conduction) state.conduction.reset();
      if (state.drawEcg) state.drawEcg();
      announce('أُعيدت الإشارة الكهربائية إلى البداية');
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onScrub(progress) {
      state.progress = progress;
      state.selectedWave = null;
      if (state.drawEcg) state.drawEcg();
    },
  });

  function describeMechanical(progress) {
    const wave = ecgWaveAt(progress);
    if (wave === 'p') return 'استقطاب أذيني (P) ← يتبعه انقباض الأذينين.';
    if (wave === 'qrs') return 'استقطاب بطيني (QRS) ← يتبعه انقباض البطينين.';
    if (wave === 't') return 'إعادة استقطاب البطينين (T) ← ارتخاء وامتلاء.';
    return 'فترة بين الموجات: الإشارة تنتقل أو القلب في طور ميكانيكي آخر.';
  }

  function setupEcgDrawing() {
    const ctx2d = ecgCanvas.getContext('2d');

    function resize() {
      const rect = ecgCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ecgCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      ecgCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      draw();
    }

    function draw() {
      const width = ecgCanvas.width;
      const height = ecgCanvas.height;
      const mid = height / 2;
      const amplitude = height * 0.34;

      ctx2d.fillStyle = '#0f2537';
      ctx2d.fillRect(0, 0, width, height);

      ctx2d.strokeStyle = 'rgba(66,200,232,0.14)';
      ctx2d.lineWidth = 1;
      for (let i = 1; i < 20; i += 1) {
        const x = (width / 20) * i;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x, height);
        ctx2d.stroke();
      }
      for (let i = 1; i < 8; i += 1) {
        const y = (height / 8) * i;
        ctx2d.beginPath();
        ctx2d.moveTo(0, y);
        ctx2d.lineTo(width, y);
        ctx2d.stroke();
      }

      const highlightWave = state.selectedWave || ecgWaveAt(state.progress);
      if (highlightWave) {
        const wave = ECG_WAVES.find((item) => item.id === highlightWave);
        if (wave) {
          ctx2d.fillStyle = `${wave.color}26`;
          ctx2d.fillRect(wave.range[0] * width, 0, (wave.range[1] - wave.range[0]) * width, height);
        }
      }

      ctx2d.beginPath();
      for (let i = 0; i <= width; i += 1) {
        const t = i / width;
        const x = i;
        const y = mid - ecgSampleAt(t) * amplitude;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.strokeStyle = '#42c8e8';
      ctx2d.lineWidth = Math.max(1.6, (window.devicePixelRatio || 1) * 1.2);
      ctx2d.stroke();

      ctx2d.font = `${Math.max(11, (window.devicePixelRatio || 1) * 10)}px "Segoe UI", sans-serif`;
      for (const wave of ECG_WAVES) {
        ctx2d.fillStyle = wave.color;
        const labelX = ((wave.range[0] + wave.range[1]) / 2) * width;
        ctx2d.fillText(wave.en.split(' ')[0], labelX - 8, height * 0.18);
      }

      const x = state.progress * width;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, height);
      ctx2d.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();
    }

    state.drawEcg = draw;
    const observer = new ResizeObserver(resize);
    observer.observe(ecgCanvas);
    resize();
    return () => observer.disconnect();
  }

  let viewer = null;
  viewer = createModelViewer({
    mount: root.querySelector('#electrical-viewer'),
    label: 'جهاز التوصيل الكهربائي — نموذج تعليمي',
    hint: 'اسحب للدوران · مرّر للتكبير · انقر تركيبًا',
    heightClass: 'viewer--tall',
    autoRotate: false,
    build: () => {
      const heart = createHeartModel({ mode: 'cutaway', detail: true });
      heart.group.position.y = -0.15;
      heart.group.scale.setScalar(0.96);
      const conduction = createConductionSystem();
      state.heart = heart;
      state.conduction = conduction;
      const wrapper = new THREE.Group();
      wrapper.add(heart.group);
      wrapper.add(conduction.group);

      return {
        group: wrapper,
        update: (delta) => {
          if (state.playing) {
            state.progress = (state.progress + (delta * state.speed) / CYCLE_SECONDS) % 1;
            controls.setProgress(state.progress);
          }
          const signalT = conductionProgressAt(state.progress);
          const current = conduction.setProgress(signalT);
          conduction.showPulse(signalT > 0.001);

          progressBar.style.width = `${(signalT * 100).toFixed(0)}%`;
          mechanicalEl.textContent = describeMechanical(state.progress);
          if (current !== state.activeId) {
            state.activeId = current;
            const structure = CONDUCTION_STRUCTURES.find((item) => item.id === current);
            activeEl.textContent = structure ? structure.ar : '—';
          }
          if (state.drawEcg) state.drawEcg();
        },
        dispose: () => {
          heart.dispose();
          conduction.dispose();
        },
      };
    },
    onReady: ({ api }) => {
      state.raycaster = new THREE.Raycaster();
      state.pointer = new THREE.Vector2();
      const removeEcgObserver = setupEcgDrawing();

      const canvas = api.renderer.domElement;
      let down = null;
      const onPointerDown = (event) => {
        down = { x: event.clientX, y: event.clientY };
      };
      const onPointerUp = (event) => {
        if (!down) return;
        const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
        down = null;
        if (moved > 6) return;
        const rect = canvas.getBoundingClientRect();
        state.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        state.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        state.raycaster.setFromCamera(state.pointer, api.camera);
        const hits = state.raycaster.intersectObjects(state.conduction.group.children, true);
        if (hits.length) {
          const id = hits[0].object.userData.anatomyId;
          if (id) {
            renderStructureInfo(id);
            state.conduction.setActive(id);
          }
        }
      };
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointerup', onPointerUp);

      state.removeCanvasListeners = () => {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerup', onPointerUp);
        removeEcgObserver();
      };

      renderStructureInfo('sa-node');
    },
  });

  return () => {
    if (state.removeCanvasListeners) state.removeCanvasListeners();
    if (viewer) viewer.dispose();
    controls.destroy();
    state.conduction = null;
    state.heart = null;
  };
}
