"use client";

import { useSyncExternalStore } from "react";

import type { SupabaseClient } from "@supabase/supabase-js";
import { importGuest, startSync, type SyncStatus } from "./account-sync";
import { scoped } from "./sync-data";

let owner: string | null | undefined;
let sync: ReturnType<typeof startSync> | undefined;
let state: SyncStatus = "saving";
const refresh = () => listeners.forEach((listener) => listener());
const setStatus = (next: SyncStatus) => {
  if (
    next === "saved" &&
    owner &&
    [...unsaved.keys()].some((key) => key.startsWith("account:" + owner + ":") || key === "tracko2:profile:v1:" + owner)
  )
    next = "offline";
  if (next !== state) {
    state = next;
    refresh();
  }
};

export function selectAccount(client: SupabaseClient | null, user: string | null) {
  if (owner === user) return;
  sync?.stop();
  owner = user;
  state = "saving";
  sync = client && user ? startSync(client, user, refresh, setStatus) : undefined;
  refresh();
}

export function useSyncStatus() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => "saving" as const,
  );
}

export const retrySync = () => sync?.retry();

export function copyGuest() {
  if (owner) importGuest(owner, (key, value) => writeItem("local", key, value));
}

type Area = "local" | "session";

// Holds values the browser refused to store, so the page still works until it closes.
const unsaved = new Map<string, string>();
const listeners = new Set<(event?: StorageEvent) => void>();
const areaOf = (area: Area) => (area === "local" ? window.localStorage : window.sessionStorage);

export function readItem(area: Area, key: string) {
  if (owner === undefined) return null;
  key = scoped(owner, key);
  const held = unsaved.get(key);
  if (held !== undefined) return held;
  try {
    return areaOf(area).getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(area: Area, key: string, value: string) {
  const previous = readItem(area, key);
  if (owner === undefined) return;
  // Saving an unchanged legacy profile explicitly opts it into account storage.
  if (previous === value && key !== "tracko2:profile:v1:" + owner) return;
  const item = key;
  key = scoped(owner, key);
  try {
    if (area === "local") sync?.mark(item, previous);
    areaOf(area).setItem(key, value);
    unsaved.delete(key);
    if (area === "local" && sync && item !== "usage-sync") setStatus("saving");
  } catch {
    unsaved.set(key, value);
    if (sync) setStatus("offline");
  }
  listeners.forEach((listener) => listener());
}

/** The listener gets an event only when another tab made the change. */
export function subscribe(listener: (event?: StorageEvent) => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** The stored text, or null on the server and during hydration. */
export function useStoredItem(area: Area, key: string | undefined) {
  return useSyncExternalStore(
    subscribe,
    () => (key ? readItem(area, key) : null),
    () => null,
  );
}

export function useIsUnsaved(key: string | undefined) {
  return useSyncExternalStore(
    subscribe,
    () => key !== undefined && unsaved.has(scoped(owner ?? null, key)),
    () => false,
  );
}
