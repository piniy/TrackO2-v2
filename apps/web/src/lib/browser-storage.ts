"use client";

import { useSyncExternalStore } from "react";

type Area = "local" | "session";

// Holds values the browser refused to store, so the page still works until it closes.
const unsaved = new Map<string, string>();
const listeners = new Set<(event?: StorageEvent) => void>();
const areaOf = (area: Area) => (area === "local" ? window.localStorage : window.sessionStorage);

export function readItem(area: Area, key: string) {
  const held = unsaved.get(key);
  if (held !== undefined) return held;
  try {
    return areaOf(area).getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(area: Area, key: string, value: string) {
  if (readItem(area, key) === value) return;
  try {
    areaOf(area).setItem(key, value);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, value);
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
    () => key !== undefined && unsaved.has(key),
    () => false,
  );
}
