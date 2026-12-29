"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { selectAccount } from "@/lib/browser-storage";
import { useSyncExternalStore } from "react";

let client: SupabaseClient | null | undefined;

/** Null when the account service is not configured. The session key matches the Vite site, so sign-ins carry over. */
export function authClient() {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_TRACKER_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_TRACKER_SUPABASE_PUBLISHABLE_KEY;
  client =
    url && key?.startsWith("sb_publishable_")
      ? createClient(url, key, {
          auth: { storageKey: "tracko2-tracker-auth", flowType: "pkce", detectSessionInUrl: false },
        })
      : null;
  return client;
}

let userId: string | null | undefined;
let watching = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!watching) {
    watching = true;
    const update = (next: string | null) => {
      userId = next;
      selectAccount(client ?? null, next);
      listeners.forEach((notify) => notify());
    };
    const auth = authClient()?.auth;
    if (auth) auth.onAuthStateChange((_event, session) => update(session?.user.id ?? null));
    else update(null);
  }
  return () => void listeners.delete(listener);
}

/** The signed-in user's id, null for a guest, undefined until the session has been read. */
export function useUserId() {
  return useSyncExternalStore(
    subscribe,
    () => userId,
    () => undefined,
  );
}
