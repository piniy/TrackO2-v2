"use client";

import { useFormatter } from "next-intl";
import { ComposedChart, Line, ReferenceDot, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from "recharts";
import { axis, tip } from "./chart";
import { loss, readings } from "./concepts";

const curvePoints = Array.from({ length: 61 }, (_, index) => ({ x: index / 10 - 1, y: loss(index / 10 - 1) }));

/** The model's line over the data, and the error for every weight. Hover or tap to read values. */
export function DescentCharts({ weight, path, fit, curve }: { weight: number; path: number[]; fit: string; curve: string }) {
  const format = useFormatter();
  const number = (value: unknown) => format.number(Number(value), { maximumFractionDigits: 2 });
  const fitPoints = [[0, undefined], ...readings].map(([x, y]) => ({ x: x as number, data: y, model: weight * (x as number) }));
  const shown = path.slice(-6);

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <figure>
        <div className="h-52 rounded-lg bg-night-foreground/10 p-1" role="img" aria-label={fit}>
          <ResponsiveContainer>
            <ComposedChart data={fitPoints} margin={{ top: 10, right: 10, bottom: 0, left: -28 }}>
              <XAxis {...axis} dataKey="x" domain={[0, 4]} />
              <YAxis {...axis} domain={[0, 10]} allowDataOverflow />
              <Tooltip {...tip} formatter={number} />
              <Scatter dataKey="data" fill="var(--night-foreground)" isAnimationActive={false} />
              <Line dataKey="model" stroke="var(--highlight)" strokeWidth={2} dot={false} animationDuration={250} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <figcaption className="mt-2 text-sm text-night-muted">{fit}</figcaption>
      </figure>
      <figure>
        <div className="h-52 rounded-lg bg-night-foreground/10 p-1" role="img" aria-label={curve}>
          <ResponsiveContainer>
            <ComposedChart data={curvePoints} margin={{ top: 10, right: 10, bottom: 0, left: -28 }}>
              <XAxis {...axis} dataKey="x" domain={[-1, 5]} ticks={[-1, 0, 1, 2, 3, 4, 5]} allowDataOverflow />
              <YAxis {...axis} domain={[0, 72]} allowDataOverflow />
              <Tooltip {...tip} formatter={number} labelFormatter={number} />
              <Line dataKey="y" stroke="var(--night-muted)" strokeWidth={2} dot={false} isAnimationActive={false} />
              {shown.map((item, index) => (
                <ReferenceDot
                  key={path.length - shown.length + index}
                  x={Math.min(5, Math.max(-1, item))}
                  y={Math.min(72, loss(item))}
                  r={index === shown.length - 1 ? 6 : 3}
                  fill="var(--highlight)"
                  stroke="none"
                  fillOpacity={index === shown.length - 1 ? 1 : 0.45}
                />
              ))}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <figcaption className="mt-2 text-sm text-night-muted">{curve}</figcaption>
      </figure>
    </div>
  );
}
