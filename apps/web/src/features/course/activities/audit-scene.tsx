"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { audit, labA, labB } from "./audit";
import { Scene } from "./scene";

export function LabAuditScene() {
  const t = useTranslations("Activity.audit");
  const format = useFormatter();
  const [facility, setFacility] = useState(false);
  const { a, b } = audit(facility);
  const max = audit(true).a;
  const rows = [
    { key: "a", grams: a, kwh: labA.serverKwh * (facility ? labA.pue : 1), intensity: labA.intensity, boundary: facility ? "facility" : "server" },
    { key: "b", grams: b, kwh: labB.facilityKwh, intensity: labB.intensity, boundary: "facility" },
  ] as const;
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <dl aria-live="polite" className="grid gap-4 tabular-nums">
            {rows.map((row) => (
              <div key={row.key}>
                <dt className="font-semibold">Lab {row.key.toUpperCase()} · {t(row.boundary)}</dt>
                <dd>
                  {format.number(row.kwh)} kWh × {row.intensity} g CO₂e/kWh = {format.number(row.grams)} g CO₂e
                  <span aria-hidden className="mt-1 block h-3 rounded-sm bg-[var(--learn-lime)]" style={{ width: `${(row.grams / max) * 100}%` }} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="flex min-h-11 items-center gap-3">
        <Switch id="audit-facility" checked={facility} onCheckedChange={setFacility} />
        <label htmlFor="audit-facility">{t("include", { pue: format.number(labA.pue) })}</label>
      </div>
    </Scene>
  );
}
