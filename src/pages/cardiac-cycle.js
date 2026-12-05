import * as THREE from 'three';
import { createModelViewer } from '../components/ModelViewer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { createTimeline } from '../components/Timeline.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { PALETTE } from '../scenes/createRenderer.js';
import {
  CARDIAC_PHASES,
  PHASE_STARTS,
  VALVE_LABELS,
  phaseAtProgress,
} from '../data/cardiacCycle.js';
import {
  chamberFactorsForPhase,
  chamberStateLabels,
  valveStateLabel,
  valveStatesForPhase,
  particleRouteForPhase,
} from '../simulations/cardiacCycle.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

const CYCLE_SECONDS = 5;
const PARTICLE_COUNT = 54;
const MAX_ARROWS = 6;

function colorForRoute(key) {
  return key === 'rich' ? PALETTE.oxygenRich : PALETTE.oxygenLow;
}

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'القلب النابض',
        en: 'The Living Heart — Cardiac Cycle',
        lede: 'شاهد دورة القلب كتسلسل منسّق من أربعة أطوار: حركة الغرف، وحالات الصمامات، واتجاه تدفق الدم، مع شرح علمي لكل طور.',
        breadcrumbLabel: 'دورة القلب',
      })}

      <div class="grid grid-sidebar">
        <div>
          <div id="cycle-viewer"></div>
          <div class="card mt-4">
            <div id="cycle-controls"></div>
            <div id="cycle-timeline" class="mt-4"></div>
            <div class="phase-labels mt-3" id="phase-labels"></div>
          </div>
          <p class="small muted mt-3 mb-0">
            مدة العرض إعداد تعليمي بصري وليست قيمة سريرية. النموذج تعليمي مبسّط، والحركة تُظهر
            انقباض الغرف وانفتاح/إغلاق الصمامات بشكل مستقل وليست مجرد تكبير وتصغير للقلب كاملًا.
          </p>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="phase-title">
            <div class="panel-head">
              <h2 id="phase-title">الطور الحالي</h2>
              <span class="badge" id="phase-index">1 / 4</span>
            </div>
            <div class="panel-body">
              <h3 id="phase-ar">الانبساط العام</h3>
              <p class="muted small" id="phase-en">Complete Cardiac Diastole</p>
              <p id="phase-summary"></p>
              <details class="mt-3">
                <summary class="small" style="cursor:pointer;font-weight:700">تفاصيل علمية أكثر</summary>
                <p class="small muted mt-2" id="phase-detail"></p>
              </details>
            </div>
          </div>

          <div class="card" aria-labelledby="valves-title">
            <h3 id="valves-title">حالات الصمامات</h3>
            <div class="controls" id="valve-states"></div>
            <div class="legend mt-3">
              <span class="legend-item"><span style="font-size:1rem" aria-hidden="true">◉</span> مفتوح (يسمح بالمرور)</span>
              <span class="legend-item"><span style="font-size:1rem" aria-hidden="true">✕</span> مغلق (يمنع الرجوع)</span>
            </div>
          </div>

          <div class="card" aria-labelledby="chambers-title">
            <h3 id="chambers-title">حالات الغرف</h3>
            <dl class="meta-list">
              <div><dt>الأذينان</dt><dd id="atria-state">مرتخي</dd></div>
              <div><dt>البطينان</dt><dd id="ventricles-state">مرتخي</dd></div>
            </dl>
            <div class="legend mt-3">
              <span class="legend-item"><span class="swatch swatch--rich"></span> دم مؤكسج (أحمر)</span>
              <span class="legend-item"><span class="swatch swatch--low"></span> دم أقل تشبعًا (أزرق تعليمي)</span>
            </div>
          </div>
        </aside>
      </div>

      <div class="note note--info mt-4">
        <span class="note-icon" aria-hidden="true">🩸</span>
        <p>اتجاه الأسهم والجسيمات يمثّل المسار التعليمي للدم في كل طور. اللون الأزرق اصطلاح تعليمي للدم الأقل تشبعًا بالأكسجين؛ الدم البشري ليس أزرق في الحقيقة.</p>
      </div>

      ${continueLearning([
        { label: 'ما الإشارة الكهربائية التي تُحرّك هذا؟', path: '/electrical-heart' },
        { label: 'اتبع خلية دم حمراء خطوة بخطوة', path: '/blood-cell-journey' },
        { label: 'شاهد نبضة واحدة بكل الأنظمة', path: '/one-heartbeat' },
      ])}
    </div>
  `;

  const controlsMount = root.querySelector('#cycle-controls');
  const timelineMount = root.querySelector('#cycle-timeline');
  const phaseLabels = root.querySelector('#phase-labels');
  const phaseIndexEl = root.querySelector('#phase-index');
  const phaseArEl = root.querySelector('#phase-ar');
  const phaseEnEl = root.querySelector('#phase-en');
  const phaseSummaryEl = root.querySelector('#phase-summary');
  const phaseDetailEl = root.querySelector('#phase-detail');
  const atriaEl = root.querySelector('#atria-state');
  const ventriclesEl = root.querySelector('#ventricles-state');
  const valveStatesEl = root.querySelector('#valve-states');

  valveStatesEl.innerHTML = Object.entries(VALVE_LABELS)
    .map(
      ([id, info]) => `
      <div class="switch-row" style="padding:.35rem 0">
        <span><strong>${escapeHtml(info.ar)}</strong> <span class="english-term">${info.en}</span></span>
        <span class="badge" data-valve="${id}">—</span>
      </div>`,
    )
    .join('');

  phaseLabels.innerHTML = CARDIAC_PHASES.map(
    (phase, index) =>
      `<span class="badge" data-phase-badge="${index}" style="border-color:${phase.color}55">${escapeHtml(
        phase.ar,
      )}</span>`,
  ).join('');

  const state = {
    progress: 0,
    playing: false,
    speed: 1,
    phaseIndex: -1,
    heart: null,
    particleGroup: null,
    particles: [],
    arrows: [],
    routes: [],
  };

  const timeline = createTimeline({
    mount: timelineMount,
    segments: PHASE_STARTS.map((phase) => ({
      id: phase.id,
      label: phase.ar,
      shortLabel: '',
      start: phase.start,
      end: phase.end,
      color: phase.color,
    })),
    onSeek(progress) {
      state.progress = progress;
      controls.setProgress(progress);
      applyState(true);
    },
  });

  const controls = createSimulationControls({
    mount: controlsMount,
    initialSpeed: 1,
    onToggle(playing) {
      state.playing = playing;
      announce(playing ? 'تم تشغيل المحاكاة' : 'تم إيقاف المحاكاة مؤقتًا');
    },
    onRestart() {
      state.progress = 0;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(0);
      applyState(true);
      announce('تمت إعادة دورة القلب إلى البداية');
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onScrub(progress) {
      state.progress = progress;
      applyState(true);
    },
  });

  function setValveBadge(id, valveState) {
    const badge = valveStatesEl.querySelector(`[data-valve="${id}"]`);
    if (!badge) return;
    const open = valveState === 'open';
    badge.textContent = open ? '◉ مفتوح' : '✕ مغلق';
    badge.className = `badge ${open ? 'badge--success' : 'badge--danger'}`;
  }

  function applyState(force = false) {
    const { phase, index, local } = phaseAtProgress(state.progress);
    const factors = chamberFactorsForPhase(phase, local);

    if (state.heart) {
      state.heart.setChamberContraction({
        'right-atrium': factors.atria,
        'left-atrium': factors.atria,
        'right-ventricle': factors.ventricles,
        'left-ventricle': factors.ventricles,
      });
      const valveStates = valveStatesForPhase(phase);
      state.heart.setValvesOpenState({
        'mitral-valve': valveStates['mitral-valve'] === 'open',
        'tricuspid-valve': valveStates['tricuspid-valve'] === 'open',
        'aortic-valve': valveStates['aortic-valve'] === 'open',
        'pulmonary-valve': valveStates['pulmonary-valve'] === 'open',
      });
    }

    timeline.setProgress(state.progress);
    timeline.setActive(index);

    if (index !== state.phaseIndex || force) {
      state.phaseIndex = index;
      phaseIndexEl.textContent = `${index + 1} / ${CARDIAC_PHASES.length}`;
      phaseArEl.textContent = phase.ar;
      phaseEnEl.textContent = phase.en;
      phaseSummaryEl.textContent = phase.summary;
      phaseDetailEl.textContent = phase.detail;
      const chamberLabels = chamberStateLabels(phase);
      atriaEl.textContent = chamberLabels.atria;
      ventriclesEl.textContent = chamberLabels.ventricles;
      for (const [id, valveState] of Object.entries(valveStatesForPhase(phase))) {
        setValveBadge(id, valveState);
      }
      root.querySelectorAll('[data-phase-badge]').forEach((badge, badgeIndex) => {
        badge.style.background = badgeIndex === index ? `${phase.color}22` : '';
        badge.style.fontWeight = badgeIndex === index ? '900' : '700';
      });
      announce(`الطور: ${phase.ar}`);
    }

    updateParticles(phase, local);
    controls.setProgress(state.progress);
  }

  function updateParticles(phase, local) {
    if (!state.particleGroup) return;
    const routes = particleRouteForPhase(phase.id);
    state.routes = routes;

    state.particles.forEach((particle, index) => {
      if (!routes.length) {
        particle.visible = false;
        return;
      }
      const route = routes[index % routes.length];
      const base = (state.progress * 6 + index / state.particles.length) % 1;
      const from = new THREE.Vector3(...route.from);
      const to = new THREE.Vector3(...route.to);
      particle.position.lerpVectors(from, to, base);
      particle.visible = true;
      particle.material.color.setHex(colorForRoute(route.color));
      particle.material.emissive.setHex(colorForRoute(route.color));
    });

    state.arrows.forEach((arrow, index) => {
      if (index >= routes.length) {
        arrow.visible = false;
        return;
      }
      const route = routes[index];
      const from = new THREE.Vector3(...route.from);
      const to = new THREE.Vector3(...route.to);
      const dir = new THREE.Vector3().subVectors(to, from).normalize();
      arrow.visible = true;
      arrow.position.lerpVectors(from, to, 0.55);
      arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      arrow.material.color.setHex(colorForRoute(route.color));
      arrow.material.emissive.setHex(colorForRoute(route.color));
    });
  }

  let viewer = null;
  viewer = createModelViewer({
    mount: root.querySelector('#cycle-viewer'),
    label: 'دورة القلب — نموذج تعليمي',
    hint: 'اسحب للدوران · مرّر للتكبير · شغّل المحاكاة',
    heightClass: 'viewer--tall',
    autoRotate: false,
    build: ({ scene }) => {
      const heart = createHeartModel({ mode: 'cycle', detail: true });
      state.heart = heart;
      heart.group.position.y = -0.12;

      const particleGroup = new THREE.Group();
      const particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.035, 12, 10),
          new THREE.MeshStandardMaterial({
            color: PALETTE.oxygenLow,
            emissive: PALETTE.oxygenLow,
            emissiveIntensity: 0.5,
            roughness: 0.3,
          }),
        );
        particleGroup.add(mesh);
        particles.push(mesh);
      }
      scene.add(particleGroup);

      const arrows = [];
      for (let i = 0; i < MAX_ARROWS; i += 1) {
        const arrow = new THREE.Mesh(
          new THREE.ConeGeometry(0.05, 0.14, 10),
          new THREE.MeshStandardMaterial({
            color: PALETTE.oxygenRich,
            emissive: PALETTE.oxygenRich,
            emissiveIntensity: 0.35,
            transparent: true,
            opacity: 0.9,
          }),
        );
        arrow.visible = false;
        scene.add(arrow);
        arrows.push(arrow);
      }

      state.particleGroup = particleGroup;
      state.particles = particles;
      state.arrows = arrows;

      return {
        group: heart.group,
        update: (delta) => {
          if (state.playing) {
            state.progress = (state.progress + (delta * state.speed) / CYCLE_SECONDS) % 1;
            applyState(false);
          } else {
            updateParticles(phaseAtProgress(state.progress).phase, 0);
            timeline.setProgress(state.progress);
          }
        },
        dispose: () => {
          heart.dispose();
          particleGroup.traverse((object) => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) object.material.dispose();
          });
          scene.remove(particleGroup);
          arrows.forEach((arrow) => {
            arrow.geometry.dispose();
            arrow.material.dispose();
            scene.remove(arrow);
          });
        },
      };
    },
    onReady: () => {
      applyState(true);
    },
  });

  return () => {
    if (viewer) viewer.dispose();
    controls.destroy();
    timeline.destroy();
    state.heart = null;
    state.particles = [];
    state.arrows = [];
  };
}
