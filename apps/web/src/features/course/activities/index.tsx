import { NextIntlClientProvider, type Messages } from "next-intl";
import { getLocale } from "next-intl/server";
import { Editor } from "./editor";
import { Energy } from "./energy";
import { Patterns } from "./patterns";
import { Pipeline } from "./pipeline";
import { Prediction } from "./prediction";
import { Send } from "./send";
import { Tokens } from "./tokens";
import { Training } from "./training";

const activities = {
  send: Send,
  patterns: Patterns,
  editor: Editor,
  tokens: Tokens,
  prediction: Prediction,
  training: Training,
  energy: Energy,
  pipeline: Pipeline,
};

/** `<Example name="send" />` in a lesson. */
export async function Example({ name }: { name: keyof typeof activities }) {
  const locale = await getLocale();
  const { default: messages } = (await import(`./messages/${locale}.json`)) as {
    default: Messages["Activity"];
  };
  const Component = activities[name];

  return (
    <NextIntlClientProvider
      messages={{ Activity: { shared: messages.shared, [name]: messages[name] } }}
    >
      <Component />
    </NextIntlClientProvider>
  );
}
