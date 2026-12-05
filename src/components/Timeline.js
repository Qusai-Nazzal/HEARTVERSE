export function createTimeline(config) {
  const { mount, segments = [], onSeek, ariaLabel = 'الخط الزمني لأطوار دورة القلب' } = config;

  mount.innerHTML = `
    <div class="timeline" role="group" aria-label="${ariaLabel}">
      <div class="timeline-track" data-role="track">
        ${segments
          .map(
            (segment, index) => `
          <button type="button" class="timeline-seg" data-index="${index}"
            style="inset-inline-start:${segment.start * 100}%;width:${(segment.end - segment.start) * 100}%;background:${segment.color}"
            aria-label="${segment.label} — من ${(segment.start * 100).toFixed(0)}٪ إلى ${(segment.end * 100).toFixed(0)}٪"
            title="${segment.label}">${segment.shortLabel ?? ''}</button>`,
          )
          .join('')}
        <span class="timeline-cursor" data-role="cursor" style="inset-inline-start:0"></span>
      </div>
    </div>
  `;

  const track = mount.querySelector('[data-role="track"]');
  const cursor = mount.querySelector('[data-role="cursor"]');
  const segmentButtons = Array.from(mount.querySelectorAll('.timeline-seg'));

  segmentButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (typeof onSeek === 'function') onSeek(segments[index].start);
    });
  });

  track.addEventListener('click', (event) => {
    if (event.target.closest('.timeline-seg')) return;
    const rect = track.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    const progress = document.documentElement.dir === 'rtl' ? 1 - ratio : ratio;
    if (typeof onSeek === 'function') onSeek(Math.min(1, Math.max(0, progress)));
  });

  return {
    setProgress(progress) {
      const p = Math.min(1, Math.max(0, progress));
      cursor.style.insetInlineStart = `${p * 100}%`;
    },
    setActive(index) {
      segmentButtons.forEach((button, buttonIndex) => {
        button.dataset.active = String(buttonIndex === index);
      });
    },
    destroy() {
      mount.innerHTML = '';
    },
  };
}
