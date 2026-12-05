import * as THREE from 'three';
import { createModelViewer } from '../components/ModelViewer.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { clearHighlights, setHighlight } from '../scenes/sceneUtils.js';
import {
  ANATOMY_STRUCTURES,
  ANATOMY_BY_ID,
  ANATOMY_LAYERS,
  LAYER_HIGHLIGHT_IDS,
} from '../data/anatomy.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { renderInfoPanel } from '../components/InfoPanel.js';
import { escapeHtml, announce } from '../utils/dom.js';

export default function render(root, ctx) {
  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'استكشف القلب',
        en: 'Explore the Heart',
        lede: 'نموذج ثلاثي الأبعاد قابل للدوران والتكبير. اختر أي تركيب — من الغرف والصمامات إلى الأوعية — لتقرأ وظيفته وعلاقته بتدفق الدم.',
        breadcrumbLabel: 'استكشف القلب',
      })}

      <div class="grid grid-sidebar">
        <div>
          <div id="explore-viewer"></div>
          <p class="small muted mt-3 mb-0">
            ملاحظة: هذا نموذج تعليمي مبسّط، وليس نموذجًا تشريحيًا دقيقًا. تُعرض الغرف بشفافية لإظهار
            الصمامات والحاجز. اختر من النموذج أو من القائمة أدناه.
          </p>
        </div>
        <aside class="card panel" aria-labelledby="info-title">
          <div class="panel-head">
            <h2 id="info-title">معلومات التركيب</h2>
            <button type="button" class="btn btn-sm btn-ghost" data-action="clear" disabled>مسح التحديد</button>
          </div>
          <div class="panel-body" id="info-panel"></div>
        </aside>
      </div>

      <section class="section" aria-labelledby="list-title">
        <div class="section-head">
          <div>
            <h2 id="list-title">قائمة التراكيب</h2>
            <p class="muted small mb-0">بديل قابل للوصول لكل تركيب، حتى لو تعذّر النقر عليه في النموذج.</p>
          </div>
        </div>
        <ul class="anatomy-list" id="anatomy-list">
          ${ANATOMY_STRUCTURES.map(
            (structure) => `
            <li>
              <button type="button" data-structure="${structure.id}" aria-pressed="false">
                ${escapeHtml(structure.ar)}
                <span class="english-term" style="display:block">${escapeHtml(structure.en)}</span>
              </button>
            </li>`,
          ).join('')}
        </ul>
      </section>

      <section class="section" aria-labelledby="layers-title">
        <div class="grid grid-sidebar">
          <div class="card">
            <h2 id="layers-title">طبقات جدار القلب</h2>
            <p class="muted small">
              استخدم المفاتيح لإظهار أو إخفاء الطبقات في النموذج المبسّط. الإظهار والإخفاء يغيّران
              فعليًا شبكات النموذج. إذا أخفيت عضلة القلب تختفي شبكات الغرف، ويمكنك إعادة إظهارها.
            </p>
            <div class="controls">
              ${ANATOMY_LAYERS.map(
                (layer) => `
                <div class="switch-row">
                  <div>
                    <strong>${layer.ar}</strong>
                    <span class="english-term">${layer.en}</span>
                    <p class="small muted mb-0">${layer.description}</p>
                  </div>
                  <label class="switch">
                    <input type="checkbox" data-layer="${layer.id}" ${layer.id === 'myocardium' ? 'checked' : ''} aria-label="إظهار ${layer.ar}" />
                    <span class="track" aria-hidden="true"></span>
                  </label>
                </div>`,
              ).join('')}
            </div>
          </div>
          <div class="note note--info" style="align-self:start">
            <span class="note-icon" aria-hidden="true">ℹ</span>
            <p>
              الطبقات في هذا النموذج تمثيل تعليمي مبسّط. في القلب الحقيقي، التامور غلاف خارجي،
              وعضلة القلب هي الطبقة الوسطى، والشغاف يبطّن الداخل. لا تُستخدم هذه الصفحة لتحديد
              تشريح فرد بعينه.
            </p>
          </div>
        </div>
      </section>

      ${continueLearning([
        { label: 'شاهد هذا القلب في دورة كاملة', path: '/cardiac-cycle' },
        { label: 'اتبع خلية الدم عبر هذه التراكيب', path: '/blood-cell-journey' },
        { label: 'قارن حالات الصمامات', path: '/heart-conditions' },
      ])}
    </div>
  `;

  const viewerMount = root.querySelector('#explore-viewer');
  const infoPanel = root.querySelector('#info-panel');
  const clearBtn = root.querySelector('[data-action="clear"]');
  const listButtons = Array.from(root.querySelectorAll('[data-structure]'));
  const layerInputs = Array.from(root.querySelectorAll('[data-layer]'));

  let selectedId = null;
  let heart = null;
  let api = null;
  let viewer = null;
  let raycaster = null;
  let pointer = null;
  let pointerDown = null;
  let hiddenLayerIds = new Set(['pericardium', 'endocardium']);

  function isVisibleInScene(object) {
    let current = object;
    while (current) {
      if (!current.visible) return false;
      current = current.parent;
    }
    return true;
  }

  function highlightStructure(id) {
    if (!heart) return;
    clearAllHighlights();
    const structure = ANATOMY_BY_ID[id];
    if (!structure) return;
    for (const meshId of structure.meshIds) {
      for (const mesh of heart.getMeshesForId(meshId)) {
        if (isVisibleInScene(mesh)) setHighlight(mesh, true, 0x42c8e8);
      }
    }
  }

  function clearAllHighlights() {
    if (heart) clearHighlights(heart.group);
  }

  function selectStructure(id, announceIt = true) {
    selectedId = id;
    const structure = ANATOMY_BY_ID[id] || null;
    highlightStructure(id);
    renderInfoPanel(infoPanel, structure);
    clearBtn.disabled = !structure;
    listButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.structure === id));
    });
    if (structure && announceIt) announce(`تم اختيار ${structure.ar}`);
  }

  function clearSelection() {
    selectedId = null;
    clearAllHighlights();
    renderInfoPanel(infoPanel, null);
    clearBtn.disabled = true;
    listButtons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  }

  listButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.structure;
      if (id === selectedId) clearSelection();
      else selectStructure(id);
    });
  });

  clearBtn.addEventListener('click', clearSelection);

  function applyLayers() {
    if (!heart) return;
    for (const [id, part] of Object.entries(heart.parts)) {
      if (id === 'pericardium' || id === 'endocardium') {
        part.visible = !hiddenLayerIds.has(id);
      }
    }
    for (const chamberId of ['right-ventricle', 'left-ventricle', 'right-atrium', 'left-atrium']) {
      const chamber = heart.chambers[chamberId];
      if (chamber) chamber.mesh.visible = !hiddenLayerIds.has('myocardium');
    }
    if (heart.parts.septa) heart.parts.septa.visible = !hiddenLayerIds.has('myocardium');
  }

  layerInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const id = input.dataset.layer;
      if (input.checked) hiddenLayerIds.delete(id);
      else hiddenLayerIds.add(id);
      applyLayers();
      announce(`${input.checked ? 'تم إظهار' : 'تم إخفاء'} طبقة ${id}`);
    });
  });

  renderInfoPanel(infoPanel, null);

  viewer = createModelViewer({
    mount: viewerMount,
    label: 'قلب مقطوع — نموذج تعليمي مبسّط',
    hint: 'اسحب للدوران · مرّر للتكبير · اضغط تركيبًا لاختياره',
    heightClass: 'viewer--tall',
    autoRotate: false,
    build: () => {
      heart = createHeartModel({ mode: 'cutaway', detail: true });
      raycaster = new THREE.Raycaster();
      pointer = new THREE.Vector2();
      api = null;
      return {
        group: heart.group,
        dispose: () => heart.dispose(),
      };
    },
    onReady: ({ api: sceneApi }) => {
      api = sceneApi;
      applyLayers();
      clearSelection();

      const canvas = sceneApi.renderer.domElement;

      const onPointerDown = (event) => {
        pointerDown = { x: event.clientX, y: event.clientY };
      };

      const onPointerUp = (event) => {
        if (!pointerDown) return;
        const dx = event.clientX - pointerDown.x;
        const dy = event.clientY - pointerDown.y;
        pointerDown = null;
        if (Math.hypot(dx, dy) > 6) return;

        const rect = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, sceneApi.camera);
        const hits = raycaster.intersectObjects(heart.group.children, true);
        const target = hits.find(
          (hit) => hit.object.userData.anatomyId && isVisibleInScene(hit.object),
        );
        if (target) {
          const id = target.object.userData.anatomyId;
          if (id === selectedId) clearSelection();
          else selectStructure(id);
        } else {
          clearSelection();
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointerup', onPointerUp);
      root._exploreCleanup = () => {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerup', onPointerUp);
      };

      const initial = ctx?.query?.get('part');
      if (initial && ANATOMY_BY_ID[initial]) selectStructure(initial, false);
    },
  });

  return () => {
    if (root._exploreCleanup) {
      root._exploreCleanup();
      root._exploreCleanup = null;
    }
    if (viewer) viewer.dispose();
    heart = null;
  };
}
