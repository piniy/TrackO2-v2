const known = {
  invalid_credentials: "wrong",
  email_not_confirmed: "unconfirmed",
  same_password: "samePassword",
  weak_password: "weakPassword",
} as const;

export type AuthError = (typeof known)[keyof typeof known] | "tooMany" | "failed" | "mismatch" | "badLink" | "unavailable";

/** The message for an error from Supabase Auth. */
export function authError(error: { status?: number; code?: string }): AuthError {
  if (error.status === 429) return "tooMany";
  return known[error.code as keyof typeof known] ?? "failed";
}
