"use client";

import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { ArrowRight, Sparkle } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { Question } from "./question";

/** A first guess above the learning path. */
export function CoreEntry({ title, start }: { title: string; start: string }) {
  const t = useTranslations("Core");
  const [guess, setGuess] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <Card className="learn-intro col-span-full gap-0 text-base ring-0">
        <h1 className="text-display font-bold tracking-tight text-highlight">{title}</h1>
        <Tilt className="learn-art" maxTilt={14} aria-hidden>
          <TiltContent>
            <Image src="/images/home/picture.webp" alt="" width={196} height={196} draggable={false} />
            <Image src="/images/journey/electricity.webp" alt="" width={112} height={112} draggable={false} />
            <Sparkle className="learn-star" fill="currentColor" />
            <Sparkle className="learn-star" fill="currentColor" />
          </TiltContent>
        </Tilt>
        <div>
          <Question
            prompt={t("guess")}
            options={[{ text: t("few") }, { text: t("some") }, { text: t("many") }]}
            value={guess}
            onChange={setGuess}
          />
          <div role="status">
            {guess !== null && (
              <motion.p
                className="mt-5 max-w-prose text-pretty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                {t.rich("answer", {
                  b: (text) => <strong className="text-highlight">{text}</strong>,
                  source: (text) => (
                    <a
                      href="https://arxiv.org/abs/2311.16863"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                    >
                      {text}
                    </a>
                  ),
                })}
              </motion.p>
            )}
          </div>
          {guess !== null && (
            <Button asChild size="lg" className="learn-action">
              <Link href={start}>
                {t("begin")} <ArrowRight aria-hidden />
              </Link>
            </Button>
          )}
        </div>
      </Card>
    </MotionConfig>
  );
}
