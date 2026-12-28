"use client";

import { useEffect, useRef } from "react";
import type { Globe } from "cobe";

export function Earth() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    let globe: Globe | undefined;
    let frame = 0;
    let disposed = false;
    let visible = false;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    // Keep the local illustration when motion or mobile data use is restricted.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const update = () => {
      frame = 0;
      if (!globe || !visible || !motion.matches) return;
      const { top, height } = host.getBoundingClientRect();
      const progress = (innerHeight - top) / (height + innerHeight);
      globe.update({ phi: 3.8 + progress * 2.7 });
    };
    const schedule = () => {
      if (visible && motion.matches && !frame) frame = requestAnimationFrame(update);
    };
    const load = async () => {
      const { default: createGlobe } = await import("cobe");
      if (disposed || !motion.matches) return;
      const compact = host.clientWidth < 480;
      const size = Math.min(compact ? 600 : 900, Math.round(host.clientWidth * Math.min(window.devicePixelRatio, 2)));
      const canvas = document.createElement("canvas");
      if (!canvas.getContext("webgl2", { alpha: true, antialias: !compact })) return;
      const style = getComputedStyle(host);
      const rgb = (token: string) => {
        const hex = style.getPropertyValue(token).trim().slice(1);
        return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
      };
      host.append(canvas);
      globe = createGlobe(canvas, {
        width: size,
        height: size,
        devicePixelRatio: 1,
        phi: 4.8,
        theta: 0.26,
        dark: 1,
        diffuse: 1.4,
        mapSamples: compact ? 10000 : 18000,
        mapBrightness: 5,
        baseColor: rgb("--badge-teal"),
        glowColor: rgb("--primary"),
        markerColor: rgb("--highlight"),
        markers: [{ location: [-7, 110.4], size: 0.055 }],
      });
      host.dataset.ready = "true";
      schedule();
    };
    let started = false;
    const syncMotion = () => {
      if (!visible || !motion.matches) return;
      if (!started) {
        started = true;
        void load()
          .catch(() => {
            if (!disposed) host.replaceChildren();
          })
          .finally(() => {
            if (!globe) started = false;
          });
      }
      schedule();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncMotion();
      },
      { rootMargin: "160px" },
    );
    observer.observe(host);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", syncMotion);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", syncMotion);
      globe?.destroy();
      host.replaceChildren();
      delete host.dataset.ready;
    };
  }, []);
  return <div ref={root} className="closing-earth" aria-hidden="true" />;
}
