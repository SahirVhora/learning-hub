import { getWeekStartIso } from './weekly-pack.js';
import { getTodayIso } from './spaced-repetition.js';

export const STORAGE_KEY = 'studyspark.v1';
export const MAX_BACKUP_BYTES = 512 * 1024;
export const VALID_YEAR_GROUPS = ['year4', 'year5', 'year6', '11plus'];
export const VALID_THEMES = ['system', 'light', 'dark'];

export function createEmptyProfile({
  id = `profile-${Date.now()}`,
  name = 'Learner 1',
  yearGroup = 'year5',
  dailyGoal = 10
} = {}) {
  const safeYear = VALID_YEAR_GROUPS.includes(yearGroup) ? yearGroup : 'year5';
  const weekStart = getWeekStartIso(getTodayIso());
  return {
    id: String(id),
    name: String(name).trim().slice(0, 40) || 'Learner',
    yearGroup: safeYear,
    dailyGoal: Number.isFinite(dailyGoal) ? Math.min(30, Math.max(5, Math.round(dailyGoal))) : 10,
    timedMode: false,
    streak: { count: 0, lastCompletedDate: null },
    weeklyHabits: {
      [weekStart]: [false, false, false, false, false, false, false]
    },
    cards: {},
    externalMistakes: [],
    sessionHistory: []
  };
}

export function createDefaultState() {
  const starter = createEmptyProfile({
    id: 'profile-1',
    name: 'Learner 1',
    yearGroup: 'year5',
    dailyGoal: 10
  });
  return {
    version: 1,
    theme: 'system',
    dyslexiaFont: false,
    activeProfileId: starter.id,
    profiles: [starter]
  };
}

export function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object' || raw.version !== 1) {
    return null;
  }
  if (!Array.isArray(raw.profiles) || raw.profiles.length === 0) {
    return null;
  }

  const profiles = [];
  const seenIds = new Set();

  for (const candidate of raw.profiles) {
    if (!candidate || typeof candidate !== 'object') return null;
    if (typeof candidate.id !== 'string' || !candidate.id.trim()) return null;
    if (typeof candidate.name !== 'string' || !candidate.name.trim()) return null;
    if (seenIds.has(candidate.id)) return null;
    seenIds.add(candidate.id);

    const yearGroup = VALID_YEAR_GROUPS.includes(candidate.yearGroup) ? candidate.yearGroup : 'year5';
    const dailyGoal = Number.isFinite(candidate.dailyGoal)
      ? Math.min(30, Math.max(5, Math.round(candidate.dailyGoal)))
      : 10;

    const cards = {};
    if (candidate.cards && typeof candidate.cards === 'object' && !Array.isArray(candidate.cards)) {
      for (const [qid, card] of Object.entries(candidate.cards)) {
        if (!card || typeof card !== 'object') continue;
        cards[qid] = {
          box: Math.min(5, Math.max(1, Number(card.box) || 1)),
          attempts: Math.max(0, Number(card.attempts) || 0),
          correct: Math.max(0, Number(card.correct) || 0),
          mistakes: Math.max(0, Number(card.mistakes) || 0),
          lastSeen: typeof card.lastSeen === 'string' ? card.lastSeen : null,
          dueDate: typeof card.dueDate === 'string' ? card.dueDate : getTodayIso()
        };
      }
    }

    const externalMistakes = Array.isArray(candidate.externalMistakes)
      ? candidate.externalMistakes
          .filter((item) => item && typeof item === 'object' && typeof item.topic === 'string')
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : `ext-${idx}`,
            subject: typeof item.subject === 'string' ? item.subject : 'maths',
            topic: item.topic,
            source: typeof item.source === 'string' ? item.source.slice(0, 80) : 'Paper workbook',
            note: typeof item.note === 'string' ? item.note.slice(0, 240) : '',
            createdAt: typeof item.createdAt === 'string' ? item.createdAt : getTodayIso(),
            resolved: Boolean(item.resolved)
          }))
      : [];

    const sessionHistory = Array.isArray(candidate.sessionHistory)
      ? candidate.sessionHistory
          .filter((item) => item && typeof item === 'object')
          .slice(0, 60)
          .map((item) => ({
            date: typeof item.date === 'string' ? item.date : getTodayIso(),
            mode: typeof item.mode === 'string' ? item.mode : 'daily',
            total: Math.max(0, Number(item.total) || 0),
            correct: Math.max(0, Number(item.correct) || 0),
            avgSeconds: Number.isFinite(item.avgSeconds) && item.avgSeconds > 0
              ? Math.round(item.avgSeconds * 10) / 10
              : null,
            weakTopics: Array.isArray(item.weakTopics)
              ? item.weakTopics.filter((t) => typeof t === 'string').slice(0, 8)
              : []
          }))
      : [];

    const weeklyHabits = {};
    if (candidate.weeklyHabits && typeof candidate.weeklyHabits === 'object' && !Array.isArray(candidate.weeklyHabits)) {
      for (const [weekKey, arr] of Object.entries(candidate.weeklyHabits)) {
        if (Array.isArray(arr) && arr.length === 7) {
          weeklyHabits[weekKey] = arr.map(Boolean);
        }
      }
    }

    const streak = {
      count: Math.max(0, Number(candidate.streak?.count) || 0),
      lastCompletedDate: typeof candidate.streak?.lastCompletedDate === 'string'
        ? candidate.streak.lastCompletedDate
        : null
    };

    profiles.push({
      id: candidate.id.trim(),
      name: candidate.name.trim().slice(0, 40),
      yearGroup,
      dailyGoal,
      timedMode: Boolean(candidate.timedMode),
      streak,
      weeklyHabits,
      cards,
      externalMistakes,
      sessionHistory
    });
  }

  const activeProfileId = seenIds.has(raw.activeProfileId)
    ? raw.activeProfileId
    : profiles[0].id;

  return {
    version: 1,
    theme: VALID_THEMES.includes(raw.theme) ? raw.theme : 'system',
    dyslexiaFont: Boolean(raw.dyslexiaFont),
    activeProfileId,
    profiles
  };
}

export function loadState(storage = globalThis.localStorage) {
  try {
    const rawText = storage?.getItem?.(STORAGE_KEY);
    if (!rawText) return createDefaultState();
    const parsed = JSON.parse(rawText);
    return sanitizeState(parsed) || createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  try {
    storage?.setItem?.(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function exportBackup(state) {
  return JSON.stringify(state, null, 2);
}

export function validateBackupPayload(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    return { ok: false, error: 'Backup data is empty.' };
  }
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > MAX_BACKUP_BYTES) {
    return { ok: false, error: 'Backup file is too large (maximum 512 KB).' };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Backup file is not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
    return { ok: false, error: 'Backup version is missing or unsupported.' };
  }
  if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
    return { ok: false, error: 'Backup must include at least one learner profile.' };
  }

  const sanitized = sanitizeState(parsed);
  if (!sanitized) {
    return { ok: false, error: 'One or more learner profiles in the backup are malformed.' };
  }

  return { ok: true, state: sanitized };
}

export function getActiveProfile(state) {
  return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
}
