// Maintenance mode: set VITE_MAINTENANCE_MODE=true in Vercel and redeploy
// when the Supabase database behind this app is unavailable.
//
// This is a Vite SPA, not Next.js, so the flag reads through
// import.meta.env (Vite's build-time env mechanism) rather than
// process.env, and the variable is VITE_-prefixed rather than
// NEXT_PUBLIC_-prefixed (Vite's own convention, matching every other
// client-exposed var in this app, e.g. VITE_SUPABASE_URL in
// src/lib/supabase.ts). Same names and same "inlined at build time, so
// toggling it needs a redeploy" behaviour otherwise.
// src/vite-env.d.ts declares ImportMetaEnv with no index signature (and
// is currently mid-edit elsewhere, so left alone here), so a new
// VITE_-prefixed key needs a cast rather than a declaration merge.
export const MAINTENANCE_MODE =
  (import.meta.env as unknown as Record<string, string | undefined>).VITE_MAINTENANCE_MODE ===
  "true";

export const MAINTENANCE_MESSAGE = "System maintenance, we will be back up later today.";
