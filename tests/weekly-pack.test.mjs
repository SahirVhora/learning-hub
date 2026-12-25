import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTIONS } from '../data/question-bank.js';
import {
  MAX_BACKUP_BYTES,
  createDefaultState,
  exportBackup,
  validateBackupPayload
} from '../lib/storage.js';
import { buildWeeklyPack, getWeekStartIso } from '../lib/weekly-pack.js';

test('getWeekStartIso returns Monday of the ISO week', () => {
  assert.equal(getWeekStartIso('2026-12-25'), '2026-12-21'); // Friday -> Monday
  assert.equal(getWeekStartIso('2026-12-27'), '2026-12-21'); // Sunday -> Monday
  assert.equal(getWeekStartIso('2026-12-21'), '2026-12-21'); // Monday -> same Monday
});

test('buildWeeklyPack balances weak spots and spiral review, deduplicates parent tips, and is deterministic', () => {
  const today = '2026-12-25';
  const progress = {
    'm-fdp-1': { box: 1, attempts: 2, correct: 0, mistakes: 2, lastSeen: today, dueDate: today },
    'm-fdp-2': { box: 1, attempts: 1, correct: 0, mistakes: 1, lastSeen: today, dueDate: today },
    'e-sh-2': { box: 1, attempts: 1, correct: 0, mistakes: 1, lastSeen: today, dueDate: today }
  };
  const externalMistakes = [
    {
      id: 'ext-paper-1',
      subject: 'maths',
      topic: 'geometry-measure',
      source: 'AE Tuition Book 4',
      note: 'Area of triangle divide by 2',
      createdAt: today,
      resolved: false
    }
  ];

  const packA = buildWeeklyPack({
    questions: QUESTIONS,
    progress,
    externalMistakes,
    yearGroup: '11plus',
    subjects: ['maths', 'english'],
    questionCount: 15,
    seed: 'fixed-seed',
    todayIso: today
  });
  const packB = buildWeeklyPack({
    questions: QUESTIONS,
    progress,
    externalMistakes,
    yearGroup: '11plus',
    subjects: ['maths', 'english'],
    questionCount: 15,
    seed: 'fixed-seed',
    todayIso: today
  });

  assert.equal(packA.items.length, 15);
  assert.deepEqual(packA.items.map((i) => i.id), packB.items.map((i) => i.id));
  assert.ok(packA.items.every((i) => ['maths', 'english'].includes(i.subject)));
  assert.equal(new Set(packA.items.map((i) => i.id)).size, 15, 'All items must be unique');

  const weakItems = packA.items.filter((i) => i.reason !== 'Spiral review');
  assert.ok(weakItems.length >= 8, `Expected weak items to dominate pack, got ${weakItems.length}`);
  assert.ok(packA.items.some((i) => i.reason === 'Paper mistake follow-up'));
  assert.equal(packA.externalMistakeNotes.length, 1);

  const tipTopicIds = packA.parentTips.map((t) => t.topicId);
  assert.equal(new Set(tipTopicIds).size, tipTopicIds.length, 'Parent tips must be deduplicated');
  assert.ok(packA.parentTips.length > 0);
});

test('validateBackupPayload accepts exported defaults and rejects malformed or oversized payloads', () => {
  const state = createDefaultState();
  const json = exportBackup(state);

  const okResult = validateBackupPayload(json);
  assert.equal(okResult.ok, true);
  assert.equal(okResult.state.profiles.length, 1);
  assert.equal(okResult.state.version, 1);

  assert.equal(validateBackupPayload('').ok, false);
  assert.equal(validateBackupPayload('{not-json').ok, false);
  assert.equal(validateBackupPayload(JSON.stringify({ version: 2, profiles: state.profiles })).ok, false);
  assert.equal(validateBackupPayload(JSON.stringify({ version: 1, profiles: [] })).ok, false);
  assert.equal(
    validateBackupPayload(JSON.stringify({ version: 1, profiles: [{ bad: true }] })).ok,
    false
  );

  const oversized = 'x'.repeat(MAX_BACKUP_BYTES + 10);
  assert.equal(validateBackupPayload(oversized).ok, false);
});

test('backup round-trips timedMode and avgSeconds and defaults legacy backups safely', () => {
  const state = createDefaultState();
  state.profiles[0].timedMode = true;
  state.profiles[0].sessionHistory = [
    { date: '2026-12-25', mode: 'daily', total: 10, correct: 8, avgSeconds: 32.4, weakTopics: ['geometry-measure'] }
  ];

  const roundTrip = validateBackupPayload(exportBackup(state));
  assert.equal(roundTrip.ok, true);
  assert.equal(roundTrip.state.profiles[0].timedMode, true);
  assert.equal(roundTrip.state.profiles[0].sessionHistory[0].avgSeconds, 32.4);

  // Legacy backup without timedMode / avgSeconds
  const legacy = createDefaultState();
  delete legacy.profiles[0].timedMode;
  legacy.profiles[0].sessionHistory = [
    { date: '2026-12-24', mode: 'daily', total: 5, correct: 5, weakTopics: [] }
  ];
  const legacyRes = validateBackupPayload(JSON.stringify(legacy));
  assert.equal(legacyRes.ok, true);
  assert.equal(legacyRes.state.profiles[0].timedMode, false);
  assert.equal(legacyRes.state.profiles[0].sessionHistory[0].avgSeconds, null);
});
