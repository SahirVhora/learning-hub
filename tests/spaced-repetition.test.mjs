import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTIONS, SUBJECTS, TOPICS } from '../data/question-bank.js';
import { SUPPORTED_DIAGRAM_TYPES } from '../lib/diagrams.js';
import {
  LEITNER_INTERVALS,
  addDays,
  applyPaperPackResults,
  buildAdaptiveSession,
  computeTopicMastery,
  filterQuestionsByYear,
  updateCardProgress
} from '../lib/spaced-repetition.js';

test('question bank has 160 valid unique UK KS2/11+ questions across 5 subjects, 20 topics, and valid diagrams', () => {
  assert.equal(SUBJECTS.length, 5);
  assert.equal(TOPICS.length, 20);
  assert.ok(QUESTIONS.length >= 160, `Expected >= 160 questions, got ${QUESTIONS.length}`);

  const subjectIds = new Set(SUBJECTS.map((s) => s.id));
  const topicIds = new Set(TOPICS.map((t) => t.id));
  const topicToSubject = new Map(TOPICS.map((t) => [t.id, t.subject]));
  const seenIds = new Set();

  for (const q of QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
    seenIds.add(q.id);

    assert.ok(subjectIds.has(q.subject), `Invalid subject on ${q.id}: ${q.subject}`);
    assert.ok(topicIds.has(q.topic), `Invalid topic on ${q.id}: ${q.topic}`);
    assert.equal(topicToSubject.get(q.topic), q.subject, `Topic/subject mismatch on ${q.id}`);

    assert.ok(q.prompt && q.prompt.trim().length >= 8, `Prompt too short on ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, `Options must be length 4 on ${q.id}`);
    const uniqueOptions = new Set(q.options.map((o) => o.trim()));
    assert.equal(uniqueOptions.size, 4, `Duplicate options on ${q.id}`);

    assert.ok(
      Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex <= 3,
      `Invalid answerIndex on ${q.id}`
    );
    assert.ok(q.hint && q.hint.trim().length >= 5, `Missing hint on ${q.id}`);
    assert.ok(q.explanation && q.explanation.trim().length >= 8, `Missing explanation on ${q.id}`);
    assert.ok(q.yearMin >= 4 && q.yearMax <= 6 && q.yearMin <= q.yearMax, `Invalid year range on ${q.id}`);
    assert.ok([1, 2, 3].includes(q.difficulty), `Invalid difficulty on ${q.id}`);
    if (q.diagram !== undefined) {
      assert.ok(
        SUPPORTED_DIAGRAM_TYPES.includes(q.diagram.type),
        `Invalid diagram type on ${q.id}: ${q.diagram.type}`
      );
      assert.ok(q.diagram.alt && q.diagram.alt.trim().length >= 8, `Missing diagram alt text on ${q.id}`);
    }
  }

  const diagramCount = QUESTIONS.filter((q) => q.diagram).length;
  assert.ok(diagramCount >= 12, `Expected >= 12 diagram questions, got ${diagramCount}`);
  assert.ok(QUESTIONS.some((q) => q.yearMin === 4), 'Expected Year 4 questions');
  assert.ok(QUESTIONS.some((q) => q.yearMin === 5), 'Expected Year 5 questions');
  assert.ok(QUESTIONS.some((q) => q.yearMin === 6), 'Expected Year 6 / 11+ stretch questions');
});

test('addDays performs pure UTC arithmetic across month and leap-year boundaries', () => {
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
  assert.equal(addDays('2024-02-28', 1), '2024-02-29');
  assert.equal(addDays('2026-02-28', 1), '2026-03-01');
});

test('updateCardProgress advances Leitner box on correct and resets to box 1 due today on wrong', () => {
  const today = '2026-12-25';
  let card = updateCardProgress(undefined, true, today);
  assert.equal(card.box, 2);
  assert.equal(card.attempts, 1);
  assert.equal(card.correct, 1);
  assert.equal(card.mistakes, 0);
  assert.equal(card.dueDate, addDays(today, LEITNER_INTERVALS[2]));

  card = updateCardProgress(card, true, card.dueDate);
  assert.equal(card.box, 3);
  card = updateCardProgress(card, true, card.dueDate);
  assert.equal(card.box, 4);
  card = updateCardProgress(card, true, card.dueDate);
  assert.equal(card.box, 5);
  card = updateCardProgress(card, true, card.dueDate);
  assert.equal(card.box, 5, 'Box should cap at 5');

  const rescued = updateCardProgress(card, false, '2026-12-26');
  assert.equal(rescued.box, 1);
  assert.equal(rescued.mistakes, 1);
  assert.equal(rescued.dueDate, '2026-12-26');
});

test('filterQuestionsByYear respects yearMin', () => {
  const y4 = filterQuestionsByYear(QUESTIONS, 'year4');
  const y5 = filterQuestionsByYear(QUESTIONS, 'year5');
  const y6 = filterQuestionsByYear(QUESTIONS, '11plus');

  assert.ok(y4.every((q) => q.yearMin <= 4));
  assert.ok(y5.every((q) => q.yearMin <= 5));
  assert.equal(y6.length, QUESTIONS.length);
  assert.ok(y4.length > 0 && y4.length < y5.length && y5.length < y6.length);
});

test('applyPaperPackResults promotes right, resets wrong to box 1 due today, and ignores skipped', () => {
  const today = '2026-12-25';
  const existing = {
    'm-fdp-1': { box: 3, attempts: 2, correct: 2, mistakes: 0, lastSeen: '2026-12-20', dueDate: '2026-12-25' }
  };
  const items = [
    QUESTIONS.find((q) => q.id === 'm-fdp-1'),
    QUESTIONS.find((q) => q.id === 'e-pm-1'),
    QUESTIONS.find((q) => q.id === 'l-nps-1')
  ];
  const result = applyPaperPackResults({
    cards: existing,
    items,
    outcomes: {
      'm-fdp-1': 'correct',
      'e-pm-1': 'wrong',
      'l-nps-1': 'skip'
    },
    todayIso: today
  });

  assert.equal(result.total, 2);
  assert.equal(result.correct, 1);
  assert.deepEqual(result.weakTopics, ['punctuation-mastery']);
  assert.equal(result.nextCards['m-fdp-1'].box, 4);
  assert.equal(result.nextCards['e-pm-1'].box, 1);
  assert.equal(result.nextCards['e-pm-1'].dueDate, today);
  assert.equal(result.nextCards['l-nps-1'], undefined);
  assert.equal(existing['m-fdp-1'].box, 3, 'Should not mutate input cards');
});

test('computeTopicMastery surfaces external mistakes and box-1 misses as needs-practice', () => {
  const today = '2026-12-25';
  const progress = {
    'm-fdp-1': updateCardProgress(undefined, false, today),
    'm-fdp-2': updateCardProgress(undefined, true, today)
  };
  const externalMistakes = [
    {
      id: 'ext-1',
      subject: 'verbal',
      topic: 'letter-number-codes',
      source: 'Bond VR',
      note: 'Missed mirror alphabet shift',
      createdAt: today,
      resolved: false
    }
  ];

  const mastery = computeTopicMastery({
    questions: QUESTIONS,
    progress,
    externalMistakes,
    yearGroup: '11plus',
    todayIso: today
  });

  const lCode = mastery.find((m) => m.topicId === 'letter-number-codes');
  const fdp = mastery.find((m) => m.topicId === 'fractions-decimals-pct');
  const arith = mastery.find((m) => m.topicId === 'number-arithmetic');

  assert.equal(lCode.status, 'needs-practice');
  assert.equal(lCode.externalMistakeCount, 1);
  assert.equal(fdp.status, 'needs-practice');
  assert.equal(arith.status, 'unseen');
  assert.ok(lCode.weaknessScore > arith.weaknessScore);
});

test('buildAdaptiveSession prioritizes due box-1 items and external mistake topics over mastered ones', () => {
  const today = '2026-12-25';
  const progress = {};
  for (const q of QUESTIONS) {
    progress[q.id] = {
      box: 5,
      attempts: 4,
      correct: 4,
      mistakes: 0,
      lastSeen: '2026-12-20',
      dueDate: '2027-01-20'
    };
  }
  progress['m-fdp-1'] = { box: 1, attempts: 2, correct: 0, mistakes: 2, lastSeen: today, dueDate: today };
  progress['e-pm-1'] = { box: 1, attempts: 1, correct: 0, mistakes: 1, lastSeen: today, dueDate: today };

  const externalMistakes = [
    {
      id: 'ext-1',
      subject: 'logic',
      topic: 'deductive-logic',
      source: 'CGP',
      note: 'Label puzzle',
      createdAt: today,
      resolved: false
    }
  ];

  const session = buildAdaptiveSession({
    questions: QUESTIONS,
    progress,
    externalMistakes,
    yearGroup: '11plus',
    mode: 'weak-spots',
    count: 8,
    todayIso: today,
    seed: 'test-seed-1'
  });

  const ids = session.map((q) => q.id);
  assert.equal(session.length, 8);
  assert.ok(ids.includes('m-fdp-1'));
  assert.ok(ids.includes('e-pm-1'));
  assert.ok(session.some((q) => q.topic === 'deductive-logic'));
});
