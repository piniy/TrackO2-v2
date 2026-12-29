"use client";

import { useEffect } from "react";
import { usageMessages } from "@/features/usage/usage";
import { readItem, useStoredItem, writeItem } from "@/lib/browser-storage";
import { mergeValue, usageKey } from "@/lib/sync-data";
import { useUserId } from "./auth";

/** Tells the TraCkO₂ extension who is signed in. It records nothing for a guest. */
export function ExtensionLink() {
  const userId = useUserId();

  const share = useStoredItem("local", "usage-sync") === "yes";
  useEffect(() => {
    if (userId === undefined) return;
    const send = () => window.postMessage({ type: usageMessages.account, account: userId }, window.location.origin);
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window) return;
      if (event.data?.type === usageMessages.accountRequest) send();
      if (share && userId && event.data?.type === usageMessages.data && event.data.account === userId) {
        const existing = readItem("local", usageKey);
        writeItem("local", usageKey, mergeValue(usageKey, existing, JSON.stringify({ records: event.data.records })));
      }
    };
    window.addEventListener("message", receive);
    send();
    if (share && userId) window.postMessage({ type: usageMessages.request }, window.location.origin);
    return () => window.removeEventListener("message", receive);
  }, [userId, share]);

  return null;
}
