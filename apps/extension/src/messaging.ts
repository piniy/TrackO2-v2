// Trimmed from ecologits-extension (MPL-2.0): only the messages TraCkO₂ uses.
import { isCapturedProvider, type CapturedProvider } from "./providers/registry";

export interface CapturedResponse {
  provider: CapturedProvider;
  rawModel: string | null;
  outputText: string;
  reasoningText: string | null;
  hiddenReasoning: boolean;
  latencyMs: number;
  messageId: string | null;
  partial: boolean;
}

export type BackgroundMessage =
  | { type: "captured-response"; payload: CapturedResponse }
  | { type: "adapter-failure"; provider: CapturedProvider; error: string };

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

const isNullableString = (value: unknown) => value === null || typeof value === "string";

export function isBackgroundMessage(value: unknown): value is BackgroundMessage {
  if (!isRecord(value)) return false;
  if (value.type === "adapter-failure") return isCapturedProvider(value.provider) && typeof value.error === "string";
  const payload = value.payload;
  return (
    value.type === "captured-response" &&
    isRecord(payload) &&
    isCapturedProvider(payload.provider) &&
    isNullableString(payload.rawModel) &&
    typeof payload.outputText === "string" &&
    isNullableString(payload.reasoningText) &&
    typeof payload.hiddenReasoning === "boolean" &&
    typeof payload.partial === "boolean" &&
    isNullableString(payload.messageId)
  );
}
