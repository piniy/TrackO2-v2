import { cleanRecords, uniqueRecords } from "../../web/src/features/usage/usage.ts";
import type { UsageRecord } from "./record";

export const siteOrigin = "https://tracko2-web.vercel.app";

const maxRecords = 5000;

type Stored = Record<string, unknown>;

export const recordsKey = (account: string) => `records:${account}`;

/** The signed-in account, null when the extension must not record. */
export const accountOf = (stored: Stored) => (typeof stored.account === "string" && stored.account ? stored.account : null);

export function recordsOf(stored: Stored): UsageRecord[] {
  const account = accountOf(stored);
  return (account && (stored[recordsKey(account)] as UsageRecord[] | undefined)) || [];
}

/** What to store for a new reply, null when it must not be recorded. */
export function addRecord(stored: Stored, record: UsageRecord, messageId: string | null): Stored | null {
  const account = accountOf(stored);
  if (!account || (messageId !== null && stored.lastId === messageId)) return null;
  return { [recordsKey(account)]: [...recordsOf(stored), record].slice(-maxRecords), lastId: messageId, failed: false };
}

/** What to store when the site sends back the account's history, null when nothing is new. */
export function restoreRecords(stored: Stored, account: unknown, incoming: unknown): Stored | null {
  if (!accountOf(stored) || account !== accountOf(stored)) return null;
  const current = recordsOf(stored);
  const merged = uniqueRecords([...current, ...cleanRecords(incoming)]);
  if (merged.length === current.length && merged.every((record, i) => record.time === current[i]!.time)) return null;
  return { [recordsKey(account as string)]: merged };
}

/** What to store when the site reports who is signed in, null when nothing changes. */
export function linkAccount(stored: Stored, account: unknown): Stored | null {
  if (account !== null && (typeof account !== "string" || !account)) return null;
  if (account === accountOf(stored)) return null;
  const changes: Stored = { account, failed: false };
  // Version 0.1.0 kept records without an account.
  const old = stored.records as UsageRecord[] | undefined;
  if (account && old?.length) {
    changes[recordsKey(account)] = [...old, ...((stored[recordsKey(account)] as UsageRecord[] | undefined) ?? [])].slice(-maxRecords);
    changes.records = [];
  }
  return changes;
}
