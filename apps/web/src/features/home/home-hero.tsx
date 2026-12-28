"use client";

import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

function Phone({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span>••• ▰</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const icon = <Image src="/images/home/app-icon.png" alt="" width={192} height={192} />;

/** The app as it looks on Android. Decorative activity simulation, never connected to a user account. */
function Phones() {
  return (
    <div className="phones" aria-hidden="true" lang="en" translate="no">
      <Phone className="phone-brand">
        <div className="phone-splash">
          {icon}
          <b>TraCkO₂</b>
          <span lang="id">Kenali jejak digitalmu.</span>
        </div>
      </Phone>
      <Phone className="phone-app">
        <div className="phone-body">
          <div className="phone-heading">
            {icon}
            <b>TraCkO₂</b>
          </div>
          <p>Your AI activity, automatically detected.</p>
          <div className="phone-tabs">
            <b>Overview</b>
            <span>History</span>
            <span>Account</span>
            <span>Settings</span>
          </div>
          <div className="phone-lead">
            <b>
              A little awareness.
              <br />A clearer AI footprint.
            </b>
            <p>ChatGPT + Gemini · Android apps</p>
          </div>
          <div className="phone-card">
            <p>AI activity · Simulation</p>
            <div className="phone-chart">
              {[28, 55, 37, 74, 50, 90, 64].map((height) => (
                <i key={height} style={{ height: height + "%" }} />
              ))}
            </div>
            <p>ChatGPT + Gemini</p>
          </div>
        </div>
      </Phone>
    </div>
  );
}

export function HomeHero({
  title,
  intro,
  learn,
  calculate,
  shortCalculate,
}: Record<"title" | "intro" | "learn" | "calculate" | "shortCalculate", string>) {
  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={({ currentTarget: hero, clientX, clientY, pointerType }) => {
        if (pointerType !== "mouse") return;
        const box = hero.getBoundingClientRect();
        hero.style.setProperty("--pointer-x", String((clientX - box.left) / box.width - 0.5));
        hero.style.setProperty("--pointer-y", String((clientY - box.top) / box.height - 0.5));
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--pointer-x");
        currentTarget.style.removeProperty("--pointer-y");
      }}
    >
      <div className="hero-photo">
        <Image
          src="/images/home/factory.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[65%_50%]"
        />
      </div>
      <div className="hero-haze" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="page hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-brand">
              Tra<i>C</i>k
              <i>
                O<sub>2</sub>
              </i>
            </span>
            <span className="hero-question">{title}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-night-muted">{intro}</p>
          <div className="hero-actions mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-highlight text-primary hover:bg-highlight/85">
              <a href="#carbsculator">
                <span className="hidden sm:inline">{calculate}</span>
                <span className="sm:hidden">{shortCalculate}</span>
                <ArrowRightIcon aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-night-muted/50 bg-night-foreground/5 text-night-foreground hover:bg-night-foreground/15 hover:text-night-foreground"
            >
              <Link href="/belajar">{learn}</Link>
            </Button>
          </div>
        </div>
        <Phones />
      </div>
    </section>
  );
}
