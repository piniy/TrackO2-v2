"use client";

import { useEffect, useState } from "react";

/** True while the reader scrolls down, false again on the way up. */
export function useCompactOnScroll() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const scroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 8) return;
      setCompact(now > last && now > 120);
      last = now;
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return compact;
}
