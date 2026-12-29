"use client";

import { useEffect } from "react";
import { usageMessages } from "@/features/usage/usage";
import { useUserId } from "./auth";

/** Tells the TraCkO₂ extension who is signed in. It records nothing for a guest. */
export function ExtensionLink() {
  const userId = useUserId();

  useEffect(() => {
    if (userId === undefined) return;
    const send = () => window.postMessage({ type: usageMessages.account, account: userId }, window.location.origin);
    const receive = (event: MessageEvent) => {
      if (event.source === window && event.data?.type === usageMessages.accountRequest) send();
    };
    window.addEventListener("message", receive);
    send();
    return () => window.removeEventListener("message", receive);
  }, [userId]);

  return null;
}
