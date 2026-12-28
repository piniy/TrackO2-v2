import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

/** A dark stage for a visual that explains something, with its controls below. */
export function Scene({ label, stage, children }: { label: string; stage: ReactNode; children?: ReactNode }) {
  return (
    <Card role="group" aria-label={label} className="model-scene mt-6 gap-0 overflow-hidden p-0 text-base ring-0">
      <div className="model-stage">{stage}</div>
      {children && <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">{children}</div>}
    </Card>
  );
}
