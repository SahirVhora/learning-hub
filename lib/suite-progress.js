/**
 * Pure ES module summarizing StudySpark Suite progress across all 4 modules
 * and assembling deterministic printable A4 weekly practice packs.
 */

export const STUDYSPARK_KEY = 'studyspark.v1';
export const YEAR4_KEY = 'studyspark-year4-progress';
export const WS_PROGRESS_KEY = 'ws-progress';
export const WS_HISTORY_KEY = 'ws-history';

function safeJsonParse(raw, fallback) {
  if (!raw || typeof raw !== 'string') return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function getStorageKeys(storage) {
  if (!storage) return [];
  const keys = [];
  if (typeof storage.length === 'number' && typeof storage.key === 'function') {
    for (let i = 0; i < storage.length; i += 1) {
      const k = storage.key(i);
      if (k) keys.push(k);
    }
    return keys;
  }
  return Object.keys(storage);
}

/**
 * Safely aggregate XP, streak, and module counts from any Storage-like object.
 */
export function summarizeSuiteProgress(storage) {
  const safeGet = (key) => {
    if (!storage) return null;
    if (typeof storage.getItem === 'function') return storage.getItem(key);
    return storage[key] ?? null;
  };

  // 1. Adaptive Drills (studyspark.v1)
  const core = safeJsonParse(safeGet(STUDYSPARK_KEY), null);
  let activeLearner = 'Learner 1';
  let yearGroup = 'year5';
  let drillAttempts = 0;
  let drillStreak = 0;
  if (core && Array.isArray(core.profiles) && core.profiles.length > 0) {
    const active =
      core.profiles.find((p) => p && p.id === core.activeProfileId) || core.profiles[0];
    if (active) {
      activeLearner = String(active.name || 'Learner 1');
      yearGroup = String(active.yearGroup || 'year5');
      if (Array.isArray(active.attempts)) drillAttempts = active.attempts.length;
      else if (active.stats && Number.isFinite(active.stats.totalAnswered)) {
        drillAttempts = active.stats.totalAnswered;
      }
      if (active.stats && Number.isFinite(active.stats.streakDays)) {
        drillStreak = active.stats.streakDays;
      } else if (Number.isFinite(active.streakDays)) {
        drillStreak = active.streakDays;
      }
    }
  }

  // 2. Daily Word Workout (word-workout-* keys)
  let wordsMastered = 0;
  const wordDates = new Set();
  for (const key of getStorageKeys(storage)) {
    if (!key.startsWith('word-workout-')) continue;
    const arr = safeJsonParse(safeGet(key), []);
    if (Array.isArray(arr) && arr.length > 0) {
      wordDates.add(key.replace('word-workout-', ''));
      wordsMastered += arr.length;
    }
  }

  // 3. Printable Worksheets (ws-progress & ws-history)
  const wsProgress = safeJsonParse(safeGet(WS_PROGRESS_KEY), []);
  const wsHistory = safeJsonParse(safeGet(WS_HISTORY_KEY), []);
  const worksheetsCompleted = Array.isArray(wsProgress) ? wsProgress.length : 0;
  const worksheetsGenerated = Array.isArray(wsHistory) ? wsHistory.length : 0;

  // 4. Year 4 SATs Papers (studyspark-year4-progress)
  const y4 = safeJsonParse(safeGet(YEAR4_KEY), []);
  const year4Papers = Array.isArray(y4) ? y4.length : 0;

  const totalXp =
    drillAttempts * 5 + wordsMastered * 10 + worksheetsCompleted * 25 + year4Papers * 30;
  const bestStreakDays = Math.max(drillStreak, wordDates.size);

  return {
    activeLearner,
    yearGroup,
    drillAttempts,
    drillStreak,
    wordsMastered,
    wordDays: wordDates.size,
    worksheetsCompleted,
    worksheetsGenerated,
    year4Papers,
    bestStreakDays,
    totalXp,
  };
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(items, seed) {
  const arr = items.slice();
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deterministically select a balanced printable practice pack with answer key.
 */
export function buildPrintablePracticePack(
  wordDetails,
  questions,
  { seed = 20261226, wordCount = 5, questionCount = 8, year = 5 } = {}
) {
  const wordEntries = Object.entries(wordDetails || {}).map(([word, info]) => ({
    word,
    part: info?.part || 'word',
    meaning: info?.meaning || '',
    synonyms: Array.isArray(info?.synonyms) ? info.synonyms : [],
  }));
  const selectedWords = seededShuffle(wordEntries, seed).slice(0, wordCount);

  const yearNum = Number(year) || 5;
  const selfContained = (questions || []).filter((q) => {
    if (q?.diagram || q?.image || q?.svg) return false;
    const p = String(q?.prompt || '').toLowerCase();
    return !/\b(this grid|this chart|this graph|this diagram|shown below|shown above|pictured)\b/.test(p);
  });
  const eligible = selfContained.filter((q) => {
    const min = Number(q?.yearMin ?? 4);
    const max = Number(q?.yearMax ?? 6);
    return yearNum >= min && yearNum <= max;
  });
  const pool = eligible.length >= questionCount ? eligible : selfContained;

  // Balance across subjects where possible
  const bySubject = new Map();
  for (const q of seededShuffle(pool, seed + 17)) {
    const subj = String(q?.subject || 'general');
    if (!bySubject.has(subj)) bySubject.set(subj, []);
    bySubject.get(subj).push(q);
  }

  const picked = [];
  const subjects = [...bySubject.keys()];
  let round = 0;
  while (picked.length < questionCount && subjects.length > 0 && round < questionCount * 2) {
    const subj = subjects[round % subjects.length];
    const bucket = bySubject.get(subj);
    if (bucket && bucket.length > 0) {
      picked.push(bucket.shift());
    }
    round += 1;
  }

  const formattedQuestions = picked.map((q, idx) => {
    const options = Array.isArray(q.options) ? q.options : [];
    const ansIdx = Number(q.answerIndex ?? 0);
    return {
      number: idx + 1,
      id: q.id || `q-${idx + 1}`,
      subject: q.subject || 'general',
      topic: q.topic || '',
      prompt: q.prompt || '',
      options,
      answer: options[ansIdx] ?? String(ansIdx),
      explanation: q.explanation || '',
    };
  });

  return {
    seed,
    year: yearNum,
    words: selectedWords,
    questions: formattedQuestions,
  };
}
