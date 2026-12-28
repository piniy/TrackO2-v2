import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { countries, models, type Model } from "@/lib/science/calculator";

const providers = [...new Set(models.map((model) => model.provider))];

export function useModelName() {
  const t = useTranslations("Calculator");
  return (model: Model) => model.name.replace("Native", t("ownServer")).replace(" · published median", "");
}

export function usePlaces() {
  const locale = useLocale();
  return useMemo(() => {
    const names = new Intl.DisplayNames(locale, { type: "region" });
    return countries
      .map((item) => ({ ...item, name: names.of(item.region)! }))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [locale]);
}

type Props = { id: string; value: string; onChange: (value: string) => void };

export function ModelSelect({ id, value, onChange }: Props) {
  const nameOf = useModelName();
  return (
    <NativeSelect name="model" id={id} className="w-full" value={value} onChange={(event) => onChange(event.target.value)}>
      {providers.map((provider) => (
        <NativeSelectOptGroup key={provider} label={provider}>
          {models
            .filter((item) => item.provider === provider)
            .map((item) => (
              <NativeSelectOption key={item.id} value={item.id}>
                {nameOf(item)}
              </NativeSelectOption>
            ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  );
}

export function CountrySelect({ id, value, onChange }: Props) {
  const places = usePlaces();
  const whole = new Intl.NumberFormat(useLocale());
  return (
    <div className="country-picker relative">
      <NativeSelect name="country" id={id} className="w-full" value={value} onChange={(event) => onChange(event.target.value)}>
        {places.map((place) => (
          <NativeSelectOption key={place.code} value={place.code}>
            {place.name} · {whole.format(place.cif)} g CO₂e/kWh
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {/* Keep the full factors in the native menu, with just the name in the compact closed control. */}
      <span aria-hidden className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 truncate pr-6 sm:hidden">
        {places.find((place) => place.code === value)!.name}
      </span>
    </div>
  );
}
