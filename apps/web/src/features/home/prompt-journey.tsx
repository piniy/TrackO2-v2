"use client";

import { Pause, Play } from "lucide-react";
import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type messages from "./messages/id.json";

// Where the camera looks at each step: centre and zoom, in scene units.
const camera = [
  [190, 190, 1.55],
  [868, 195, 1.4],
  [1575, 190, 1.8],
  [2331, 196, 1.45],
];
const routes = [
  "M310 190C470 140 600 240 760 185",
  "M986 178H1510",
  "M1632 178C1820 110 1960 110 2248 170",
];
const stepTime = 3200;

/** The camera follows one prompt from laptop to emissions. Plays once when seen, or step by step. */
export function PromptJourney({ texts: t }: { texts: typeof messages }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLElement>(null);
  const last = t.steps.length - 1;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step < last) setStep(step + 1);
      if (step >= last - 1) setPlaying(false);
    }, stepTime);
    return () => clearTimeout(timer);
  }, [playing, step, last]);

  const toggle = () => {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  };

  const [x, y, zoom] = camera[step];

  return (
    <section ref={root} aria-labelledby="journey" className="overflow-hidden rounded-xl bg-night text-night-foreground">
      <div className="flex items-center justify-between gap-3 px-5 pt-4 sm:px-6">
        <h2 id="journey" className="text-title font-bold text-night-foreground">
          {t.title}
        </h2>
        <Button
          variant="ghost"
          onClick={toggle}
          className="text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground"
        >
          {playing ? <Pause /> : <Play />} {playing ? t.pause : t.play}
        </Button>
      </div>

      <svg
        viewBox="-560 -180 1120 360"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={t.scene}
        className="h-72 w-full md:h-96"
      >
        <g
          className="transition-transform duration-[1600ms] ease-in-out motion-reduce:transition-none"
          style={{ transform: `scale(${zoom}) translate(${-x}px, ${-y}px)` }}
        >
          <g fill="none" strokeLinecap="round" strokeWidth="5">
            {routes.map((route, index) => (
              <g key={route}>
                <path d={route} className="stroke-night-foreground/15" />
                <path
                  d={route}
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={step > index ? 0 : 1}
                  // Round caps would show as a dot while the line is still empty.
                  strokeLinecap="butt"
                  className="stroke-highlight transition-[stroke-dashoffset] duration-[1600ms] ease-in-out motion-reduce:transition-none"
                />
              </g>
            ))}
          </g>

          <image href="/images/journey/macbook.webp" x="50" y="100" width="260" height="149.2" />
          <rect x="79.3" y="109.7" width="201.3" height="125.8" className="fill-night" />
          <g className="fill-night-foreground" fontSize="17" fontWeight="600">
            <text x="100" y="165">{t.ask[0]}</text>
            <text x="100" y="190">{t.ask[1]}</text>
          </g>
          <image href="/images/journey/servers.webp" x="763" y="73" width="210" height="210" />
          <image href="/images/journey/electricity.webp" x="1506" y="109" width="138" height="145" />
          <image href="/images/journey/emissions.webp" x="2250" y="116" width="160" height="160" />
          <image href="/images/journey/cloud.webp" x="2300" y="82" width="115" height="95" />
          <text x="2359" y="142" textAnchor="middle" fontSize="19" fontWeight="700" className="fill-night">
            CO₂
          </text>

          <g textAnchor="middle" fontSize="18" fontWeight="600" className="fill-night-foreground">
            {[180, 868, 1575, 2331].map((labelX, index) => (
              <text key={labelX} x={labelX} y={[280, 308, 284, 306][index]}>
                {t.labels[index]}
              </text>
            ))}
          </g>
        </g>
      </svg>

      <ol className="grid border-t border-night-muted/20 md:grid-cols-4">
        {t.steps.map((item, index) => (
          <li key={item.title} className="border-night-muted/20 not-first:border-t md:not-first:border-t-0 md:not-first:border-l">
            <button
              type="button"
              aria-current={step === index ? "step" : undefined}
              onClick={() => {
                setPlaying(false);
                setStep(index);
              }}
              className={cn(
                "flex size-full flex-col px-5 py-4 text-left outline-none -outline-offset-4 hover:bg-night-foreground/5 focus-visible:outline-2 focus-visible:outline-highlight",
                step === index && "bg-night-foreground/10",
              )}
            >
              <span className={cn("block font-semibold", step === index && "text-highlight")}>
                {index + 1}. {item.title}
              </span>
              <span className={cn("mt-1 text-sm text-night-muted", step === index ? "block" : "hidden md:block")}>
                {item.text}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
