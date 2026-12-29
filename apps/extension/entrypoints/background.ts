import { countTokens } from "gpt-tokenizer/encoding/o200k_base";
import { isBackgroundMessage, type BackgroundMessage } from "../src/messaging";
import { accountOf, addRecord, restoreRecords } from "../src/account";
import { usageMessages } from "../../web/src/features/usage/usage";
import { makeRecord } from "../src/record";

// Reply text is only counted here, never stored.
async function save(message: BackgroundMessage) {
  const stored = await browser.storage.local.get(null);
  // Signed out of TraCkO₂: record nothing.
  if (!accountOf(stored)) return;
  if (message.type === "adapter-failure") return browser.storage.local.set({ failed: true });

  const { provider: site, rawModel, outputText, reasoningText, hiddenReasoning, partial, messageId } = message.payload;

  const count = (text: string) => countTokens(text, { disallowedSpecial: new Set<string>() });
  const tokens = count(outputText) + count(reasoningText ?? "");
  const record = makeRecord({ site, rawModel, tokens, hiddenReasoning, partial }, (stored.country as string) ?? "IDN", Date.now());
  const changes = addRecord(stored, record, messageId);
  if (changes) await browser.storage.local.set(changes);
}

async function restore(account: unknown, records: unknown) {
  const changes = restoreRecords(await browser.storage.local.get(null), account, records);
  if (changes) await browser.storage.local.set(changes);
}

export default defineBackground(() => {
  // One write at a time, so two tabs cannot overwrite each other's record.
  let queue: Promise<unknown> = Promise.resolve();
  browser.runtime.onMessage.addListener((message, sender) => {
    if (sender.id !== browser.runtime.id) return;
    const { type, account, records } = (message ?? {}) as { type?: unknown; account?: unknown; records?: unknown };
    const task =
      type === usageMessages.restore ? () => restore(account, records) : isBackgroundMessage(message) ? () => save(message) : null;
    if (!task) return;
    queue = queue.then(task).catch((error: unknown) => console.error("[tracko2]", error));
  });
});
