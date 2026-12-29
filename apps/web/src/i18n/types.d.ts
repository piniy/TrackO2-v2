import type activities from "../features/course/activities/messages/id.json";
import type calculator from "../features/calculator/messages/id.json";
import type game from "../features/game/messages/id.json";
import type extension from "../features/extension/messages/id.json";
import type usage from "../features/usage/messages/id.json";
import type lessons from "../features/lesson/messages/id.json";
import type messages from "../messages/id.json";
import type { routing } from "./routing";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    // Texts outside src/messages are only sent to the pages that use them.
    Messages: typeof messages & {
      Activity: typeof activities;
      Lessons: typeof lessons;
      Calculator: typeof calculator;
      Game: typeof game;
      Usage: typeof usage;
      Extension: typeof extension;
    };
  }
}
