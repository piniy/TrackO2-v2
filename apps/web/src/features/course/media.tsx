"use client";

import { PlayIcon } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

/** YouTube loads only after the learner presses play. The site serves the thumbnail itself. */
export function VideoPlayer({ id, title, start = 0, children }: { id: string; title: string; start?: number; children: ReactNode }) {
  const t = useTranslations("Course");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const captions = locale === "zh-CN" ? "zh-Hans" : locale;
  const query = new URLSearchParams({
    autoplay: "1",
    start: String(start),
    hl: locale,
    cc_load_policy: "1",
    cc_lang_pref: captions,
    rel: "0",
  });

  return (
    <figure className="mt-6">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-night">
        {open ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?${query}`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t("play")}: ${title}`}
            className="group absolute inset-0 grid cursor-pointer place-items-center outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              alt=""
              fill
              sizes="(width >= 48rem) 48rem, 100vw"
              className="object-cover"
            />
            <span className="relative grid size-18 place-items-center rounded-full bg-highlight text-night transition-transform duration-150 ease-out group-hover:scale-105 group-active:scale-95">
              <PlayIcon className="ml-1 size-8" fill="currentColor" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{children}</figcaption>
    </figure>
  );
}
