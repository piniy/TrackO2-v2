"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useUserId } from "./auth";

/** Hidden once the visitor is signed in. */
export function SignInLink({ onClick, children, ...props }: ComponentProps<typeof Button>) {
  if (useUserId()) return null;
  return (
    <Button {...props} asChild>
      <Link href="/masuk" onClick={onClick as undefined}>
        {children}
      </Link>
    </Button>
  );
}
