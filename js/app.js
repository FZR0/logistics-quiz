/**
 * 物流與供應鏈系統設計 刷題系統 - 主應用程式控制器
 */
(function () {
  const bank = window.QUESTION_BANK;
  const storage = window.QuizStorage;
  const engine = window.QuizEngine;

  if (!bank || !storage || !engine) {
    console.error('缺少必要的題庫或核心模組');
    return;
  }

  const chapterMap = {};
  const chapterCountMap = {};
  bank.chapters.forEach((ch) => {
    chapterMap[ch.id] = ch;
    chapterCountMap[ch.id] = 0;
  });
  bank.questions.forEach((q) => {
    chapterCountMap[q.chapter] = (chapterCountMap[q.chapter] || 0) + 1;
  });

  const questionById = {};
  bank.questions.forEach((q) => {
    questionById[q.id] = q;
  });

  // ==================== 應用程式狀態 ====================
  const prefs = storage.getPrefs();

  const state = {
    activeView: 'setup', // 'setup' | 'quiz' | 'result' | 'history' | 'mistakes' | 'bank'
    setup: {
      mode: 'preset30', // 'preset30' | 'custom' | 'all_random'
      customCount: 50,
      selectedChapters: bank.chapters.map((c) => c.id),
      timerMode: prefs.timerMode || 'countup',
      countdownMinutes: prefs.countdownMinutes || 30,
      viewMode: prefs.viewMode || 'single',
      shuffleOptions: Boolean(prefs.shuffleOptions)
    },
    quiz: {
      session: null,
      lastConfig: null,
      answers: {}, // { [questionId]: 'A' | 'B' | 'C' | 'D' }
      flagged: new Set(),
      currentIndex: 0,
      viewMode: prefs.viewMode || 'single',
      elapsedSeconds: 0,
      remainingSeconds: 0,
      paused: false,
      timerId: null
    },
    result: {
      attempt: null,
      fromHistory: false,
      filter: 'all' // 'all' | 'wrong' | 'correct' | 'flagged'
    }
  };

  // ==================== DOM 輔助工具 ====================
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  // ==================== 主題與導覽切換 ====================
  function applyTheme(theme) {
    const safeTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', safeTheme);
    $('themeIcon').textContent = safeTheme === 'dark' ? '☀️' : '🌙';
    storage.savePrefs({ theme: safeTheme });
  }

  function switchView(viewName, options = {}) {
    if (state.activeView === 'quiz' && viewName !== 'quiz' && !options.force) {
      const ok = window.confirm('目前測驗仍在進行中，確定要離開並放棄這次未提交的作答嗎？');
      if (!ok) return;
      stopQuizTimer();
      state.quiz.session = null;
    }

    state.activeView = viewName;

    document.querySelectorAll('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    const navHighlight = viewName === 'result' && state.result.fromHistory ? 'history' : viewName;
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === navHighlight);
    });

    if (viewName === 'setup') {
      refreshGlobalBadgesAndHomeStats();
      updateSetupSummary();
    } else if (viewName === 'history') {
      renderHistoryView();
    } else if (viewName === 'mistakes') {
      renderMistakesView();
    } else if (viewName === 'bank') {
      renderBankView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function starredIds() {
    const stars = storage.getPrefs().stars;
    return Array.isArray(stars) ? bank.questions.filter(q => stars.includes(q.id)).map(q => q.id) : [];
  }

  function refreshGlobalBadgesAndHomeStats() {
    const stars = starredIds();
    $('practiceStarsBtn').disabled = !stars.length;
    $('practiceStarsBtn').textContent = '★ 複習星號題（' + stars.length + ' 題）';
    const history = storage.getHistory();
    const mistakes = storage.getMistakes();
    const mistakeIds = Object.keys(mistakes).filter((id) => Boolean(questionById[id]));

    $('navHistoryBadge').textContent = history.length;
    $('navMistakesBadge').textContent = mistakeIds.length;
    $('heroTotalQuestions').textContent = bank.questions.length;

    $('homeStatAttempts').textContent = history.length;
    $('homeStatMistakes').textContent = mistakeIds.length;
    if (history.length > 0) {
      const avg = history.reduce((sum, item) => sum + (Number(item.score) || 0), 0) / history.length;
      $('homeStatAvg').textContent = `${avg.toFixed(1)} 分`;
    } else {
      $('homeStatAvg').textContent = '--';
    }

    const quickMistakeBtn = $('quickStartMistakesBtn');
    if (mistakeIds.length > 0) {
      quickMistakeBtn.classList.remove('hidden');
      $('quickMistakeCount').textContent = mistakeIds.length;
    } else {
      quickMistakeBtn.classList.add('hidden');
    }
  }

  // ==================== 視圖 1：首頁刷題設定 ====================
  function renderChapterSelector() {
    const grid = $('chapterGrid');
    grid.innerHTML = bank.chapters
      .map((ch) => {
        const checked = state.setup.selectedChapters.includes(ch.id);
        const count = chapterCountMap[ch.id] || 0;
        return `
          <label class="chapter-pill ${checked ? 'checked' : ''}" data-ch-pill="${ch.id}">
            <span class="chapter-pill-left">
              <input type="checkbox" value="${ch.id}" ${checked ? 'checked' : ''} />
              <span class="chapter-pill-name" title="${escapeHtml(ch.title)}">${escapeHtml(ch.shortTitle)}</span>
            </span>
            <span class="chapter-pill-count">${count} 題</span>
          </label>
        `;
      })
      .join('');

    grid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const chId = Number(cb.value);
        if (cb.checked) {
          if (!state.setup.selectedChapters.includes(chId)) {
            state.setup.selectedChapters.push(chId);
          }
        } else {
          state.setup.selectedChapters = state.setup.selectedChapters.filter((id) => id !== chId);
        }
        state.setup.selectedChapters.sort((a, b) => a - b);
        cb.closest('.chapter-pill').classList.toggle('checked', cb.checked);
        updateSetupSummary();
      });
    });
  }

  function getAvailablePoolCount() {
    return state.setup.selectedChapters.reduce((sum, chId) => sum + (chapterCountMap[chId] || 0), 0);
  }

  function updateSetupSummary() {
    const available = getAvailablePoolCount();
    $('availableCountText').textContent = available;

    // 同步自定義題數範圍
    const slider = $('customCountSlider');
    const numInput = $('customCountInput');
    const maxVal = Math.max(1, available);
    slider.max = maxVal;
    numInput.max = maxVal;

    if (state.setup.customCount > maxVal) {
      state.setup.customCount = maxVal;
    }
    if (state.setup.customCount < 1) {
      state.setup.customCount = 1;
    }
    slider.value = state.setup.customCount;
    numInput.value = state.setup.customCount;

    // 切換模式卡片選中樣式與自定義面板顯示
    document.querySelectorAll('.mode-card').forEach((card) => {
      const active = card.dataset.modeCard === state.setup.mode;
      card.classList.toggle('selected', active);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = active;
    });
    $('customCountPanel').classList.toggle('hidden', state.setup.mode !== 'custom');

    // 計算本次實際抽題數
    let plannedCount = 0;
    if (available > 0) {
      if (state.setup.mode === 'preset30') {
        plannedCount = Math.min(30, available);
      } else if (state.setup.mode === 'custom') {
        plannedCount = Math.min(state.setup.customCount, available);
      } else {
        plannedCount = available;
      }
    }

    $('summaryQuestionCount').textContent = available > 0 ? `${plannedCount} 題` : '請先選擇章節';
    if (state.setup.selectedChapters.length === bank.chapters.length) {
      $('summaryChapterCount').textContent = `全部 ${bank.chapters.length} 章`;
    } else if (state.setup.selectedChapters.length === 0) {
      $('summaryChapterCount').textContent = '未選擇';
    } else {
      $('summaryChapterCount').textContent = `已選 ${state.setup.selectedChapters.length} 章`;
    }

    $('summaryTimerMode').textContent =
      state.setup.timerMode === 'countdown'
        ? `倒數 ${state.setup.countdownMinutes} 分鐘`
        : '正計時（自動記錄）';

    const startBtn = $('startQuizBtn');
    startBtn.disabled = available === 0;
    startBtn.textContent =
      available > 0 ? `立即開始刷題（${plannedCount} 題）` : '請至少勾選一個章節';
  }

  function initSetupEvents() {
    $('instantToggle').checked = Boolean(prefs.instant);
    $('instantToggle').onchange = () => storage.savePrefs({ instant: $('instantToggle').checked });
    $('practiceStarsBtn').onclick = () => {
      const ids = starredIds();
      if (ids.length) launchQuiz({
        mode: 'stars', modeLabel: '星號題複習', specificQuestionIds: ids,
        shuffleOptions: state.setup.shuffleOptions, timerMode: 'countup'
      });
    };
    renderChapterSelector();

    // 出題模式選擇
    document.querySelectorAll('.mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.setup.mode = card.dataset.modeCard;
        updateSetupSummary();
      });
    });

    // 自定義題數輸入與滑桿連動
    $('customCountSlider').addEventListener('input', (e) => {
      state.setup.customCount = Number(e.target.value) || 1;
      $('customCountInput').value = state.setup.customCount;
      updateSetupSummary();
    });

    $('customCountInput').addEventListener('input', (e) => {
      const maxVal = Math.max(1, getAvailablePoolCount());
      let val = parseInt(e.target.value, 10);
      if (Number.isNaN(val)) return;
      val = Math.max(1, Math.min(maxVal, val));
      state.setup.customCount = val;
      $('customCountSlider').value = val;
      updateSetupSummary();
    });

    $('customCountInput').addEventListener('blur', () => {
      updateSetupSummary();
    });

    $('quickCountChips').querySelectorAll('[data-quick-count]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const available = Math.max(1, getAvailablePoolCount());
        const raw = btn.dataset.quickCount;
        state.setup.customCount = raw === 'max' ? available : Math.min(Number(raw), available);
        state.setup.mode = 'custom';
        updateSetupSummary();
      });
    });

    // 章節快捷選取
    $('selectAllChaptersBtn').addEventListener('click', () => {
      state.setup.selectedChapters = bank.chapters.map((c) => c.id);
      renderChapterSelector();
      updateSetupSummary();
    });

    $('selectMidtermChaptersBtn').addEventListener('click', () => {
      state.setup.selectedChapters = [1, 2, 3, 4, 5, 6];
      renderChapterSelector();
      updateSetupSummary();
    });

    $('selectFinalChaptersBtn').addEventListener('click', () => {
      state.setup.selectedChapters = [7, 8, 9, 10, 11, 12, 13, 14];
      renderChapterSelector();
      updateSetupSummary();
    });

    $('clearChaptersBtn').addEventListener('click', () => {
      state.setup.selectedChapters = [];
      renderChapterSelector();
      updateSetupSummary();
    });

    // 計時方式切換
    document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.timerMode === state.setup.timerMode);
      btn.addEventListener('click', () => {
        state.setup.timerMode = btn.dataset.timerMode;
        document.querySelectorAll('[data-timer-mode]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        $('countdownConfig').classList.toggle('hidden', state.setup.timerMode !== 'countdown');
        storage.savePrefs({ timerMode: state.setup.timerMode });
        updateSetupSummary();
      });
    });
    $('countdownConfig').classList.toggle('hidden', state.setup.timerMode !== 'countdown');
    $('countdownMinutesInput').value = state.setup.countdownMinutes;

    $('countdownMinutesInput').addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (!Number.isNaN(val) && val >= 1 && val <= 240) {
        state.setup.countdownMinutes = val;
        storage.savePrefs({ countdownMinutes: val });
        updateSetupSummary();
      }
    });

    document.querySelectorAll('[data-countdown]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mins = Number(btn.dataset.countdown);
        state.setup.countdownMinutes = mins;
        $('countdownMinutesInput').value = mins;
        storage.savePrefs({ countdownMinutes: mins });
        updateSetupSummary();
      });
    });

    // 預設作答檢視模式
    document.querySelectorAll('[data-view-pref]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewPref === state.setup.viewMode);
      btn.addEventListener('click', () => {
        state.setup.viewMode = btn.dataset.viewPref;
        document.querySelectorAll('[data-view-pref]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        storage.savePrefs({ viewMode: state.setup.viewMode });
      });
    });

    // 選項隨機開關
    $('shuffleOptionsToggle').checked = state.setup.shuffleOptions;
    $('shuffleOptionsToggle').addEventListener('change', (e) => {
      state.setup.shuffleOptions = e.target.checked;
      storage.savePrefs({ shuffleOptions: state.setup.shuffleOptions });
    });

    // 開始刷題按鈕
    $('startQuizBtn').addEventListener('click', () => {
      launchQuiz({
        mode: state.setup.mode,
        chapters: state.setup.selectedChapters.slice(),
        count: state.setup.customCount,
        shuffleOptions: state.setup.shuffleOptions,
        timerMode: state.setup.timerMode,
        countdownSeconds: state.setup.countdownMinutes * 60,
        viewMode: state.setup.viewMode
      });
    });

    // 快捷錯題本重練
    $('quickStartMistakesBtn').addEventListener('click', () => {
      startMistakePractice();
    });
  }

  // ==================== 視圖 2：作答流程與計時器 ====================
  function launchQuiz(config) {
    try {
      const session = engine.createQuizSession(config, bank);
      stopQuizTimer();

      state.quiz.session = session;
      state.quiz.lastConfig = config;
      state.quiz.answers = {};
      const stars = new Set(starredIds());
      state.quiz.flagged = new Set(session.questions.map(q => q.questionId).filter(id => stars.has(id)));
      state.quiz.instant = $('instantToggle').checked;
      state.quiz.checked = new Set();
      state.quiz.currentIndex = 0;
      state.quiz.viewMode = config.viewMode || state.setup.viewMode || 'single';
      state.quiz.elapsedSeconds = 0;
      state.quiz.remainingSeconds = session.timerMode === 'countdown' ? session.countdownSeconds : 0;
      state.quiz.paused = false;

      $('quizModeBadge').textContent = session.modeLabel + (state.quiz.instant ? ' · 逐題練習' : '');
      $('quizTotalCount').textContent = session.questions.length;
      $('pauseOverlay').classList.add('hidden');
      $('submitModal').classList.add('hidden');

      switchView('quiz', { force: true });
      applyQuizViewMode(state.quiz.viewMode);
      renderQuizAll();
      startQuizTimer();
    } catch (err) {
      showToast(err.message || '無法建立測驗，請檢查設定。');
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    updateTimerDisplay();
    state.quiz.timerId = window.setInterval(() => {
      if (state.quiz.paused || !state.quiz.session) return;
      state.quiz.elapsedSeconds += 1;
      if (state.quiz.session.timerMode === 'countdown') {
        state.quiz.remainingSeconds = Math.max(0, state.quiz.remainingSeconds - 1);
        updateTimerDisplay();
        if (state.quiz.remainingSeconds <= 0) {
          stopQuizTimer();
          showToast('模擬考時間到！已自動提交並批改試卷。');
          finalizeAndSubmitQuiz(true);
        }
      } else {
        updateTimerDisplay();
      }
    }, 1000);
  }

  function stopQuizTimer() {
    if (state.quiz.timerId) {
      window.clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const pill = $('quizTimerPill');
    const text = $('quizTimerText');
    if (!state.quiz.session) return;

    if (state.quiz.session.timerMode === 'countdown') {
      text.textContent = engine.formatDuration(state.quiz.remainingSeconds);
      pill.classList.toggle('timer-warning', state.quiz.remainingSeconds <= 300);
    } else {
      text.textContent = engine.formatDuration(state.quiz.elapsedSeconds);
      pill.classList.remove('timer-warning');
    }
  }

  function applyQuizViewMode(mode) {
    state.quiz.viewMode = mode;
    $('switchSingleViewBtn').classList.toggle('active', mode === 'single');
    $('switchListViewBtn').classList.toggle('active', mode === 'list');
    $('singleQuestionContainer').classList.toggle('hidden', mode !== 'single');
    $('listQuestionsContainer').classList.toggle('hidden', mode !== 'list');
    renderQuizQuestions();
  }

  function renderQuizAll() {
    updateQuizProgress();
    renderQuizNavigator();
    renderQuizQuestions();
  }

  function updateQuizProgress() {
    const session = state.quiz.session;
    if (!session) return;
    const total = session.questions.length;
    const answered = Object.keys(state.quiz.answers).length;
    const remaining = total - answered;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

    $('quizAnsweredCount').textContent = answered;
    $('quizProgressFill').style.width = `${pct}%`;
    $('navRemainingText').textContent =
      remaining > 0 ? `剩餘 ${remaining} 題未答` : '全部題目已作答完成！';
  }

  function renderQuizNavigator() {
    const session = state.quiz.session;
    if (!session) return;
    const grid = $('quizNavigatorGrid');

    grid.innerHTML = session.questions
      .map((q, idx) => {
        const classes = ['nav-num-btn'];
        if (state.quiz.answers[q.questionId]) classes.push('answered');
        if (state.quiz.flagged.has(q.questionId)) classes.push('flagged');
        if (state.quiz.viewMode === 'single' && idx === state.quiz.currentIndex) {
          classes.push('current');
        }
        return `<button type="button" class="${classes.join(' ')}" data-nav-qidx="${idx}">${idx + 1}</button>`;
      })
      .join('');

    grid.querySelectorAll('[data-nav-qidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.navQidx);
        state.quiz.currentIndex = idx;
        if (state.quiz.viewMode === 'single') {
          renderSingleQuestion();
          renderQuizNavigator();
        } else {
          const target = document.getElementById(`list-q-${idx}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function optionMapping(q) {
    if (!q.options.some(o => o.originalKey && o.originalKey !== o.displayKey)) return '';
    return '<p class="hint-text">解析原選項 → 本次選項　' +
      q.options.slice().sort((a,b) => a.originalKey.localeCompare(b.originalKey))
        .map(o => escapeHtml(o.originalKey + '→' + o.displayKey)).join('　') + '</p>';
  }

  function buildQuestionCardHtml(q, idx, total, isSingle) {
    const selected = state.quiz.answers[q.questionId] || null;
    const locked = state.quiz.checked.has(q.questionId);
    const correct = q.options.find(o => o.displayKey === q.correctKey);
    const feedback = !state.quiz.instant ? '' : locked
      ? `<div role="status" class="feedback ${selected === q.correctKey ? 'right' : 'wrong'}">
           <strong>${selected === q.correctKey ? '答對了' : '答錯了'} · 正解 ${q.correctKey}　${escapeHtml(correct.text)}</strong>
           ${optionMapping(q)}<div>${escapeHtml(q.explanation)}</div></div>`
      : `<button type="button" class="btn btn-primary btn-block check-one" data-check="${idx}" ${selected ? '' : 'disabled'}>送出本題並看解析</button>`;
    const isFlagged = state.quiz.flagged.has(q.questionId);
    const chMeta = chapterMap[q.chapter];
    const chLabel = chMeta ? chMeta.shortTitle : `Ch${String(q.chapter).padStart(2, '0')}`;

    const contextHtml = q.context
      ? `<div class="q-context-box">${escapeHtml(q.context)}</div>`
      : '';

    const optionsHtml = q.options
      .map((opt) => {
        const isSel = selected === opt.displayKey;
        return `
          <button type="button"
                  ${locked ? 'disabled' : ''}
                  class="option-btn ${locked && opt.displayKey === q.correctKey ? 'right' : ''} ${isSel ? 'selected' : ''}"
                  data-qid="${escapeHtml(q.questionId)}"
                  data-opt-key="${opt.displayKey}">
            <span class="option-key">${opt.displayKey}</span>
            <span class="option-text">${escapeHtml(opt.text)}</span>
          </button>
        `;
      })
      .join('');

    const footerHtml = isSingle
      ? `
        <div class="stage-footer">
          <button type="button" class="btn btn-secondary" id="prevQuestionBtn" ${idx === 0 ? 'disabled' : ''}>
            ← 上一題
          </button>
          <span class="hint-text">第 ${idx + 1} / ${total} 題</span>
          ${
            idx === total - 1
              ? `<button type="button" class="btn btn-primary" id="stageSubmitBtn">提交並查看分數 ✓</button>`
              : `<button type="button" class="btn btn-primary" id="nextQuestionBtn">下一題 →</button>`
          }
        </div>
      `
      : '';

    return `
      <div class="q-meta-bar">
        <div class="q-meta-left">
          <span class="q-index-badge">第 ${idx + 1} 題${isSingle ? ` / 共 ${total} 題` : ''}</span>
          <span class="q-chapter-tag">${escapeHtml(chLabel)} · 原第 ${q.number} 題</span>
        </div>
        <button type="button" class="flag-btn ${isFlagged ? 'flagged' : ''}" data-flag-qid="${escapeHtml(q.questionId)}">
          ${isFlagged ? '★ 已標記' : '☆ 標記'}
        </button>
      </div>
      ${contextHtml}
      <p class="q-stem">${escapeHtml(q.question)}</p>
      <div class="options-stack">${optionsHtml}</div>
      ${feedback}
      ${footerHtml}
    `;
  }

  function renderQuizQuestions() {
    if (state.quiz.viewMode === 'single') {
      renderSingleQuestion();
    } else {
      renderListQuestions();
    }
  }

  function renderSingleQuestion() {
    const session = state.quiz.session;
    if (!session) return;
    const idx = state.quiz.currentIndex;
    const q = session.questions[idx];
    const container = $('singleQuestionContainer');
    container.innerHTML = buildQuestionCardHtml(q, idx, session.questions.length, true);
    bindQuestionInteractions(container);

    const prevBtn = $('prevQuestionBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.quiz.currentIndex > 0) {
          state.quiz.currentIndex -= 1;
          renderSingleQuestion();
          renderQuizNavigator();
        }
      });
    }
    const nextBtn = $('nextQuestionBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.quiz.currentIndex < session.questions.length - 1) {
          state.quiz.currentIndex += 1;
          renderSingleQuestion();
          renderQuizNavigator();
        }
      });
    }
    const submitBtn = $('stageSubmitBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', openSubmitConfirmModal);
    }
  }

  function renderListQuestions() {
    const session = state.quiz.session;
    if (!session) return;
    const container = $('listQuestionsContainer');
    const total = session.questions.length;

    container.innerHTML = session.questions
      .map(
        (q, idx) =>
          `<div class="card list-question-card" id="list-q-${idx}">${buildQuestionCardHtml(q, idx, total, false)}</div>`
      )
      .join('');

    bindQuestionInteractions(container);
  }

  function bindQuestionInteractions(rootEl) {
    rootEl.querySelectorAll('[data-check]').forEach(btn => {
      btn.onclick = () => {
        const q = state.quiz.session.questions[Number(btn.dataset.check)];
        if (!state.quiz.answers[q.questionId]) return;
        state.quiz.checked.add(q.questionId);
        renderQuizQuestions();
        const option = rootEl.querySelector('[data-qid="' + q.questionId + '"]');
        option.closest('.options-stack').nextElementSibling.scrollIntoView({block: 'nearest'});
      };
    });
    rootEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const optKey = btn.dataset.optKey;
        selectAnswer(qid, optKey);
      });
    });

    rootEl.querySelectorAll('[data-flag-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.flagQid;
        toggleFlag(qid);
      });
    });
  }

  function selectAnswer(questionId, optKey) {
    if (state.quiz.checked.has(questionId)) return;
    state.quiz.answers[questionId] = optKey;
    if (state.quiz.instant) {
      const idx = state.quiz.session.questions.findIndex(q => q.questionId === questionId);
      document.querySelectorAll('[data-check="' + idx + '"]').forEach(btn => btn.disabled = false);
    }
    updateQuizProgress();
    renderQuizNavigator();

    // 局部更新選項樣式以保持流暢無閃爍
    document
      .querySelectorAll(`.option-btn[data-qid="${CSS.escape(questionId)}"]`)
      .forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.optKey === optKey);
      });
  }

  function toggleFlag(questionId) {
    if (state.quiz.flagged.has(questionId)) {
      state.quiz.flagged.delete(questionId);
    } else {
      state.quiz.flagged.add(questionId);
    }
    const isFlagged = state.quiz.flagged.has(questionId);
    const stars = new Set(starredIds());
    if (isFlagged) stars.add(questionId);
    else stars.delete(questionId);
    storage.savePrefs({ stars: [...stars] });
    document
      .querySelectorAll(`[data-flag-qid="${CSS.escape(questionId)}"]`)
      .forEach((btn) => {
        btn.classList.toggle('flagged', isFlagged);
        btn.textContent = isFlagged ? '★ 已標記' : '☆ 標記';
      });
    renderQuizNavigator();
  }

  function openSubmitConfirmModal() {
    const session = state.quiz.session;
    if (!session) return;
    const total = session.questions.length;
    const answered = Object.keys(state.quiz.answers).length;
    const unanswered = total - answered;
    const flaggedCount = state.quiz.flagged.size;

    $('submitModalMessage').textContent =
      unanswered > 0
        ? `你還有 ${unanswered} 題尚未作答，確定要現在交卷嗎？未作答題目將以答錯計分並顯示正解。`
        : '所有題目皆已作答完畢！確認交卷後將立即批改並寫入歷史紀錄。';

    $('submitModalStats').innerHTML = `
      <div class="submit-stat"><strong>${answered}</strong><span>已作答</span></div>
      <div class="submit-stat"><strong style="color:${unanswered > 0 ? 'var(--danger)' : 'var(--success)'}">${unanswered}</strong><span>未作答</span></div>
      <div class="submit-stat"><strong style="color:var(--warn)">${flaggedCount}</strong><span>已標記</span></div>
    `;

    $('submitModal').classList.remove('hidden');
  }

  function finalizeAndSubmitQuiz(timedOut = false) {
    const session = state.quiz.session;
    if (!session) return;

    stopQuizTimer();
    $('submitModal').classList.add('hidden');
    $('pauseOverlay').classList.add('hidden');

    const attempt = engine.gradeSession(
      session,
      state.quiz.answers,
      state.quiz.flagged,
      state.quiz.elapsedSeconds,
      bank,
      timedOut
    );

    storage.saveAttempt(attempt);
    state.quiz.session = null;
    refreshGlobalBadgesAndHomeStats();

    openResultView(attempt, false);
  }

  function initQuizEvents() {
    $('pauseTimerBtn').addEventListener('click', () => {
      if (!state.quiz.session) return;
      state.quiz.paused = true;
      $('pauseOverlay').classList.remove('hidden');
    });

    $('resumeTimerBtn').addEventListener('click', () => {
      state.quiz.paused = false;
      $('pauseOverlay').classList.add('hidden');
    });

    $('switchSingleViewBtn').addEventListener('click', () => applyQuizViewMode('single'));
    $('switchListViewBtn').addEventListener('click', () => applyQuizViewMode('list'));

    $('topSubmitBtn').addEventListener('click', openSubmitConfirmModal);
    $('sidebarSubmitBtn').addEventListener('click', openSubmitConfirmModal);
    $('cancelSubmitBtn').addEventListener('click', () => $('submitModal').classList.add('hidden'));
    $('confirmSubmitBtn').addEventListener('click', () => finalizeAndSubmitQuiz(false));

    $('abortQuizBtn').addEventListener('click', () => switchView('setup'));

    $('jumpUnansweredBtn').addEventListener('click', () => {
      const session = state.quiz.session;
      if (!session) return;
      const total = session.questions.length;
      for (let offset = 1; offset <= total; offset += 1) {
        const idx = (state.quiz.currentIndex + offset) % total;
        const q = session.questions[idx];
        if (!state.quiz.answers[q.questionId]) {
          state.quiz.currentIndex = idx;
          if (state.quiz.viewMode === 'single') {
            renderSingleQuestion();
            renderQuizNavigator();
          } else {
            const el = document.getElementById(`list-q-${idx}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }
      }
      showToast('太棒了！全部題目都已經作答完畢。');
    });

    // 鍵盤快捷鍵（單題模式）
    document.addEventListener('keydown', (e) => {
      if (state.activeView !== 'quiz' || !state.quiz.session || state.quiz.paused) return;
      if (!$('submitModal').classList.contains('hidden')) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (state.quiz.viewMode !== 'single') return;

      const q = state.quiz.session.questions[state.quiz.currentIndex];
      if (!q) return;

      const key = e.key.toUpperCase();
      const mapKey = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', A: 'A', B: 'B', C: 'C', D: 'D' };
      if (mapKey[key]) {
        e.preventDefault();
        selectAnswer(q.questionId, mapKey[key]);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (state.quiz.currentIndex < state.quiz.session.questions.length - 1) {
          state.quiz.currentIndex += 1;
          renderSingleQuestion();
          renderQuizNavigator();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (state.quiz.currentIndex > 0) {
          state.quiz.currentIndex -= 1;
          renderSingleQuestion();
          renderQuizNavigator();
        }
      } else if (key === 'F') {
        e.preventDefault();
        toggleFlag(q.questionId);
      }
    });
  }

  // ==================== 視圖 3：批改成績與詳細解析 ====================
  function openResultView(attempt, fromHistory) {
    state.result.attempt = attempt;
    state.result.fromHistory = Boolean(fromHistory);
    // 若有錯題，預設先顯示全部（方便總覽）且明顯標示錯題篩選鈕
    state.result.filter = 'all';

    switchView('result', { force: true });
    renderResultView();
  }

  function renderResultView() {
    const attempt = state.result.attempt;
    if (!attempt) return;

    // 是否由歷史紀錄進入
    $('resultHistoryBackbar').classList.toggle('hidden', !state.result.fromHistory);
    if (state.result.fromHistory) {
      $('resultHistoryStamp').textContent = `歷史紀錄檢視 · 提交時間：${engine.formatDateTime(attempt.finishedAt)}`;
    }

    // 分數圓環動畫
    const score = Number(attempt.score) || 0;
    const circumference = 2 * Math.PI * 58; // 364.42
    const ring = $('resultScoreRing');
    const grade = engine.getGradeBadge(score);

    $('resultScoreValue').textContent = Number.isInteger(score) ? score : score.toFixed(1);
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
    ring.style.stroke =
      grade.tone === 'excellent' || grade.tone === 'good'
        ? '#16a34a'
        : grade.tone === 'solid'
        ? '#2563eb'
        : grade.tone === 'warn'
        ? '#d97706'
        : '#dc2626';

    window.requestAnimationFrame(() => {
      ring.style.strokeDashoffset = circumference * (1 - Math.max(0, Math.min(100, score)) / 100);
    });

    const gradePill = $('resultGradePill');
    gradePill.className = `grade-pill grade-${grade.tone}`;
    gradePill.textContent = `${grade.grade} · ${grade.label}`;

    $('resultModeLabel').textContent = attempt.modeLabel;
    $('resultTimedOutBadge').classList.toggle('hidden', !attempt.timedOut);

    const wrongAndUnanswered = attempt.wrongCount + attempt.unansweredCount;
    $('resultHeadline').textContent =
      wrongAndUnanswered === 0
        ? '完美滿分！全部題目一題不漏！'
        : `本次答對 ${attempt.correctCount} / ${attempt.total} 題，共有 ${wrongAndUnanswered} 題需要訂正`;

    $('resultSubline').textContent = `完成時間：${engine.formatDateTime(attempt.finishedAt)}${
      attempt.shuffleOptions ? ' · 已啟用選項隨機打亂' : ''
    }`;

    $('resCorrectCount').textContent = attempt.correctCount;
    $('resWrongCount').textContent = attempt.wrongCount;
    $('resUnansweredCount').textContent = attempt.unansweredCount;
    $('resElapsedText').textContent = engine.formatDuration(attempt.elapsedSeconds);
    $('resAvgTimeText').textContent = `${attempt.avgSecondsPerQuestion} 秒`;

    // 重考本次錯題按鈕
    const retryBtn = $('retryWrongBtn');
    if (wrongAndUnanswered > 0) {
      retryBtn.classList.remove('hidden');
      retryBtn.textContent = `只重測本次錯題（${wrongAndUnanswered} 題）`;
    } else {
      retryBtn.classList.add('hidden');
    }

    // 各章節正確率弱點條
    const barsEl = $('resultChapterBars');
    barsEl.innerHTML = (attempt.chapterStats || [])
      .map((cs) => {
        const barClass =
          cs.accuracy >= 80 ? 'ch-bar-good' : cs.accuracy >= 60 ? 'ch-bar-mid' : 'ch-bar-low';
        return `
          <div class="ch-bar-row">
            <div class="ch-bar-top">
              <span>${escapeHtml(cs.title)}</span>
              <span>${cs.correct}/${cs.total} 題（${cs.accuracy}%）</span>
            </div>
            <div class="ch-bar-track">
              <div class="ch-bar-fill ${barClass}" style="width: ${cs.accuracy}%"></div>
            </div>
          </div>
        `;
      })
      .join('');

    // 題號對錯快速導覽條
    const jumpEl = $('resultJumpGrid');
    jumpEl.innerHTML = attempt.details
      .map((item, idx) => {
        const cls = item.isCorrect
          ? 'jump-correct'
          : item.isUnanswered
          ? 'jump-unanswered'
          : 'jump-wrong';
        const title = item.isCorrect ? '答對' : item.isUnanswered ? '未作答' : '答錯';
        return `<button type="button" class="jump-pill ${cls}" data-jump-ridx="${idx}" title="第 ${idx + 1} 題（${title}）">${idx + 1}</button>`;
      })
      .join('');

    jumpEl.querySelectorAll('[data-jump-ridx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.jumpRidx);
        // 若目前篩選把目標題過濾掉了，自動切回全部再跳轉
        if (!document.getElementById(`review-q-${idx}`)) {
          state.result.filter = 'all';
          renderReviewFilterTabs();
          renderReviewList();
        }
        const target = document.getElementById(`review-q-${idx}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // 篩選數量
    const flaggedCount = attempt.details.filter((d) => d.flagged).length;
    $('rfAllCount').textContent = attempt.total;
    $('rfWrongCount').textContent = wrongAndUnanswered;
    $('rfCorrectCount').textContent = attempt.correctCount;
    $('rfFlaggedCount').textContent = flaggedCount;

    renderReviewFilterTabs();
    renderReviewList();
  }

  function renderReviewFilterTabs() {
    $('reviewFilterTabs')
      .querySelectorAll('[data-review-filter]')
      .forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.reviewFilter === state.result.filter);
      });
  }

  function renderReviewList() {
    const attempt = state.result.attempt;
    if (!attempt) return;

    const filtered = attempt.details.filter((item) => {
      if (state.result.filter === 'wrong') return !item.isCorrect;
      if (state.result.filter === 'correct') return item.isCorrect;
      if (state.result.filter === 'flagged') return item.flagged;
      return true;
    });

    const listEl = $('reviewList');
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🎯</div>
          <h3>此分類下沒有題目</h3>
          <p>切換上方篩選頁籤以檢視其他題目。</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const statusCls = item.isCorrect
          ? 'status-correct'
          : item.isUnanswered
          ? 'status-unanswered'
          : 'status-wrong';
        const badgeCls = item.isCorrect ? 'correct' : item.isUnanswered ? 'unanswered' : 'wrong';
        const badgeText = item.isCorrect ? '✓ 答對' : item.isUnanswered ? '— 未作答' : '✗ 答錯';
        const chMeta = chapterMap[item.chapter];
        const chLabel = chMeta ? chMeta.shortTitle : `Ch${String(item.chapter).padStart(2, '0')}`;

        const contextHtml = item.context
          ? `<div class="q-context-box">${escapeHtml(item.context)}</div>`
          : '';

        const optionsHtml = item.options
          .map((opt) => {
            const isRight = opt.displayKey === item.correctKey;
            const isUserPick = opt.displayKey === item.selectedKey;
            let cls = 'review-opt';
            let tagHtml = '';

            if (isRight) {
              cls += ' opt-correct';
              tagHtml = isUserPick
                ? '<span class="opt-tag opt-tag-correct">✓ 你的作答・正確</span>'
                : '<span class="opt-tag opt-tag-correct">✓ 正確答案</span>';
            } else if (isUserPick) {
              cls += ' opt-wrong';
              tagHtml = '<span class="opt-tag opt-tag-wrong">✗ 你的作答（選錯）</span>';
            }

            return `
              <div class="${cls}">
                <div class="review-opt-main">
                  <span class="review-opt-key">(${opt.displayKey})</span>
                  <span>${escapeHtml(opt.text)}</span>
                </div>
                ${tagHtml}
              </div>
            `;
          })
          .join('');

        const diffHtml = !item.isCorrect
          ? `
            <div class="diff-summary">
              <div class="diff-box diff-box-wrong">
                <div class="diff-box-label">✗ 錯在哪裡（你的作答）</div>
                <div>${
                  item.isUnanswered
                    ? '未作答（漏填此題）'
                    : `(${item.selectedKey}) ${escapeHtml(item.selectedText)}`
                }</div>
              </div>
              <div class="diff-box diff-box-right">
                <div class="diff-box-label">✓ 應該選哪裡（正確答案）</div>
                <div>(${item.correctKey}) ${escapeHtml(item.correctText)}</div>
              </div>
            </div>
          `
          : '';

        const expHtml = item.explanation
          ? `<div class="explanation-box"><strong>考點解析：</strong>${optionMapping(item)}${escapeHtml(item.explanation)}</div>`
          : '';

        return `
          <article class="review-card ${statusCls}" id="review-q-${item.index}">
            <div class="review-card-head">
              <div class="q-meta-left">
                <span class="q-index-badge">第 ${item.index + 1} 題</span>
                <span class="status-badge ${badgeCls}">${badgeText}</span>
                <span class="q-chapter-tag">${escapeHtml(chLabel)} · 原第 ${item.number} 題</span>
                ${item.flagged ? '<span class="tag tag-accent">⚑ 已標記</span>' : ''}
              </div>
            </div>
            ${contextHtml}
            <p class="review-stem">${escapeHtml(item.question)}</p>
            <div class="review-options">${optionsHtml}</div>
            ${diffHtml}
            ${expHtml}
          </article>
        `;
      })
      .join('');
  }

  function initResultEvents() {
    $('backToHistoryBtn').addEventListener('click', () => switchView('history'));
    $('resultNewQuizBtn').addEventListener('click', () => switchView('setup'));
    $('resultGotoHistoryBtn').addEventListener('click', () => switchView('history'));

    $('reviewFilterTabs')
      .querySelectorAll('[data-review-filter]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          state.result.filter = btn.dataset.reviewFilter;
          renderReviewFilterTabs();
          renderReviewList();
        });
      });

    $('retryWrongBtn').addEventListener('click', () => {
      const attempt = state.result.attempt;
      if (!attempt) return;
      const wrongIds = attempt.details.filter((d) => !d.isCorrect).map((d) => d.questionId);
      if (wrongIds.length === 0) return;
      launchQuiz({
        mode: 'retry_wrong',
        modeLabel: `錯題訂正重測（${wrongIds.length} 題）`,
        specificQuestionIds: wrongIds,
        shuffleOptions: state.setup.shuffleOptions,
        timerMode: 'countup',
        countdownSeconds: 0,
        viewMode: state.setup.viewMode
      });
    });

    $('retakeSameBtn').addEventListener('click', () => {
      const attempt = state.result.attempt;
      if (state.quiz.lastConfig && !state.result.fromHistory) {
        launchQuiz({ ...state.quiz.lastConfig });
        return;
      }
      if (attempt) {
        launchQuiz({
          mode: attempt.mode === 'all_random' ? 'all_random' : 'custom',
          chapters: attempt.chapters && attempt.chapters.length ? attempt.chapters : bank.chapters.map((c) => c.id),
          count: attempt.total,
          shuffleOptions: Boolean(attempt.shuffleOptions),
          timerMode: state.setup.timerMode,
          countdownSeconds: state.setup.countdownMinutes * 60,
          viewMode: state.setup.viewMode
        });
      }
    });
  }

  // ==================== 視圖 4：歷史紀錄 ====================
  function renderHistoryView() {
    const history = storage.getHistory();
    $('hsTotalAttempts').textContent = history.length;

    const totalQ = history.reduce((sum, h) => sum + (Number(h.total) || 0), 0);
    const totalSecs = history.reduce((sum, h) => sum + (Number(h.elapsedSeconds) || 0), 0);
    $('hsTotalQuestions').textContent = totalQ;
    $('hsTotalTime').textContent = engine.formatDuration(totalSecs);

    if (history.length > 0) {
      const avg = history.reduce((sum, h) => sum + (Number(h.score) || 0), 0) / history.length;
      const best = Math.max(...history.map((h) => Number(h.score) || 0));
      $('hsAvgScore').textContent = `${avg.toFixed(1)} 分`;
      $('hsBestScore').textContent = `${Number.isInteger(best) ? best : best.toFixed(1)} 分`;
    } else {
      $('hsAvgScore').textContent = '--';
      $('hsBestScore').textContent = '--';
    }

    $('historyListCountText').textContent = `共 ${history.length} 筆紀錄`;

    // 成績趨勢圖（至少 2 筆顯示）
    const chartCard = $('historyChartCard');
    if (history.length >= 2) {
      chartCard.classList.remove('hidden');
      renderHistoryTrendChart(history.slice(0, 15).reverse());
    } else {
      chartCard.classList.add('hidden');
    }

    const container = $('historyListContainer');
    if (history.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📊</div>
          <h3>尚無測驗歷史紀錄</h3>
          <p>完成一次刷題測驗後，分數、作答耗時與逐題對錯紀錄就會自動出現在這裡。</p>
          <button type="button" class="btn btn-primary" id="emptyGoQuizBtn">立刻開始第一場測驗</button>
        </div>
      `;
      const btn = $('emptyGoQuizBtn');
      if (btn) btn.addEventListener('click', () => switchView('setup'));
      return;
    }

    container.innerHTML = `<div class="history-list">${history
      .map((item) => {
        const score = Number(item.score) || 0;
        const grade = engine.getGradeBadge(score);
        const wrongAll = (item.wrongCount || 0) + (item.unansweredCount || 0);
        const chText =
          item.chapters && item.chapters.length === bank.chapters.length
            ? `全 ${bank.chapters.length} 章`
            : `Ch${(item.chapters || []).join(', ')}`;

        return `
          <div class="history-item">
            <div class="history-item-main">
              <div class="history-score-badge grade-${grade.tone}">
                <span>${Number.isInteger(score) ? score : score.toFixed(1)}</span>
                <small>分 · ${grade.grade}</small>
              </div>
              <div>
                <div class="history-meta-title">${escapeHtml(item.modeLabel || '隨機測驗')}</div>
                <div class="history-meta-sub">
                  <span>🕒 ${escapeHtml(engine.formatDateTime(item.finishedAt))}</span>
                  <span>✅ 答對 ${item.correctCount} / ${item.total}</span>
                  <span>⏱ 耗時 ${engine.formatDuration(item.elapsedSeconds)}</span>
                  <span>📚 ${escapeHtml(chText)}</span>
                </div>
              </div>
            </div>
            <div class="history-item-actions">
              <button type="button" class="btn btn-primary btn-sm" data-view-attempt="${escapeHtml(item.id)}">查看對錯解析</button>
              ${
                wrongAll > 0
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-retry-attempt="${escapeHtml(item.id)}">重練錯題 (${wrongAll})</button>`
                  : ''
              }
              <button type="button" class="btn btn-ghost btn-sm" data-delete-attempt="${escapeHtml(item.id)}" title="刪除此筆紀錄">刪除</button>
            </div>
          </div>
        `;
      })
      .join('')}</div>`;

    container.querySelectorAll('[data-view-attempt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = storage.getAttemptById(btn.dataset.viewAttempt);
        if (rec) openResultView(rec, true);
      });
    });

    container.querySelectorAll('[data-retry-attempt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = storage.getAttemptById(btn.dataset.retryAttempt);
        if (!rec) return;
        const wrongIds = (rec.details || []).filter((d) => !d.isCorrect).map((d) => d.questionId);
        if (wrongIds.length === 0) return;
        launchQuiz({
          mode: 'retry_wrong',
          modeLabel: `歷史錯題重測（${wrongIds.length} 題）`,
          specificQuestionIds: wrongIds,
          shuffleOptions: state.setup.shuffleOptions,
          timerMode: 'countup',
          countdownSeconds: 0,
          viewMode: state.setup.viewMode
        });
      });
    });

    container.querySelectorAll('[data-delete-attempt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!window.confirm('確定要刪除這筆測驗紀錄嗎？')) return;
        storage.deleteAttempt(btn.dataset.deleteAttempt);
        refreshGlobalBadgesAndHomeStats();
        renderHistoryView();
        showToast('已刪除該筆歷史紀錄。');
      });
    });
  }

  function renderHistoryTrendChart(records) {
    const W = 720;
    const H = 200;
    const padL = 42;
    const padR = 24;
    const padT = 22;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    const points = records.map((rec, i) => {
      const x = records.length === 1 ? padL + chartW / 2 : padL + (i / (records.length - 1)) * chartW;
      const score = Math.max(0, Math.min(100, Number(rec.score) || 0));
      const y = padT + chartH * (1 - score / 100);
      const d = new Date(rec.finishedAt);
      const label = Number.isNaN(d.getTime()) ? `#${i + 1}` : `${d.getMonth() + 1}/${d.getDate()}`;
      return { x, y, score, label };
    });

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padT + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padT + chartH).toFixed(1)} Z`;

    const yTicks = [0, 25, 50, 75, 100]
      .map((val) => {
        const y = padT + chartH * (1 - val / 100);
        return `
          <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${val === 60 ? '4 4' : '2 4'}" />
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${val}</text>
        `;
      })
      .join('');

    const dots = points
      .map(
        (p) => `
        <g>
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="2.5" />
          <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${Number.isInteger(p.score) ? p.score : p.score.toFixed(1)}</text>
          <text x="${p.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${p.label}</text>
        </g>
      `
      )
      .join('');

    $('historyTrendChart').innerHTML = `
      <svg class="trend-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.26" />
            <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${yTicks}
        <path d="${areaPath}" fill="url(#trendGrad)" />
        <path d="${linePath}" fill="none" stroke="var(--primary)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        ${dots}
      </svg>
    `;
  }

  function initHistoryEvents() {
    $('exportHistoryBtn').addEventListener('click', () => {
      const json = storage.exportAllData();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `物流與供應鏈刷題紀錄_${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('已匯出歷史紀錄與錯題本備份檔。');
    });

    $('importHistoryInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const res = storage.importAllData(String(reader.result || ''));
          refreshGlobalBadgesAndHomeStats();
          renderHistoryView();
          showToast(`匯入成功！共還原 ${res.historyCount} 筆歷史紀錄與 ${res.mistakeCount} 題錯題。`);
        } catch (err) {
          showToast(`匯入失敗：${err.message}`);
        }
        e.target.value = '';
      };
      reader.readAsText(file, 'utf-8');
    });

    $('clearHistoryBtn').addEventListener('click', () => {
      if (storage.getHistory().length === 0) return;
      if (!window.confirm('確定要清空所有歷史測驗紀錄嗎？此動作無法復原（建議先匯出備份）。')) return;
      storage.clearHistory();
      refreshGlobalBadgesAndHomeStats();
      renderHistoryView();
      showToast('已清空所有歷史紀錄。');
    });
  }

  // ==================== 視圖 5：個人錯題本 ====================
  function populateChapterSelect(selectEl) {
    selectEl.innerHTML =
      `<option value="all">全部 ${bank.chapters.length} 章</option>` +
      bank.chapters
        .map((ch) => `<option value="${ch.id}">${escapeHtml(ch.shortTitle)} (${chapterCountMap[ch.id]}題)</option>`)
        .join('');
  }

  function startMistakePractice(chapterFilter = 'all') {
    const mistakes = storage.getMistakes();
    let ids = Object.keys(mistakes).filter((id) => Boolean(questionById[id]));
    if (chapterFilter !== 'all') {
      const chId = Number(chapterFilter);
      ids = ids.filter((id) => questionById[id].chapter === chId);
    }
    if (ids.length === 0) {
      showToast('目前錯題本中沒有符合條件的題目！');
      return;
    }
    launchQuiz({
      mode: 'mistakes',
      modeLabel: `錯題本精練（${ids.length} 題）`,
      specificQuestionIds: ids,
      shuffleOptions: state.setup.shuffleOptions,
      timerMode: 'countup',
      countdownSeconds: 0,
      viewMode: state.setup.viewMode
    });
  }

  function renderMistakesView() {
    const mistakesMap = storage.getMistakes();
    const filterCh = $('mistakeChapterFilter').value || 'all';
    const sortBy = $('mistakeSortSelect').value || 'wrongCount';
    const showAns = $('mistakesShowAnswerToggle').checked;

    let entries = Object.values(mistakesMap)
      .filter((m) => Boolean(questionById[m.questionId]))
      .map((m) => ({ ...m, q: questionById[m.questionId] }));

    if (filterCh !== 'all') {
      const chId = Number(filterCh);
      entries = entries.filter((item) => item.q.chapter === chId);
    }

    entries.sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.lastWrongAt || 0) - new Date(a.lastWrongAt || 0);
      }
      if (sortBy === 'chapter') {
        return a.q.chapter - b.q.chapter || a.q.number - b.q.number;
      }
      return (b.wrongCount || 0) - (a.wrongCount || 0);
    });

    $('practiceAllMistakesBtn').disabled = entries.length === 0;
    $('practiceAllMistakesBtn').textContent =
      entries.length > 0 ? `複習錯題（${entries.length} 題）` : '目前無錯題';

    const container = $('mistakesListContainer');
    if (entries.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <div class="empty-state-icon">✨</div>
          <h3>目前沒有待複習的錯題</h3>
          <p>測驗中答錯或未作答的題目會自動收錄至此，隨時可針對弱點反覆重練。</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="review-list">${entries
      .map((entry) => {
        const q = entry.q;
        const chMeta = chapterMap[q.chapter];
        const optionsHtml = ['A', 'B', 'C', 'D']
          .map((key) => {
            const isAns = showAns && key === q.answer;
            return `
              <div class="review-opt ${isAns ? 'opt-correct' : ''}">
                <div class="review-opt-main">
                  <span class="review-opt-key">(${key})</span>
                  <span>${escapeHtml(q.options[key])}</span>
                </div>
                ${isAns ? '<span class="opt-tag opt-tag-correct">✓ 正確答案</span>' : ''}
              </div>
            `;
          })
          .join('');

        return `
          <article class="review-card status-wrong">
            <div class="review-card-head">
              <div class="q-meta-left">
                <span class="status-badge wrong">錯 ${entry.wrongCount} 次</span>
                <span class="q-chapter-tag">${escapeHtml(chMeta.shortTitle)} · 原第 ${q.number} 題</span>
                <span class="hint-text">最近答錯：${escapeHtml(engine.formatDateTime(entry.lastWrongAt))}</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-remove-mistake="${escapeHtml(q.id)}">
                ✓ 已掌握・移出錯題本
              </button>
            </div>
            ${q.context ? `<div class="q-context-box">${escapeHtml(q.context)}</div>` : ''}
            <p class="review-stem">${escapeHtml(q.question)}</p>
            <div class="review-options">${optionsHtml}</div>
            ${
              showAns && q.explanation
                ? `<div class="explanation-box"><strong>考點解析：</strong>${escapeHtml(q.explanation)}</div>`
                : ''
            }
          </article>
        `;
      })
      .join('')}</div>`;

    container.querySelectorAll('[data-remove-mistake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        storage.removeMistake(btn.dataset.removeMistake);
        refreshGlobalBadgesAndHomeStats();
        renderMistakesView();
        showToast('已將該題移出錯題本！');
      });
    });
  }

  function initMistakesEvents() {
    populateChapterSelect($('mistakeChapterFilter'));
    $('mistakeChapterFilter').addEventListener('change', renderMistakesView);
    $('mistakeSortSelect').addEventListener('change', renderMistakesView);
    $('mistakesShowAnswerToggle').addEventListener('change', renderMistakesView);

    $('practiceAllMistakesBtn').addEventListener('click', () => {
      startMistakePractice($('mistakeChapterFilter').value || 'all');
    });

    $('clearMistakesBtn').addEventListener('click', () => {
      if (Object.keys(storage.getMistakes()).length === 0) return;
      if (!window.confirm('確定要清空整個錯題本嗎？')) return;
      storage.clearMistakes();
      refreshGlobalBadgesAndHomeStats();
      renderMistakesView();
      showToast('已清空錯題本。');
    });
  }

  // ==================== 視圖 6：題庫總覽 ====================
  function renderBankView() {
    const keyword = ($('bankSearchInput').value || '').trim().toLowerCase();
    const filterCh = $('bankChapterFilter').value || 'all';
    const showAns = $('bankShowAnswerToggle').checked;

    const list = bank.questions.filter((q) => {
      if (filterCh !== 'all' && q.chapter !== Number(filterCh)) return false;
      if (!keyword) return true;
      const hay = [
        q.question,
        q.context || '',
        q.options.A,
        q.options.B,
        q.options.C,
        q.options.D,
        q.explanation || ''
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(keyword);
    });

    $('bankResultMeta').textContent = `顯示 ${list.length} / ${bank.questions.length} 題`;

    const container = $('bankListContainer');
    if (list.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <div class="empty-state-icon">🔍</div>
          <h3>找不到符合關鍵字的題目</h3>
          <p>請嘗試其他關鍵字或切換章節篩選條件。</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="review-list">${list
      .map((q) => {
        const chMeta = chapterMap[q.chapter];
        const optionsHtml = ['A', 'B', 'C', 'D']
          .map((key) => {
            const isAns = showAns && key === q.answer;
            return `
              <div class="review-opt ${isAns ? 'opt-correct' : ''}">
                <div class="review-opt-main">
                  <span class="review-opt-key">(${key})</span>
                  <span>${escapeHtml(q.options[key])}</span>
                </div>
                ${isAns ? '<span class="opt-tag opt-tag-correct">✓ 標準答案</span>' : ''}
              </div>
            `;
          })
          .join('');

        return `
          <article class="review-card">
            <div class="review-card-head">
              <div class="q-meta-left">
                <span class="q-chapter-tag">${escapeHtml(chMeta.shortTitle)} · 第 ${q.number} 題</span>
              </div>
            </div>
            ${q.context ? `<div class="q-context-box">${escapeHtml(q.context)}</div>` : ''}
            <p class="review-stem">${escapeHtml(q.question)}</p>
            <div class="review-options">${optionsHtml}</div>
            ${
              showAns && q.explanation
                ? `<div class="explanation-box"><strong>考點解析：</strong>${escapeHtml(q.explanation)}</div>`
                : ''
            }
          </article>
        `;
      })
      .join('')}</div>`;
  }

  function initBankEvents() {
    populateChapterSelect($('bankChapterFilter'));
    $('bankSearchInput').addEventListener('input', renderBankView);
    $('bankChapterFilter').addEventListener('change', renderBankView);
    $('bankShowAnswerToggle').addEventListener('change', renderBankView);
  }

  // ==================== 應用程式初始化 ====================
  function init() {
    window.addEventListener('quiz-storage-error', () => {
      showToast('瀏覽器空間不足或禁止儲存，部分紀錄只在此頁暫存。請先匯出備份。');
    });
    applyTheme(prefs.theme);

    $('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    $('brandHomeBtn').addEventListener('click', () => switchView('setup'));
    $('brandHomeBtn').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchView('setup');
      }
    });

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    initSetupEvents();
    initQuizEvents();
    initResultEvents();
    initHistoryEvents();
    initMistakesEvents();
    initBankEvents();

    refreshGlobalBadgesAndHomeStats();
    updateSetupSummary();
  }

  init();
})();
