import { usageMessages } from "../../web/src/features/usage/usage";
import { accountOf, linkAccount, recordsKey, recordsOf, siteOrigin } from "../src/account";

// Learns from the TraCkO₂ site who is signed in, and hands that account's records to the dashboard.
export default defineContentScript({
  matches: ["https://tracko2-web.vercel.app/*"],
  main() {
    // Match patterns ignore ports: only the TraCkO₂ site may link an account or read the records.
    if (window.location.origin !== siteOrigin) return;
    const send = (message: object) => window.postMessage(message, siteOrigin);
    const post = async () => {
      const stored = await browser.storage.local.get(null);
      send({ type: usageMessages.data, account: accountOf(stored), records: recordsOf(stored) });
    };
    const link = async (account: unknown) => {
      const changes = linkAccount(await browser.storage.local.get(null), account);
      if (changes) await browser.storage.local.set(changes);
    };
    const clear = async () => {
      const account = accountOf(await browser.storage.local.get("account"));
      if (account) await browser.storage.local.remove([recordsKey(account), "lastId", "failed"]);
    };
    window.addEventListener("message", (event) => {
      if (event.origin !== siteOrigin || event.source !== window) return;
      if (event.data?.type === usageMessages.request) void post();
      if (event.data?.type === usageMessages.account) void link(event.data.account);
      if (event.data?.type === usageMessages.clear) void clear();
    });
    browser.storage.onChanged.addListener((changes) => {
      if (Object.keys(changes).some((key) => key === "account" || key.startsWith("records:"))) void post();
    });
    send({ type: usageMessages.accountRequest });
    void post();
  },
});
