import { createSceneRenderer, WebGLUnavailableError } from '../scenes/createRenderer.js';
import { prefersReducedMotion } from '../utils/dom.js';

export function createModelViewer(config) {
  const {
    mount,
    build,
    label = 'نموذج ثلاثي الأبعاد',
    hint = 'اسحب للدوران · مرّر أو اقرص للتكبير',
    heightClass = '',
    autoRotate = false,
    onReady,
    onError,
  } = config;

  mount.innerHTML = `
    <div class="viewer ${heightClass}">
      <span class="viewer-label">${label}</span>
      <div class="viewer-toolbar">
        <button type="button" class="btn btn-icon btn-ghost" data-action="reset" aria-label="إعادة ضبط الكاميرا" title="إعادة ضبط الكاميرا">⟲</button>
        <button type="button" class="btn btn-icon btn-ghost" data-action="rotate" aria-label="تفعيل الدوران التلقائي" aria-pressed="false" title="الدوران التلقائي">◐</button>
      </div>
      <div class="viewer-overlay">
        <div class="loading-box"><span class="spinner" aria-hidden="true"></span><span>جارٍ تحميل النموذج…</span></div>
      </div>
      <span class="viewer-hint">${hint}</span>
    </div>
  `;

  const viewerEl = mount.querySelector('.viewer');
  const overlay = mount.querySelector('.viewer-overlay');
  const resetBtn = mount.querySelector('[data-action="reset"]');
  const rotateBtn = mount.querySelector('[data-action="rotate"]');

  let api = null;
  let model = null;
  let disposed = false;
  let started = false;
  let removeUpdate = null;

  function showLoading(message = 'جارٍ تحميل النموذج…') {
    overlay.hidden = false;
    overlay.innerHTML = `<div class="loading-box"><span class="spinner" aria-hidden="true"></span><span>${message}</span></div>`;
  }

  function showError(error) {
    const isWebGL = error instanceof WebGLUnavailableError;
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="loading-box" role="alert">
        <span style="font-size:1.8rem" aria-hidden="true">${isWebGL ? '⚠️' : '🩺'}</span>
        <strong>${isWebGL ? 'WebGL غير متاح' : 'تعذّر تحميل النموذج'}</strong>
        <span class="small muted" style="max-width:34ch">${
          isWebGL
            ? 'هذا المتصفح أو الجهاز لا يدعم WebGL المطلوب للمشاهد ثلاثية الأبعاد. جرّب متصفحًا حديثًا أو فعّل تسريع الرسوميات.'
            : (error && error.message) || 'حدث خطأ غير متوقع أثناء إعداد المشهد.'
        }</span>
        <button type="button" class="btn btn-sm btn-secondary" data-action="retry">إعادة المحاولة</button>
      </div>`;
    overlay.querySelector('[data-action="retry"]').addEventListener('click', () => {
      showLoading();
      init(true);
    });
    if (typeof onError === 'function') onError(error);
  }

  async function init(isRetry = false) {
    if (disposed) return;
    if (started && !isRetry) return;
    if (isRetry && api) {
      try {
        if (removeUpdate) removeUpdate();
        if (model && typeof model.dispose === 'function') model.dispose();
        api.dispose();
      } catch (error) {
        console.error(error);
      }
      api = null;
      model = null;
      removeUpdate = null;
      viewerEl.querySelectorAll('canvas').forEach((canvas) => canvas.remove());
      started = false;
    }
    started = true;
    showLoading();
    try {
      api = createSceneRenderer(viewerEl, {
        autoRotate,
        reduceMotion: prefersReducedMotion(),
      });
    } catch (error) {
      started = false;
      showError(error);
      return;
    }

    resetBtn.addEventListener('click', () => api?.resetCamera());
    if (autoRotate) rotateBtn.setAttribute('aria-pressed', 'true');

    rotateBtn.addEventListener('click', () => {
      if (!api) return;
      const next = !api.isAutoRotating();
      api.setAutoRotate(next);
      rotateBtn.setAttribute('aria-pressed', String(next));
      rotateBtn.setAttribute('aria-label', next ? 'إيقاف الدوران التلقائي' : 'تفعيل الدوران التلقائي');
    });

    try {
      const result = await build({
        scene: api.scene,
        camera: api.camera,
        renderer: api.renderer,
        api,
        viewerEl,
      });
      if (disposed) {
        if (result && typeof result.dispose === 'function') result.dispose();
        api.dispose();
        return;
      }
      model = result;
      if (model && model.group) {
        api.scene.add(model.group);
      }
      if (model && typeof model.update === 'function') {
        removeUpdate = api.addUpdate((delta) => model.update(delta, api));
      }
      overlay.hidden = true;
      if (typeof onReady === 'function') onReady({ model, api, viewerEl });
    } catch (error) {
      console.error(error);
      showError(error);
    }
  }

  // Lazy init once the viewer scrolls into view (with a sensible fallback).
  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          observer = null;
          init();
        }
      },
      { rootMargin: '160px' },
    );
    observer.observe(viewerEl);
  } else {
    init();
  }

  return {
    get model() {
      return model;
    },
    get api() {
      return api;
    },
    resetCamera() {
      api?.resetCamera();
    },
    setAutoRotate(enabled) {
      api?.setAutoRotate(enabled);
      rotateBtn.setAttribute('aria-pressed', String(Boolean(enabled)));
    },
    dispose() {
      disposed = true;
      if (observer) observer.disconnect();
      if (removeUpdate) removeUpdate();
      if (model && typeof model.dispose === 'function') {
        try {
          model.dispose();
        } catch (error) {
          console.error(error);
        }
      }
      if (api) api.dispose();
      model = null;
      api = null;
    },
  };
}
