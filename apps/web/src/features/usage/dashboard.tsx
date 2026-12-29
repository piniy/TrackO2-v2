"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useUserId } from "@/features/account/auth";
import { Link } from "@/i18n/navigation";
import { parseRecords, usageMessages, type Usage } from "./usage";
import { useStoredItem, writeItem } from "@/lib/browser-storage";
import { historyOf, mergeValue, usageKey } from "@/lib/sync-data";
import { UsageView } from "./usage-view";

const send = (type: string) => window.postMessage({ type }, window.location.origin);

export function UsageDashboard() {
  const t = useTranslations("Usage");
  const userId = useUserId();
  // `records` is null when the extension never answered for this account.
  const [answer, setAnswer] = useState<{ account: string; records: Usage[] | null; now: number }>();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!userId) return;
    const receive = (event: MessageEvent) => {
      if (event.source !== window || event.data?.type !== usageMessages.data) return;
      if (event.data.account !== userId) return;
      setAnswer({ account: userId, records: parseRecords(event.data.records), now: Date.now() });
    };
    window.addEventListener("message", receive);
    send(usageMessages.request);
    const timer = window.setTimeout(
      () =>
        setAnswer((current) =>
          current?.account === userId ? current : { account: userId, records: null, now: Date.now() },
        ),
      1500,
    );
    return () => {
      window.removeEventListener("message", receive);
      window.clearTimeout(timer);
    };
  }, [userId]);

  // Never show one account the records of another.
  const data = answer && answer.account === userId ? answer : undefined;
  const history = useStoredItem("local", userId ? usageKey : undefined);
  const share = useStoredItem("local", "usage-sync") === "yes";
  const records =
    data?.records || history
      ? historyOf(mergeValue(usageKey, history, JSON.stringify({ records: data?.records }))).records
      : null;

  const heading = <h2 className="text-title font-bold">{t("title")}</h2>;

  return (
    <section id="pemakaian" className="glass-scene mt-6 scroll-mt-24 rounded-3xl p-4 sm:p-7">
      {!data || !records ? (
        <>
          {heading}
          <div role="status" className="glass mt-4 rounded-2xl p-5 sm:p-7">
            {userId === null ? (
              <>
                <p className="max-w-xl">{t("signedOut")}</p>
                <Button asChild className="mt-4">
                  <Link href="/masuk">{t("signIn")}</Link>
                </Button>
              </>
            ) : !data ? (
              <p>{t("loading")}</p>
            ) : (
              <>
                <p className="max-w-xl">{t("missing")}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/ekstensi">{t("install")}</Link>
                  </Button>
                  <Button variant="outline" onClick={() => window.location.reload()}>
                    {t("retry")}
                  </Button>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          {data.records === null && <p className="mb-3">{t("missing")}</p>}
          <UsageView records={records} now={data.now} heading={heading} />
          {data.records && (
            <label className="mt-4 flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={share}
                onChange={(event) => writeItem("local", "usage-sync", event.target.checked ? "yes" : "no")}
              />
              {t("sync")}
            </label>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-sm">{t("basis")}</p>
            {confirming ? (
              <div className="flex flex-wrap items-center gap-3">
                <p>{t("confirm")}</p>
                <Button
                  variant="destructive"
                  onClick={() => {
                    writeItem("local", usageKey, JSON.stringify({ cleared: Date.now(), records: [] }));
                    send(usageMessages.clear);
                    setConfirming(false);
                  }}
                >
                  {t("delete")}
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  {t("cancel")}
                </Button>
              </div>
            ) : (
              <Button variant="ghost" disabled={records.length === 0} onClick={() => setConfirming(true)}>
                <Trash2 aria-hidden /> {t("delete")}
              </Button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
