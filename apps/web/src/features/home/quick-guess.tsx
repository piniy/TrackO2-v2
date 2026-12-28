"use client";

import Image from "next/image";
import { useState } from "react";
import { RoundCard } from "@/features/game/round-card";
import { energyRounds } from "@/features/game/rounds";

/** The first round of the energy game. */
export function QuickGuess() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <RoundCard
      round={energyRounds[0]}
      picked={picked}
      onPick={setPicked}
      illustrations={["picture", "phone"].map((art) => (
        <Image key={art} src={`/images/home/${art}.webp`} width={144} height={144} alt="" />
      ))}
    />
  );
}
