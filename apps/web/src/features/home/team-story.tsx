"use client";

import { ArrowUpRight, Braces, ChartNoAxesCombined, MousePointer2, PenTool, Play } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";

import { team } from "@/content/team";
import { Link, usePathname } from "@/i18n/navigation";
import { clamp, smooth } from "./journey-motion";
import { usePinnedProgress } from "./use-pinned-progress";

type Role = (typeof team)[number]["role"];
// Coordinates follow the three existing 640 × 800 portraits.
const outlines: Record<Role, string> = {
  development:
    "M0 477L62 486 Q100 405 121 375 Q155 343 239 306 L252 274 L263 270 L251 228 Q236 228 241 178 L247 179 Q239 95 315 89 Q332 61 385 102 Q414 115 405 195 Q412 213 393 246 L373 269 L386 301 L475 345 Q508 357 538 443 Q566 491 581 617 L570 625 Q567 657 505 681 Q605 721 625 800 H0Z",
  creative:
    "M190 800 L197 650 Q171 616 167 557 L153 495 L176 412 Q173 359 207 292 L203 276 L215 265 L235 265 L254 215 L266 123 Q272 73 326 66 Q381 66 397 116 L415 222 L422 255 Q434 257 438 280 L456 288 Q524 400 505 557 L493 575 Q512 591 475 632 L486 800Z",
  research:
    "M0 555 L0 495 Q15 453 105 351 L147 294 Q165 237 175 256 L169 295 Q179 298 175 314 L244 321 L265 305 L276 276 L264 227 Q248 228 248 182 L254 180 Q242 127 275 104 Q293 67 321 83 Q358 60 392 119 Q406 133 396 182 Q414 190 392 225 L375 269 L391 298 L476 335 Q499 350 518 410 L568 565 L537 584 L544 800 H146 L173 692 Q146 596 165 501 L95 543 Q79 563 0 555Z",
};
const icons = { development: Braces, creative: PenTool, research: ChartNoAxesCombined };

// Keep the illustrations separate from the calculator's actual data.
function Backdrop({ role }: { role: Role }) {
  if (role === "development") {
    return (
      <div className="team-backdrop code-backdrop" aria-hidden>
        <span>{"</>"}</span>
        <span>{"{ }"}</span>
      </div>
    );
  }
  const design = role === "creative";
  return (
    <svg className="team-backdrop" aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none">
      {design ? (
        <>
          <path d="M-60 400 C320 770 308 5 85 145 S828 780 927 395 S539 34 770 168 Q893 230 1260 72" pathLength="1" />
          <g strokeWidth="2">
            <path d="M85 145 308 5 M927 395 828 780 M770 168 539 34" />
            <circle cx="85" cy="145" r="10" />
            <circle cx="927" cy="395" r="10" />
            <circle cx="770" cy="168" r="10" />
          </g>
        </>
      ) : (
        <>
          <path d="M-20 510 163 442 352 474 547 267 703 336 965 146 1230 92" pathLength="1" />
          {[
            [163, 442],
            [352, 474],
            [547, 267],
            [703, 336],
            [965, 146],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="10" />
          ))}
        </>
      )}
    </svg>
  );
}

function WorkGraphic({ role }: { role: Role }) {
  if (role === "development")
    return (
      <div className="work-code">
        <span className="editor-title">
          <Braces size={16} /> track.ts
        </span>
        <code>
          const <b>energy</b> = Wh * requests
          <br />
          const <b>co2e</b> = energy / 1000 * cif
        </code>
      </div>
    );
  if (role === "creative")
    return (
      <div className="work-design">
        <svg viewBox="0 0 300 100" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M12 74 C75 -64 225 164 288 26" pathLength="1" />
          <path d="M12 74L43 6M288 26L257 94" opacity=".5" />
          <circle cx="12" cy="74" r="6" />
          <circle cx="288" cy="26" r="6" />
          <g className="design-cursor">
            <MousePointer2 x="-4" y="-4" width="32" height="32" className="fill-highlight" />
          </g>
        </svg>
      </div>
    );
  return (
    <div className="work-research">
      {[24, 52, 38, 76, 64, 98].map((height) => (
        <i key={height} style={{ height: height + "%" }} />
      ))}
    </div>
  );
}

export function TeamStory() {
  const t = useTranslations("Team");
  const root = useRef<HTMLElement>(null);
  const onTeamPage = usePathname() === "/tim";
  const [progress, setProgress] = useState(0);
  const { pinned, scrollTo } = usePinnedProgress(root, setProgress);
  const active = Math.min(team.length - 1, Math.floor(progress * team.length));

  return (
    <section ref={root} className="team-story" aria-label={t("title")} data-role={team[active].role}>
      <div className="team-pin page">
        {onTeamPage ? (
          <Button asChild variant="outline" className="justify-self-start rounded-full">
            <Link href="/tim#video">
              <Play aria-hidden />
              {t("watch")}
            </Link>
          </Button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-heading font-bold tracking-tight">{t("title")}</h2>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/tim">
                {t("more")}
                <ArrowUpRight aria-hidden />
              </Link>
            </Button>
          </div>
        )}
        <div className="team-scenes">
          {team.map(({ role: id, photo, name }, index) => {
            const phase = pinned ? clamp(progress * team.length - index) : 0.5;
            return (
              <div
                key={id}
                className="team-scene"
                data-work={id}
                data-active={active === index}
                style={
                  {
                    "--phase": phase,
                    "--arrive": smooth(phase / 0.38),
                    "--depart": index === team.length - 1 ? 0 : smooth((phase - 0.78) / 0.22),
                  } as CSSProperties
                }
              >
                <Backdrop role={id} />
                <div className="team-work">
                  <h3>{t(id)}</h3>
                  <div aria-hidden="true" className="work-art">
                    <WorkGraphic role={id} />
                  </div>
                </div>
                <figure className="team-photo">
                  <svg width="0" height="0" aria-hidden className="absolute">
                    <defs>
                      <clipPath id={`portrait-${photo}`} clipPathUnits="objectBoundingBox">
                        <path transform="scale(.0015625 .00125)" d={outlines[id]} />
                      </clipPath>
                    </defs>
                  </svg>
                  <Image
                    src={`/images/team/${photo}.webp`}
                    style={{ clipPath: `url(#portrait-${photo})` }}
                    alt=""
                    width={640}
                    height={800}
                    sizes="(max-width: 760px) 66vw, 440px"
                  />
                  <figcaption>{name}</figcaption>
                </figure>
              </div>
            );
          })}
        </div>
        {onTeamPage && (
          <div className="team-steps">
            {team.map(({ role: id }, index) => {
              const Icon = icons[id];
              return (
                <Button
                  key={id}
                  variant={active === index ? "default" : "outline"}
                  aria-current={active === index ? "step" : undefined}
                  onClick={() => scrollTo((index + 0.5) / team.length)}
                >
                  <Icon aria-hidden />
                  {t(id)}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
