/**
 * fetch with a time limit for Supabase calls. If the Supabase project is paused or slow,
 * requests fail after a few seconds instead of hanging until Vercel's 25 s limit, so pages
 * still render the local (git) notes.
 */
export const SUPABASE_TIMEOUT_MS = 4000;

export const fetchWithTimeout: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUPABASE_TIMEOUT_MS);
  const outer = init?.signal;
  if (outer) {
    if (outer.aborted) controller.abort();
    else outer.addEventListener("abort", () => controller.abort(), { once: true });
  }
  return fetch(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
};
