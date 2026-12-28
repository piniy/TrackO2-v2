"use client";

import { cn } from "cn";
import Image from "next/image";
import { useMemo } from "react";
import { useUserId } from "@/features/account/auth";
import { useStoredItem } from "@/lib/browser-storage";
import { isPhoto, parseProfile, presets, profileKey } from "./profile";

export function useProfile() {
  const raw = useStoredItem("local", profileKey(useUserId()));
  return useMemo(() => parseProfile(raw), [raw]);
}

/** Decorative. The name or the control's label is always written next to it. */
export function Avatar({ avatar, className }: { avatar: string; className?: string }) {
  const preset = presets[avatar];
  return (
    <span
      className={cn("block aspect-square shrink-0 overflow-hidden rounded-full bg-secondary", className)}
      style={preset && { background: `var(--badge-${preset.color}-inner)` }}
    >
      {isPhoto(avatar) ? (
        <Image src={avatar} width={256} height={256} alt="" unoptimized className="size-full object-cover" />
      ) : (
        <Image src={`/images/${preset.image}.webp`} width={160} height={160} alt="" className="size-full object-contain p-[16%]" />
      )}
    </span>
  );
}

export function MyAvatar({ className }: { className?: string }) {
  return <Avatar avatar={useProfile().avatar} className={className} />;
}
