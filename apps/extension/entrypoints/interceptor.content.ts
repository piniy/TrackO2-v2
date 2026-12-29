import { offerChannel } from "../src/capture/channel";
import { installFetchInterceptor, installXhrInterceptor } from "../src/capture/interceptor";
import { CAPTURES } from "../src/providers/capture";

// Runs in the page: no extension APIs here, results go to the bridge script.
export default defineContentScript({
  matches: ["https://chatgpt.com/*", "https://chat.openai.com/*", "https://claude.ai/*", "https://gemini.google.com/*"],
  world: "MAIN",
  runAt: "document_start",
  main() {
    const emit = offerChannel(window, window.location.origin);
    installFetchInterceptor(window, { captures: CAPTURES, emit });
    installXhrInterceptor(window, { captures: CAPTURES, emit });
  },
});
