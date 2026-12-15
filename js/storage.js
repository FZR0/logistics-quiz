/**
 * 本地儲存管理模組（歷史紀錄、錯題本、使用者偏好設定、備份匯出/匯入）
 */
(function (root) {
  const KEYS = {
    HISTORY: 'lscm_quiz_history_v1',
    MISTAKES: 'lscm_quiz_mistakes_v1',
    PREFS: 'lscm_quiz_prefs_v1'
  };

  const memoryFallback = {};

  function safeGet(key, defaultValue) {
    if (key in memoryFallback) return memoryFallback[key];
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return defaultValue;
      return JSON.parse(raw);
    } catch (_) {
      return key in memoryFallback ? memoryFallback[key] : defaultValue;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      delete memoryFallback[key];
      return true;
    } catch (_) {
      memoryFallback[key] = value;
      window.dispatchEvent(new Event('quiz-storage-error'));
      return false;
    }
  }

  function getHistory() {
    const list = safeGet(KEYS.HISTORY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveAttempt(attempt) {
    const history = getHistory();
    history.unshift(attempt);
    // 最多保留 200 筆歷史測驗（確保 localStorage 空間充裕）
    const trimmed = history.slice(0, 200);
    safeSet(KEYS.HISTORY, trimmed);
    updateMistakesFromAttempt(attempt);
    return trimmed;
  }

  function getAttemptById(attemptId) {
    return getHistory().find((item) => item.id === attemptId) || null;
  }

  function deleteAttempt(attemptId) {
    const next = getHistory().filter((item) => item.id !== attemptId);
    safeSet(KEYS.HISTORY, next);
    return next;
  }

  function clearHistory() {
    safeSet(KEYS.HISTORY, []);
    return [];
  }

  function getMistakes() {
    const map = safeGet(KEYS.MISTAKES, {});
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  }

  function updateMistakesFromAttempt(attempt) {
    const mistakes = getMistakes();
    const now = attempt.finishedAt || new Date().toISOString();
    (attempt.details || []).forEach((item) => {
      if (!item.isCorrect) {
        const existing = mistakes[item.questionId] || {
          questionId: item.questionId,
          wrongCount: 0,
          correctAfterWrong: 0
        };
        existing.wrongCount += 1;
        existing.lastWrongAt = now;
        existing.lastSelectedText = item.isUnanswered ? '未作答' : `${item.selectedKey}. ${item.selectedText}`;
        existing.correctText = `${item.correctKey}. ${item.correctText}`;
        mistakes[item.questionId] = existing;
      } else if (mistakes[item.questionId]) {
        mistakes[item.questionId].correctAfterWrong =
          (mistakes[item.questionId].correctAfterWrong || 0) + 1;
        mistakes[item.questionId].lastCorrectAt = now;
      }
    });
    safeSet(KEYS.MISTAKES, mistakes);
    return mistakes;
  }

  function removeMistake(questionId) {
    const mistakes = getMistakes();
    delete mistakes[questionId];
    safeSet(KEYS.MISTAKES, mistakes);
    return mistakes;
  }

  function clearMistakes() {
    safeSet(KEYS.MISTAKES, {});
    return {};
  }

  function getPrefs() {
    return Object.assign(
      {
        theme: 'light',
        viewMode: 'single', // 'single' | 'list'
        shuffleOptions: true,
        instant: false,
        stars: [],
        timerMode: 'countup', // 'countup' | 'countdown'
        countdownMinutes: 30
      },
      safeGet(KEYS.PREFS, {})
    );
  }

  function savePrefs(partial) {
    const next = Object.assign(getPrefs(), partial);
    safeSet(KEYS.PREFS, next);
    return next;
  }

  function exportAllData() {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        history: getHistory(),
        mistakes: getMistakes(),
        prefs: getPrefs()
      },
      null,
      2
    );
  }

  function importAllData(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('無效的備份檔案格式');
    }
    if (Array.isArray(parsed.history)) {
      safeSet(KEYS.HISTORY, parsed.history.slice(0, 200));
    }
    if (parsed.mistakes && typeof parsed.mistakes === 'object' && !Array.isArray(parsed.mistakes)) {
      safeSet(KEYS.MISTAKES, parsed.mistakes);
    }
    if (parsed.prefs && typeof parsed.prefs === 'object') {
      savePrefs(parsed.prefs);
    }
    return {
      historyCount: getHistory().length,
      mistakeCount: Object.keys(getMistakes()).length
    };
  }

  const QuizStorage = {
    getHistory,
    saveAttempt,
    getAttemptById,
    deleteAttempt,
    clearHistory,
    getMistakes,
    removeMistake,
    clearMistakes,
    getPrefs,
    savePrefs,
    exportAllData,
    importAllData
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizStorage;
  } else {
    root.QuizStorage = QuizStorage;
  }
})(typeof window !== 'undefined' ? window : globalThis);
