"use client";

import { Plus, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Scenario } from "@/lib/science/footprint";
import { FootprintLab } from "./footprint-lab";
import { defaultScenario, parseScenario, scenarioQuery } from "./scenario";

export function LabPage() {
  const t = useTranslations("Lab");
  const params = useSearchParams();
  const [scenarios, setScenarios] = useState<Scenario[]>(() => {
    const second = parseScenario(params.get("b"));
    return [parseScenario(params.get("a")) ?? defaultScenario, ...(second ? [second] : [])];
  });
  const [range, setRange] = useState(true);

  // The address always describes what is on screen, so it can be shared.
  const change = (next: Scenario[]) => {
    setScenarios(next);
    window.history.replaceState(null, "", `?${scenarioQuery(next)}`);
  };

  return (
    <>
      <FootprintLab
        scenarios={scenarios}
        onChange={change}
        range={range}
        onRangeChange={setRange}
        outputs={["energy", "carbon", "water"]}
      />
      {scenarios.length === 1 ? (
        <Button variant="outline" className="mt-4" onClick={() => change([scenarios[0], { ...scenarios[0] }])}>
          <Plus /> {t("compare")}
        </Button>
      ) : (
        <Button variant="outline" className="mt-4" onClick={() => change([scenarios[0]])}>
          <X /> {t("remove")}
        </Button>
      )}
    </>
  );
}
