import type { CaptureMessage } from "../../capture/channel";
import type { InterceptorOptions } from "../../capture/interceptor";
import { claudeCompletionEndpoint } from "./completion";

const turns = '[data-turn-key$="-hub-reply"]';
const stop = 'button[aria-label^="Stop" i], [data-testid="stop-button"]';
const send = 'button[aria-label^="Send" i], [data-testid="send-button"]';
const copy = 'button[aria-label^="Copy" i], [data-testid="action-bar-copy"]';

// StreamTimeline can span multiple turns. Match its parent-based key to the
// rendered answer, whichever arrives first. Keep only keys, never chat text.
export function watchClaude(forward: (message: CaptureMessage) => void): Pick<InterceptorOptions, "emit" | "onMatch"> {
  const seen = new Set<string>();
  let cancel = () => {};
  function emit(message: CaptureMessage) {
    if (message.type === "captured-response" && message.payload.provider === "claude") {
      const id = message.payload.messageId;
      if (id?.endsWith("-hub-reply")) {
        if (seen.has(id)) return;
        seen.add(id);
        if (seen.size > 128) seen.delete(seen.values().next().value!);
      }
    }
    forward(message);
  }
  function arm() {
    cancel();
    const path = location.pathname;
    const started = performance.now();
    const previous = new Set(Array.from(document.querySelectorAll(turns), el => el.getAttribute("data-turn-key")));
    const timeout = window.setTimeout(() => cancel(), 300_000);
    const timer = window.setInterval(() => {
      if (location.pathname !== path && !/^\/(new\/?|)$/.test(path)) return cancel();
      const list = document.querySelectorAll<HTMLElement>(turns);
      const last = list[list.length - 1];
      const id = last?.dataset.turnKey;
      if (!last || !id || previous.has(id) || list.length <= previous.size) return;
      if (seen.has(id)) return cancel();
      if (document.querySelector(stop)?.getClientRects().length ||
          last.querySelector('[data-is-streaming="true"], [aria-busy="true"]') ||
          last.matches('[data-is-streaming="true"], [aria-busy="true"]')) return;
      const complete = Array.from(last.querySelectorAll(copy)).some(button =>
        button.getClientRects().length && !button.closest("pre, .font-claude-response, .standard-markdown"));
      if (!complete) return;
      const parts = last.querySelectorAll<HTMLElement>(".font-claude-response, .standard-markdown");
      const outputText = Array.from(parts)
        .filter(el => !el.parentElement?.closest(".font-claude-response, .standard-markdown") &&
          el.getClientRects().length && getComputedStyle(el).visibility === "visible")
        .map(el => el.innerText.trim()).filter(Boolean).join("\n");
      if (!outputText) return;
      cancel();
      emit({ type: "captured-response", payload: {
        provider: "claude", messageId: id, outputText, rawModel: null, reasoningText: null,
        hiddenReasoning: true, partial: false, latencyMs: performance.now() - started,
      } });
    }, 800);
    cancel = () => { clearInterval(timer); clearTimeout(timeout); };
  }
  document.addEventListener("keydown", event => {
    if (event.isTrusted && event.key === "Enter" && !event.shiftKey && !event.isComposing &&
        !event.repeat && event.target instanceof Element &&
        event.target.closest('.ProseMirror[contenteditable="true"], [data-testid="chat-input"]')) arm();
  }, true);
  document.addEventListener("click", event => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    if (event.target.closest(stop + ", a")) cancel();
    else if (event.target.closest(send)) arm();
  }, true);
  window.addEventListener("pagehide", () => cancel());
  window.addEventListener("popstate", () => cancel());
  return { emit, onMatch(provider, endpoint) {
    // The older completion API uses an unrelated UUID. Reserve those turns for it.
    if (provider === "claude" && endpoint === claudeCompletionEndpoint) cancel();
  } };
}
