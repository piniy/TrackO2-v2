"use client";

import { SquareIcon, Volume2Icon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const never = () => () => {};

/** Reads the lesson aloud with a voice on the device, so no text leaves it. */
export function ListenButton() {
  const t = useTranslations("Course");
  const locale = useLocale();
  const supported = useSyncExternalStore(never, () => "speechSynthesis" in window, () => false);
  const [state, setState] = useState<"idle" | "playing" | "noVoice">("idle");

  useEffect(() => {
    if (!supported) return;
    // Chrome only starts loading its voices after the first call.
    window.speechSynthesis.getVoices();
    return () => window.speechSynthesis.cancel();
  }, [supported]);

  if (!supported) return null;

  function toggle(button: HTMLElement) {
    const synth = window.speechSynthesis;
    synth.cancel();
    if (state === "playing") return setState("idle");

    const voice = synth
      .getVoices()
      .find((item) => item.localService && item.lang.startsWith(locale.split("-")[0]));
    if (!voice) return setState("noVoice");

    const text = [...(button.closest("article")?.querySelectorAll<HTMLElement>("h1, h2, p, li") ?? [])]
      .filter((element) => element.getClientRects().length && element.role !== "status")
      .map((element) => element.innerText)
      .join(". ");
    const speech = new SpeechSynthesisUtterance(text);
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.onend = speech.onerror = () => setState("idle");
    setState("playing");
    synth.speak(speech);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" className="rounded-full bg-highlight text-night hover:bg-card" onClick={(event) => toggle(event.currentTarget)}>
        {state === "playing" ? <SquareIcon /> : <Volume2Icon />}
        {state === "playing" ? t("stop") : t("listen")}
      </Button>
      <p role="status" className="text-sm text-night-foreground empty:hidden">
        {state === "noVoice" && t("noVoice")}
      </p>
    </div>
  );
}
