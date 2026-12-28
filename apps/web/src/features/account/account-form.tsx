"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "@/i18n/navigation";
import { authClient } from "./auth";
import { type AuthError, authError } from "./auth-error";

type Mode = "login" | "register" | "forgot" | "reset";
type Notice = "confirm" | "sent" | "updated";

export function AccountForm() {
  const t = useTranslations("Account");
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AuthError>();
  const [notice, setNotice] = useState<Notice>();
  const started = useRef(false);

  const show = (next: Mode) => {
    setMode(next);
    setPassword("");
    setAgain("");
    setVisible(false);
    setError(undefined);
    setNotice(undefined);
  };

  // Links in the confirmation and recovery emails open this page with a code.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");
    const failed = url.searchParams.has("error") || url.hash.includes("error=");

    async function open() {
      const auth = authClient()?.auth;
      if (!auth) return setError("unavailable");
      if (!code && !failed) {
        const { data } = await auth.getSession();
        if (data.session) router.replace("/profil");
        return;
      }
      window.history.replaceState(null, "", url.pathname);
      setBusy(true);
      const result = code && !failed ? await auth.exchangeCodeForSession(code).catch(() => null) : null;
      setBusy(false);
      if (!result?.data.session) {
        setMode("forgot");
        setError("badLink");
      } else if ("redirectType" in result.data && result.data.redirectType === "recovery") setMode("reset");
      else router.replace("/profil");
    }
    void open();
  }, [router]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const auth = authClient()?.auth;
    if (busy) return;
    if (!auth) return setError("unavailable");
    setError(undefined);
    setNotice(undefined);
    if ((mode === "register" || mode === "reset") && password !== again) return setError("mismatch");

    setBusy(true);
    // This address is redirected here. It is the one the account service already accepts.
    const redirectTo = `${window.location.origin}/login.html`;
    try {
      if (mode === "forgot") {
        const { error } = await auth.resetPasswordForEmail(email.trim(), { redirectTo });
        if (error) throw error;
        setNotice("sent");
      } else if (mode === "reset") {
        const { error } = await auth.updateUser({ password });
        if (error) throw error;
        await auth.signOut();
        show("login");
        setNotice("updated");
      } else {
        const { data, error } =
          mode === "register"
            ? await auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: redirectTo } })
            : await auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        if (data.session) router.replace("/profil");
        else {
          show("login");
          setNotice("confirm");
        }
      }
    } catch (error) {
      setError(authError(error as { status?: number; code?: string }));
    } finally {
      setBusy(false);
    }
  }

  async function back() {
    // A recovery link signs the visitor in. Leaving without a new password must undo that.
    if (mode === "reset") await authClient()?.auth.signOut({ scope: "local" });
    show("login");
  }

  const isNew = mode === "register" || mode === "reset";
  return (
    <section className="mx-auto w-full max-w-md rounded-3xl border bg-card p-6 sm:p-8">
      <h1 className="text-heading font-bold tracking-tight">{t(`title.${mode}`)}</h1>
      <form onSubmit={submit} className="mt-6 grid gap-5">
        {mode !== "reset" && (
          <div className="grid gap-2">
            <Label htmlFor="email">{t("email")}</Label>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11"
            />
          </div>
        )}
        {mode !== "forgot" && (
          <div className="grid gap-2">
            <Label htmlFor="password">{t(mode === "reset" ? "newPassword" : "password")}</Label>
            <div className="relative">
              <Input
                id="password"
                type={visible ? "text" : "password"}
                autoComplete={isNew ? "new-password" : "current-password"}
                minLength={isNew ? 8 : undefined}
                maxLength={256}
                required
                aria-describedby={isNew ? "password-help" : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-11 pr-12"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t(visible ? "hide" : "show")}
                onClick={() => setVisible(!visible)}
                className="absolute top-0 right-0"
              >
                {visible ? <EyeOffIcon /> : <EyeIcon />}
              </Button>
            </div>
            {isNew && (
              <p id="password-help" className="text-sm text-muted-foreground">
                {t("minimum")}
              </p>
            )}
            {mode === "login" && (
              <Button type="button" variant="link" disabled={busy} onClick={() => show("forgot")} className="justify-self-start px-0">
                {t("forgot")}
              </Button>
            )}
          </div>
        )}
        {isNew && (
          <div className="grid gap-2">
            <Label htmlFor="again">{t("again")}</Label>
            <Input
              id="again"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              required
              value={again}
              onChange={(event) => setAgain(event.target.value)}
              className="h-11"
            />
          </div>
        )}
        {notice && <p role="status">{t(`notice.${notice}`)}</p>}
        {error && (
          <p role="alert" className="text-destructive">
            {t(`error.${error}`)}
          </p>
        )}
        <Button disabled={busy}>{busy ? t("busy") : t(`submit.${mode}`)}</Button>
      </form>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm">
        {mode === "login" && t("noAccount")}
        {mode === "register" && t("hasAccount")}
        <Button type="button" variant="link" disabled={busy} onClick={() => (mode === "login" ? show("register") : void back())} className="px-0">
          {t(mode === "login" ? "register" : mode === "register" ? "submit.login" : "back")}
        </Button>
      </p>
    </section>
  );
}
