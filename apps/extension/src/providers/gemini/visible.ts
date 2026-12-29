import type { CaptureMessage } from "../../capture/channel";
import type { CapturedProvider } from "../registry";

// Only observe a user-initiated turn. Never read the composer or user-query text.
export function watchGemini(emit: (message: CaptureMessage) => void) {
  let cancel = () => {};
  function arm() {
    cancel();
    const started = performance.now();
    const initial = document.querySelectorAll("user-query, model-response");
    const previous = new WeakSet(initial);
    const path = location.pathname;
    let timer = 0;
    const observer = new MutationObserver(schedule);
    const expiry = window.setTimeout(() => cancel(), 180_000);
    cancel = () => {
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(expiry);
    };
    function schedule() {
      // Unrelated page animations must not postpone a completed reply indefinitely.
      if (!timer) timer = window.setTimeout(check, 650);
    }
    function check() {
      timer = 0;
      // The first send may give a new conversation its URL.
      if (path !== location.pathname && !/\/app\/?$/.test(path)) return cancel();
      const turns = document.querySelectorAll("user-query, model-response");
      if (turns.length < initial.length + 2) return;
      const query = turns[turns.length - 2];
      const reply = turns[turns.length - 1];
      if (!query?.matches("user-query") || !reply?.matches("model-response") ||
          previous.has(query) || previous.has(reply)) return;
      const actions = reply.querySelector("message-actions button, .response-actions button, button[data-test-id='copy-button']");
      const content = reply.querySelector<HTMLElement>("message-content, .markdown");
      if (!actions?.getClientRects().length || !content?.getClientRects().length ||
          getComputedStyle(content).visibility !== "visible" ||
          reply.matches('[aria-busy="true"]') || reply.querySelector('[aria-busy="true"], .result-streaming') ||
          document.querySelector(".stop-button, [data-test-id='stop-button']")?.getClientRects().length) return;
      const outputText = content.innerText.trim();
      if (!outputText) return;
      cancel();
      emit({ type: "captured-response", payload: {
        provider: "gemini", rawModel: null, messageId: null, outputText,
        reasoningText: null, hiddenReasoning: false, partial: false, latencyMs: performance.now() - started,
      } });
    }
    observer.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ["aria-busy", "hidden", "class"] });
  }
  document.addEventListener("keydown", event => {
    if (event.isTrusted && event.key === "Enter" && !event.shiftKey && !event.isComposing &&
        !event.repeat && event.target instanceof Element &&
        event.target.closest('rich-textarea [contenteditable="true"], .ql-editor[contenteditable="true"]')) arm();
  }, true);
  document.addEventListener("click", event => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    if (event.target.closest("a, .stop-button, [data-test-id='stop-button']")) cancel();
    else if (event.target.closest(".send-button, [data-test-id='send-button'], button[aria-label='Send message'], button[aria-label='Kirim pesan']")) arm();
  }, true);
  window.addEventListener("pagehide", () => cancel());
  window.addEventListener("popstate", () => cancel());
  // Reserve a recognized stream immediately, even if its final chunk arrives after rendering.
  return (provider: CapturedProvider) => { if (provider === "gemini") cancel(); };
}
