import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';

import { requestOnlineGuide } from '../src/data/online-graph-coach.ts';
import worker, { DailyBudget } from '../worker/graph-coach.mjs';

const url = 'https://coach.example/explain';
const graph = { amplitude: 0, functionId: 'cot', language: 'sq' };
const post = (payload) => new Request(url, { method: 'POST', body: JSON.stringify(payload) });

test('valid graphs reach the model with grounded facts and no student text', async () => {
  let modelCalls = 0;
  const env = {
    BURST_LIMIT: { limit: async () => ({ success: true }) },
    DAILY_BUDGET: { getByName: () => ({ fetch: async () => new Response(null, { status: 204 }) }) },
    AI: { run: async (model, options) => {
      modelCalls += 1;
      assert.match(model, /llama/);
      assert.match(options.messages[0].content, /Albanian/);
      assert.match(options.messages[1].content, /0\.00 cot\(x\).*përcaktuar/s);
      assert.equal(options.max_tokens, 160);
      return { response: 'Në x = π/4, grafiku yt ka vlerën 0.' };
    } },
  };
  assert.equal((await worker.fetch(new Request(url, { method: 'OPTIONS' }), env)).status, 204);
  for (const payload of [{ ...graph, reflection: 'private' }, { ...graph, functionId: 'bad' }, { ...graph, amplitude: 3.1 }, { ...graph, language: 'x'.repeat(500) }]) {
    assert.equal((await worker.fetch(post(payload), env)).status, 400);
  }
  assert.equal(modelCalls, 0);
  const result = await worker.fetch(post(graph), env);
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('Access-Control-Allow-Origin'), '*');
  assert.match((await result.json()).explanation, /π\/4/);
  assert.equal(modelCalls, 1);
});

test('the shared daily budget caps model attempts and resets for a new UTC date', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-13T23:59:59Z') });
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const budget = new DailyBudget({ storage: { sql: { exec(statement, ...params) {
    const rows = db.prepare(statement).all(...params);
    return { toArray: () => rows };
  } } } });
  for (let index = 0; index < 200; index += 1) assert.equal(budget.fetch().status, 204);
  assert.equal(budget.fetch().status, 429);
  t.mock.timers.tick(1000);
  assert.equal(budget.fetch().status, 204);
});

test('the client falls back for rate limits, provider errors, invalid output and offline requests', async (t) => {
  let status = 204;
  let modelResponse = 'Compare the y-values at the same x.';
  const env = {
    BURST_LIMIT: { limit: async () => ({ success: true }) },
    DAILY_BUDGET: { getByName: () => ({ fetch: async () => new Response(null, { status }) }) },
    AI: { run: async () => {
      if (modelResponse instanceof Error) throw modelResponse;
      return { response: modelResponse };
    } },
  };
  const fetch = t.mock.method(globalThis, 'fetch', (endpoint, options) => {
    assert.deepEqual(JSON.parse(options.body), graph);
    return worker.fetch(new Request(endpoint, options), env);
  });
  const request = () => requestOnlineGuide(url, { ...graph, source: 'tilt', targetReached: false }, 'sq', new AbortController());
  assert.deepEqual(await request(), { state: 'ready', explanation: modelResponse });
  status = 429;
  assert.deepEqual(await request(), { state: 'limit' });
  status = 204;
  modelResponse = new Error('3036: account limited');
  assert.deepEqual(await request(), { state: 'limit' });
  modelResponse = new Error('Unavailable');
  assert.deepEqual(await request(), { state: 'offline' });
  modelResponse = '';
  assert.deepEqual(await request(), { state: 'offline' });
  fetch.mock.mockImplementation(() => Promise.reject(new TypeError('Network offline')));
  assert.deepEqual(await request(), { state: 'offline' });
});
