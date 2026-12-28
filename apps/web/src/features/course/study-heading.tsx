import { Sparkle } from "lucide-react";
import Image from "next/image";
import type { ReactNode, Ref } from "react";
import "./study.css";

export function StudyHeading({
  title,
  image,
  headingRef,
  children,
}: {
  title: string;
  /** Articles leave it out. */
  image?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  children?: ReactNode;
}) {
  return (
    <header className="study-heading" data-plain={!image || undefined}>
      <h1
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className="text-heading font-bold tracking-tight outline-none"
      >
        {title}
      </h1>
      {image && (
        <div className="study-art" aria-hidden>
          <Image src={image} alt="" width={168} height={168} draggable={false} />
          <Sparkle fill="currentColor" />
        </div>
      )}
      {children && <div className="study-intro">{children}</div>}
    </header>
  );
}
