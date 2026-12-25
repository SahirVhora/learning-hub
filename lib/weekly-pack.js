import { TOPICS } from '../data/question-bank.js';
import {
  computeTopicMastery,
  filterQuestionsByYear,
  getTodayIso,
  isCardDue,
  mulberry32,
  shuffleWithRng
} from './spaced-repetition.js';

export function getWeekStartIso(todayIso = getTodayIso()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(todayIso);
  if (!match) {
    throw new Error(`Invalid ISO date: ${todayIso}`);
  }
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const day = date.getUTCDay(); // 0=Sun, 1=Mon, ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  date.setUTCDate(date.getUTCDate() + diffToMonday);
  return getTodayIso(date);
}

export function buildWeeklyPack({
  questions,
  progress = {},
  externalMistakes = [],
  yearGroup = 'year5',
  subjects = null,
  questionCount = 15,
  seed,
  todayIso = getTodayIso()
}) {
  const weekStartIso = getWeekStartIso(todayIso);
  const rng = mulberry32(seed ?? `weekly-pack-${weekStartIso}-${yearGroup}`);
  const topicMeta = new Map(TOPICS.map((t) => [t.id, t]));

  const activeSubjectSet = Array.isArray(subjects) && subjects.length > 0
    ? new Set(subjects)
    : null;

  const yearPool = filterQuestionsByYear(questions, yearGroup);
  const eligible = activeSubjectSet
    ? yearPool.filter((q) => activeSubjectSet.has(q.subject))
    : yearPool;

  const mastery = computeTopicMastery({
    questions: eligible,
    progress,
    externalMistakes,
    yearGroup,
    todayIso
  });

  const externalUnresolved = externalMistakes.filter(
    (entry) => !entry.resolved && (!activeSubjectSet || activeSubjectSet.has(entry.subject))
  );
  const externalTopicSet = new Set(externalUnresolved.map((e) => e.topic));
  const weakTopicSet = new Set(
    mastery.filter((t) => t.status === 'needs-practice').map((t) => t.topicId)
  );
  const masteryScoreMap = new Map(mastery.map((t) => [t.topicId, t.weaknessScore]));

  const targetCount = Math.min(questionCount, eligible.length);
  const weakTarget = Math.round(targetCount * 0.6);

  // Classify candidates with clear human-readable reason tags
  const weakCandidates = shuffleWithRng(eligible, rng)
    .filter((q) => {
      const card = progress[q.id];
      if (externalTopicSet.has(q.topic)) return true;
      if (card && (card.box <= 2 || isCardDue(card, todayIso))) return true;
      if (weakTopicSet.has(q.topic)) return true;
      return false;
    })
    .sort((a, b) => {
      const priority = (q) => {
        const card = progress[q.id];
        let s = masteryScoreMap.get(q.topic) ?? 0;
        if (externalTopicSet.has(q.topic)) s += 40;
        if (card?.box === 1) s += 35;
        if (card && isCardDue(card, todayIso)) s += 20;
        return s;
      };
      return priority(b) - priority(a);
    });

  const reviewCandidates = shuffleWithRng(eligible, rng).sort((a, b) => {
    const ca = progress[a.id];
    const cb = progress[b.id];
    // Prefer unseen/fresh or building items for variety
    const score = (c) => (!c ? 2 : c.box <= 3 ? 1 : 0);
    return score(cb) - score(ca);
  });

  const selectedIds = new Set();
  const items = [];

  const getReason = (q, fromWeakBucket) => {
    const card = progress[q.id];
    if (externalTopicSet.has(q.topic)) return 'Paper mistake follow-up';
    if (card?.box === 1) return 'Weak-spot target';
    if (card && isCardDue(card, todayIso)) return 'Due for review';
    if (fromWeakBucket && weakTopicSet.has(q.topic)) return 'Weak-spot target';
    return 'Spiral review';
  };

  for (const q of weakCandidates) {
    if (items.length >= weakTarget) break;
    if (selectedIds.has(q.id)) continue;
    // First pass: guarantee at least one question per distinct external-mistake topic
    if (!externalTopicSet.has(q.topic)) continue;
    if (items.some((existing) => existing.topic === q.topic)) continue;
    selectedIds.add(q.id);
    items.push({ ...q, reason: getReason(q, true) });
  }

  for (const q of weakCandidates) {
    if (items.length >= weakTarget) break;
    if (selectedIds.has(q.id)) continue;
    // Second pass: cap per-topic weak concentration to 3 items while other weak topics exist
    const topicCount = items.filter((existing) => existing.topic === q.topic).length;
    if (topicCount >= 3) continue;
    selectedIds.add(q.id);
    items.push({ ...q, reason: getReason(q, true) });
  }

  for (const q of weakCandidates) {
    if (items.length >= weakTarget) break;
    if (selectedIds.has(q.id)) continue;
    selectedIds.add(q.id);
    items.push({ ...q, reason: getReason(q, true) });
  }

  for (const q of reviewCandidates) {
    if (items.length >= targetCount) break;
    if (selectedIds.has(q.id)) continue;
    selectedIds.add(q.id);
    items.push({ ...q, reason: getReason(q, false) });
  }

  for (const q of weakCandidates) {
    if (items.length >= targetCount) break;
    if (selectedIds.has(q.id)) continue;
    selectedIds.add(q.id);
    items.push({ ...q, reason: getReason(q, true) });
  }

  const weakTopicIdsInPack = [];
  const seenWeak = new Set();
  const tipSeen = new Set();
  const parentTips = [];

  for (const item of items) {
    const meta = topicMeta.get(item.topic);
    if (!meta) continue;
    if (item.reason !== 'Spiral review' && !seenWeak.has(item.topic)) {
      seenWeak.add(item.topic);
      weakTopicIdsInPack.push(meta.label);
    }
    if (meta.parentTip && !tipSeen.has(meta.id) && (item.reason !== 'Spiral review' || parentTips.length < 3)) {
      tipSeen.add(meta.id);
      parentTips.push({
        topicId: meta.id,
        topicLabel: meta.label,
        tip: meta.parentTip
      });
    }
  }

  const weakTopicSummary = mastery
    .filter((t) => t.status === 'needs-practice')
    .slice(0, 5)
    .map((t) => ({
      topicId: t.topicId,
      label: t.label,
      accuracy: t.accuracy,
      externalMistakeCount: t.externalMistakeCount
    }));

  return {
    weekStartIso,
    generatedOn: todayIso,
    yearGroup,
    questionCount: items.length,
    items,
    weakTopicLabels: weakTopicIdsInPack,
    weakTopicSummary,
    parentTips: parentTips.slice(0, 6),
    externalMistakeNotes: externalUnresolved.slice(0, 8)
  };
}
