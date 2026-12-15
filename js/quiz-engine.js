/**
 * 刷題核心引擎（抽題、洗牌、批改計分、章節弱點分析）
 */
(function (root) {
  const OPTION_KEYS = ['A', 'B', 'C', 'D'];

  /**
   * Fisher-Yates 無偏隨機洗牌
   */
  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /**
   * 格式化秒數為 HH:MM:SS 或 MM:SS
   */
  function formatDuration(totalSeconds) {
    const secs = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
  }

  /**
   * 格式化時間戳記為可讀中文日期時間
   */
  function formatDateTime(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString || '';
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}/${mm}/${dd} ${hh}:${mi}`;
  }

  /**
   * 建立測驗題組
   * @param {Object} config
   * @param {string} config.mode - 'preset30' | 'custom' | 'all_random' | 'mistakes' | 'retry_wrong'
   * @param {string} config.modeLabel - 顯示用模式名稱
   * @param {number[]} config.chapters - 篩選的章節編號清單
   * @param {number} config.count - 自定義題數
   * @param {boolean} config.shuffleOptions - 是否打亂選項順序
   * @param {string} config.timerMode - 'countup' | 'countdown'
   * @param {number} config.countdownSeconds - 倒數限時秒數
   * @param {string[]} [config.specificQuestionIds] - 指定題目 ID 清單（如錯題重練）
   * @param {Object} bank - QUESTION_BANK 物件
   */
  function createQuizSession(config, bank) {
    let pool = [];

    if (Array.isArray(config.specificQuestionIds) && config.specificQuestionIds.length > 0) {
      const idSet = new Set(config.specificQuestionIds);
      pool = bank.questions.filter((q) => idSet.has(q.id));
    } else {
      const chapterSet = new Set(
        Array.isArray(config.chapters) && config.chapters.length > 0
          ? config.chapters
          : bank.chapters.map((c) => c.id)
      );
      pool = bank.questions.filter((q) => chapterSet.has(q.chapter));
    }

    if (pool.length === 0) {
      throw new Error('所選範圍內沒有可用的題目，請至少選擇一個章節。');
    }

    const shuffledPool = shuffleArray(pool);
    let targetCount = shuffledPool.length;

    if (config.mode === 'preset30') {
      targetCount = Math.min(30, shuffledPool.length);
    } else if (config.mode === 'custom') {
      const requested = parseInt(config.count, 10) || 30;
      targetCount = Math.max(1, Math.min(requested, shuffledPool.length));
    } else if (config.mode === 'all_random') {
      targetCount = shuffledPool.length;
    } else if (config.mode === 'mistakes' || config.mode === 'retry_wrong') {
      const requested = parseInt(config.count, 10);
      targetCount = requested > 0 ? Math.min(requested, shuffledPool.length) : shuffledPool.length;
    }

    const selectedQuestions = shuffledPool.slice(0, targetCount).map((q, idx) => {
      const origEntries = OPTION_KEYS.map((key) => ({
        originalKey: key,
        text: q.options[key]
      }));
      const arranged = config.shuffleOptions ? shuffleArray(origEntries) : origEntries;

      let correctDisplayKey = q.answer;
      const options = arranged.map((entry, optIdx) => {
        const displayKey = OPTION_KEYS[optIdx];
        if (entry.originalKey === q.answer) {
          correctDisplayKey = displayKey;
        }
        return {
          displayKey,
          originalKey: entry.originalKey,
          text: entry.text
        };
      });

      return {
        index: idx,
        questionId: q.id,
        chapter: q.chapter,
        number: q.number,
        context: q.context || '',
        question: q.question,
        options,
        correctKey: correctDisplayKey,
        originalAnswerKey: q.answer,
        explanation: q.explanation || ''
      };
    });

    const chapterList = Array.from(new Set(selectedQuestions.map((q) => q.chapter))).sort(
      (a, b) => a - b
    );

    return {
      sessionId: `quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      mode: config.mode,
      modeLabel: config.modeLabel || getModeLabel(config.mode, selectedQuestions.length),
      chapters: chapterList,
      shuffleOptions: Boolean(config.shuffleOptions),
      timerMode: config.timerMode || 'countup',
      countdownSeconds: config.countdownSeconds || 0,
      startedAt: new Date().toISOString(),
      questions: selectedQuestions
    };
  }

  function getModeLabel(mode, count) {
    switch (mode) {
      case 'preset30':
        return `30 題標準隨機（${count} 題）`;
      case 'custom':
        return `自定義隨機（${count} 題）`;
      case 'all_random':
        return `全題庫隨機（${count} 題）`;
      case 'mistakes':
        return `錯題本精練（${count} 題）`;
      case 'retry_wrong':
        return `錯題訂正重測（${count} 題）`;
      default:
        return `隨機測驗（${count} 題）`;
    }
  }

  /**
   * 批改作答並產生完整成績報告物件（可直接儲存為歷史紀錄）
   */
  function gradeSession(session, userAnswers, flaggedSet, elapsedSeconds, bank, timedOut) {
    const chapterMetaMap = {};
    bank.chapters.forEach((ch) => {
      chapterMetaMap[ch.id] = ch;
    });

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    const chapterBuckets = {};

    const details = session.questions.map((q) => {
      const selectedKey = userAnswers[q.questionId] || null;
      const isUnanswered = !selectedKey;
      const isCorrect = !isUnanswered && selectedKey === q.correctKey;

      if (isUnanswered) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }

      if (!chapterBuckets[q.chapter]) {
        const meta = chapterMetaMap[q.chapter] || {
          id: q.chapter,
          shortTitle: `Ch${String(q.chapter).padStart(2, '0')}`
        };
        chapterBuckets[q.chapter] = {
          chapter: q.chapter,
          title: meta.shortTitle,
          total: 0,
          correct: 0,
          wrong: 0,
          unanswered: 0
        };
      }
      chapterBuckets[q.chapter].total += 1;
      if (isCorrect) {
        chapterBuckets[q.chapter].correct += 1;
      } else if (isUnanswered) {
        chapterBuckets[q.chapter].unanswered += 1;
      } else {
        chapterBuckets[q.chapter].wrong += 1;
      }

      const selectedOpt = q.options.find((o) => o.displayKey === selectedKey);
      const correctOpt = q.options.find((o) => o.displayKey === q.correctKey);

      return {
        index: q.index,
        questionId: q.questionId,
        chapter: q.chapter,
        number: q.number,
        context: q.context,
        question: q.question,
        options: q.options,
        selectedKey,
        selectedText: selectedOpt ? selectedOpt.text : '',
        correctKey: q.correctKey,
        correctText: correctOpt ? correctOpt.text : '',
        originalAnswerKey: q.originalAnswerKey,
        isCorrect,
        isUnanswered,
        flagged: flaggedSet ? Boolean(flaggedSet.has(q.questionId)) : false,
        explanation: q.explanation
      };
    });

    const total = session.questions.length;
    const rawScore = total > 0 ? (correctCount / total) * 100 : 0;
    const score = Math.round(rawScore * 10) / 10;
    const safeElapsed = Math.max(0, Math.floor(elapsedSeconds || 0));
    const avgSeconds = total > 0 ? Math.round((safeElapsed / total) * 10) / 10 : 0;

    const chapterStats = Object.values(chapterBuckets)
      .sort((a, b) => a.chapter - b.chapter)
      .map((bucket) => ({
        ...bucket,
        accuracy: bucket.total > 0 ? Math.round((bucket.correct / bucket.total) * 1000) / 10 : 0
      }));

    return {
      id: session.sessionId,
      mode: session.mode,
      modeLabel: session.modeLabel,
      chapters: session.chapters,
      shuffleOptions: session.shuffleOptions,
      timerMode: session.timerMode,
      timedOut: Boolean(timedOut),
      startedAt: session.startedAt,
      finishedAt: new Date().toISOString(),
      elapsedSeconds: safeElapsed,
      avgSecondsPerQuestion: avgSeconds,
      total,
      correctCount,
      wrongCount,
      unansweredCount,
      score,
      chapterStats,
      details
    };
  }

  /**
   * 依分數回傳評語與等級色彩
   */
  function getGradeBadge(score) {
    if (score >= 90) return { grade: 'A+', label: '精通掌握', tone: 'excellent' };
    if (score >= 80) return { grade: 'A', label: '表現優異', tone: 'good' };
    if (score >= 70) return { grade: 'B', label: '穩健達標', tone: 'solid' };
    if (score >= 60) return { grade: 'C', label: '及格邊緣', tone: 'warn' };
    return { grade: 'D', label: '需加強複習', tone: 'danger' };
  }

  const QuizEngine = {
    shuffleArray,
    formatDuration,
    formatDateTime,
    createQuizSession,
    getModeLabel,
    gradeSession,
    getGradeBadge
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizEngine;
  } else {
    root.QuizEngine = QuizEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
