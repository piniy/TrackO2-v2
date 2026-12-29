import {
  BrainCircuitIcon,
  CompassIcon,
  CpuIcon,
  Dice5Icon,
  EarthIcon,
  FootprintsIcon,
  type LucideIcon,
  PencilLineIcon,
  PuzzleIcon,
  SearchCheckIcon,
  ServerIcon,
  SproutIcon,
  SunIcon,
  WorkflowIcon,
  ZapIcon,
} from "lucide-react";
import { useId } from "react";

type Art = { icon: LucideIcon; color: string; lobes?: number; depth?: number };

// Lobes and depth give each course its own outline. Skills are round.
const art: Record<string, Art> = {
  "memahami-ai": { icon: BrainCircuitIcon, color: "teal", lobes: 8, depth: 3 },
  "infrastruktur-ai": { icon: ServerIcon, color: "blue", lobes: 4, depth: 4 },
  "jejak-lingkungan-ai": { icon: FootprintsIcon, color: "leaf", lobes: 6, depth: 4 },
  "memilih-alat": { icon: CompassIcon, color: "clay", lobes: 12, depth: 2.5 },
  "ai-efisien": { icon: PuzzleIcon, color: "plum", lobes: 5, depth: 5 },
  "kebiasaan-berkelanjutan": { icon: SproutIcon, color: "rose", lobes: 7, depth: 4 },
  "ai-untuk-keberlanjutan": { icon: SunIcon, color: "gold", lobes: 16, depth: 3 },
  "dc-explorer": { icon: CpuIcon, color: "teal" },
  "claim-check": { icon: SearchCheckIcon, color: "clay" },
  "unit-reader": { icon: ZapIcon, color: "gold" },
  "precise-revision": { icon: PencilLineIcon, color: "plum" },
  "blok-prompt": { icon: WorkflowIcon, color: "blue", lobes: 10, depth: 3 },
  "jalur-bersih": { icon: Dice5Icon, color: "leaf", lobes: 9, depth: 3 },
  "ai-auditor": { icon: EarthIcon, color: "medal", lobes: 20, depth: 4 },
};

export const badgeColor = (id: string) => `var(--badge-${art[id].color})`;

function outline({ lobes = 0, depth = 0 }: Art, radius: number) {
  const turn = lobes === 4 ? Math.PI : 0;
  const points = Array.from({ length: 180 }, (_, index) => {
    const angle = (index / 90) * Math.PI;
    const reach = radius + ((depth * radius) / 46) * Math.cos(lobes * angle + turn);
    return `${(50 + reach * Math.sin(angle)).toFixed(2)} ${(48 - reach * Math.cos(angle)).toFixed(2)}`;
  });
  return `M${points.join("L")}Z`;
}

/** Decorative. The name and status are always written next to it. */
export function BadgeArt({ id, earned, className }: { id: string; earned: boolean; className?: string }) {
  const clip = useId();
  const shape = art[id];
  const Icon = shape.icon;
  const color = earned ? shape.color : "locked";
  const edge = outline(shape, 42);

  return (
    <svg viewBox="0 0 100 104" className={className} overflow="visible" aria-hidden>
      <path d={edge} transform="translate(0 7)" fill={`var(--badge-${color}-edge)`} />
      <path d={edge} fill={`var(--badge-${color})`} />
      <path d={outline(shape, 33)} fill={`var(--badge-${color}-inner)`} />
      {earned && (
        <>
          <clipPath id={clip}>
            <path d={edge} />
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <g data-gloss fill="var(--card)" opacity=".17">
              <path d="M18 -10h16L4 110h-16z" />
              <path d="M42 -10h6L18 110h-6z" />
            </g>
          </g>
        </>
      )}
      <Icon
        x={28.4}
        y={26.4}
        width={43.2}
        height={43.2}
        color={earned ? "var(--card)" : "var(--badge-locked-ink)"}
      />
    </svg>
  );
}
