import { getSupabase } from '@/lib/supabase';
import { experimentNote } from '@/lib/wave-math';
import type { ExperimentSnapshot } from '@/lib/wave-math';

import { ensureStudyUser } from './auth';
import { createStudyNote } from './study-notes';

export async function saveExperimentReflection(snapshot: ExperimentSnapshot, reflection: string, ownerAtStart: string | null, signal: AbortSignal) {
  const body = experimentNote(snapshot, reflection);
  if (signal.aborted) throw new Error('Reflection save cancelled.');
  const owner = await ensureStudyUser();
  if (signal.aborted || (ownerAtStart && owner !== ownerAtStart)) throw new Error('Study account changed.');
  if (!ownerAtStart) {
    const { data, error } = await getSupabase().auth.getSession();
    // Only a first anonymous session can adopt an unowned draft. A concurrent
    // sign-in to a registered account needs a fresh, explicit save attempt.
    if (error || data.session?.user.id !== owner || !data.session.user.is_anonymous) throw new Error('Study account changed.');
  }
  if (signal.aborted) throw new Error('Reflection save cancelled.');
  return createStudyNote('s2', body, owner);
}
