"use client";

import { AwardIcon, BookOpenCheckIcon, CameraIcon, GraduationCapIcon, LogOutIcon, PencilIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient, useUserId } from "@/features/account/auth";
import { BadgeArt } from "@/features/badges/badge-art";
import { useRouter } from "@/i18n/navigation";
import { useIsUnsaved } from "@/lib/browser-storage";
import { Avatar, useProfile } from "./avatar";
import { levelOf, profileKey, xpPerBadge, xpPerLesson, xpPerLevel } from "./profile";
import { ProfileEditor } from "./profile-editor";

type Count = { done: number; total: number };

export function PlayerCard({
  lessons,
  courses,
  badges,
  latest,
}: {
  lessons: Count;
  courses: Count;
  badges: Count;
  /** The newest badge. Its name is the learner's title. */
  latest?: { id: string; name: string };
}) {
  const t = useTranslations("Profile");
  const router = useRouter();
  const userId = useUserId();
  const storageKey = profileKey(userId);
  const profile = useProfile();
  const unsaved = useIsUnsaved(storageKey);
  const [editing, setEditing] = useState(false);
  const { xp, level, current } = levelOf(lessons.done, badges.done);

  const edit = () => (userId ? setEditing(true) : router.push("/masuk"));

  const stats = [
    { label: t("lessons"), icon: BookOpenCheckIcon, color: "text-(--learn-aqua)", ...lessons },
    { label: t("courses"), icon: GraduationCapIcon, color: "text-(--learn-apricot)", ...courses },
    { label: t("badges"), icon: AwardIcon, color: "text-(--learn-lavender)", ...badges },
  ];

  return (
    <section className="@container flex flex-col justify-between gap-7 rounded-3xl bg-night bg-[radial-gradient(ellipse_at_top_right,var(--series-a),transparent_60%)] p-5 text-night-foreground sm:p-8">
      <div className="flex flex-col items-center gap-6 text-center @lg:flex-row @lg:text-left">
        <button
          type="button"
          disabled={userId === undefined}
          onClick={edit}
          aria-label={t(userId ? "change" : "signIn")}
          className="group relative shrink-0 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-night-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-night"
        >
          <Avatar avatar={profile.avatar} className="size-32 border-4 border-highlight" />
          <span className="absolute right-0 bottom-0 grid size-9 place-items-center rounded-full border-3 border-night bg-highlight text-night motion-safe:transition-transform motion-safe:group-hover:scale-110">
            <CameraIcon aria-hidden className="size-4" />
          </span>
        </button>

        <div className="w-full min-w-0 flex-1">
          <div className="flex items-center justify-center gap-1 @lg:justify-start">
            <h1 className="min-w-0 text-heading font-bold tracking-tight wrap-anywhere text-night-foreground">
              {profile.name || t("guest")}
            </h1>
            <Button
              variant="ghost"
              size="icon"
              disabled={userId === undefined}
          onClick={edit}
              aria-label={t(userId ? "edit" : "signIn")}
              className="hover:bg-night-foreground/10 hover:text-night-foreground"
            >
              <PencilIcon />
            </Button>
            {userId && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => void authClient()?.auth.signOut({ scope: "local" })}
                aria-label={t("signOut")}
                title={t("signOut")}
                className="hover:bg-night-foreground/10 hover:text-night-foreground"
              >
                <LogOutIcon />
              </Button>
            )}
          </div>
          {latest && (
            <p className="flex items-center justify-center gap-2 font-medium text-highlight @lg:justify-start">
              <BadgeArt id={latest.id} earned className="size-6" /> {latest.name}
            </p>
          )}

          <div className="mt-4 flex items-baseline justify-between gap-3 tabular-nums">
            <strong className="text-lg">{t("level", { level })}</strong>
            <span className="text-sm text-night-muted">{t("toNext", { xp: xpPerLevel - current, level: level + 1 })}</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-night-foreground/15" aria-hidden>
            <div
              className="h-full rounded-full bg-highlight motion-safe:transition-[width] motion-safe:duration-700"
              style={{ width: `${(current / xpPerLevel) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-left text-sm text-night-muted tabular-nums">
            {t("rule", { xp, lesson: xpPerLesson, badge: xpPerBadge })}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map(({ label, icon: Icon, color, done, total }) => (
          <div key={label} className="flex flex-col rounded-xl bg-night-foreground/8 p-3 sm:p-4">
            <dt className="flex flex-col gap-1.5 text-sm text-night-muted @md:flex-row @md:items-center">
              <Icon aria-hidden className={`size-5 shrink-0 ${color}`} /> {label}
            </dt>
            <dd className="mt-1 text-title font-bold tabular-nums">
              {done}
              <span className="text-sm font-medium text-night-muted"> / {total}</span>
            </dd>
          </div>
        ))}
      </dl>
      {unsaved && <p role="status">{t("unsaved")}</p>}
      {editing && storageKey && <ProfileEditor storageKey={storageKey} profile={profile} onClose={() => setEditing(false)} />}
    </section>
  );
}
