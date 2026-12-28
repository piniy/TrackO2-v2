"use client";

import { BirdIcon, CheckIcon, CloudSunIcon, TreesIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Activity, Choice, Row, useMoves } from "./activity";
import { classify, scenes, type Scene } from "./machine";

const testScenes: Scene[] = ["skyBird", "bareTree"];

export function Patterns() {
  const t = useTranslations("Activity.patterns");
  const shared = useTranslations("Activity.shared");
  const { moves, act, set } = useMoves("patterns");
  const { added, labelling, model, fitted, tested, active } = classify(moves);
  const name = (isBird: boolean) => t(isBird ? "bird" : "empty");
  const onReset = moves.length ? () => set() : undefined;

  if (!tested) {
    return (
      <Activity
      practice
        hint={t("tie")}
        stage={
          <>
            <Gallery>
              <Picture scene="perched">{t("bird")}</Picture>
              <Picture scene="sky">{t("empty")}</Picture>
            </Gallery>
            <Row label={t("matches")}>{t("score", model)}</Row>
          </>
        }
      >
        <Choice action="test" onClick={() => act("test")}>
          {t("test")}
        </Choice>
      </Activity>
    );
  }

  if (labelling) {
    return (
      <Activity
      practice
        hint={t("label")}
        onReset={onReset}
        stage={
          <Gallery>
            <Picture scene={labelling}>{t("newExample")}</Picture>
          </Gallery>
        }
      >
        <Choice action="yes" onClick={() => act("yes")}>
          {t("bird")}
        </Choice>
        <Choice action="no" onClick={() => act("no")}>
          {t("empty")}
        </Choice>
      </Activity>
    );
  }

  const waiting = added.length > 0 && !fitted;
  const solved = active === "beak";
  const latest = added.at(-1);

  return (
    <Activity
      practice
      solved={solved}
      hint={t(waiting ? "stale" : solved ? "done" : fitted ? "retry" : "choose")}
      onReset={onReset}
      stage={
        <>
          <Gallery>
            {testScenes.map((scene) => {
              const guess = scenes[scene][active];
              const right = guess === scenes[scene].beak;
              const Mark = right ? CheckIcon : XIcon;
              return (
                <Picture key={scene} scene={scene}>
                  <span className="inline-flex items-center gap-1">
                    <Mark className="size-4 shrink-0" aria-hidden />
                    {t(right ? "right" : "wrong", { guess: name(guess) })}
                  </span>
                </Picture>
              );
            })}
          </Gallery>
          {waiting && latest ? (
            <Row label={t(latest[0])}>{name(latest[1])}</Row>
          ) : (
            <>
              {fitted && <Row label={t("matches")}>{t("score", model)}</Row>}
              <Row label={t("rule")}>{t(active)}</Row>
              <Row label={t("testMatches")}>{solved ? "0 / 2 → 2 / 2" : "0 / 2"}</Row>
            </>
          )}
        </>
      }
    >
      {waiting ? (
        <Choice action="fit" onClick={() => act("fit")}>
          {shared("train")}
        </Choice>
      ) : (
        !solved &&
        testScenes.map((scene) => (
          <Choice key={scene} action={scene} onClick={() => act(scene)}>
            {t(scene)}
          </Choice>
        ))
      )}
    </Activity>
  );
}

function Gallery({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 sm:grid-cols-2">{children}</div>;
}

function Picture({ scene, children }: { scene: Scene; children: ReactNode }) {
  const t = useTranslations("Activity.patterns");
  const { tree, beak } = scenes[scene];
  const Background = tree ? TreesIcon : CloudSunIcon;

  return (
    <div className="grid justify-items-center gap-1 text-center">
      <div
        className="relative flex min-h-24 w-full items-end justify-center rounded-lg bg-card text-primary"
        aria-hidden
      >
        <Background className="m-2 size-16" strokeWidth={1.5} />
        {beak && <BirdIcon className="absolute top-2 right-4 size-8 fill-highlight" />}
      </div>
      <strong>{t(scene)}</strong>
      <span className="text-sm">{children}</span>
    </div>
  );
}
