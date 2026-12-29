"use client";

import { useState, useSyncExternalStore } from "react";
import { CloudCheck, CloudOff, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { hasGuest } from "@/lib/account-sync";
import { copyGuest, retrySync, subscribe, useSyncStatus } from "@/lib/browser-storage";
import { useUserId } from "./auth";

export function SyncControls() {
  const user = useUserId();
  const status = useSyncStatus();
  const guest = useSyncExternalStore(subscribe, hasGuest, () => false);
  const [copied, setCopied] = useState<string>();
  const t = useTranslations("Profile");
  if (!user) return null;
  const Icon = status === "saved" ? CloudCheck : status === "offline" ? CloudOff : RefreshCw;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <span role="status" className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-medium">
        <Icon aria-hidden className={`size-4 shrink-0 text-primary ${status === "saving" ? "motion-safe:animate-spin" : ""}`} />
        {t(status)}
      </span>
      {status === "offline" && (
        <Button variant="outline" onClick={retrySync}>
          {t("retrySync")}
        </Button>
      )}
      {guest &&
        (copied === user ? (
          <span role="status">{t("copied")}</span>
        ) : (
          <Button
            variant="outline"
            disabled={status === "saving"}
            onClick={() => {
              copyGuest();
              setCopied(user);
            }}
          >
            {t("importGuest")}
          </Button>
        ))}
    </div>
  );
}
