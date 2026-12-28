import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Tabs } from "radix-ui";
import { models, type Input } from "@/lib/science/calculator";
import { alternatives, comparisons, type Alternative, type Comparison } from "@/lib/science/compare";
import { carbonUnits, energyUnits, useFormats } from "./format";
import { useModelName, usePlaces } from "./selects";

/** What the total would be with one choice changed. Pressing a row makes that choice. */
export function Compare({ input, onPick }: { input: Input; onPick: (next: Input) => void }) {
  const t = useTranslations("Calculator");
  const { digits, change, amount } = useFormats();
  const nameOf = useModelName();
  const places = usePlaces();

  const label = ({ input: next }: Alternative, by: Comparison) =>
    by === "length"
      ? t(next.length)
      : by === "country"
        ? places.find((place) => place.code === next.country)!.name
        : nameOf(models.find((model) => model.id === next.model)!);

  return (
    <section className="calc-card calc-compare">
      <h2>{t("compare")}</h2>
      <Tabs.Root defaultValue="length">
        <Tabs.List className="compare-tabs" aria-label={t("compare")}>
          {comparisons.map((by) => (
            <Tabs.Trigger key={by} value={by}>
              {t(`by.${by}`)}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {comparisons.map((by) => {
          const rows = alternatives(input, by);
          const units = by === "country" ? carbonUnits : energyUnits;
          const sorted = [...rows].sort((a, b) => a.value - b.value);
          const low = sorted[0];
          const high = sorted[sorted.length - 1];
          const current = rows.find((row) => row.selected)!;
          return (
            <Tabs.Content key={by} value={by}>
              {rows.length === 1 ? (
                <p>{t("onlyOne")}</p>
              ) : (
                <>
                  <p className="compare-finding">
                    {t(`finding.${by}`, {
                      high: by === "length" ? label(high, by).toLowerCase() : label(high, by),
                      low: by === "length" ? label(low, by).toLowerCase() : label(low, by),
                      ratio: digits(high.value / low.value),
                    })}
                  </p>
                  <ul>
                    {rows.map((row) => (
                      <motion.li key={row.input[by]} initial="empty" whileInView="full" viewport={{ once: true }}>
                        <button type="button" aria-pressed={row.selected} onClick={() => onPick(row.input)}>
                          <span className="compare-name">{label(row, by)}</span>
                          <span className="compare-value">
                            {amount(row.value, units)}
                            <small>{row.selected ? t("current") : change(row.value / current.value - 1)}</small>
                          </span>
                          <span className="compare-bar" aria-hidden>
                            <motion.i
                              // The row is observed because the empty bar itself is clipped out of view.
                              variants={{ empty: { x: "-100%" }, full: { x: `${(row.value / high.value) * 100 - 100}%` } }}
                              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </span>
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground">{t(`note.${by}`)}</p>
                </>
              )}
            </Tabs.Content>
          );
        })}
      </Tabs.Root>
    </section>
  );
}
