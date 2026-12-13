import { explainExperiment } from '../src/lib/graph-coach.ts';
import { functionInfo, MAX_AMPLITUDE, TRIG_FUNCTIONS } from '../src/lib/wave-math.ts';

const DAILY_LIMIT = 200;
const MAX_REQUEST_BYTES = 256;
const MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

function reply(status, data) {
  return Response.json(data, { status, headers });
}

async function readGraph(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(MAX_REQUEST_BYTES);
  let offset = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (offset + value.length > buffer.length) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, offset);
      offset += value.length;
    }
    const graph = JSON.parse(new TextDecoder().decode(buffer.subarray(0, offset)));
    if (!graph || Object.keys(graph).length !== 3) return null;
    const { amplitude, functionId, language } = graph;
    if (typeof amplitude !== 'number' || !Number.isFinite(amplitude) || amplitude < 0 || amplitude > MAX_AMPLITUDE
      || amplitude !== Number(amplitude.toFixed(2)) || !TRIG_FUNCTIONS.some((item) => item.id === functionId)
      || (language !== 'en' && language !== 'sq')) return null;
    return { amplitude, functionId, language };
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export class DailyBudget {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS ai_budget (id INTEGER PRIMARY KEY, day TEXT NOT NULL, used INTEGER NOT NULL)');
  }

  fetch() {
    const today = new Date().toISOString().slice(0, 10);
    // One atomic write reserves an attempt across every Worker instance.
    const entry = this.sql.exec(`INSERT INTO ai_budget VALUES (1, ?, 1)
      ON CONFLICT(id) DO UPDATE SET day = excluded.day,
        used = CASE WHEN ai_budget.day = excluded.day THEN ai_budget.used + 1 ELSE 1 END
      WHERE ai_budget.day <> excluded.day OR ai_budget.used < ? RETURNING used`, today, DAILY_LIMIT).toArray();
    return new Response(null, { status: entry.length ? 204 : 429 });
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/explain') return reply(404, { error: 'not_found' });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
    const graph = await readGraph(request);
    if (!graph) return reply(400, { error: 'invalid_graph' });

    try {
      const rate = await env.BURST_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
      if (!rate.success) return reply(429, { error: 'limit' });
      const reservation = await env.DAILY_BUDGET.getByName('graph-coach').fetch('https://budget.internal/reserve');
      if (reservation.status === 429) return reply(429, { error: 'limit' });
      if (!reservation.ok) return reply(503, { error: 'unavailable' });

      const info = functionInfo(graph.functionId);
      const guide = explainExperiment({ ...graph, source: 'manual', targetReached: false }, null, info, graph.language);
      const result = await env.AI.run(MODEL, {
        messages: [
          { role: 'system', content: `Teach a high-school student using only the given facts. Use ${graph.language === 'sq' ? 'natural, standard Albanian as used in Kosovo' : 'plain English'}. Compare the frozen graph with A = 1. Suggest one observation the student can check at the given x. Use at most three short sentences, plain text only. Keep the formula and period facts exact.` },
          { role: 'user', content: `${guide.formula}\n${guide.explanation}` },
        ],
        max_tokens: 160,
        temperature: 0.2,
      });
      const explanation = typeof result?.response === 'string' ? result.response.trim() : '';
      if (!explanation || explanation.length > 1000) return reply(503, { error: 'unavailable' });
      return reply(200, { explanation });
    } catch (error) {
      // Workers AI reports exhausted account allocation as code 3036.
      if (String(error?.code) === '3036' || /\b3036\b/.test(error?.message ?? '')) return reply(429, { error: 'limit' });
      return reply(503, { error: 'unavailable' });
    }
  },
};
