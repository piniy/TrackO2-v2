"use client";

import { PlugZap } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useUserId } from "@/features/account/auth";
import { Link } from "@/i18n/navigation";
import { useStoredItem } from "@/lib/browser-storage";
import { historyOf, mergeValue, usageKey } from "@/lib/sync-data";
import { cleanRecords, usageMessages } from "./usage";
import { UsageView } from "./usage-view";

/** View only: the extension records, `ExtensionLink` syncs. */
export function UsageDashboard() {
  const t = useTranslations("Usage");
  const userId = useUserId();
  // `records` is null while the extension has not answered for this account.
  const [answer, setAnswer] = useState<{ account: string; records: ReturnType<typeof cleanRecords> | null; now: number }>();

  useEffect(() => {
    if (!userId) return;
    const receive = (event: MessageEvent) => {
      if (event.source !== window || event.data?.type !== usageMessages.data) return;
      if (event.data.account !== userId) return;
      setAnswer({ account: userId, records: cleanRecords(event.data.records), now: Date.now() });
    };
    window.addEventListener("message", receive);
    const ask = () => window.postMessage({ type: usageMessages.request }, window.location.origin);
    ask();
    const timer = window.setTimeout(
      () =>
        setAnswer((current) =>
          current?.account === userId ? current : { account: userId, records: null, now: Date.now() },
        ),
      1500,
    );
    // An extension installed or reloaded after the page opened still connects.
    const retry = window.setInterval(ask, 5000);
    return () => {
      window.removeEventListener("message", receive);
      window.clearTimeout(timer);
      window.clearInterval(retry);
    };
  }, [userId]);

  // Never show one account the records of another.
  const data = answer && answer.account === userId ? answer : undefined;
  const history = useStoredItem("local", userId ? usageKey : undefined);
  const records =
    data && (data.records || history)
      ? historyOf(mergeValue(usageKey, history, JSON.stringify({ records: data.records }))).records
      : null;
  const heading = <h2 className="text-title font-bold">{t("title")}</h2>;
  const notice = "glass mt-4 rounded-2xl p-5 transition-[opacity,transform] duration-200 ease-strong starting:opacity-0 motion-safe:starting:translate-y-2 sm:p-6";

  return (
    <section id="pemakaian" className="glass-scene mt-6 scroll-mt-24 rounded-3xl p-4 sm:p-7">
      {!records && heading}
      {userId === null ? (
        <div className={notice}>
          <p className="max-w-xl">{t("signedOut")}</p>
          <Button asChild className="mt-4">
            <Link href="/masuk">{t("signIn")}</Link>
          </Button>
        </div>
      ) : !data ? (
        <p role="status" className={notice}>
          {t("loading")}
        </p>
      ) : (
        <>
          {data.records === null && (
            <div role="status" className={`${notice} flex flex-col gap-4 sm:flex-row sm:items-center`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-highlight text-night">
                <PlugZap aria-hidden className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{t("missingTitle")}</p>
                <p className="max-w-xl text-sm">{t("missing")}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild>
                  <Link href="/ekstensi">{t("install")}</Link>
                </Button>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  {t("retry")}
                </Button>
              </div>
            </div>
          )}
          {records && (
            <div className={data.records === null ? "mt-4" : undefined}>
              <UsageView records={records} now={data.now} heading={heading} />
              <p className="mt-4 max-w-2xl text-sm">{t("basis")}</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
