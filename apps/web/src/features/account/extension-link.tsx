"use client";

import { useEffect } from "react";
import { cleanRecords, usageMessages } from "@/features/usage/usage";
import { readItem, useStoredItem, writeItem } from "@/lib/browser-storage";
import { historyOf, mergeValue, usageKey } from "@/lib/sync-data";
import { useUserId } from "./auth";

const send = (message: object) => window.postMessage(message, window.location.origin);

/** Tells the TraCkO₂ extension who is signed in and keeps its history and the account's the same. */
export function ExtensionLink() {
  const userId = useUserId();
  const history = useStoredItem("local", userId ? usageKey : undefined);

  useEffect(() => {
    if (userId === undefined) return;
    const account = () => send({ type: usageMessages.account, account: userId });
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window) return;
      if (event.data?.type === usageMessages.accountRequest) account();
      if (!userId || event.data?.type !== usageMessages.data || event.data.account !== userId) return;
      const found = cleanRecords(event.data.records);
      const merged = mergeValue(usageKey, readItem("local", usageKey), JSON.stringify({ records: found }));
      writeItem("local", usageKey, merged);
      // A reinstalled extension or a second computer starts empty: give it the account's records.
      const times = new Set(found.map(({ time }) => time));
      const records = historyOf(merged).records.filter(({ time }) => !times.has(time));
      if (records.length > 0) send({ type: usageMessages.restore, account: userId, records });
    };
    window.addEventListener("message", receive);
    account();
    return () => window.removeEventListener("message", receive);
  }, [userId]);

  // Runs again when the account's history arrives from the server.
  useEffect(() => {
    if (userId) send({ type: usageMessages.request });
  }, [userId, history]);

  return null;
}
