import * as THREE from 'three';
import { createModelViewer } from '../components/ModelViewer.js';
import { createHeartModel } from '../scenes/heartModel.js';
import { setHighlight } from '../scenes/sceneUtils.js';
import { ANATOMY_BY_ID } from '../data/anatomy.js';
import {
  CHALLENGE_CATEGORIES,
  CHALLENGE_QUESTIONS,
  BADGES,
  questionsByCategory,
} from '../data/quizQuestions.js';
import { pageIntro, continueLearning } from '../components/PageIntro.js';
import { escapeHtml, announce } from '../utils/dom.js';

const STORAGE_KEY = 'heartverse-challenge-session-v1';

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestScore: 0, badges: [] };
    const parsed = JSON.parse(raw);
    return { bestScore: parsed.bestScore ?? 0, badges: parsed.badges ?? [] };
  } catch {
    return { bestScore: 0, badges: [] };
  }
}

function saveSession(data) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage may be unavailable */
  }
}

export default function render(root) {
  const persisted = loadSession();

  root.innerHTML = `
    <div class="page">
      ${pageIntro({
        ar: 'تحدي القلب',
        en: 'Heart Challenge',
        lede: 'اختبر معرفتك عبر سبعة أنواع من التحديات: التشريح، أطوار الدورة، ECG، الصمامات، الدورتان، والأيونات. كل إجابة مصحوبة بشرح علمي.',
        breadcrumbLabel: 'تحدي القلب',
      })}

      <div id="challenge-home">
        <div class="card card--glass mb-5">
          <div class="grid grid-3">
            <div class="stat"><span class="stat-label">أفضل نتيجة في الجلسة</span><span class="stat-value" id="best-score">${persisted.bestScore}</span><span class="stat-unit">نقطة</span></div>
            <div class="stat"><span class="stat-label">أنواع التحديات</span><span class="stat-value">7</span><span class="stat-unit">فئات</span></div>
            <div class="stat"><span class="stat-label">الأسئلة المتاحة</span><span class="stat-value">${CHALLENGE_QUESTIONS.length}</span><span class="stat-unit">سؤالًا</span></div>
          </div>
        </div>

        <div class="section-head">
          <div><h2>اختر فئة</h2><p class="muted small mb-0">أو جرّب الجولة الكاملة لتغطية كل الأنواع.</p></div>
          <button class="btn btn-primary" type="button" data-start="all">ابدأ الجولة الكاملة</button>
        </div>
        <div class="grid grid-3">
          ${CHALLENGE_CATEGORIES.map((category) => {
            const count = questionsByCategory(category.id).length;
            return `
              <div class="card">
                <span style="font-size:1.6rem" aria-hidden="true">${category.icon}</span>
                <h3 class="mt-2">${escapeHtml(category.ar)}</h3>
                <p class="english-term">${escapeHtml(category.en)}</p>
                <div class="tag-list mb-3">
                  <span class="badge">${count} سؤال</span>
                  <span class="badge badge--muted">المستوى ${category.level}</span>
                </div>
                <button class="btn btn-secondary btn-block" type="button" data-start="${category.id}">ابدأ هذه الفئة</button>
              </div>`;
          }).join('')}
        </div>

        <section class="section" aria-labelledby="badges-title">
          <h2 id="badges-title">الشارات</h2>
          <div class="badge-grid">
            ${BADGES.map(
              (badge) => `
              <div class="achievement" data-badge-card="${badge.id}">
                <div class="ach-icon" aria-hidden="true">${badge.icon}</div>
                <div class="ach-name">${escapeHtml(badge.name)}</div>
                <div class="ach-desc">${escapeHtml(badge.desc)}</div>
              </div>`,
            ).join('')}
          </div>
        </section>
      </div>

      <div id="challenge-play" class="quiz-shell" hidden></div>
      <div id="challenge-summary" hidden></div>

      ${continueLearning([
        { label: 'راجع التشريح', path: '/explore' },
        { label: 'راجع ECG', path: '/electrical-heart' },
        { label: 'راجع دورة القلب', path: '/cardiac-cycle' },
      ])}
    </div>
  `;

  const homeEl = root.querySelector('#challenge-home');
  const playEl = root.querySelector('#challenge-play');
  const summaryEl = root.querySelector('#challenge-summary');
  const bestScoreEl = root.querySelector('#best-score');

  const run = {
    questions: [],
    index: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    answered: 0,
    categoryStats: {},
    earned: new Set(persisted.badges),
    label: '',
  };

  let anatomyViewer = null;
  let anatomyHeart = null;
  let anatomyApi = null;
  let anatomyAnswered = false;

  function disposeAnatomyViewer() {
    if (anatomyViewer) {
      anatomyViewer.dispose();
      anatomyViewer = null;
    }
    anatomyHeart = null;
    anatomyApi = null;
    anatomyAnswered = false;
  }

  function refreshBadgeCards() {
    root.querySelectorAll('[data-badge-card]').forEach((card) => {
      card.classList.toggle('earned', run.earned.has(card.dataset.badgeCard));
    });
  }
  refreshBadgeCards();

  function award(id) {
    if (run.earned.has(id)) return;
    run.earned.add(id);
    saveSession({ bestScore: Math.max(persisted.bestScore, run.score), badges: [...run.earned] });
    refreshBadgeCards();
    const badge = BADGES.find((item) => item.id === id);
    if (badge) announce(`حصلت على شارة: ${badge.name}`);
  }

  function updateBadges() {
    if (run.correct > 0) award('first-steps');
    const anatomy = run.categoryStats.anatomy;
    if (anatomy && anatomy.total > 0 && anatomy.correct === anatomy.total) award('anatomy-explorer');
    const ordering = run.categoryStats.ordering;
    if (ordering && ordering.total > 0 && ordering.correct === ordering.total)
      award('blood-flow-master');
    const ecg = run.categoryStats.ecg || { correct: 0, total: 0 };
    const ions = run.categoryStats.ions || { correct: 0, total: 0 };
    if (ecg.correct + ions.correct > 0 && ecg.correct === ecg.total && ions.correct === ions.total)
      award('electrical-expert');
  }

  function startRun(categoryId) {
    disposeAnatomyViewer();
    const questions =
      categoryId === 'all'
        ? shuffle(CHALLENGE_QUESTIONS)
        : questionsByCategory(categoryId);
    run.questions = questions;
    run.index = 0;
    run.score = 0;
    run.correct = 0;
    run.wrong = 0;
    run.answered = 0;
    run.categoryStats = {};
    run.label =
      categoryId === 'all'
        ? 'الجولة الكاملة'
        : CHALLENGE_CATEGORIES.find((category) => category.id === categoryId)?.ar ?? 'تحدٍّ';

    homeEl.hidden = true;
    summaryEl.hidden = true;
    playEl.hidden = false;
    renderQuestion();
  }

  function getCategoryMeta(id) {
    return CHALLENGE_CATEGORIES.find((category) => category.id === id);
  }

  function recordAnswer(question, isCorrect) {
    run.answered += 1;
    if (!run.categoryStats[question.category]) {
      run.categoryStats[question.category] = { correct: 0, total: 0 };
    }
    run.categoryStats[question.category].total += 1;
    if (isCorrect) {
      run.correct += 1;
      run.score += 10;
      run.categoryStats[question.category].correct += 1;
    } else {
      run.wrong += 1;
    }
    updateBadges();
    saveSession({ bestScore: Math.max(persisted.bestScore, run.score), badges: [...run.earned] });
    bestScoreEl.textContent = String(Math.max(persisted.bestScore, run.score));
  }

  function nextButton(label = 'السؤال التالي') {
    return `<button type="button" class="btn btn-primary" data-act="next">${label}</button>`;
  }

  function progressHeader(question) {
    const category = getCategoryMeta(question.category);
    const percent = (run.index / run.questions.length) * 100;
    return `
      <div class="card card--flat">
        <div class="quiz-progress">
          <span class="badge badge--muted">${escapeHtml(run.label)}</span>
          <span class="badge">${escapeHtml(category?.ar ?? '')}</span>
          <span class="hint small muted">المستوى ${category?.level ?? 1}</span>
          <span class="small muted" style="margin-inline-start:auto">سؤال ${run.index + 1} من ${run.questions.length}</span>
        </div>
        <div class="progress mt-3"><span style="width:${percent}%"></span></div>
        <div class="quiz-meta mt-3">
          <span>النقاط: <strong>${run.score}</strong></span>
          <span>الصحيحة: <strong>${run.correct}</strong></span>
          <span>الخاطئة: <strong>${run.wrong}</strong></span>
        </div>
      </div>`;
  }

  function renderQuestion() {
    disposeAnatomyViewer();
    if (run.index >= run.questions.length) {
      renderSummary();
      return;
    }
    const question = run.questions[run.index];
    const category = getCategoryMeta(question.category);

    if (question.type === 'mcq') {
      renderMcq(question, category);
    } else if (question.type === 'ordering') {
      renderOrdering(question, category);
    } else if (question.type === 'anatomy-3d') {
      renderAnatomyQuestion(question, category);
    }
  }

  function renderMcq(question, category) {
    const keys = ['أ', 'ب', 'ج', 'د'];
    playEl.innerHTML = `
      ${progressHeader(question)}
      <div class="card">
        <div class="quiz-question">${escapeHtml(question.prompt)}</div>
        <div class="answers" role="group" aria-label="خيارات الإجابة">
          ${question.options
            .map(
              (option, index) => `
              <button type="button" class="answer" data-option="${index}">
                <span class="answer-key">${keys[index] ?? index + 1}</span>
                <span>${escapeHtml(option.text)}</span>
              </button>`,
            )
            .join('')}
        </div>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions"></div>
      </div>`;

    const answerButtons = Array.from(playEl.querySelectorAll('[data-option]'));
    let answered = false;

    answerButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const index = Number(button.dataset.option);
        const isCorrect = question.options[index].correct;
        answerButtons.forEach((item, itemIndex) => {
          item.disabled = true;
          if (question.options[itemIndex].correct) item.classList.add('is-correct');
          if (itemIndex === index && !isCorrect) item.classList.add('is-wrong');
        });
        showFeedback(isCorrect, question.explanation);
        recordAnswer(question, isCorrect);
        playEl.querySelector('#quiz-actions').innerHTML = nextButton();
        wireNext();
      });
    });
  }

  function showFeedback(isCorrect, explanation) {
    const feedback = playEl.querySelector('#quiz-feedback');
    feedback.innerHTML = `
      <div class="quiz-feedback ${isCorrect ? 'ok' : 'no'}" role="status">
        <strong>${isCorrect ? '✓ إجابة صحيحة' : '✕ إجابة غير صحيحة'}</strong>
        ${escapeHtml(explanation)}
      </div>`;
  }

  function renderOrdering(question, category) {
    let order = shuffle(question.items);
    playEl.innerHTML = `
      ${progressHeader(question)}
      <div class="card">
        <div class="quiz-question">${escapeHtml(question.prompt)}</div>
        <p class="small muted">رتّب باستخدام أزرار أعلى/أسفل. لا حاجة للسحب، ويمكن استخدام لوحة المفاتيح.</p>
        <ol class="order-list" id="order-list"></ol>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions">
          <button type="button" class="btn btn-primary" data-act="check">تحقّق من الترتيب</button>
        </div>
      </div>`;

    function renderOrder() {
      const listEl = playEl.querySelector('#order-list');
      listEl.innerHTML = order
        .map(
          (item, index) => `
          <li data-item="${item.id}">
            <span class="grip" aria-hidden="true">${index + 1}</span>
            <span class="order-name">${escapeHtml(item.text)}</span>
            <span class="order-controls">
              <button type="button" data-move="up" data-index="${index}" aria-label="نقل ${escapeHtml(item.text)} لأعلى" ${index === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" data-move="down" data-index="${index}" aria-label="نقل ${escapeHtml(item.text)} لأسفل" ${index === order.length - 1 ? 'disabled' : ''}>↓</button>
            </span>
          </li>`,
        )
        .join('');

      listEl.querySelectorAll('[data-move]').forEach((button) => {
        button.addEventListener('click', () => {
          const index = Number(button.dataset.index);
          const direction = button.dataset.move === 'up' ? -1 : 1;
          const target = index + direction;
          if (target < 0 || target >= order.length) return;
          [order[index], order[target]] = [order[target], order[index]];
          renderOrder();
          const focusTarget = listEl.querySelector(
            `[data-move="${direction === -1 ? 'up' : 'down'}"][data-index="${target}"]`,
          );
          if (focusTarget) focusTarget.focus();
        });
      });
    }

    renderOrder();

    let checked = false;
    playEl.querySelector('[data-act="check"]').addEventListener('click', () => {
      if (checked) return;
      checked = true;
      const listEl = playEl.querySelector('#order-list');
      let allCorrect = true;
      order.forEach((item, index) => {
        const li = listEl.querySelector(`li[data-item="${item.id}"]`);
        const correct = question.correctOrder[index] === item.id;
        li?.classList.add(correct ? 'is-correct' : 'is-wrong');
        if (!correct) allCorrect = false;
      });
      listEl.querySelectorAll('[data-move]').forEach((button) => {
        button.disabled = true;
      });
      const correctOrderText = question.correctOrder
        .map((id) => question.items.find((item) => item.id === id)?.text ?? id)
        .join(' ← ');
      const feedback = playEl.querySelector('#quiz-feedback');
      feedback.innerHTML = `
        <div class="quiz-feedback ${allCorrect ? 'ok' : 'no'}" role="status">
          <strong>${allCorrect ? '✓ ترتيب صحيح' : '✕ الترتيب غير صحيح'}</strong>
          ${escapeHtml(question.explanation)}
          <div class="mt-2 small"><strong>الترتيب الصحيح:</strong> ${escapeHtml(correctOrderText)}</div>
        </div>`;
      recordAnswer(question, allCorrect);
      playEl.querySelector('#quiz-actions').innerHTML = nextButton();
      wireNext();
    });
  }

  function renderAnatomyQuestion(question, category) {
    const target = ANATOMY_BY_ID[question.target];
    playEl.innerHTML = `
      ${progressHeader(question)}
      <div class="card">
        <div class="quiz-question">${escapeHtml(question.prompt)}</div>
        <p class="small muted">انقر على التركيب في النموذج ثلاثي الأبعاد، أو اختر من القائمة أدناه.</p>
        <div id="anatomy-viewer" style="margin-bottom:1rem"></div>
        <div class="anatomy-list" role="group" aria-label="خيارات التشريح">
          ${question.options
            .map(
              (id) => `
              <button type="button" data-anatomy-option="${id}" aria-pressed="false">
                ${escapeHtml(ANATOMY_BY_ID[id]?.ar ?? id)}
                <span class="english-term" style="display:block">${escapeHtml(ANATOMY_BY_ID[id]?.en ?? '')}</span>
              </button>`,
            )
            .join('')}
        </div>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions"></div>
      </div>`;

    let answered = false;

    function handleChoice(id) {
      if (answered) return;
      answered = true;
      anatomyAnswered = true;
      const isCorrect = id === question.target;
      playEl.querySelectorAll('[data-anatomy-option]').forEach((button) => {
        button.disabled = true;
        if (button.dataset.anatomyOption === question.target) {
          button.setAttribute('aria-pressed', 'true');
          button.style.background = '#d4f0e4';
          button.style.borderColor = '#2F9E74';
        }
        if (button.dataset.anatomyOption === id && !isCorrect) {
          button.style.background = '#f8d7da';
          button.style.borderColor = '#C9454F';
        }
      });
      if (anatomyHeart) {
        for (const mesh of anatomyHeart.getMeshesForId(id)) {
          setHighlight(mesh, true, isCorrect ? 0x2f9e74 : 0xc9454f);
        }
        for (const mesh of anatomyHeart.getMeshesForId(question.target)) {
          setHighlight(mesh, true, isCorrect ? 0x2f9e74 : 0x42c8e8);
        }
      }
      const feedback = playEl.querySelector('#quiz-feedback');
      feedback.innerHTML = `
        <div class="quiz-feedback ${isCorrect ? 'ok' : 'no'}" role="status">
          <strong>${isCorrect ? '✓ إجابة صحيحة' : `✕ إجابة غير صحيحة — الإجابة: ${escapeHtml(target?.ar ?? question.target)}`}</strong>
          ${escapeHtml(question.explanation)}
        </div>`;
      recordAnswer(question, isCorrect);
      playEl.querySelector('#quiz-actions').innerHTML = nextButton();
      wireNext();
    }

    playEl.querySelectorAll('[data-anatomy-option]').forEach((button) => {
      button.addEventListener('click', () => handleChoice(button.dataset.anatomyOption));
    });

    anatomyViewer = createModelViewer({
      mount: playEl.querySelector('#anatomy-viewer'),
      label: 'حدّد التركيب — نموذج تعليمي',
      hint: 'اسحب للدوران · انقر تركيبًا للإجابة',
      heightClass: 'viewer--short',
      build: () => {
        anatomyHeart = createHeartModel({ mode: 'cutaway', detail: false });
        anatomyHeart.group.scale.setScalar(0.95);
        return {
          group: anatomyHeart.group,
          dispose: () => anatomyHeart.dispose(),
        };
      },
      onReady: ({ api }) => {
        anatomyApi = api;
        const canvas = api.renderer.domElement;
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        let down = null;
        const isVisible = (object) => {
          let current = object;
          while (current) {
            if (!current.visible) return false;
            current = current.parent;
          }
          return true;
        };
        canvas.addEventListener('pointerdown', (event) => {
          down = { x: event.clientX, y: event.clientY };
        });
        canvas.addEventListener('pointerup', (event) => {
          if (!down || anatomyAnswered) return;
          const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
          down = null;
          if (moved > 6) return;
          const rect = canvas.getBoundingClientRect();
          pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, api.camera);
          const hits = raycaster.intersectObjects(anatomyHeart.group.children, true);
          const hit = hits.find((item) => item.object.userData.anatomyId && isVisible(item.object));
          if (hit) handleChoice(hit.object.userData.anatomyId);
        });
      },
    });
  }

  function wireNext() {
    const next = playEl.querySelector('[data-act="next"]');
    if (!next) return;
    next.addEventListener('click', () => {
      disposeAnatomyViewer();
      run.index += 1;
      renderQuestion();
    });
  }

  function renderSummary() {
    disposeAnatomyViewer();
    playEl.hidden = true;
    summaryEl.hidden = false;
    const total = run.questions.length;
    const percent = total ? Math.round((run.correct / total) * 100) : 0;
    if (run.wrong === 0 && run.correct > 0) award('perfect-run');
    if (run.score > persisted.bestScore) {
      saveSession({ bestScore: run.score, badges: [...run.earned] });
    }
    const completedCategories = Object.entries(run.categoryStats)
      .map(([id, stats]) => {
        const category = getCategoryMeta(id);
        return `<li>${escapeHtml(category?.ar ?? id)}: ${stats.correct} / ${stats.total}</li>`;
      })
      .join('');

    summaryEl.innerHTML = `
      <div class="card card--glass center" style="padding:var(--space-7)">
        <h2>انتهت الجولة — ${escapeHtml(run.label)}</h2>
        <div class="stat-grid mt-4">
          <div class="stat stat--rich"><span class="stat-label">النتيجة</span><span class="stat-value">${run.score}</span><span class="stat-unit">نقطة</span></div>
          <div class="stat"><span class="stat-label">الإجابات الصحيحة</span><span class="stat-value">${run.correct}</span><span class="stat-unit">من ${total}</span></div>
          <div class="stat"><span class="stat-label">النسبة</span><span class="stat-value">${percent}%</span></div>
        </div>
        <div class="progress mt-4"><span style="width:${percent}%"></span></div>
        <ul class="mt-4" style="text-align:start;display:inline-block">${completedCategories}</ul>
        <div class="badge-grid mt-4">
          ${BADGES.map(
            (badge) => `
            <div class="achievement ${run.earned.has(badge.id) ? 'earned' : ''}">
              <div class="ach-icon" aria-hidden="true">${badge.icon}</div>
              <div class="ach-name">${escapeHtml(badge.name)}</div>
              <div class="ach-desc">${escapeHtml(badge.desc)}</div>
            </div>`,
          ).join('')}
        </div>
        <div class="toolbar mt-5" style="justify-content:center">
          <button class="btn btn-primary" type="button" data-act="retry">أعد المحاولة</button>
          <button class="btn btn-ghost" type="button" data-act="home">العودة إلى الفئات</button>
        </div>
      </div>`;

    summaryEl.querySelector('[data-act="retry"]').addEventListener('click', () => {
      startRun(run.label === 'الجولة الكاملة' ? 'all' : run.questions[0]?.category ?? 'all');
    });
    summaryEl.querySelector('[data-act="home"]').addEventListener('click', () => {
      summaryEl.hidden = true;
      homeEl.hidden = false;
      refreshBadgeCards();
    });
  }

  root.querySelectorAll('[data-start]').forEach((button) => {
    button.addEventListener('click', () => startRun(button.dataset.start));
  });

  return () => {
    disposeAnatomyViewer();
  };
}
