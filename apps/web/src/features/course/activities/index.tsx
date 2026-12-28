import { NextIntlClientProvider, type Messages } from "next-intl";
import { getLocale } from "next-intl/server";
import type { ComponentProps, ReactNode } from "react";
import { Check as CheckActivity } from "./check";
import * as concept from "./concept-scenes";
import { DataCenter, Incident } from "./data-center";
import { Decision as DecisionActivity } from "./decision";
import { Editor } from "./editor";
import { Experiment as ExperimentBoard } from "./experiment";
import { Journal } from "./journal";
import * as model from "./language-model-scenes";
import { Patterns } from "./patterns";
import { Pipeline } from "./pipeline";
import { Playground as PlaygroundActivity } from "./playground";
import { Solve as SolveActivity } from "./solve";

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
