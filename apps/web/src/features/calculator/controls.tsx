import { Minus, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { maxCount, type Length } from "@/lib/science/calculator";
import { countStops, nearestStop } from "@/lib/science/compare";
import { promptTokens } from "@/lib/science/footprint";
import { CountrySelect, ModelSelect } from "./selects";
import type { Selection } from "./use-scenario";

const lines: Record<Length, number[]> = { short: [60], medium: [100, 70], long: [100, 90, 100, 55], published: [60] };

export function Controls({ selection }: { selection: Selection }) {
  const t = useTranslations("Calculator");
  const whole = new Intl.NumberFormat(useLocale());
  const id = useId();
  const { input, available, valid, countText, setModelId, setPicked, setCountText, setCountry } = selection;
  const { count, length } = input;
  const setCount = (next: number) => setCountText(String(next));

  return (
    <div className="calc-controls">
      <div className="calc-count">
        <Label htmlFor={`${id}-count`}>{t("count")}</Label>
        <div className="calc-stepper">
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label={t("fewer")}
            disabled={!valid || count <= 1}
            onClick={() => setCount(count - 1)}
          >
            <Minus aria-hidden />
          </Button>
          <Input
            id={`${id}-count`}
            name="count"
            required
            type="number"
            inputMode="numeric"
            min={1}
            max={maxCount}
            step={1}
            value={countText}
            onChange={(event) => setCountText(event.target.value)}
            data-long={countText.length > 5 || undefined}
            aria-invalid={!valid}
            aria-describedby={valid ? undefined : `${id}-count-error`}
          />
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label={t("more")}
            disabled={!valid || count >= maxCount}
            onClick={() => setCount(count + 1)}
          >
            <Plus aria-hidden />
          </Button>
        </div>
        <div className="flex h-11 items-center">
          <Slider
            aria-label={t("count")}
            aria-valuetext={valid ? whole.format(count) : undefined}
            min={0}
            max={countStops.length - 1}
            step={1}
            value={[valid ? nearestStop(count) : 0]}
            onValueChange={([index]) => setCount(countStops[index])}
          />
        </div>
        {!valid && (
          <p id={`${id}-count-error`} role="alert" className="text-sm text-destructive">
            {t("countError", { max: whole.format(maxCount) })}
          </p>
        )}
      </div>

      <div>
        <p className="calc-label" id={`${id}-length`}>
          {t("length")}
        </p>
        {available.length > 1 && (
          <ToggleGroup
            type="single"
            spacing={2}
            aria-labelledby={`${id}-length`}
            value={length}
            // Radix reports "" when the active item is pressed again.
            onValueChange={(next) => next && setPicked(next as Length)}
            className="calc-lengths"
          >
            {available.map((item) => (
              <ToggleGroupItem key={item} value={item}>
                <span className="calc-lines" aria-hidden>
                  {lines[item].map((width, index) => (
                    <i key={index} style={{ width: `${width}%` }} />
                  ))}
                </span>
                {t(item)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {available.length === 1 && `${t(length)}. ${t("onlyOne")} `}
          {length !== "published" &&
            t("tokens", {
              input: whole.format(promptTokens[length].input),
              output: whole.format(promptTokens[length].output),
            })}
        </p>
      </div>

      <div>
        <Label htmlFor={`${id}-model`}>{t("model")}</Label>
        <ModelSelect id={`${id}-model`} value={input.model} onChange={setModelId} />
      </div>

      <div>
        <Label htmlFor={`${id}-country`}>{t("country")}</Label>
        <CountrySelect id={`${id}-country`} value={input.country} onChange={setCountry} />
        <p className="mt-2 text-sm text-muted-foreground">{t("countryNote")}</p>
      </div>
    </div>
  );
}
