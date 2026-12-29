import { offerChannel } from "../src/capture/channel";
import { installFetchInterceptor, installXhrInterceptor } from "../src/capture/interceptor";
import { CAPTURES } from "../src/providers/capture";
import { watchGemini } from "../src/providers/gemini/visible";
import { watchClaude } from "../src/providers/claude/visible";

// Runs in the page: no extension APIs here, results go to the bridge script.
export default defineContentScript({
  matches: ["https://chatgpt.com/*", "https://chat.openai.com/*", "https://claude.ai/*", "https://gemini.google.com/*"],
  world: "MAIN",
  runAt: "document_start",
  main() {
    const emit = offerChannel(window, window.location.origin);
    const capture = location.hostname === "claude.ai" ? watchClaude(emit) :
      { emit, onMatch: location.hostname === "gemini.google.com" ? watchGemini(emit) : undefined };
    const options = { captures: CAPTURES, ...capture };
    installFetchInterceptor(window, options);
    installXhrInterceptor(window, options);
  },
});
