export function createSimulationControls(config) {
  const {
    mount,
    onToggle,
    onRestart,
    onSpeedChange,
    onScrub,
    speeds = [0.5, 1, 1.5, 2],
    initialSpeed = 1,
    showScrub = true,
    scrubLabel = 'شريط الزمن',
    playLabel = 'تشغيل',
    pauseLabel = 'إيقاف مؤقت',
  } = config;

  let playing = false;
  let speed = initialSpeed;

  mount.innerHTML = `
    <div class="toolbar" role="group" aria-label="أدوات المحاكاة">
      <button type="button" class="btn btn-primary btn-sm" data-act="toggle" aria-pressed="false">
        <span data-role="toggle-icon" aria-hidden="true">▶</span>
        <span data-role="toggle-label">${playLabel}</span>
      </button>
      <button type="button" class="btn btn-ghost btn-sm" data-act="restart">
        <span aria-hidden="true">⟲</span> إعادة
      </button>
      <div class="seg" role="group" aria-label="سرعة العرض" data-role="speeds">
        ${speeds
          .map(
            (value) =>
              `<button type="button" data-speed="${value}" aria-pressed="${
                value === initialSpeed
              }">${value}×</button>`,
          )
          .join('')}
      </div>
      ${
        showScrub
          ? `<label class="control-label" style="flex:1;min-width:160px;margin:0">
               <span class="visually-hidden">${scrubLabel}</span>
               <input type="range" min="0" max="1000" step="1" value="0" data-role="scrub" aria-label="${scrubLabel}" />
             </label>`
          : ''
      }
    </div>
  `;

  const toggleBtn = mount.querySelector('[data-act="toggle"]');
  const toggleIcon = mount.querySelector('[data-role="toggle-icon"]');
  const toggleLabel = mount.querySelector('[data-role="toggle-label"]');
  const restartBtn = mount.querySelector('[data-act="restart"]');
  const speedButtons = Array.from(mount.querySelectorAll('[data-speed]'));
  const scrub = mount.querySelector('[data-role="scrub"]');

  toggleBtn.addEventListener('click', () => {
    playing = !playing;
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleIcon.textContent = playing ? '❚❚' : '▶';
    toggleLabel.textContent = playing ? pauseLabel : playLabel;
    if (typeof onToggle === 'function') onToggle(playing);
  });

  restartBtn.addEventListener('click', () => {
    if (typeof onRestart === 'function') onRestart();
  });

  speedButtons.forEach((button) => {
    button.addEventListener('click', () => {
      speed = Number(button.dataset.speed);
      speedButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (typeof onSpeedChange === 'function') onSpeedChange(speed);
    });
  });

  if (scrub) {
    scrub.addEventListener('input', () => {
      if (typeof onScrub === 'function') onScrub(Number(scrub.value) / 1000);
    });
  }

  return {
    get speed() {
      return speed;
    },
    get playing() {
      return playing;
    },
    setPlaying(value) {
      if (value === playing) return;
      playing = value;
      toggleBtn.setAttribute('aria-pressed', String(playing));
      toggleIcon.textContent = playing ? '❚❚' : '▶';
      toggleLabel.textContent = playing ? pauseLabel : playLabel;
    },
    setProgress(progress) {
      if (scrub) scrub.value = String(Math.round(Math.max(0, Math.min(1, progress)) * 1000));
    },
    setSpeed(value) {
      speed = value;
      speedButtons.forEach((button) =>
        button.setAttribute('aria-pressed', String(Number(button.dataset.speed) === value)),
      );
    },
    destroy() {
      mount.innerHTML = '';
    },
  };
}
