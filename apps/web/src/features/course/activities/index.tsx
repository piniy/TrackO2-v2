import { ratioTraps, scenarioRatio } from "./sensitivity";
import { SensitivityScene } from "./sensitivity-scene";
import { ServerShareScene } from "./embodied-scene";
import { LabAuditScene } from "./audit-scene";
import { ChainScene } from "./chain-scene";
import { CascadeScene } from "./cascade-scene";
import { ParetoScene } from "./pareto-scene";
import { RedactActivity } from "./redact";
import { Repair as RepairActivity } from "./repair";
import { RetrieverScene } from "./retriever-scene";
import { CapacityScene } from "./capacity-scene";
import { EnergyBoundaryScene } from "./energy-boundary-scene";
import { NextIntlClientProvider, type Messages } from "next-intl";
import { getLocale } from "next-intl/server";
import type { ComponentProps, ReactNode } from "react";
import { Check as CheckActivity } from "./check";
import * as concept from "./concept-scenes";
import { DataCenter, Incident } from "./data-center";
import { Decision as DecisionActivity } from "./decision";
import { Editor } from "./editor";
import { Experiment as ExperimentBoard } from "./experiment";
import { AudioLabScene, CoolingTowerScene, HeatRackScene, PowerDayScene, ReplacementScene } from "./infrastructure-scenes";
import { Journal } from "./journal";
import { JourneyScene } from "./journey-scene";
import * as model from "./language-model-scenes";
import { Patterns } from "./patterns";
import { Pipeline } from "./pipeline";
import { Playground as PlaygroundActivity } from "./playground";
import { MatrixScene, SpeedScene } from "./processor-scenes";
import { BloomStagesScene } from "./lifecycle-scene";
import { PowerMixScene } from "./power-mix-scene";
import { PueDiagram } from "./pue-flow";
import { ShiftJobScene } from "./shift-scene";
import { Solve as SolveActivity } from "./solve";
export { BloomEnergy, WaterSites } from "./study-figures";

const activities = {
  patterns: Patterns,
  editor: Editor,
  pipeline: Pipeline,
  dataCenter: DataCenter,
  incident: Incident,
  journal: Journal,
};

/** Sends an activity only the texts it uses. */
async function Texts({ of, children }: { of?: keyof Messages["Activity"]; children: ReactNode }) {
  const locale = await getLocale();
  const { default: messages } = (await import(`./messages/${locale}.json`)) as {
    default: Messages["Activity"];
  };

  return (
    <NextIntlClientProvider
      messages={{ Activity: { shared: messages.shared, ...(of && { [of]: messages[of] }) } }}
    >
      {children}
    </NextIntlClientProvider>
  );
}

/** `<Example name="send" />` in a lesson. */
export function Example({ name }: { name: keyof typeof activities }) {
  const Component = activities[name];
  return (
    <Texts of={name}>
      <Component />
    </Texts>
  );
}

export const EnergyBoundary = () => <Texts of="boundary"><EnergyBoundaryScene /></Texts>;

export const PowerMix = () => <Texts of="powerMix"><PowerMixScene /></Texts>;

export const ShiftJob = () => <Texts of="shift"><ShiftJobScene /></Texts>;

export const ServerShare = () => <Texts of="embodied"><ServerShareScene /></Texts>;

export const BloomStages = () => <Texts of="lifecycle"><BloomStagesScene /></Texts>;

export const Sensitivity = () => <Texts of="sensitivity"><SensitivityScene /></Texts>;

/** The answer comes from the calculator, so the lesson cannot drift from it. */
export const ScenarioRatio = ({ inverted, perRequest, ...props }: Pick<ComponentProps<typeof SolveActivity>, "prompt" | "unit" | "success" | "retry"> & { inverted: string; perRequest: string }) => (
  <Solve {...props} answer={scenarioRatio} traps={[{ value: ratioTraps.inverted, hint: inverted }, { value: ratioTraps.perRequest, hint: perRequest }]} />
);

export const LabAudit = () => <Texts of="audit"><LabAuditScene /></Texts>;

export const ToolChain = () => <Texts of="chain"><ChainScene /></Texts>;

export const Cascade = () => <Texts of="cascade"><CascadeScene /></Texts>;

export const Retriever = () => <Texts of="retriever"><RetrieverScene /></Texts>;

export const Repair = (props: ComponentProps<typeof RepairActivity>) => <Texts><RepairActivity {...props} /></Texts>;

export const Redact = () => <Texts of="redact"><RedactActivity /></Texts>;

export const Tradeoff = () => <Texts of="pareto"><ParetoScene /></Texts>;

export const Capacity = () => <Texts of="capacity"><CapacityScene /></Texts>;

export const PowerDay = () => <Texts of="infrastructure"><PowerDayScene /></Texts>;
export const HeatRack = () => <Texts of="infrastructure"><HeatRackScene /></Texts>;
export const CoolingTower = () => <Texts of="infrastructure"><CoolingTowerScene /></Texts>;
export const Replacement = () => <Texts of="infrastructure"><ReplacementScene /></Texts>;
export const AudioLab = () => <Texts of="infrastructure"><AudioLabScene /></Texts>;

export const MatrixGrid = () => (
  <Texts of="processor">
    <MatrixScene />
  </Texts>
);

export const SpeedCurve = () => (
  <Texts of="processor">
    <SpeedScene />
  </Texts>
);

export const PueFlow = () => (
  <Texts of="pue">
    <PueDiagram />
  </Texts>
);

export const Journey = () => (
  <Texts of="journey">
    <JourneyScene />
  </Texts>
);

export const Check = (props: ComponentProps<typeof CheckActivity>) => (
  <Texts>
    <CheckActivity {...props} />
  </Texts>
);

export const Decision = (props: ComponentProps<typeof DecisionActivity>) => (
  <Texts>
    <DecisionActivity {...props} />
  </Texts>
);

export const Experiment = (props: ComponentProps<typeof ExperimentBoard>) => (
  <Texts of="experiment">
    <ExperimentBoard {...props} />
  </Texts>
);

export const Playground = (props: ComponentProps<typeof PlaygroundActivity>) => (
  <Texts of="playground">
    <PlaygroundActivity {...props} />
  </Texts>
);

export const Solve = (props: ComponentProps<typeof SolveActivity>) => (
  <Texts>
    <SolveActivity {...props} />
  </Texts>
);

export const Embedding = () => (
  <Texts of="embedding">
    <model.Embedding />
  </Texts>
);

export const Attention = () => (
  <Texts of="attention">
    <model.Attention />
  </Texts>
);

export const Temperature = () => (
  <Texts of="temperature">
    <model.Temperature />
  </Texts>
);

export const Generation = () => (
  <Texts of="generation">
    <model.Generation />
  </Texts>
);

export const Weigh = () => (
  <Texts of="weigh">
    <concept.Weigh />
  </Texts>
);

export const Descent = () => (
  <Texts of="descent">
    <concept.Descent />
  </Texts>
);

export const Bigram = () => (
  <Texts of="bigram">
    <concept.Bigram />
  </Texts>
);

export const Diffusion = () => (
  <Texts of="diffusion">
    <concept.Diffusion />
  </Texts>
);

export const Merges = () => (
  <Texts of="merges">
    <concept.Merges />
  </Texts>
);

export const Passes = () => (
  <Texts of="passes">
    <concept.Passes />
  </Texts>
);

export const Breakeven = () => (
  <Texts of="breakeven">
    <concept.Breakeven />
  </Texts>
);

export const Guessing = () => (
  <Texts of="guessing">
    <concept.Guessing />
  </Texts>
);
