/**
 * The optional backend: a Supabase table (`site_content`) read over its REST API.
 *
 * No SDK, so nothing is added to the bundle. The site works with or without it:
 * if the keys are missing or the request fails, the content bundled in the code is
 * used unchanged. `loadRemote()` runs once, before the app is imported (see
 * `main.tsx`), so every module that reads `remote(...)` sees the final values.
 */

const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env;

export const SUPABASE_URL = (env.VITE_SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
export const SUPABASE_KEY =
  env.VITE_SUPABASE_ANON_KEY ?? env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const remoteConfigured = SUPABASE_URL !== "" && SUPABASE_KEY !== "";

let content: Record<string, unknown> = {};

/** Fetch every row once. Never throws; gives up after `timeoutMs` so the site is never held up. */
export async function loadRemote(timeoutMs = 2500): Promise<void> {
  if (!remoteConfigured) return;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?select=key,value`, {
      headers: { apikey: SUPABASE_KEY },
      signal: controller.signal,
    });
    if (!res.ok) return;
    const rows = (await res.json()) as { key: string; value: unknown }[];
    content = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  } catch {
    /* offline or not set up: the bundled content is used */
  } finally {
    window.clearTimeout(timer);
  }
}

/** The stored value for a key, or `undefined` when nothing is stored. */
export function remote<T>(key: string): T | undefined {
  return content[key] as T | undefined;
}

/* ------------------------------ admin calls ------------------------------- */

/** Sign in with email and password. Returns the access token. */
export async function adminSignIn(email: string, password: string): Promise<string> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const body = (await res.json().catch(() => ({}))) as { access_token?: string; error_description?: string; msg?: string };
  if (!res.ok || !body.access_token) throw new Error(body.error_description ?? body.msg ?? "Sign-in failed.");
  return body.access_token;
}

/** Save one key (insert or replace). Throws with Supabase's message on failure. */
export async function adminSave(token: string, key: string, value: unknown): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?on_conflict=key`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify([{ key, value, updated_at: new Date().toISOString() }]),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Save failed (${res.status}).`);
  }
}
