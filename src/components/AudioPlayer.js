import { waveformEnvelope } from '../simulations/heartAudio.js';

export function createAudioPlayer(config) {
  const { mount, synth, preset, note = '' } = config;
  const envelope = waveformEnvelope(preset.id);

  mount.innerHTML = `
    <div class="card audio-player" data-sound="${preset.id}">
      <div class="audio-meta">
        <div>
          <span class="badge" style="background:${preset.color}1f;color:${preset.color};border-color:${preset.color}55">${preset.short}</span>
          <h3 class="mt-2 mb-0">${preset.ar}</h3>
          <p class="muted small mb-0">${preset.en}</p>
        </div>
        <span class="audio-badge">صوت اصطناعي تعليمي</span>
      </div>
      <canvas class="wave-canvas" width="600" height="130" aria-label="موجة توضيحية للصوت ${preset.ar}" role="img"></canvas>
      <div class="toolbar">
        <button type="button" class="btn btn-primary btn-sm" data-act="play">▶ تشغيل</button>
        <button type="button" class="btn btn-ghost btn-sm" data-act="stop" disabled>■ إيقاف</button>
        <span class="small muted" data-role="status"></span>
      </div>
      <p class="small mb-0">${preset.meaning}</p>
      <p class="small muted mb-0">التوقيت التعليمي: ${preset.phase}${note ? ` — ${note}` : ''}</p>
    </div>
  `;

  const canvas = mount.querySelector('canvas');
  const playBtn = mount.querySelector('[data-act="play"]');
  const stopBtn = mount.querySelector('[data-act="stop"]');
  const status = mount.querySelector('[data-role="status"]');
  const ctx = canvas.getContext('2d');

  let rafId = null;
  let playStart = 0;
  let duration = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    draw(0);
  }

  function draw(playheadRatio = 0) {
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#0f2537';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(66,200,232,0.18)';
    ctx.lineWidth = 1;
    const mid = height / 2;
    for (let i = 1; i < 4; i += 1) {
      const y = (height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i < envelope.length; i += 1) {
      const x = (i / (envelope.length - 1)) * width;
      const y = mid - envelope[i] * (height * 0.4);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = preset.color;
    ctx.lineWidth = Math.max(1.5, (window.devicePixelRatio || 1) * 1.1);
    ctx.stroke();

    if (playheadRatio > 0) {
      const x = playheadRatio * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function animatePlayhead() {
    const elapsed = (performance.now() - playStart) / 1000;
    const ratio = Math.min(1, elapsed / duration);
    draw(ratio);
    if (ratio < 1) {
      rafId = requestAnimationFrame(animatePlayhead);
    } else {
      rafId = null;
      playBtn.disabled = false;
      stopBtn.disabled = true;
      status.textContent = '';
    }
  }

  function onPlay() {
    try {
      duration = synth.play(preset.id);
    } catch (error) {
      status.textContent = 'تعذّر تشغيل الصوت في هذا المتصفح.';
      console.error(error);
      return;
    }
    playBtn.disabled = true;
    stopBtn.disabled = false;
    status.textContent = 'يعمل…';
    playStart = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(animatePlayhead);
  }

  function onStop() {
    synth.stop();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    playBtn.disabled = false;
    stopBtn.disabled = true;
    status.textContent = '';
    draw(0);
  }

  playBtn.addEventListener('click', onPlay);
  stopBtn.addEventListener('click', onStop);

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);
  resizeCanvas();

  return {
    destroy() {
      resizeObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      synth.stop();
    },
  };
}
