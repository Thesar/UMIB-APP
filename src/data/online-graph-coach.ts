import type { Language } from '../i18n/messages';
import type { ExperimentSnapshot } from '../lib/wave-math';

export const graphCoachUrl = process.env.EXPO_PUBLIC_GRAPH_COACH_URL;

export type OnlineGuide = { state: 'ready'; explanation: string } | { state: 'limit' | 'offline' };

export async function requestOnlineGuide(
  url: string,
  snapshot: ExperimentSnapshot,
  language: Language,
  controller: AbortController,
): Promise<OnlineGuide> {
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amplitude: Number(snapshot.amplitude.toFixed(2)),
        functionId: snapshot.functionId ?? 'sin',
        language,
      }),
      signal: controller.signal,
    });
    if (response.status === 429) return { state: 'limit' };
    if (!response.ok) return { state: 'offline' };
    const data = await response.json();
    const explanation = typeof data?.explanation === 'string' ? data.explanation.trim() : '';
    return explanation && explanation.length <= 1000 ? { state: 'ready', explanation } : { state: 'offline' };
  } catch {
    return { state: 'offline' };
  } finally {
    clearTimeout(timeout);
  }
}
