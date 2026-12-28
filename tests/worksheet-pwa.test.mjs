import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'worksheets/index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(resolve(root, 'worksheets/manifest.json'), 'utf8'));
const worker = readFileSync(resolve(root, 'worksheets/sw.js'), 'utf8');

test('embedded manifest and worker resolve within the worksheet folder', () => {
  assert.match(html, /rel="manifest" href="\.\/manifest\.json"/);
  assert.match(html, /serviceWorker\.register\('\.\/sw\.js'\)/);
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  for (const icon of manifest.icons) {
    assert.ok(existsSync(resolve(root, 'worksheets', icon.src)), icon.src);
  }
});

test('worksheet offline cache precaches real assets, keeps other apps intact', async () => {
  const scope = 'https://example.test/learning-hub/worksheets/';
  const handlers = new Map();
  const deleted = [];
  let added = [];
  let claimed = false;
  let skipWaiting = false;
  const self = {
    registration: { scope },
    clients: { claim() { claimed = true; } },
    skipWaiting() { skipWaiting = true; },
    addEventListener(name, handler) { handlers.set(name, handler); }
  };
  const cache = { async addAll(urls) { added = urls; } };
  const caches = {
    async open() { return cache; },
    async keys() { return ['studyspark-v5', 'worksheet-generator-v1',
      'studyspark-worksheets-v1', 'studyspark-worksheets-v2']; },
    async delete(name) { deleted.push(name); }
  };
  runInNewContext(worker, { self, caches, URL, Set });
  let completion;
  handlers.get('install')({ waitUntil(promise) { completion = promise; } });
  await completion;
  assert.ok(skipWaiting);
  assert.ok(added.includes(scope + 'index.html'));
  assert.ok(added.includes(scope + 'data/topic-banks.js'));
  for (const href of added) {
    assert.ok(href.startsWith('https://example.test/learning-hub/'), href);
    const relative = new URL(href).pathname.replace('/learning-hub/', '');
    assert.ok(existsSync(resolve(root, relative)), relative);
  }
  handlers.get('activate')({ waitUntil(promise) { completion = promise; } });
  await completion;
  assert.deepEqual(deleted, ['studyspark-worksheets-v1']);
  assert.ok(claimed);
});
