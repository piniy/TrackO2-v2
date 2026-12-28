"use client";

import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { ArrowDown } from "lucide-react";
import { MotionConfig } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Evidence } from "@/features/lesson/parts";
import { calculate, type Input, type Source } from "@/lib/science/calculator";
import { Compare } from "./compare";
import { Controls } from "./controls";
import { carbonUnits, energyUnits, scaled, useFormats } from "./format";
import { Story } from "./story";
import { useScenario } from "./use-scenario";

const sources: Record<Source, string> = {
  jegham: "https://arxiv.org/abs/2505.09598",
  stanford: "https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf",
  google: "https://arxiv.org/abs/2508.15734",
};
const phoneSource = "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references";

function Amount({ value, units }: { value: number; units: readonly [string, string] }) {
  const locale = useLocale();
  const shown = scaled(value, units);
  return (
    <span className="calc-amount">
      <NumberFlow value={shown.value} locales={locale} format={{ maximumSignificantDigits: 3 }} /> <small>{shown.unit}</small>
    </span>
  );
}

export function Calculator({ initial }: { initial: Input }) {
  const t = useTranslations("Calculator");
  const { amount } = useFormats();
  const selection = useScenario(initial);
  const { input, model, valid, apply } = selection;
  const result = valid ? calculate(input) : null;

  return (
    <MotionConfig reducedMotion="user">
      <NumberFlowGroup>
        <div className="calc">
          <div className="calc-side">
            <h1>CarbsCulator</h1>
            <Controls selection={selection} />
            {result && (
              <a href="#hasil" className="calc-peek" aria-label={t("submit")}>
                <Amount value={result.energy} units={energyUnits} />
                <Amount value={result.carbon} units={carbonUnits} />
                <ArrowDown aria-hidden />
              </a>
            )}
          </div>

          <div className="calc-main" id="hasil">
            <section className="calc-stage" aria-label={t("result")}>
              <p className="sr-only" role="status">
                {result
                  ? `${t("energy")} ${amount(result.energy, energyUnits)}. ${t("carbon")} ${amount(result.carbon, carbonUnits)}.`
                  : t("none")}
              </p>
              {result ? (
                <>
                  <dl className="calc-totals">
                    <div>
                      <dt>{t("energy")}</dt>
                      <dd>
                        <Amount value={result.energy} units={energyUnits} />
                      </dd>
                    </div>
                    <div>
                      <dt>{t("carbon")}</dt>
                      <dd>
                        <Amount value={result.carbon} units={carbonUnits} />
                      </dd>
                    </div>
                  </dl>
                  <Story input={input} model={model} result={result} />
                </>
              ) : (
                <p aria-hidden>{t("none")}</p>
              )}
            </section>
            {result && <Compare input={input} onPick={apply} />}
            <div className="calc-sources">
              <Evidence
                kind={t(model.source === "google" ? "reported" : "estimated")}
                source={t(model.source)}
                href={sources[model.source]}
              />
              <Evidence kind={t("reference")} source={t("epa")} href={phoneSource} />
            </div>
          </div>
        </div>
      </NumberFlowGroup>
    </MotionConfig>
  );
}
