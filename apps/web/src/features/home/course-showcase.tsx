"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courseIllustration } from "@/content/courses/illustrations";
import { Link } from "@/i18n/navigation";
import type messages from "./messages/id.json";

type Slide = { id: string; title: string; href: string };

export function CourseShowcase({
  slides,
  copy,
}: {
  slides: Slide[];
  copy: Pick<typeof messages, "explore" | "next" | "prev" | "all">;
}) {
  const t = useTranslations("Course");
  const [viewport, api] = useEmblaCarousel({
    align: "start",
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [edges, setEdges] = useState({ first: true, last: false });
  useEffect(() => {
    if (!api) return;
    const sync = () => setEdges({ first: !api.canScrollPrev(), last: !api.canScrollNext() });
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  return (
    <section className="course-showcase" aria-labelledby="explore-ai">
      <div className="page">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-5">
          <h2 id="explore-ai" className="text-display font-bold tracking-tight">
            {copy.explore}
          </h2>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Button asChild variant="ghost" className="mr-auto min-h-11 max-sm:pl-0">
              <Link href="/belajar">
                {copy.all}
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              size="icon"
              className="rounded-full"
              variant="outline"
              aria-label={copy.prev}
              disabled={edges.first}
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft />
            </Button>
            <Button
              size="icon"
              className="rounded-full"
              variant="outline"
              aria-label={copy.next}
              disabled={edges.last}
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
        <div ref={viewport} className="overflow-hidden rounded-xl">
          <ul className="flex touch-pan-y touch-pinch-zoom gap-3 sm:gap-5">
            {slides.map(({ id, title, href }) => (
              <li key={id} className="min-w-0 shrink-0 basis-[84%] sm:basis-[45%] lg:basis-[calc((100%_-_2.5rem)/3)]">
                <Card className="course-tile">
                  <Link className="course-cover" href={href}>
                    <Image
                      src={courseIllustration(id)}
                      alt=""
                      width={180}
                      height={180}
                      draggable={false}
                    />
                    <h3>{title}</h3>
                    <span>
                      {t("start")} <ArrowUpRight size={18} aria-hidden />
                    </span>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
