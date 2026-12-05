import * as THREE from 'three';
import { createModelViewer } from '../components/ModelViewer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { createLineChart } from '../components/ChartPanel.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { createVesselScene } from '../scenes/vesselScene.js';
import { timeBetweenBeats, clampHeartRate } from '../simulations/heartRate.js';
import { cardiacOutput, cardiacOutputSeries, mlPerMinToLPerMin } from '../simulations/cardiacOutput.js';
import { relativeResistance, relativeFlow, flowChangePercent } from '../simulations/flowResistance.js';
import {
  phaseAtProgress,
  CARDIAC_PHASES,
} from '../data/cardiacCycle.js';
import { chamberFactorsForPhase, valveStatesForPhase } from '../simulations/cardiacCycle.js';
import { ecgSampleAt, ecgWaveAt } from '../simulations/electricalSignal.js';
import {
  ventricularPressureAt,
  atrialPressureAt,
  describeMoment,
} from '../simulations/synchronizedHeartbeat.js';
import { createHeartSoundSynth } from '../simulations/heartAudio.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, formatNumber, announce } from '../utils/dom.js';

const TABS = [
  { id: 'hr', ar: 'معدل القلب', en: 'Heart Rate' },
  { id: 'co', ar: 'النتاج القلبي', en: 'Cardiac Output' },
  { id: 'flow', ar: 'ضغط الدم ومقاومة التدفق', en: 'Pressure & Resistance' },
  { id: 'sync', ar: 'الكهربائي والانقباض', en: 'Electrical & Contraction' },
];

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'مختبر القلب',
        en: 'CardioLab',
        lede: 'أربع تجارب فسيولوجية تفاعلية: غيّر المتغيرات وشاهد الحسابات والرسوم والرسوم ثلاثية الأبعاد تتحدث فورًا. كل القيم تعليمية وليست قياسات سريرية.',
        breadcrumbLabel: 'مختبر القلب',
      })}

      <div class="note note--warning mb-4">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p>جميع القيم والنتائج هنا أمثلة تعليمية توضيحية. لا تُستخدم لتشخيص حالة أو تقييم شخص، وليست نطاقات طبية عالمية.</p>
      </div>

      <div class="tabs" role="tablist" aria-label="تجارب مختبر القلب">
        ${TABS.map(
          (tab, index) => `
          <button class="tab" type="button" role="tab" id="tab-${tab.id}"
            aria-controls="panel-${tab.id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">
            ${tab.ar} <span class="english-term">${tab.en}</span>
          </button>`,
        ).join('')}
      </div>

      <section class="tab-panel" id="panel-hr" role="tabpanel" aria-labelledby="tab-hr">
        <div class="grid grid-sidebar">
          <div class="card">
            <h2>معدل ضربات القلب</h2>
            <p class="muted small">غيّر معدل القلب وشاهد الزمن بين النبضات، وسرعة نبض النموذج تتغير معه.</p>
            <div class="control-group mt-4">
              <label class="control-label" for="hr-range">معدل القلب <span class="value" id="hr-value">75 BPM</span></label>
              <input type="range" id="hr-range" min="40" max="180" step="1" value="75" />
            </div>
            <div class="stat-grid mt-4">
              <div class="stat stat--rich">
                <span class="stat-label">الزمن بين النبضات T</span>
                <span class="stat-value" id="hr-t">0.80</span>
                <span class="stat-unit">ثانية</span>
              </div>
              <div class="stat stat--low">
                <span class="stat-label">نبضات في الثانية</span>
                <span class="stat-value" id="hr-bps">1.25</span>
                <span class="stat-unit">نبضة/ث</span>
              </div>
            </div>
            <div class="formula mt-4">T = 60 / HR = 60 / <span class="hl" id="hr-formula-hr">75</span> = <span class="hl" id="hr-formula-t">0.80</span> s</div>
            <p class="formula-note mt-2">T بالثواني، HR في نبضة/دقيقة. القيم للتوضيح التعليمي.</p>
          </div>
          <div class="card center" style="display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:320px">
            <div class="pulse-heart" id="pulse-heart" aria-hidden="true">❤</div>
            <p class="mt-4 mb-0"><strong>نبضة كل <span id="pulse-interval">0.80</span> ثانية</strong></p>
            <p class="small muted">سرعة النبض البصري مرتبطة بـ HR.</p>
          </div>
        </div>
      </section>

      <section class="tab-panel" id="panel-co" role="tabpanel" aria-labelledby="tab-co" hidden>
        <div class="grid grid-sidebar">
          <div class="card">
            <h2>حجم الضربة والنتاج القلبي</h2>
            <p class="muted small">حجم الضربة SV هو حجم الدم الذي يضخه بطين واحد في نبضة، والنتاج القلبي CO هو الحجم في الدقيقة.</p>
            <div class="control-group mt-4">
              <label class="control-label" for="co-hr">HR <span class="value" id="co-hr-value">75 BPM</span></label>
              <input type="range" id="co-hr" min="40" max="180" step="1" value="75" />
            </div>
            <div class="control-group">
              <label class="control-label" for="co-sv">SV <span class="value" id="co-sv-value">70 mL</span></label>
              <input type="range" id="co-sv" min="30" max="130" step="1" value="70" />
            </div>
            <div class="stat-grid mt-4">
              <div class="stat stat--rich">
                <span class="stat-label">النتاج القلبي CO</span>
                <span class="stat-value" id="co-ml">5250</span>
                <span class="stat-unit">mL/min</span>
              </div>
              <div class="stat stat--low">
                <span class="stat-label">باللترات</span>
                <span class="stat-value" id="co-l">5.25</span>
                <span class="stat-unit">L/min</span>
              </div>
            </div>
            <div class="formula mt-4">CO = HR × SV = <span class="hl" id="co-f-hr">75</span> × <span class="hl" id="co-f-sv">70</span> = <span class="hl" id="co-f-ml">5250</span> mL/min</div>
          </div>
          <div class="card">
            <div class="toolbar justify-between mb-3">
              <h3 class="mb-0">كيف يتغير CO؟</h3>
              <div class="seg" role="group" aria-label="متغير المحور الأفقي">
                <button type="button" data-co-var="hr" aria-pressed="true">حسب HR</button>
                <button type="button" data-co-var="sv" aria-pressed="false">حسب SV</button>
              </div>
            </div>
            <div class="chart-wrap"><canvas id="co-chart" aria-label="رسم الناتج القلبي"></canvas></div>
            <p class="small muted mt-3 mb-0">المحور Y: الناتج القلبي (L/min). النقطة الحالية محسوبة من قيم المتغيرين.</p>
          </div>
        </div>
      </section>

      <section class="tab-panel" id="panel-flow" role="tabpanel" aria-labelledby="tab-flow" hidden>
        <div class="grid grid-sidebar">
          <div>
            <div id="vessel-viewer"></div>
            <div class="card mt-4">
              <div class="control-group">
                <label class="control-label" for="flow-radius">نصف قطر التجويف <span class="value" id="flow-radius-value">100%</span></label>
                <input type="range" id="flow-radius" min="30" max="120" step="1" value="100" />
              </div>
              <div class="control-group">
                <label class="control-label" for="flow-pressure">فرق الضغط ΔP <span class="value" id="flow-pressure-value">100</span></label>
                <input type="range" id="flow-pressure" min="40" max="160" step="1" value="100" />
              </div>
            </div>
          </div>
          <aside class="grid gap-3" style="align-self:start">
            <div class="card">
              <h2>مقاومة التدفق</h2>
              <div class="stat-grid">
                <div class="stat"><span class="stat-label">المقاومة النسبية R</span><span class="stat-value" id="flow-r">1.00</span><span class="stat-unit">× الأساس</span></div>
                <div class="stat"><span class="stat-label">التدفق النسبي Q</span><span class="stat-value" id="flow-q">1.00</span><span class="stat-unit">× الأساس</span></div>
                <div class="stat"><span class="stat-label">التغير في التدفق</span><span class="stat-value" id="flow-change">0%</span></div>
              </div>
              <div class="formula mt-4">Q = ΔP / R &nbsp;·&nbsp; R ∝ 1 / r⁴</div>
              <p class="small muted mt-2" id="flow-explain"></p>
            </div>
            <div class="note note--info">
              <span class="note-icon" aria-hidden="true">ℹ</span>
              <p>هذا نموذج تدفق مبسّط: نغيّر نصف القطر وفرق الضغط فقط، مع ثبات الطول واللزوجة وعوامل أخرى. لا يتوقع النموذج ضغط دم شخص حقيقي أو يقيسه.</p>
            </div>
          </aside>
        </div>
      </section>

      <section class="tab-panel" id="panel-sync" role="tabpanel" aria-labelledby="tab-sync" hidden>
        <div class="grid grid-sidebar">
          <div>
            <div id="sync-viewer"></div>
            <div class="card mt-4">
              <div id="sync-controls"></div>
              <div class="toolbar mt-3">
                <label class="switch-row" style="gap:.5rem;padding:0">
                  <span class="small">تشغيل أصوات S1/S2</span>
                  <span class="switch"><input type="checkbox" id="sync-audio" aria-label="تشغيل أصوات S1/S2" /><span class="track" aria-hidden="true"></span></span>
                </label>
                <span class="badge" id="s1-badge">S1</span>
                <span class="badge" id="s2-badge">S2</span>
              </div>
            </div>
          </div>
          <aside class="grid gap-3" style="align-self:start">
            <div class="card">
              <h2>نبضة متزامنة</h2>
              <canvas class="ecg-canvas" id="sync-ecg" role="img" aria-label="ECG متزامن مع الانقباض"></canvas>
              <div class="mt-3">
                <div class="control-label"><span>ضغط البطين (توضيحي)</span><span class="value" id="vp-value">0.15</span></div>
                <div class="progress"><span id="vp-bar" style="width:15%"></span></div>
                <div class="control-label mt-2"><span>ضغط الأذين (توضيحي)</span><span class="value" id="ap-value">0.30</span></div>
                <div class="progress"><span id="ap-bar" style="width:30%"></span></div>
              </div>
              <dl class="meta-list mt-3">
                <div><dt>الأذينان</dt><dd id="sync-atria">—</dd></div>
                <div><dt>البطينان</dt><dd id="sync-ventricles">—</dd></div>
                <div><dt>الصمامات AV</dt><dd id="sync-av">—</dd></div>
              </dl>
            </div>
            <div class="note note--info">
              <span class="note-icon" aria-hidden="true">⏱</span>
              <p id="sync-explanation">شغّل النبضة لبدء التزامن بين الكهربائي والميكانيكي والضغط والتدفق والصوت.</p>
            </div>
          </aside>
        </div>
      </section>

      <div class="note note--warning mt-5">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p><strong>افتراضات:</strong> T = 60/HR و CO = HR × SV علاقات حسابية مبسّطة. Q = ΔP/R نموذج تدفق مبسّط، والمقاومة تتأثر بنصف القطر والطول واللزوجة. قيم الضغط هنا توضيحية وليست قياسات.</p>
      </div>

      ${continueLearning([
        { label: 'استكشف البطينين وحجم الضربة', path: '/explore' },
        { label: 'شاهد دورة القلب الكاملة', path: '/cardiac-cycle' },
        { label: 'اسمع أصوات القلب', path: '/heart-sounds' },
      ])}
    </div>
  `;

  const tabButtons = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = {
    hr: root.querySelector('#panel-hr'),
    co: root.querySelector('#panel-co'),
    flow: root.querySelector('#panel-flow'),
    sync: root.querySelector('#panel-sync'),
  };

  let activeTab = 'hr';
  let tabCleanup = null;

  // ---------------- Experiment 1: Heart Rate ----------------
  const hrRange = root.querySelector('#hr-range');
  const hrValue = root.querySelector('#hr-value');
  const hrT = root.querySelector('#hr-t');
  const hrBps = root.querySelector('#hr-bps');
  const hrFormulaHr = root.querySelector('#hr-formula-hr');
  const hrFormulaT = root.querySelector('#hr-formula-t');
  const pulseHeart = root.querySelector('#pulse-heart');
  const pulseInterval = root.querySelector('#pulse-interval');

  function updateHr() {
    const hr = clampHeartRate(Number(hrRange.value));
    const t = timeBetweenBeats(hr);
    hrValue.textContent = `${hr} BPM`;
    hrT.textContent = t.toFixed(2);
    hrBps.textContent = (hr / 60).toFixed(2);
    hrFormulaHr.textContent = String(hr);
    hrFormulaT.textContent = t.toFixed(2);
    pulseInterval.textContent = t.toFixed(2);
    pulseHeart.style.animationDuration = `${t}s`;
  }
  hrRange.addEventListener('input', updateHr);
  updateHr();

  // ---------------- Experiment 2: Cardiac Output ----------------
  const coHr = root.querySelector('#co-hr');
  const coSv = root.querySelector('#co-sv');
  const coHrValue = root.querySelector('#co-hr-value');
  const coSvValue = root.querySelector('#co-sv-value');
  const coMl = root.querySelector('#co-ml');
  const coL = root.querySelector('#co-l');
  const coFHr = root.querySelector('#co-f-hr');
  const coFSv = root.querySelector('#co-f-sv');
  const coFMl = root.querySelector('#co-f-ml');
  const coChartCanvas = root.querySelector('#co-chart');
  const coVarButtons = Array.from(root.querySelectorAll('[data-co-var]'));

  let coChart = null;
  let coVariable = 'hr';

  function computeCo() {
    return {
      hr: clampHeartRate(Number(coHr.value)),
      sv: Number(coSv.value),
    };
  }

  function coDatasets(hr, sv, variable) {
    const points = cardiacOutputSeries(hr, sv, variable);
    return [
      {
        label: 'CO (L/min)',
        data: points,
        borderColor: '#E45D68',
        backgroundColor: 'rgba(228,93,104,0.12)',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.35,
        fill: true,
      },
      {
        label: 'النقطة الحالية',
        data:
          variable === 'hr'
            ? [{ x: hr, y: Number(((cardiacOutput(hr, sv) ?? 0) / 1000).toFixed(2)) }]
            : [{ x: sv, y: Number(((cardiacOutput(hr, sv) ?? 0) / 1000).toFixed(2)) }],
        borderColor: '#17324A',
        backgroundColor: '#17324A',
        pointRadius: 5,
        showLine: false,
      },
    ];
  }

  function updateCo() {
    const { hr, sv } = computeCo();
    const co = cardiacOutput(hr, sv);
    coHrValue.textContent = `${hr} BPM`;
    coSvValue.textContent = `${sv} mL`;
    if (co === null) {
      coMl.textContent = '—';
      coL.textContent = '—';
      return;
    }
    coMl.textContent = formatNumber(co, { maximumFractionDigits: 0 });
    coL.textContent = formatNumber(mlPerMinToLPerMin(co), { maximumFractionDigits: 2 });
    coFHr.textContent = String(hr);
    coFSv.textContent = String(sv);
    coFMl.textContent = formatNumber(co, { maximumFractionDigits: 0 });
    if (coChart) {
      coChart.update(coDatasets(hr, sv, coVariable));
    }
  }

  coHr.addEventListener('input', updateCo);
  coSv.addEventListener('input', updateCo);
  coVarButtons.forEach((button) => {
    button.addEventListener('click', () => {
      coVariable = button.dataset.coVar;
      coVarButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      updateCo();
    });
  });

  // ---------------- Experiment 3: Flow & resistance ----------------
  const flowRadius = root.querySelector('#flow-radius');
  const flowPressure = root.querySelector('#flow-pressure');
  const flowRadiusValue = root.querySelector('#flow-radius-value');
  const flowPressureValue = root.querySelector('#flow-pressure-value');
  const flowR = root.querySelector('#flow-r');
  const flowQ = root.querySelector('#flow-q');
  const flowChange = root.querySelector('#flow-change');
  const flowExplain = root.querySelector('#flow-explain');

  const flowState = { radius: 1, pressure: 100 };
  let vesselViewer = null;

  function updateFlow() {
    flowState.radius = Number(flowRadius.value) / 100;
    flowState.pressure = Number(flowPressure.value);
    flowRadiusValue.textContent = `${flowRadius.value}%`;
    flowPressureValue.textContent = String(flowState.pressure);
    const resistance = relativeResistance(flowState.radius);
    const flow = relativeFlow(flowState.radius, flowState.pressure);
    const change = flowChangePercent(flowState.radius, flowState.pressure);
    flowR.textContent = resistance.toFixed(2);
    flowQ.textContent = flow.toFixed(2);
    flowChange.textContent = `${change >= 0 ? '+' : ''}${change.toFixed(0)}%`;
    flowExplain.textContent =
      flowState.radius < 1
        ? 'تضيّق التجويف يزيد المقاومة بشدة (علاقة قوية بالأس الرابع) وقد يقلّل التدفق لفرق ضغط معطى.'
        : flowState.radius > 1
          ? 'اتساع التجويف يقلّل المقاومة ويزيد التدفق النسبي لفرق ضغط معطى.'
          : 'عند نصف القطر الأساسي تكون المقاومة والتدفق مساويين للمرجع (1.00).';
    if (vesselViewer && vesselViewer.model) {
      vesselViewer.model.setRadius(flowState.radius);
    }
  }
  flowRadius.addEventListener('input', updateFlow);
  flowPressure.addEventListener('input', updateFlow);
  updateFlow();

  // ---------------- Experiment 4: Electrical & contraction ----------------
  const syncControlsMount = root.querySelector('#sync-controls');
  const syncEcg = root.querySelector('#sync-ecg');
  const syncAtria = root.querySelector('#sync-atria');
  const syncVentricles = root.querySelector('#sync-ventricles');
  const syncAv = root.querySelector('#sync-av');
  const syncExplanation = root.querySelector('#sync-explanation');
  const s1Badge = root.querySelector('#s1-badge');
  const s2Badge = root.querySelector('#s2-badge');
  const vpBar = root.querySelector('#vp-bar');
  const vpValue = root.querySelector('#vp-value');
  const apBar = root.querySelector('#ap-bar');
  const apValue = root.querySelector('#ap-value');
  const audioToggle = root.querySelector('#sync-audio');

  const syncState = {
    progress: 0,
    playing: false,
    speed: 1,
    heart: null,
    previousProgress: 0,
  };
  const syncSynth = createHeartSoundSynth();

  const syncControls = createSimulationControls({
    mount: syncControlsMount,
    initialSpeed: 1,
    onToggle(playing) {
      syncState.playing = playing;
      if (playing && audioToggle.checked) syncSynth.unlock();
    },
    onRestart() {
      syncState.progress = 0;
      syncState.previousProgress = 0;
      syncState.playing = false;
      syncControls.setPlaying(false);
      syncControls.setProgress(0);
      updateSyncUI();
    },
    onSpeedChange(speed) {
      syncState.speed = speed;
    },
    onScrub(progress) {
      syncState.progress = progress;
      updateSyncUI();
    },
  });

  audioToggle.addEventListener('change', () => {
    if (audioToggle.checked) syncSynth.unlock();
  });

  let syncEcgCtx = null;
  function drawSyncEcg() {
    if (!syncEcgCtx) syncEcgCtx = syncEcg.getContext('2d');
    const width = syncEcg.width;
    const height = syncEcg.height;
    const mid = height / 2;
    const amp = height * 0.34;
    syncEcgCtx.fillStyle = '#0f2537';
    syncEcgCtx.fillRect(0, 0, width, height);
    syncEcgCtx.strokeStyle = 'rgba(66,200,232,0.14)';
    for (let i = 1; i < 16; i += 1) {
      const x = (width / 16) * i;
      syncEcgCtx.beginPath();
      syncEcgCtx.moveTo(x, 0);
      syncEcgCtx.lineTo(x, height);
      syncEcgCtx.stroke();
    }
    syncEcgCtx.beginPath();
    for (let i = 0; i <= width; i += 1) {
      const t = i / width;
      const y = mid - ecgSampleAt(t) * amp;
      if (i === 0) syncEcgCtx.moveTo(i, y);
      else syncEcgCtx.lineTo(i, y);
    }
    syncEcgCtx.strokeStyle = '#42c8e8';
    syncEcgCtx.lineWidth = 1.8;
    syncEcgCtx.stroke();
    const x = syncState.progress * width;
    syncEcgCtx.beginPath();
    syncEcgCtx.moveTo(x, 0);
    syncEcgCtx.lineTo(x, height);
    syncEcgCtx.strokeStyle = 'rgba(255,255,255,0.85)';
    syncEcgCtx.lineWidth = 2;
    syncEcgCtx.stroke();
  }

  function resizeSyncEcg() {
    const rect = syncEcg.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    syncEcg.width = Math.max(1, Math.floor(rect.width * dpr));
    syncEcg.height = Math.max(1, Math.floor(rect.height * dpr));
    drawSyncEcg();
  }

  function maybePlaySound(progress, previous) {
    if (!audioToggle.checked || !syncState.playing) return;
    const forward = progress >= previous;
    if (!forward) return;
    if (previous < 0.235 && progress >= 0.235) syncSynth.play('s1');
    if (previous < 0.6 && progress >= 0.6) syncSynth.play('s2');
  }

  function updateSyncUI() {
    const { phase, local } = phaseAtProgress(syncState.progress);
    const labelMap = { relaxed: 'مرتخي', contracting: 'ينقبض', relaxing: 'يرتخي' };
    syncAtria.textContent = labelMap[phase.chambers.atria] ?? phase.chambers.atria;
    syncVentricles.textContent = labelMap[phase.chambers.ventricles] ?? phase.chambers.ventricles;
    const valves = valveStatesForPhase(phase);
    const avOpen = valves['mitral-valve'] === 'open';
    syncAv.textContent = avOpen ? 'مفتوحة' : 'مغلقة';
    const vp = ventricularPressureAt(syncState.progress);
    const ap = atrialPressureAt(syncState.progress);
    vpBar.style.width = `${Math.round(vp * 100)}%`;
    vpValue.textContent = vp.toFixed(2);
    apBar.style.width = `${Math.round(ap * 100)}%`;
    apValue.textContent = ap.toFixed(2);
    syncExplanation.textContent = describeMoment(syncState.progress);
    const nearS1 = Math.abs(syncState.progress - 0.235) < 0.03;
    const nearS2 = Math.abs(syncState.progress - 0.6) < 0.03;
    s1Badge.className = `badge ${nearS1 ? 'badge--danger' : 'badge--muted'}`;
    s2Badge.className = `badge ${nearS2 ? 'badge--low' : 'badge--muted'}`;
    drawSyncEcg();

    if (syncState.heart) {
      const factors = chamberFactorsForPhase(phase, local);
      syncState.heart.setChamberContraction({
        'right-atrium': factors.atria,
        'left-atrium': factors.atria,
        'right-ventricle': factors.ventricles,
        'left-ventricle': factors.ventricles,
      });
      syncState.heart.setValvesOpenState({
        'mitral-valve': valves['mitral-valve'] === 'open',
        'tricuspid-valve': valves['tricuspid-valve'] === 'open',
        'aortic-valve': valves['aortic-valve'] === 'open',
        'pulmonary-valve': valves['pulmonary-valve'] === 'open',
      });
    }
  }

  // ---------------- Tab management ----------------
  function setupCoTab() {
    coChart = createLineChart(coChartCanvas, {
      yLabel: 'CO (L/min)',
      xLabel: coVariable === 'hr' ? 'HR (BPM)' : 'SV (mL)',
      datasets: coDatasets(computeCo().hr, computeCo().sv, coVariable),
    });
    return () => {
      if (coChart) {
        coChart.destroy();
        coChart = null;
      }
    };
  }

  function setupFlowTab() {
    vesselViewer = createModelViewer({
      mount: root.querySelector('#vessel-viewer'),
      label: 'وعاء دموي — نموذج تعليمي مبسّط',
      hint: 'اسحب للدوران · مرّر للتكبير · لاحظ تغيّر التجويف',
      heightClass: 'viewer--short',
      build: () => {
        const scene = createVesselScene();
        scene.setRadius(flowState.radius);
        return {
          group: scene.group,
          update: (delta) => scene.update(delta),
          dispose: () => scene.dispose(),
          setRadius: (r) => scene.setRadius(r),
        };
      },
      onReady: ({ model }) => {
        if (model && model.setRadius) model.setRadius(flowState.radius);
      },
    });
    return () => {
      if (vesselViewer) vesselViewer.dispose();
      vesselViewer = null;
    };
  }

  function setupSyncTab() {
    resizeSyncEcg();
    const observer = new ResizeObserver(resizeSyncEcg);
    observer.observe(syncEcg);

    const viewer = createModelViewer({
      mount: root.querySelector('#sync-viewer'),
      label: 'قلب متزامن — نموذج تعليمي',
      hint: 'اسحب للدوران · مرّر للتكبير',
      heightClass: 'viewer--short',
      build: () => {
        const heart = createHeartModel({ mode: 'cycle', detail: true });
        heart.group.position.y = -0.1;
        syncState.heart = heart;
        return {
          group: heart.group,
          update: (delta) => {
            if (syncState.playing) {
              const previous = syncState.progress;
              syncState.progress = (syncState.progress + (delta * syncState.speed) / 5) % 1;
              maybePlaySound(syncState.progress, previous);
              syncControls.setProgress(syncState.progress);
              updateSyncUI();
            }
          },
          dispose: () => {
            heart.dispose();
            syncState.heart = null;
          },
        };
      },
      onReady: () => updateSyncUI(),
    });

    updateSyncUI();
    return () => {
      observer.disconnect();
      viewer.dispose();
      syncSynth.stop();
    };
  }

  function activateTab(id) {
    if (typeof tabCleanup === 'function') {
      tabCleanup();
      tabCleanup = null;
    }
    activeTab = id;
    for (const button of tabButtons) {
      const selected = button.id === `tab-${id}`;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    for (const [panelId, panel] of Object.entries(panels)) {
      panel.hidden = panelId !== id;
    }
    if (id === 'co') tabCleanup = setupCoTab();
    else if (id === 'flow') tabCleanup = setupFlowTab();
    else if (id === 'sync') tabCleanup = setupSyncTab();
    announce(`تجربة: ${TABS.find((tab) => tab.id === id)?.ar ?? id}`);
  }

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activateTab(button.id.replace('tab-', ''));
    });
    button.addEventListener('keydown', (event) => {
      const currentIndex = tabButtons.indexOf(button);
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabButtons.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        tabButtons[nextIndex].focus();
        tabButtons[nextIndex].click();
      }
    });
  });

  activateTab('hr');

  return () => {
    if (typeof tabCleanup === 'function') tabCleanup();
    if (vesselViewer) vesselViewer.dispose();
    if (coChart) coChart.destroy();
    syncSynth.dispose();
    syncState.heart = null;
  };
}
