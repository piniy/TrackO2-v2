import { useState } from "react";
import { isCount, lengthsOf, models, type Input as Scenario, type Length } from "@/lib/science/calculator";

export function useScenario(initial: Scenario) {
  const [modelId, setModelId] = useState(initial.model);
  const [picked, setPicked] = useState<Length>(initial.length);
  const [countText, setCountText] = useState(String(initial.count));
  const [country, setCountry] = useState(initial.country);

  const model = models.find((item) => item.id === modelId)!;
  const available = lengthsOf(model);
  // Keeps the picked length while browsing models that do not have it.
  const length = available.includes(picked) ? picked : available[0];
  const count = countText.trim() === "" ? NaN : Number(countText);
  const valid = isCount(count);
  const apply = (next: Scenario) => {
    setModelId(next.model);
    setPicked(next.length);
    setCountry(next.country);
  };
  const input = { model: modelId, length, count, country };
  return { apply, input, model, available, valid, countText, setModelId, setPicked, setCountText, setCountry };
}

export type Selection = ReturnType<typeof useScenario>;
