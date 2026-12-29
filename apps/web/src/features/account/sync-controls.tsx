"use client";

import { useState, useSyncExternalStore } from "react";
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
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <span role="status">{t(status)}</span>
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
