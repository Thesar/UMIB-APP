export type ReflectionScope = { owner: string | null; generation: number };

// An unowned local draft can join the first guest session on Save. Once a
// draft belongs to an account, switching accounts or signing out clears it.
export function nextReflectionScope(previous: ReflectionScope, owner: string | null): ReflectionScope {
  if (previous.owner === owner) return previous;
  return { owner, generation: previous.generation + (previous.owner === null ? 0 : 1) };
}
