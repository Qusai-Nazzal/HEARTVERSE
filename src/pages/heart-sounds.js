import { createAudioPlayer } from '../components/AudioPlayer.js';
import { createSimulationControls } from '../components/SimulationControls.js';
import { SOUND_PRESETS, createHeartSoundSynth } from '../simulations/heartAudio.js';
import { phaseAtProgress } from '../data/cardiacCycle.js';
import { valveStatesForPhase } from '../simulations/cardiacCycle.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { announce } from '../utils/dom.js';

const CYCLE_SECONDS = 4;

export default function render(root) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'أصوات القلب',
        en: 'Heart Sounds',
        lede: 'تعرّف على الصوتين S1 و S2 وعلاقتهما بإغلاق الصمامات، مع موجات توضيحية ورسوم متحركة للصمامات. الأصوات هنا اصطناعية تعليمية.',
        breadcrumbLabel: 'أصوات القلب',
      })}

      <div class="note note--warning mb-4">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p><strong>شفافية الصوت:</strong> جميع الأصوات في هذه الصفحة تُولَّد داخل التطبيق باستخدام Web Audio API. ليست تسجيلات سريرية حقيقية، ولا تُستخدم للاستماع التشخيصي.</p>
      </div>

      <section aria-labelledby="main-sounds-title">
        <div class="section-head">
          <div>
            <h2 id="main-sounds-title">S1 مقابل S2</h2>
            <p class="muted small mb-0">اضغط تشغيل لسماع كل صوت، ولاحظ الموجة التوضيحية.</p>
          </div>
        </div>
        <div class="grid grid-2" id="main-sound-players"></div>
      </section>

      <section class="section" aria-labelledby="timeline-title">
        <div class="card">
          <div class="section-head">
            <div>
              <h2 id="timeline-title">S1 و S2 على دورة القلب</h2>
              <p class="muted small mb-0">شغّل الحركة لمشاهدة إغلاق الصمامات وتزامن الأصوات: S1 عند بداية الانقباض البطيني، وS2 عند بداية الانبساط البطيني.</p>
            </div>
            <label class="switch-row" style="gap:.5rem;padding:0">
              <span class="small">تشغيل الأصوات أثناء الحركة</span>
              <span class="switch"><input type="checkbox" id="sounds-enabled" checked aria-label="تشغيل الأصوات أثناء الحركة" /><span class="track" aria-hidden="true"></span></span>
            </label>
          </div>

          <div class="cycle-strip" aria-label="خط زمني لدورة قلب واحدة">
            <div class="cycle-track">
              <span class="cycle-phase" style="inset-inline-start:0%;width:42%;background:rgba(77,145,184,0.35)">انبساط</span>
              <span class="cycle-phase" style="inset-inline-start:42%;width:12%;background:rgba(47,158,116,0.45)">أذيني</span>
              <span class="cycle-phase" style="inset-inline-start:54%;width:30%;background:rgba(228,93,104,0.45)">انقباض بطيني</span>
              <span class="cycle-phase" style="inset-inline-start:84%;width:16%;background:rgba(66,200,232,0.4)">انبساط بطيني</span>
              <span class="cycle-tick" style="inset-inline-start:23.5%"><span>S1</span></span>
              <span class="cycle-tick cycle-tick--s2" style="inset-inline-start:60%"><span>S2</span></span>
              <span class="cycle-cursor" id="sound-cursor" style="inset-inline-start:0%"></span>
            </div>
          </div>

          <div id="sound-cycle-controls" class="mt-4"></div>

          <div class="grid grid-2 mt-4">
            <div class="valve-mini">
              <span class="valve-dot" id="av-dot" aria-hidden="true"></span>
              <div class="valve-mini-text">
                <strong>الصمامات الأذينية البطينية</strong>
                <span class="small muted">التاجي + ثلاثي الشرفات</span>
              </div>
              <span class="badge" id="av-state">—</span>
            </div>
            <div class="valve-mini">
              <span class="valve-dot" id="sl-dot" aria-hidden="true"></span>
              <div class="valve-mini-text">
                <strong>الصمامات الهلالية</strong>
                <span class="small muted">الأبهري + الرئوي</span>
              </div>
              <span class="badge" id="sl-state">—</span>
            </div>
          </div>
          <p class="small muted mt-3 mb-0" id="sound-moment">—</p>
        </div>
      </section>

      <section class="section" aria-labelledby="murmur-title">
        <div class="grid grid-sidebar">
          <div id="murmur-player"></div>
          <div class="card">
            <h2 id="murmur-title">اللغط وأصوات إضافية</h2>
            <p>
              اللغط القلبي (Murmur) صوت إضافي يُسمع مع أصوات القلب أو بينها، وينشأ غالبًا عن تدفق دم
              مضطرب. قد يرتبط بتضيّق صمام أو قصور فيه، وقد يحدث لأسباب أخرى.
            </p>
            <p class="small muted">
              في التعليم الطبي تُوصف بعض الأصوات الإضافية مثل S3 وS4، لكنها هنا مذكورة للتعريف فقط
              ولا تُعرض كتسجيلات. لا تستخدم هذه الصفحة لتقييم صوت قلبك؛ استشر مختصًا للفحص السريري.
            </p>
            <div class="tag-list">
              <span class="badge badge--muted">S3 — تعريف فقط</span>
              <span class="badge badge--muted">S4 — تعريف فقط</span>
              <span class="badge badge--danger">اللغط — صوت اصطناعي</span>
            </div>
          </div>
        </div>
      </section>

      ${continueLearning([
        { label: 'شاهد S1/S2 في نبضة واحدة كاملة', path: '/one-heartbeat' },
        { label: 'قارن حالات الصمامات', path: '/heart-conditions' },
        { label: 'راجع المصادر وتراخيص الأصوات', path: '/references' },
      ])}
    </div>
  `;

  const synth = createHeartSoundSynth();
  const audioDestroyers = [];

  const mainPlayers = root.querySelector('#main-sound-players');
  for (const preset of [SOUND_PRESETS.s1, SOUND_PRESETS.s2]) {
    const card = document.createElement('div');
    mainPlayers.appendChild(card);
    audioDestroyers.push(createAudioPlayer({ mount: card, synth, preset }));
  }

  const murmurMount = root.querySelector('#murmur-player');
  audioDestroyers.push(createAudioPlayer({ mount: murmurMount, synth, preset: SOUND_PRESETS.murmur }));

  const cursor = root.querySelector('#sound-cursor');
  const avDot = root.querySelector('#av-dot');
  const slDot = root.querySelector('#sl-dot');
  const avState = root.querySelector('#av-state');
  const slState = root.querySelector('#sl-state');
  const momentEl = root.querySelector('#sound-moment');
  const soundsEnabled = root.querySelector('#sounds-enabled');

  const state = { progress: 0, playing: false, speed: 1, previous: 0 };
  let rafId = null;
  let lastTime = null;

  const controls = createSimulationControls({
    mount: root.querySelector('#sound-cycle-controls'),
    initialSpeed: 1,
    onToggle(playing) {
      state.playing = playing;
      if (playing) {
        if (soundsEnabled.checked) synth.unlock();
        lastTime = performance.now();
        tick(lastTime);
      }
      announce(playing ? 'بدأت الحركة المتزامنة للصمامات' : 'تم إيقاف حركة الصمامات');
    },
    onRestart() {
      state.progress = 0;
      state.previous = 0;
      state.playing = false;
      controls.setPlaying(false);
      controls.setProgress(0);
      updateUI();
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onScrub(progress) {
      state.progress = progress;
      state.previous = progress;
      updateUI();
    },
  });

  function setValveVisual(dot, badge, open) {
    dot.className = `valve-dot ${open ? 'is-open' : 'is-closed'}`;
    badge.textContent = open ? '◉ مفتوحة' : '✕ مغلقة';
    badge.className = `badge ${open ? 'badge--success' : 'badge--danger'}`;
  }

  function updateUI() {
    cursor.style.insetInlineStart = `${state.progress * 100}%`;
    controls.setProgress(state.progress);
    const { phase } = phaseAtProgress(state.progress);
    const valves = valveStatesForPhase(phase);
    const avOpen = valves['mitral-valve'] === 'open';
    const slOpen = valves['aortic-valve'] === 'open';
    setValveVisual(avDot, avState, avOpen);
    setValveVisual(slDot, slState, slOpen);
    const nearS1 = Math.abs(state.progress - 0.235) < 0.04;
    const nearS2 = Math.abs(state.progress - 0.6) < 0.04;
    momentEl.textContent = nearS1
      ? 'الآن: إغلاق الصمامات AV — الصوت S1 في بداية الانقباض البطيني.'
      : nearS2
        ? 'الآن: إغلاق الصمامات الهلالية — الصوت S2 في بداية الانبساط البطيني.'
        : `${phase.ar}: ${phase.summary}`;
  }

  function maybePlay(progress, previous) {
    if (!soundsEnabled.checked || !state.playing) return;
    if (progress < previous) return;
    if (previous < 0.235 && progress >= 0.235) synth.play('s1');
    if (previous < 0.6 && progress >= 0.6) synth.play('s2');
  }

  function tick(now) {
    if (!state.playing) return;
    if (lastTime === null) lastTime = now;
    const delta = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    state.previous = state.progress;
    state.progress = (state.progress + (delta * state.speed) / CYCLE_SECONDS) % 1;
    maybePlay(state.progress, state.previous);
    updateUI();
    rafId = requestAnimationFrame(tick);
  }

  updateUI();

  return () => {
    state.playing = false;
    if (rafId) cancelAnimationFrame(rafId);
    controls.destroy();
    audioDestroyers.forEach((destroy) => destroy());
    synth.dispose();
  };
}
