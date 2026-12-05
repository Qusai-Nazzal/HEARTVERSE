import { createModelViewer } from '../components/ModelViewer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { ecgSampleAt } from '../simulations/electricalSignal.js';
import {
  HEARTBEAT_TRACKS,
  HEARTBEAT_EVENT_MARKERS,
  eventsActiveAt,
  ventricularPressureAt,
  atrialPressureAt,
  describeMoment,
  eventDetails,
} from '../simulations/synchronizedHeartbeat.js';
import { createHeartSoundSynth } from '../simulations/heartAudio.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

const CYCLE_SECONDS = 6;

function chamberFactors(t) {
  let atria = 1;
  let ventricles = 1;
  if (t >= 0.08 && t <= 0.22) {
    const local = (t - 0.08) / 0.14;
    atria = 1 - 0.16 * Math.sin(local * Math.PI);
  }
  if (t >= 0.26 && t <= 0.6) {
    const local = (t - 0.26) / 0.34;
    ventricles = 1 - 0.16 * Math.sin(local * Math.PI);
  }
  return { atria, ventricles };
}

function valveStates(t) {
  const avOpen = t < 0.22 || t >= 0.64;
  const semilunarOpen = t >= 0.26 && t < 0.6;
  return { avOpen, semilunarOpen };
}

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'نبضة واحدة، أجهزة متعددة',
        en: 'One Heartbeat, Many Systems',
        lede: 'مركز التكامل في HEARTVERSE: خط زمني واحد يزامن النشاط الكهربائي، والانقباض الميكانيكي، وضغوط الدم وتدفقه، وأصوات الصمامات.',
        breadcrumbLabel: 'نبضة واحدة',
      })}

      <div class="grid grid-sidebar">
        <div>
          <div id="beat-viewer"></div>
          <div class="card mt-4">
            <div id="beat-controls"></div>
            <div class="toolbar mt-3">
              <label class="switch-row" style="gap:.5rem;padding:0">
                <span class="small">تشغيل أصوات S1/S2</span>
                <span class="switch"><input type="checkbox" id="beat-audio" aria-checked="false" aria-label="تشغيل أصوات S1/S2" /><span class="track" aria-hidden="true"></span></span>
              </label>
              <span class="badge" id="beat-s1">S1</span>
              <span class="badge" id="beat-s2">S2</span>
            </div>
          </div>
        </div>

        <aside class="card panel" aria-labelledby="moment-title" style="align-self:start">
          <div class="panel-head">
            <h2 id="moment-title">ما يحدث الآن</h2>
            <span class="badge" id="beat-time">0.00</span>
          </div>
          <div class="panel-body">
            <p id="beat-explanation">حرّك المؤشر أو شغّل الخط الزمني لبدء التزامن.</p>
            <dl class="meta-list">
              <div><dt>ضغط البطين (توضيحي)</dt><dd id="beat-vp">—</dd></div>
              <div><dt>ضغط الأذين (توضيحي)</dt><dd id="beat-ap">—</dd></div>
              <div><dt>الصمامات AV</dt><dd id="beat-av">—</dd></div>
              <div><dt>الصمامات الهلالية</dt><dd id="beat-sl">—</dd></div>
            </dl>
            <div class="mt-3">
              <div class="progress"><span id="beat-vp-bar" style="width:0%"></span></div>
            </div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="tracks-title">
        <div class="section-head">
          <div>
            <h2 id="tracks-title">أربعة مسارات متزامنة</h2>
            <p class="muted small mb-0">اضغط أي حدث لعرض تفسيره والقفز إليه. كل المسارات تتبع خط زمني واحد.</p>
          </div>
        </div>
        <div class="card">
          <canvas class="ecg-canvas" id="beat-ecg" style="margin-bottom:var(--space-4)" role="img" aria-label="ECG متزامن مع النبضة"></canvas>
          <div class="track-grid" id="beat-tracks"></div>
          <div class="card card--flat mt-4" id="event-detail">
            <p class="small muted mb-0">اختر حدثًا من المسارات لعرض تفاصيله هنا.</p>
          </div>
        </div>
      </section>

      ${continueLearning([
        { label: 'راجع النشاط الكهربائي وECG', path: '/electrical-heart' },
        { label: 'راجع دورة القلب', path: '/cardiac-cycle' },
        { label: 'راجع أصوات القلب', path: '/heart-sounds' },
      ])}
    </div>
  `;

  const tracksEl = root.querySelector('#beat-tracks');
  const explanationEl = root.querySelector('#beat-explanation');
  const timeEl = root.querySelector('#beat-time');
  const vpEl = root.querySelector('#beat-vp');
  const apEl = root.querySelector('#beat-ap');
  const avEl = root.querySelector('#beat-av');
  const slEl = root.querySelector('#beat-sl');
  const vpBar = root.querySelector('#beat-vp-bar');
  const s1Badge = root.querySelector('#beat-s1');
  const s2Badge = root.querySelector('#beat-s2');
  const eventDetail = root.querySelector('#event-detail');
  const audioToggle = root.querySelector('#beat-audio');
  const beatEcg = root.querySelector('#beat-ecg');

  tracksEl.innerHTML = HEARTBEAT_TRACKS.map(
    (track) => `
    <div class="track" data-track="${track.id}">
      <div class="track-name" style="color:${track.color}">${track.ar}<span class="en">${track.en}</span></div>
      <div class="track-lane">
        ${track.events
          .map(
            (event) => `
            <button type="button" class="track-event" data-event="${event.id}" data-track-id="${track.id}"
              style="inset-inline-start:${event.start * 100}%;width:${Math.max(
                event.id === 's1' || event.id === 's2' ? 3.5 : 1.6,
                (event.end - event.start) * 100,
              )}%;background:${event.color}"
              aria-label="${escapeHtml(event.ar)} — اضغط للتفاصيل">${event.ar}</button>`,
          )
          .join('')}
        <span class="track-cursor" data-track-cursor="${track.id}" style="inset-inline-start:0"></span>
      </div>
    </div>`,
  ).join('');

  const eventButtons = Array.from(tracksEl.querySelectorAll('[data-event]'));
  const trackCursors = Array.from(tracksEl.querySelectorAll('[data-track-cursor]'));

  const state = {
    progress: 0,
    playing: false,
    speed: 1,
    heart: null,
    previous: 0,
    lastExplanation: '',
  };
  const synth = createHeartSoundSynth();

  const controls = createSimulationControls({
    mount: root.querySelector('#beat-controls'),
    initialSpeed: 1,
    onToggle(playing) {
      state.playing = playing;
      if (playing && audioToggle.checked) synth.unlock();
    },
    onRestart() {
      state.progress = 0;
      state.previous = 0;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(0);
      applyState();
      announce('أُعيدت النبضة إلى البداية');
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onScrub(progress) {
      state.progress = progress;
      state.previous = progress;
      applyState();
    },
  });

  audioToggle.addEventListener('change', () => {
    if (audioToggle.checked) synth.unlock();
  });

  let ecgCtx = null;
  function resizeBeatEcg() {
    const rect = beatEcg.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    beatEcg.width = Math.max(1, Math.floor(rect.width * dpr));
    beatEcg.height = Math.max(1, Math.floor(rect.height * dpr));
    drawBeatEcg();
  }

  function drawBeatEcg() {
    if (!ecgCtx) ecgCtx = beatEcg.getContext('2d');
    const width = beatEcg.width;
    const height = beatEcg.height;
    const mid = height / 2;
    const amp = height * 0.34;
    ecgCtx.fillStyle = '#0f2537';
    ecgCtx.fillRect(0, 0, width, height);
    ecgCtx.strokeStyle = 'rgba(66,200,232,0.14)';
    for (let i = 1; i < 20; i += 1) {
      const x = (width / 20) * i;
      ecgCtx.beginPath();
      ecgCtx.moveTo(x, 0);
      ecgCtx.lineTo(x, height);
      ecgCtx.stroke();
    }
    ecgCtx.beginPath();
    for (let i = 0; i <= width; i += 1) {
      const t = i / width;
      const y = mid - ecgSampleAt(t) * amp;
      if (i === 0) ecgCtx.moveTo(i, y);
      else ecgCtx.lineTo(i, y);
    }
    ecgCtx.strokeStyle = '#42c8e8';
    ecgCtx.lineWidth = Math.max(1.6, (window.devicePixelRatio || 1) * 1.2);
    ecgCtx.stroke();
    const x = state.progress * width;
    ecgCtx.beginPath();
    ecgCtx.moveTo(x, 0);
    ecgCtx.lineTo(x, height);
    ecgCtx.strokeStyle = 'rgba(255,255,255,0.85)';
    ecgCtx.lineWidth = 2;
    ecgCtx.stroke();
  }

  function showEventDetail(eventId) {
    const detail = eventDetails(eventId);
    if (!detail) return;
    const trackLabel =
      HEARTBEAT_TRACKS.find((track) => track.id === detail.track)?.ar ?? detail.track;
    eventDetail.innerHTML = `
      <div class="toolbar justify-between mb-2">
        <strong>${escapeHtml(detail.ar)} <span class="english-term">${escapeHtml(detail.en)}</span></strong>
        <span class="badge" style="background:${detail.color}22;color:${detail.color};border-color:${detail.color}55">${escapeHtml(trackLabel)}</span>
      </div>
      <p class="small mb-0">${escapeHtml(detail.detail || '')}</p>
      ${detail.meaning ? `<p class="small muted mt-2 mb-0">${escapeHtml(detail.meaning)}</p>` : ''}`;
  }

  eventButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.event;
      const marker = HEARTBEAT_EVENT_MARKERS.find((event) => event.id === id);
      if (!marker) return;
      state.progress = (marker.start + marker.end) / 2;
      state.previous = state.progress;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(state.progress);
      showEventDetail(id);
      applyState();
      announce(`حدث: ${marker.ar}`);
    });
  });

  function maybePlay(progress, previous) {
    if (!audioToggle.checked || !state.playing) return;
    if (progress < previous) return;
    if (previous < 0.235 && progress >= 0.235) synth.play('s1');
    if (previous < 0.6 && progress >= 0.6) synth.play('s2');
  }

  function applyState() {
    const t = state.progress;
    const factors = chamberFactors(t);
    const valves = valveStates(t);

    if (state.heart) {
      state.heart.setChamberContraction({
        'right-atrium': factors.atria,
        'left-atrium': factors.atria,
        'right-ventricle': factors.ventricles,
        'left-ventricle': factors.ventricles,
      });
      state.heart.setValvesOpenState({
        'mitral-valve': valves.avOpen,
        'tricuspid-valve': valves.avOpen,
        'aortic-valve': valves.semilunarOpen,
        'pulmonary-valve': valves.semilunarOpen,
      });
    }

    const active = eventsActiveAt(t);
    eventButtons.forEach((button) => {
      const trackId = button.dataset.trackId;
      const isActive = active[trackId]?.some((event) => event.id === button.dataset.event);
      button.style.filter = isActive ? 'brightness(1.15) saturate(1.2)' : '';
      button.style.boxShadow = isActive ? '0 0 0 2px rgba(15,37,55,0.4)' : '';
    });
    trackCursors.forEach((cursor) => {
      cursor.style.insetInlineStart = `${t * 100}%`;
    });

    controls.setProgress(t);
    timeEl.textContent = t.toFixed(2);
    const explanation = describeMoment(t);
    if (explanation !== state.lastExplanation) {
      explanationEl.textContent = explanation;
      state.lastExplanation = explanation;
    }
    const vp = ventricularPressureAt(t);
    const ap = atrialPressureAt(t);
    vpEl.textContent = vp.toFixed(2);
    apEl.textContent = ap.toFixed(2);
    vpBar.style.width = `${Math.round(vp * 100)}%`;
    avEl.textContent = valves.avOpen ? 'مفتوحة' : 'مغلقة';
    slEl.textContent = valves.semilunarOpen ? 'مفتوحة' : 'مغلقة';
    const nearS1 = Math.abs(t - 0.235) < 0.03;
    const nearS2 = Math.abs(t - 0.6) < 0.03;
    s1Badge.className = `badge ${nearS1 ? 'badge--danger' : 'badge--muted'}`;
    s2Badge.className = `badge ${nearS2 ? 'badge--low' : 'badge--muted'}`;
    drawBeatEcg();
  }

  let viewer = null;
  viewer = createModelViewer({
    mount: root.querySelector('#beat-viewer'),
    label: 'قلب متزامن — نموذج تعليمي',
    hint: 'اسحب للدوران · مرّر للتكبير',
    heightClass: 'viewer--tall',
    build: () => {
      const heart = createHeartModel({ mode: 'cycle', detail: true });
      heart.group.position.y = -0.12;
      state.heart = heart;
      return {
        group: heart.group,
        update: (delta) => {
          if (state.playing) {
            const previous = state.progress;
            state.progress = (state.progress + (delta * state.speed) / CYCLE_SECONDS) % 1;
            state.previous = previous;
            maybePlay(state.progress, previous);
          }
          applyState();
        },
        dispose: () => {
          heart.dispose();
          state.heart = null;
        },
      };
    },
    onReady: () => {
      const observer = new ResizeObserver(resizeBeatEcg);
      observer.observe(beatEcg);
      root._beatObserver = observer;
      resizeBeatEcg();
      applyState();
    },
  });

  return () => {
    if (root._beatObserver) {
      root._beatObserver.disconnect();
      root._beatObserver = null;
    }
    if (viewer) viewer.dispose();
    controls.destroy();
    synth.dispose();
    state.heart = null;
  };
}
