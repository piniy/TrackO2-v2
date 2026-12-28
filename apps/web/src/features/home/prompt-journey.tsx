"use client";

import { useId, useRef, useState } from "react";
import { sceneAt, segment, stageAt, stepAt, stops } from "./journey-motion";
import type messages from "./messages/id.json";
import { usePinnedProgress } from "./use-pinned-progress";

function Transfer({ progress, opacity }: { progress: number; opacity: number }) {
  if (!opacity) return null;
  return (
    <g fill="none" strokeLinecap="round" opacity={opacity}>
      {[-1, 0, 1].map((lane) => {
        const path = `M302 213 Q425 ${213 + lane * 148} 564 213`;
        const travelled = Math.min(1, Math.max(0, progress * 1.25 - (lane + 1) * 0.125));
        return (
          <g key={lane}>
            <path d={path} className="stroke-night-muted/40" strokeDasharray="3 9" strokeWidth="2" />
            <path
              d={path}
              pathLength="1"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={`${travelled} 1`}
              opacity=".7"
            />
            <path
              d={path}
              pathLength="1"
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray=".015 .985"
              strokeDashoffset={-travelled}
            />
          </g>
        );
      })}
    </g>
  );
}

function PromptScene({ progress, texts }: { progress: number; texts: typeof messages }) {
  const id = useId();
  const { laptop, server, power, water, emissions, transfer } = sceneAt(progress);
  const letters = texts.ask.join("").length;
  const typed = Math.ceil((0.2 + 0.8 * segment(progress, 0, 0.09)) * letters);
  const second = texts.ask[1].slice(0, Math.max(0, typed - texts.ask[0].length));
  const link = Math.min(server.opacity, laptop.opacity + power + water);

  return (
    <svg viewBox="0 0 800 440" role="img" aria-label={texts.scene} className="journey-scene">
      <defs>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="currentColor" stopOpacity=".24" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="1.6" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="800" height="440" fill={`url(#${id}-grid)`} className="journey-grid" />
      <Transfer
        opacity={link}
        progress={
          laptop.opacity ? transfer : segment(progress, water > power ? 0.64 : 0.46, water > power ? 0.76 : 0.56)
        }
      />

      {laptop.opacity > 0 && (
        <g
          opacity={laptop.opacity}
          transform={`translate(${laptop.x} ${laptop.y}) scale(${laptop.width / 260} ${laptop.height / 149.2})`}
        >
          <ellipse rx="160" ry="98" fill={`url(#${id}-light)`} />
          <image href="/images/journey/macbook.webp" x="-130" y="-74.6" width="260" height="149.2" />
          <rect x="-100.7" y="-64.9" width="201.3" height="125.8" className="fill-scene-deep" />
          <g className="fill-night-foreground" fontWeight="600">
            <text x="-83" y="-39" fontSize="11" fill="currentColor">
              TraCkO₂
            </text>
            <rect x="-88" y="-23" width="176" height="62" rx="10" className="fill-night" />
            <text x="-75" y="2" fontSize="16">
              {texts.ask[0].slice(0, typed)}
              {!second && <tspan fill="currentColor">|</tspan>}
            </text>
            <text x="-75" y="23" fontSize="16">
              {second}
              {second && <tspan fill="currentColor">|</tspan>}
            </text>
          </g>
        </g>
      )}

      {server.opacity > 0 && (
        <g opacity={server.opacity} transform={`translate(${server.x} ${server.y})`}>
          <circle r="186" fill={`url(#${id}-light)`} />
          <g transform={`rotate(${progress * 560})`} fill="none" stroke="currentColor">
            <circle r="155" strokeDasharray="2 11" strokeWidth="4" opacity=".5" />
            <circle r="171" strokeDasharray="68 200" strokeWidth="2" opacity=".65" />
          </g>
          <image
            href="/images/journey/servers.webp"
            x={-server.width / 2}
            y={-server.height / 2}
            width={server.width}
            height={server.height}
          />
          <g className="server-scan" opacity={segment(progress, 0.31, 0.35) * (1 - segment(progress, 0.4, 0.44))}>
            <ellipse
              rx="147"
              ry="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              cy={112 - segment(progress, 0.32, 0.43) * 224}
            />
          </g>
        </g>
      )}
      {power + water > 0 && (
        <g transform="translate(178 209)">
          <circle r="175" fill={`url(#${id}-light)`} opacity={power + water} />
          <circle
            r="131"
            fill="none"
            stroke="currentColor"
            strokeDasharray="68 12 8 15"
            strokeWidth="3"
            opacity={power + water}
            transform={`rotate(${progress * 720})`}
          />
          <image
            href="/images/journey/electricity.webp"
            x="-114"
            y="-114"
            width="228"
            height="228"
            opacity={power}
            transform={`scale(${0.72 + 0.28 * power})`}
          />
          <g opacity={water} transform={`translate(0 ${12 * Math.sin(progress * 50)})`}>
            <image href="/images/home/water-drop-3d.webp" x="-115" y="-115" width="230" height="230" />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={-92 + 90 * i}
                cy={85 - 140 * segment(progress, 0.65 + i * 0.025, 0.77 + i * 0.025)}
                r={5 + i * 2}
                className="fill-water"
                opacity=".8"
              />
            ))}
          </g>
        </g>
      )}
      {server.opacity > 0 && (
        <g opacity={server.opacity}>
          {[...Array(16).keys()].map((cell) => (
            <rect
              key={cell}
              x={202 + cell * 25}
              y="408"
              width="19"
              height="19"
              rx="4"
              className={progress >= 0.3 + cell * 0.029 ? "fill-(--signal-heat)" : "fill-night-muted/15"}
            />
          ))}
        </g>
      )}
      {emissions > 0 && (
        <g opacity={emissions}>
          <path
            d="M312 209H496"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="5 10"
            strokeDashoffset={-progress * 700}
          />
          <image href="/images/journey/emissions.webp" x="476" y="112" width="282" height="282" />
          <g transform={`translate(0 ${-42 * segment(progress, 0.83, 1)})`}>
            <image href="/images/journey/cloud.webp" x="536" y="58" width="196" height="150" />
            <text x="634" y="150" textAnchor="middle" className="fill-scene-deep" fontSize="34" fontWeight="700">
              CO₂
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

export function PromptJourney({ texts: t }: { texts: typeof messages }) {
  const root = useRef<HTMLElement>(null);
  const [position, setProgress] = useState(0);
  const { pinned } = usePinnedProgress(root, setProgress);
  const step = stepAt(position);

  return (
    <section
      ref={root}
      id="jejak-ai"
      aria-labelledby="journey"
      data-stage={stageAt(position)}
      className="journey"
    >
      <div className="journey-pin">
        <h2 id="journey" className="page text-display font-bold tracking-tight text-night-foreground">
          {t.title} <span>{t.titleEnd}</span>
        </h2>
        <div className={pinned ? "page journey-stage" : "page"}>
          {pinned && <PromptScene texts={t} progress={position} />}
          <ol className={pinned ? "journey-copy" : "journey-static"} aria-live={pinned ? "polite" : "off"}>
            {t.steps.map((item, index) => (
              <li key={item.title} data-current={step === index || undefined} aria-hidden={pinned && step !== index}>
                {!pinned && (
                  <div aria-hidden="true">
                    <PromptScene texts={t} progress={stops[index]} />
                  </div>
                )}
                <div>
                  <h3 className="text-heading font-semibold tracking-tight text-balance text-night-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-night-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
