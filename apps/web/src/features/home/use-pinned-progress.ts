"use client";

import { useEffect, useEffectEvent, useState, useSyncExternalStore, type RefObject } from "react";

// Keep in step with the pinned scene rule in home.css.
const query = "(prefers-reduced-motion: no-preference) and (min-height: 39rem)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

/** True when scenes stay on screen and follow the scroll. */
export const usePinned = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );

const measure = (section: HTMLElement) => {
  const pin = section.firstElementChild as HTMLElement;
  const top = parseFloat(getComputedStyle(pin).top) || 0;
  const start = window.scrollY + section.getBoundingClientRect().top - top;
  return { start, travel: Math.max(1, section.offsetHeight - pin.offsetHeight) };
};

/** Follows, from 0 to 1, how far a tall section has scrolled past its sticky first child. */
export function usePinnedProgress(section: RefObject<HTMLElement | null>, onProgress: (progress: number) => void) {
  const pinned = usePinned();
  const report = useEffectEvent(onProgress);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, [section]);

  useEffect(() => {
    if (!pinned) return;
    const touch = window.matchMedia("(pointer: coarse)");
    let frame = 0;
    let shown = -1;
    const draw = () => {
      const { start, travel } = measure(section.current!);
      const target = Math.min(1, Math.max(0, (window.scrollY - start) / travel));
      // Eases toward the scroll position, so a mouse wheel does not look jerky.
      const next =
        touch.matches || shown < 0 || Math.abs(target - shown) < 0.0005 ? target : shown + (target - shown) * 0.2;
      if (next !== shown) report((shown = next));
      frame = shown === target ? 0 : requestAnimationFrame(draw);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    schedule();
    if (!visible) return () => cancelAnimationFrame(frame);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pinned, visible, section]);

  return {
    pinned,
    scrollTo: (progress: number) => {
      const { start, travel } = measure(section.current!);
      window.scrollTo({ top: start + travel * progress, behavior: "smooth" });
    },
  };
}
