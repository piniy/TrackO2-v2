"use client";

import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { getPathname } from "@/i18n/navigation";
import { defaultScenario } from "@/lib/science/calculator";
import { Controls } from "./controls";
import { carbonUnits, energyUnits } from "./format";
import { useScenario } from "./use-scenario";

/** The calculator's own controls on the home page. The result opens on its page. */
export function CalculatorEntry() {
  const t = useTranslations("Calculator");
  const locale = useLocale();
  const selection = useScenario(defaultScenario);
  return (
    <Card className="calculator-card">
      <form method="get" action={`${getPathname({ locale, href: "/kalkulator" })}#hasil`}>
        <Controls selection={selection} />
        <input type="hidden" name="length" value={selection.input.length} />
        <button type="submit" disabled={!selection.valid} className="calc-open">
          <span className="calc-hidden" aria-hidden>
            <span>
              <i /> {energyUnits[0]}
            </span>
            <span>
              <i /> {carbonUnits[0]}
            </span>
          </span>
          <span className="calc-open-label">
            {t("submit")} <ArrowRight aria-hidden />
          </span>
        </button>
      </form>
    </Card>
  );
}
