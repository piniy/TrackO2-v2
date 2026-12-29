import { acceptChannel } from "../src/capture/channel";
import { isBackgroundMessage } from "../src/messaging";

export default defineContentScript({
  matches: ["https://chatgpt.com/*", "https://chat.openai.com/*", "https://claude.ai/*", "https://gemini.google.com/*"],
  runAt: "document_start",
  main() {
    acceptChannel(window, window.location.origin, (data) => {
      // Fails only when the extension was reloaded and this tab is stale.
      if (isBackgroundMessage(data)) browser.runtime.sendMessage(data).catch(() => undefined);
    });
  },
});
