import { TOPICS } from '../data/question-bank.js';

export const LEITNER_INTERVALS = Object.freeze({
  1: 1,
  2: 2,
  3: 5,
  4: 12,
  5: 30
});

export function getTodayIso(date = new Date()) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(isoDate, days) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    throw new Error(`Invalid ISO date: ${isoDate}`);
  }
  const utc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days);
  return getTodayIso(new Date(utc));
}

export function hashString(value) {
  let hash = 2166136261;
  const text = String(value);
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function mulberry32(seed) {
  let a = typeof seed === 'number' ? seed >>> 0 : hashString(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng(items, rng) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterQuestionsByYear(questions, yearGroup = 'year5') {
  if (yearGroup === 'year4') {
    return questions.filter((q) => q.yearMin <= 4);
  }
  if (yearGroup === 'year5') {
    return questions.filter((q) => q.yearMin <= 5);
  }
  // year6 and 11plus include the full bank
  return [...questions];
}

export function updateCardProgress(existingCard, isCorrect, todayIso = getTodayIso()) {
  const prevBox = existingCard?.box ?? 1;
  const attempts = (existingCard?.attempts ?? 0) + 1;
  const correct = (existingCard?.correct ?? 0) + (isCorrect ? 1 : 0);
  const mistakes = (existingCard?.mistakes ?? 0) + (isCorrect ? 0 : 1);

  if (isCorrect) {
    const box = Math.min(5, Math.max(1, prevBox + (existingCard ? 1 : 1)));
    const interval = LEITNER_INTERVALS[box];
    return {
      box,
      attempts,
      correct,
      mistakes,
      lastSeen: todayIso,
      dueDate: addDays(todayIso, interval)
    };
  }

  return {
    box: 1,
    attempts,
    correct,
    mistakes,
    lastSeen: todayIso,
    dueDate: todayIso
  };
}

export function applyPaperPackResults({
  cards = {},
  items = [],
  outcomes = {},
  todayIso = getTodayIso()
}) {
  const nextCards = { ...cards };
  let total = 0;
  let correct = 0;
  const weakSet = new Set();

  for (const item of items) {
    const outcome = outcomes[item.id];
    if (outcome !== 'correct' && outcome !== 'wrong') continue;
    const isCorrect = outcome === 'correct';
    nextCards[item.id] = updateCardProgress(nextCards[item.id], isCorrect, todayIso);
    total += 1;
    if (isCorrect) {
      correct += 1;
    } else if (item.topic) {
      weakSet.add(item.topic);
    }
  }

  return {
    nextCards,
    total,
    correct,
    weakTopics: Array.from(weakSet)
  };
}

export function isCardDue(card, todayIso = getTodayIso()) {
  if (!card || !card.dueDate) return false;
  return card.dueDate <= todayIso;
}

export function computeTopicMastery({
  questions,
  progress = {},
  externalMistakes = [],
  yearGroup = 'year5',
  todayIso = getTodayIso()
}) {
  const eligible = filterQuestionsByYear(questions, yearGroup);
  const topicMeta = new Map(TOPICS.map((t) => [t.id, t]));
  const buckets = new Map();

  for (const q of eligible) {
    if (!buckets.has(q.topic)) {
      const meta = topicMeta.get(q.topic) || {
        id: q.topic,
        subject: q.subject,
        label: q.topic,
        parentTip: ''
      };
      buckets.set(q.topic, {
        topicId: q.topic,
        subject: meta.subject,
        label: meta.label,
        parentTip: meta.parentTip,
        totalQuestions: 0,
        seenCount: 0,
        attempts: 0,
        correct: 0,
        mistakes: 0,
        dueCount: 0,
        box1Count: 0,
        masteredCount: 0,
        externalMistakeCount: 0,
        externalNotes: []
      });
    }
    const bucket = buckets.get(q.topic);
    bucket.totalQuestions += 1;

    const card = progress[q.id];
    if (card) {
      bucket.seenCount += 1;
      bucket.attempts += card.attempts ?? 0;
      bucket.correct += card.correct ?? 0;
      bucket.mistakes += card.mistakes ?? 0;
      if (isCardDue(card, todayIso)) bucket.dueCount += 1;
      if (card.box === 1) bucket.box1Count += 1;
      if (card.box >= 4) bucket.masteredCount += 1;
    }
  }

  for (const entry of externalMistakes) {
    if (entry.resolved) continue;
    const bucket = buckets.get(entry.topic);
    if (bucket) {
      bucket.externalMistakeCount += 1;
      bucket.externalNotes.push(entry);
    }
  }

  const results = [];
  for (const bucket of buckets.values()) {
    const accuracy = bucket.attempts > 0
      ? Math.round((bucket.correct / bucket.attempts) * 100)
      : null;

    let status = 'unseen';
    if (bucket.externalMistakeCount > 0 || bucket.box1Count > 0 || (accuracy !== null && accuracy < 70)) {
      status = 'needs-practice';
    } else if (bucket.seenCount === 0) {
      status = 'unseen';
    } else if (bucket.masteredCount >= Math.max(2, Math.ceil(bucket.totalQuestions * 0.6)) && accuracy >= 85) {
      status = 'mastered';
    } else if (accuracy !== null && accuracy >= 80) {
      status = 'strong';
    } else {
      status = 'building';
    }

    const weaknessScore =
      bucket.externalMistakeCount * 50 +
      bucket.box1Count * 28 +
      bucket.dueCount * 16 +
      (accuracy !== null ? (100 - accuracy) * 0.8 : 8);

    results.push({
      ...bucket,
      accuracy,
      status,
      weaknessScore: Math.round(weaknessScore * 10) / 10
    });
  }

  return results.sort((a, b) => b.weaknessScore - a.weaknessScore || a.label.localeCompare(b.label));
}

function takeWithSubjectVariety(pool, limit, selectedIds, output, rng) {
  if (limit <= 0 || pool.length === 0) return;
  const remaining = shuffleWithRng(
    pool.filter((q) => !selectedIds.has(q.id)),
    rng
  );
  const subjectCounts = new Map();
  for (const item of output) {
    subjectCounts.set(item.subject, (subjectCounts.get(item.subject) ?? 0) + 1);
  }

  let added = 0;
  while (added < limit && remaining.length > 0) {
    remaining.sort((a, b) => {
      const ca = subjectCounts.get(a.subject) ?? 0;
      const cb = subjectCounts.get(b.subject) ?? 0;
      return ca - cb;
    });
    const next = remaining.shift();
    selectedIds.add(next.id);
    output.push(next);
    subjectCounts.set(next.subject, (subjectCounts.get(next.subject) ?? 0) + 1);
    added += 1;
  }
}

export function buildAdaptiveSession({
  questions,
  progress = {},
  externalMistakes = [],
  yearGroup = 'year5',
  mode = 'daily',
  subjectFilter = 'all',
  topicFilter = 'all',
  count = 10,
  todayIso = getTodayIso(),
  seed = todayIso
}) {
  const rng = mulberry32(seed);
  let pool = filterQuestionsByYear(questions, yearGroup);

  if (mode === 'topic') {
    if (subjectFilter && subjectFilter !== 'all') {
      pool = pool.filter((q) => q.subject === subjectFilter);
    }
    if (topicFilter && topicFilter !== 'all') {
      pool = pool.filter((q) => q.topic === topicFilter);
    }
    const ordered = shuffleWithRng(pool, rng).sort((a, b) => {
      const ca = progress[a.id];
      const cb = progress[b.id];
      const score = (c) => {
        if (!c) return 1;
        if (isCardDue(c, todayIso) && c.box === 1) return 4;
        if (isCardDue(c, todayIso)) return 3;
        if (c.box <= 2) return 2;
        return 0;
      };
      return score(cb) - score(ca);
    });
    return ordered.slice(0, Math.min(count, ordered.length));
  }

  const mastery = computeTopicMastery({
    questions,
    progress,
    externalMistakes,
    yearGroup,
    todayIso
  });
  const externalWeakTopics = new Set(
    externalMistakes.filter((e) => !e.resolved).map((e) => e.topic)
  );
  const weakTopics = new Set(
    mastery.filter((t) => t.status === 'needs-practice').map((t) => t.topicId)
  );

  const urgentPool = pool.filter((q) => {
    const card = progress[q.id];
    if (card && (card.box === 1 || isCardDue(card, todayIso))) return true;
    if (externalWeakTopics.has(q.topic)) return true;
    if (weakTopics.has(q.topic) && (!card || card.box <= 2)) return true;
    return false;
  });

  const buildingPool = pool.filter((q) => {
    const card = progress[q.id];
    return Boolean(card && card.box >= 2 && card.box <= 3 && !isCardDue(card, todayIso));
  });

  const unseenPool = pool.filter((q) => !progress[q.id]);
  const masteredPool = pool.filter((q) => {
    const card = progress[q.id];
    return Boolean(card && card.box >= 4 && !isCardDue(card, todayIso));
  });

  const selectedIds = new Set();
  const output = [];

  if (mode === 'weak-spots') {
    const rankedUrgent = shuffleWithRng(pool, rng).sort((a, b) => {
      const rank = (q) => {
        const card = progress[q.id];
        let s = 0;
        if (card?.box === 1) s += 100;
        if (card && isCardDue(card, todayIso)) s += 50;
        if (externalWeakTopics.has(q.topic)) s += 40;
        if (weakTopics.has(q.topic)) s += 25;
        if (card && card.mistakes > 0) s += card.mistakes * 8;
        if (!card) s += 5;
        return s;
      };
      return rank(b) - rank(a);
    });
    return rankedUrgent.slice(0, Math.min(count, rankedUrgent.length));
  }

  // Daily adaptive mix: ~50% due/weak-spot, ~30% building/review, ~20% unseen fresh
  const urgentTarget = Math.round(count * 0.5);
  const buildingTarget = Math.round(count * 0.3);
  const unseenTarget = Math.max(0, count - urgentTarget - buildingTarget);

  takeWithSubjectVariety(urgentPool, urgentTarget, selectedIds, output, rng);
  takeWithSubjectVariety(buildingPool, buildingTarget, selectedIds, output, rng);
  takeWithSubjectVariety(unseenPool, unseenTarget, selectedIds, output, rng);

  // Backfill in priority order so sessions always hit requested count when pool allows
  takeWithSubjectVariety(urgentPool, count - output.length, selectedIds, output, rng);
  takeWithSubjectVariety(unseenPool, count - output.length, selectedIds, output, rng);
  takeWithSubjectVariety(buildingPool, count - output.length, selectedIds, output, rng);
  takeWithSubjectVariety(masteredPool, count - output.length, selectedIds, output, rng);

  return shuffleWithRng(output, rng);
}
