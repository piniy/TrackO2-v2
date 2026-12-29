"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice } from "./activity";
import { retrieve, type Query } from "./retrieval";
import { Scene } from "./scene";

const queries = ["pickup", "poster"] as const;

export function RetrieverScene() {
  const t = useTranslations("Activity.retriever");
  const [query, setQuery] = useState<Query>("pickup");
  const [count, setCount] = useState(1);
  const found = retrieve(query, count);
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <p className="font-semibold">{t("context")}</p>
          <ol aria-live="polite" className="mt-3 grid gap-2">
            {found.map((doc) => (
              <li key={doc} className="rounded-lg border border-[var(--learn-lime)] p-3 text-sm">{t(`docs.${doc}`)}</li>
            ))}
          </ol>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="flex w-full flex-wrap gap-2">
        {queries.map((id) => (
          <Choice key={id} action={id} aria-pressed={query === id} onClick={() => setQuery(id)}>{t(`queries.${id}`)}</Choice>
        ))}
      </div>
      <div className="w-full">
        <LabeledSlider label={t("count")} text={String(count)} min={1} max={3} step={1} value={count} onChange={setCount} />
      </div>
    </Scene>
  );
}
