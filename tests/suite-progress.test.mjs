import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { COMPANION_APPS } from '../data/question-bank.js';
import {
  buildPrintablePracticePack,
  summarizeSuiteProgress,
} from '../lib/suite-progress.js';

function mockStorage(initial) {
  const map = new Map(Object.entries(initial));
  return {
    get length() { return map.size; },
    key(i) { return [...map.keys()][i] ?? null; },
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
  };
}

test('summarizeSuiteProgress aggregates XP and streak across all 4 modules', () => {
  const storage = mockStorage({
    'studyspark.v1': JSON.stringify({
      activeProfileId: 'p1',
      profiles: [{ id: 'p1', name: 'Aarav', yearGroup: 'year5', stats: { totalAnswered: 10, streakDays: 4 } }],
    }),
    'word-workout-2026-12-25': JSON.stringify(['curious', 'vivid']),
    'word-workout-2026-12-26': JSON.stringify(['diligent']),
    'ws-progress': JSON.stringify(['fractions', 'grammar']),
    'studyspark-year4-progress': JSON.stringify(['maths-2024.pdf']),
  });
  const s = summarizeSuiteProgress(storage);
  assert.equal(s.activeLearner, 'Aarav');
  assert.equal(s.drillAttempts, 10);
  assert.equal(s.wordsMastered, 3);
  assert.equal(s.worksheetsCompleted, 2);
  assert.equal(s.year4Papers, 1);
  assert.equal(s.bestStreakDays, 4);
  assert.equal(s.totalXp, 10 * 5 + 3 * 10 + 2 * 25 + 1 * 30);
});

test('buildPrintablePracticePack is deterministic and produces answer key', () => {
  const words = {
    curious: { part: 'adjective', meaning: 'Eager to learn.' },
    vivid: { part: 'adjective', meaning: 'Bright and clear.' },
    diligent: { part: 'adjective', meaning: 'Careful effort.' },
  };
  const qs = [
    { id: 'q1', subject: 'maths', yearMin: 4, yearMax: 6, prompt: '2+2?', options: ['3', '4'], answerIndex: 1, explanation: 'Four.' },
    { id: 'q2', subject: 'english', yearMin: 4, yearMax: 6, prompt: 'Noun?', options: ['Run', 'Dog'], answerIndex: 1, explanation: 'Dog.' },
  ];
  const a = buildPrintablePracticePack(words, qs, { seed: 42, wordCount: 2, questionCount: 2, year: 5 });
  const b = buildPrintablePracticePack(words, qs, { seed: 42, wordCount: 2, questionCount: 2, year: 5 });
  assert.deepEqual(a, b);
  assert.equal(a.words.length, 2);
  assert.equal(a.questions.length, 2);
  assert.ok(a.questions.every((q) => q.answer && q.explanation));
});

test('all StudySpark pages use unified shell without legacy inline suite navs', () => {
  const pages = [
    'index.html',
    'suite-pack.html',
    'word-workout/index.html',
    'worksheets/index.html',
    'worksheets/quiz.html',
    'year4/index.html',
  ];
  for (const page of pages) {
    const html = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
    assert.match(html, /suite-shell\.css/, `${page} missing suite-shell.css`);
    assert.match(html, /suite-shell\.js/, `${page} missing suite-shell.js`);
    assert.match(html, /name="color-scheme"/, `${page} missing color-scheme meta`);
    assert.doesNotMatch(
      html,
      /<nav aria-label="StudySpark Suite" style=/,
      `${page} still has legacy inline suite nav`
    );
  }
});

test('COMPANION_APPS has no stale archived sibling links and all localHref targets exist', () => {
  const stale = ['../year4-prep/', '../daily-word-workout/', '../worksheet-generator/'];
  for (const app of COMPANION_APPS) {
    assert.ok(
      !stale.includes(app.localHref),
      `${app.id} still points to archived sibling path ${app.localHref}`
    );
    if (app.localHref && app.localHref.startsWith('./')) {
      const target = new URL(`../${app.localHref}`, import.meta.url);
      assert.ok(existsSync(target), `Missing localHref target for ${app.id}: ${app.localHref}`);
    }
  }
});
