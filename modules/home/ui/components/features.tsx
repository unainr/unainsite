"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { Settings2, Sparkles, Zap, ArrowUp, type LucideIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Small previews, built only from theme colors */

function CustomizePreview() {
  return (
    <div className="flex items-center gap-3">
      {["bg-blue-600", "bg-blue-500", "bg-cyan-500", "bg-muted"].map(
        (color, i) => (
          <span
            key={color}
            className={`size-10 rounded-full border border-border ${color} ${
              i === 0 ? "ring-2 ring-blue-500 ring-offset-4 ring-offset-card" : ""
            }`}
          />
        ),
      )}
    </div>
  );
}

function ControlPreview() {
  return (
    <div className="w-full max-w-52 space-y-4">
      {["w-4/5", "w-1/2", "w-2/3"].map((width) => (
        <div key={width} className="h-1 rounded-full bg-muted">
          <div className={`relative h-full rounded-full bg-linear-to-r from-blue-500 to-cyan-500 ${width}`}>
            <span className="absolute -right-1.5 -top-1 size-3 rounded-full border-2 border-blue-500 bg-card" />
          </div>
        </div>
      ))}
    </div>
  );
}

function AiPreview() {
  return (
    <div className="flex w-full max-w-56 items-center gap-3 rounded-full border border-border bg-background py-1.5 pl-4 pr-1.5 shadow-sm">
      <Sparkles className="size-4 shrink-0 text-blue-500" />
      <span className="h-1.5 flex-1 rounded-full bg-muted" />
      <span className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-white">
        <ArrowUp className="size-4" />
      </span>
    </div>
  );
}

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  preview: ReactNode;
};

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "Fully Customizable",
    description:
      "Adapt workflows, branding, and AI capabilities to match your exact business needs.",
    preview: <CustomizePreview />,
  },
  {
    icon: Settings2,
    title: "Total Control",
    description:
      "Easily manage every detail—from design to automation—without technical complexity.",
    preview: <ControlPreview />,
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description:
      "Boost productivity with intelligent features built on the latest generative AI technology.",
    preview: <AiPreview />,
  },
];

// Moves the soft light with the cursor, without re-rendering React
function moveLight(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <header className="text-center">
          <h2 className="reveal my-4 text-4xl font-bold uppercase tracking-tighter text-foreground md:text-5xl">
            AI Features That{" "}
            <span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text italic text-transparent">
              Drive Growth
            </span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Customizable, secure, and built with the latest tech—so you can focus
            on results, not complexity.
          </p>
        </header>

        <div className="reveal mt-14 grid divide-y divide-border overflow-hidden rounded-3xl border border-blue-500/20 bg-card  md:grid-cols-3 md:divide-x md:divide-y-0">
          {FEATURES.map(({ icon: Icon, title, description, preview }) => (
            <article
              key={title}
              onPointerMove={moveLight}
              className="group relative flex flex-col"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_circle_at_var(--x)_var(--y),color-mix(in_oklab,var(--color-blue-500)_12%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div
                aria-hidden
                className="relative flex h-48 items-center justify-center px-8"
              >
                <div className="flex w-full justify-center transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1">
                  {preview}
                </div>
              </div>
              <div className="relative p-8 pt-0">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-card-foreground">
                  <Icon className="size-5 text-blue-500" aria-hidden />
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}