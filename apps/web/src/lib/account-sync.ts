import type { SupabaseClient } from "@supabase/supabase-js";
import { courses } from "@/content/courses";
import { gameEntries } from "@/content/games";
import { mergeValue, profileItem, scoped, usageKey } from "./sync-data";

const guestItems = [
  ...courses.map((c) => "tracko2:" + c.id + ":v1"),
  ...Object.values(gameEntries).map((game) => "tracko2:" + game.key + ":v1"),
  "tracko2:last-course:v1",
  "tracko2:badges:v1",
  "tracko2:highlights:v1",
  "tracko2:habit-journal:v1",
  "tracko2:inside-data-center:v1:dc-explorer",
];
const items = [...guestItems, profileItem, usageKey];
export type SyncStatus = "saving" | "saved" | "offline";
type Row = { item: string; value: string; revision: number };

export function startSync(
  client: SupabaseClient,
  user: string,
  refresh: () => void,
  status: (value: SyncStatus) => void,
) {
  let stopped = false,
    running = false,
    again = false;
  let timer: number;
  const cache = (item: string) => scoped(user, item);
  const pending = (item: string) => "pending:" + cache(item);

  function schedule(delay = 350) {
    if (stopped) return;
    clearTimeout(timer);
    if (running) {
      again = true;
      return;
    }
    if (delay === 0) status("saving");
    timer = window.setTimeout(run, delay);
  }
  const retry = () => schedule(0);

  async function reconcile() {
    if (stopped) return;
    const table = () => client.from("learning_state");
    const result = await table()
      .select("item,value,revision")
      .eq("user_id", user)
      .abortSignal(AbortSignal.timeout(15000));
    if (result.error) throw result.error;
    const rows = new Map((result.data as Row[]).map((row) => [row.item, row]));
    for (const item of items) {
      if (stopped) return;
      const key = cache(item),
        marker = pending(item);
      const local = localStorage.getItem(key),
        base = localStorage.getItem(marker);
      const row = rows.get(item);
      let value = row?.value;
      if (base !== null && local !== null) {
        value = mergeValue(item, value ?? null, local, base);
        if (value !== row?.value) {
          const write = row
            ? table()
                .update({ value, revision: row.revision + 1 })
                .eq("user_id", user)
                .eq("item", item)
                .eq("revision", row.revision)
            : table().insert({ user_id: user, item, value });
          const response = await write.select("revision").abortSignal(AbortSignal.timeout(15000)).maybeSingle();
          if (response.error && response.error.code !== "23505") throw response.error;
          if (!response.data) {
            again = true;
            continue;
          }
        }
      }
      // A second tab or a newer edit can change the cache during a request.
      if (stopped) return;
      if (localStorage.getItem(key) !== local || localStorage.getItem(marker) !== base) {
        again = true;
        continue;
      }
      if (value !== undefined && local !== value) localStorage.setItem(key, value);
      localStorage.removeItem(marker);
      if (value !== undefined && local !== value) refresh();
    }
  }

  async function run() {
    if (running || stopped) return;
    running = true;
    again = false;
    try {
      if (navigator.locks) await navigator.locks.request("tracko2:sync:" + user, reconcile);
      else await reconcile();
      if (!stopped && !again) status("saved");
    } catch {
      if (!stopped) status("offline");
    } finally {
      running = false;
      schedule(again ? 400 : 60000);
    }
  }

  window.addEventListener("online", retry);
  window.addEventListener("focus", retry);
  schedule(0);
  return {
    mark(key: string, previous: string | null) {
      const item = key === cache(profileItem) ? profileItem : key;
      if (!items.includes(item)) return;
      const marker = pending(item);
      if (localStorage.getItem(marker) === null)
        localStorage.setItem(marker, item === usageKey ? "" : (previous ?? ""));
      schedule();
    },
    retry,
    stop() {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener("online", retry);
      window.removeEventListener("focus", retry);
    },
  };
}

export function hasGuest() {
  try {
    return guestItems.some((key) => localStorage.getItem(key) !== null);
  } catch {
    return false;
  }
}

export function importGuest(user: string, write: (key: string, value: string) => void) {
  for (const item of guestItems) {
    const guest = localStorage.getItem(item);
    if (!guest) continue;
    const current = localStorage.getItem(scoped(user, item));
    write(item, current === null ? guest : mergeValue(item, guest, current));
  }
}
