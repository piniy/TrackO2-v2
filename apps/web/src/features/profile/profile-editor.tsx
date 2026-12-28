"use client";

import { ImageUpIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { writeItem } from "@/lib/browser-storage";
import { Avatar } from "./avatar";
import { centerSquare, cleanName, isPhoto, nameLimit, presets, type Profile } from "./profile";

const photoSize = 256;

/** Shrinks the photo on this device, so it fits in browser storage and loses its metadata. */
async function readPhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  const { x, y, size } = centerSquare(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = photoSize;
  canvas.getContext("2d")!.drawImage(bitmap, x, y, size, size, 0, 0, photoSize, photoSize);
  bitmap.close();
  return canvas.toDataURL("image/webp", 0.85);
}

export function ProfileEditor({
  storageKey,
  profile,
  onClose,
}: {
  storageKey: string;
  profile: Profile;
  onClose: () => void;
}) {
  const t = useTranslations("Profile");
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [photo, setPhoto] = useState(isPhoto(profile.avatar) ? profile.avatar : undefined);
  const [failed, setFailed] = useState(false);

  async function upload(file?: File) {
    if (!file) return;
    try {
      const next = await readPhoto(file);
      setPhoto(next);
      setAvatar(next);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <dialog
      ref={(element) => {
        dialog.current = element;
        if (element && !element.open) element.showModal();
      }}
      onClose={onClose}
      aria-labelledby="edit-profile"
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl bg-card text-foreground backdrop:bg-night/70"
    >
      <form
        className="grid gap-5 p-6"
        onSubmit={(event) => {
          event.preventDefault();
          writeItem("local", storageKey, JSON.stringify({ name: cleanName(name), avatar }));
          dialog.current?.close();
        }}
      >
        <h2 id="edit-profile" className="text-title font-bold">
          {t("edit")}
        </h2>

        <div className="grid gap-2">
          <Label htmlFor="profile-name">{t("name")}</Label>
          <Input
            id="profile-name"
            value={name}
            maxLength={nameLimit}
            autoComplete="nickname"
            onChange={(event) => setName(event.target.value)}
            className="h-11"
          />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t("picture")}</legend>
          <div className="grid grid-cols-4 gap-3">
            {[...(photo ? [photo] : []), ...Object.keys(presets)].map((option) => (
              <label key={option === photo ? "photo" : option} className="cursor-pointer">
                <input
                  type="radio"
                  name="avatar"
                  checked={avatar === option}
                  onChange={() => setAvatar(option)}
                  aria-label={option === photo ? t("photo") : t(`presets.${option as "earth"}`)}
                  className="peer sr-only"
                />
                <Avatar
                  avatar={option}
                  className="w-full ring-offset-3 ring-offset-card peer-checked:ring-3 peer-checked:ring-primary peer-focus-visible:outline-3 peer-focus-visible:outline-offset-6 peer-focus-visible:outline-ring"
                />
              </label>
            ))}
          </div>
          <Button asChild variant="secondary" className="mt-4 w-full cursor-pointer focus-within:ring-3 focus-within:ring-ring">
            <label>
              <ImageUpIcon aria-hidden /> {t("upload")}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  void upload(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </label>
          </Button>
          <p role="status" className={failed ? "mt-2 text-sm text-destructive" : "mt-2 text-sm text-muted-foreground"}>
            {failed ? t("failed") : t("private")}
          </p>
        </fieldset>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => dialog.current?.close()}>
            {t("cancel")}
          </Button>
          <Button>{t("save")}</Button>
        </div>
      </form>
    </dialog>
  );
}
