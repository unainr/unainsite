"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Layers, Lightbulb, Rocket, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Brand: #2B7FFF = color1, #0085FF = color3, #6FA8FF = lighter tint */

interface Project {
  name: string;
  tagline: string;
  problem: string;
  tags: string[];
  href?: string; // omit if there's no public link yet
}

const projects: Project[] = [
  {
    name: "Seerforge",
    tagline: "AI agent workflow builder",
    problem:
      "Teams can design, test and ship AI agent workflows on a live, multiplayer canvas without writing glue code.",
    tags: ["React Flow", "Liveblocks", "Multi-tenant"],
    href: "https://seerforge.vercel.app",
  },
  {
    name: "Clario AI",
    tagline: "AI interview prep",
    problem:
      "Practice real interviews out loud with a voice AI, so you walk into the actual one already warmed up.",
    tags: ["Vapi", "Clerk Billing", "Credits"],
    href: "https://clario-sh.vercel.app",
  },
  {
    name: "TraceLayer",
    tagline: "AI observability",
    problem:
      "See what your LLM calls are doing in production: one SDK, one dashboard, no guessing why an agent misbehaved.",
    tags: ["Hono", "Next.js", "npm SDK"],
    href: "http://tracelayerio.vercel.app",
  },
  {
    name: "Amanises",
    tagline: "AI agent platform",
    problem:
      "Agents that actually connect to the tools you use and get work done, not just chat.",
    tags: ["Cloudflare Workers", "Composio", "AI SDK"],
    href: "https://amanises.vercel.app",
  },
  {
    name: "Zyro",
    tagline: "AI wireframing",
    problem:
      "Go from a rough idea to a wireframe and working code in minutes instead of days.",
    tags: ["Codegen", "Next.js", "Tailwind"],
    href: "https://zyrosite.vercel.app",
  },
];

const steps = [
  {
    icon: Lightbulb,
    title: "Understand the problem",
    text: "A short call or message to figure out what you actually need, not just what you asked for.",
  },
  {
    icon: Layers,
    title: "Show a working demo",
    text: "You see something real early, so you can react to it instead of imagining it.",
  },
  {
    icon: Wrench,
    title: "Build it properly",
    text: "Typed, tested on real flows, and structured so it's easy to extend later.",
  },
  {
    icon: Rocket,
    title: "Ship and support",
    text: "Deployed, handed over cleanly, and I stay around for fixes after launch.",
  },
];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const host = p.href ? new URL(p.href).host : "private-build";

  const inner = (
    <>
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--x,50%) var(--y,50%), rgba(43,127,255,0.15), transparent 70%)",
        }}
      />

      {/* top edge highlight */}
      <div
        aria-hidden
        className="absolute inset-x-8 top-0 z-20 h-px bg-linear-to-r from-transparent via-[#6FA8FF]/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* preview header: mini browser window */}
      <div className="relative h-44 overflow-hidden bg-linear-to-br from-[#2B7FFF]/25 via-[#0085FF]/10 to-transparent">
        {/* grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-70 mask-[radial-gradient(ellipse_at_top,black,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(43,127,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(43,127,255,0.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        {/* blue glow */}
        <div
          aria-hidden
          className="absolute -right-10 -top-10 size-40 rounded-full bg-[#2B7FFF]/30 blur-3xl"
        />

        {/* status + number */}
        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full border border-[#2B7FFF]/25 bg-background/70 px-2.5 py-1 text-[10px] font-medium backdrop-blur">
            <span className="relative flex size-1.5">
              {p.href && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60" />
              )}
              <span
                className={
                  p.href
                    ? "relative size-1.5 rounded-full bg-emerald-500"
                    : "relative size-1.5 rounded-full bg-muted-foreground/60"
                }
              />
            </span>
            {p.href ? "Live" : "Private"}
          </span>
          <span className="text-xs font-semibold tabular-nums text-[#2B7FFF]/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* browser window */}
        <div className="absolute inset-x-5 bottom-0 top-14 translate-y-0 overflow-hidden rounded-t-xl border border-b-0 border-[#2B7FFF]/25 bg-background/80 shadow-lg shadow-[#2B7FFF]/10 backdrop-blur transition-transform duration-500 group-hover:-translate-y-2">
          <div className="flex items-center gap-1.5 border-b border-[#2B7FFF]/15 px-3 py-2">
            <span className="size-1.5 rounded-full bg-[#2B7FFF]/40" />
            <span className="size-1.5 rounded-full bg-[#2B7FFF]/25" />
            <span className="size-1.5 rounded-full bg-[#2B7FFF]/15" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-[#2B7FFF]/10 px-2 py-0.5 text-[10px] text-muted-foreground">
              {host}
            </span>
          </div>

          {/* skeleton UI */}
          <div className="flex gap-3 p-3">
            <div className="flex w-1/3 flex-col gap-2">
              <div className="h-2 w-full rounded bg-[#2B7FFF]/20" />
              <div className="h-2 w-4/5 rounded bg-[#2B7FFF]/10" />
              <div className="h-2 w-3/5 rounded bg-[#2B7FFF]/10" />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-8 w-full rounded-md bg-linear-to-r from-[#2B7FFF]/40 to-[#0085FF]/20" />
              <div className="flex gap-2">
                <div className="h-6 flex-1 rounded bg-[#2B7FFF]/10" />
                <div className="h-6 flex-1 rounded bg-[#2B7FFF]/10" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="relative flex flex-1 flex-col border-t border-[#2B7FFF]/10 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
            <p className="text-xs font-medium text-[#2B7FFF]">{p.tagline}</p>
          </div>
          {p.href && (
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#2B7FFF]/25 text-muted-foreground transition-colors duration-300 group-hover:border-[#2B7FFF] group-hover:bg-[#2B7FFF] group-hover:text-white"
            >
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-foreground/75">
          {p.problem}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {p.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-[#2B7FFF]/15 bg-[#2B7FFF]/8 px-2.5 py-1 text-[11px] font-medium text-[#2B7FFF]"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* footer row */}
        <div className="mt-5 flex items-center justify-between border-t border-[#2B7FFF]/10 pt-4 text-xs">
          <span className="text-muted-foreground">
            {p.href ? "Try it yourself" : "Private build"}
          </span>
          {p.href && (
            <span className="font-medium text-[#2B7FFF] transition-transform duration-300 group-hover:translate-x-1">
              Visit live &rarr;
            </span>
          )}
        </div>
      </div>
    </>
  );

  const cls =
    "sw-card group relative flex flex-col overflow-hidden rounded-2xl border border-[#2B7FFF]/15 bg-card shadow-sm transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1.5 hover:border-[#2B7FFF]/50 hover:shadow-2xl hover:shadow-[#2B7FFF]/15";

  return p.href ? (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      className={cls}
      aria-label={`${p.name} (opens in a new tab)`}
    >
      {inner}
    </a>
  ) : (
    <div onMouseMove={onMove} className={cls}>
      {inner}
    </div>
  );
}

export default function ShippedWork() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          })
          .from(".sw-label", { y: 16, opacity: 0, duration: 0.6 })
          .from(".sw-word", { yPercent: 110, duration: 0.8, stagger: 0.1 }, "-=0.3")
          .from(".sw-sub", { y: 16, opacity: 0, duration: 0.6 }, "-=0.4")
          .from(".sw-card", { y: 48, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.3");

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: ".sw-process", start: "top 80%", once: true },
          })
          .from(".sw-process-title", { y: 16, opacity: 0, duration: 0.6 })
          .from(".sw-step", { y: 32, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.3")
          .from(
            ".sw-line",
            { scaleX: 0, transformOrigin: "left", duration: 1, ease: "power2.out" },
            "-=0.9",
          );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate my-16 overflow-hidden py-8">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 size-160 -translate-x-1/2 rounded-full bg-[#2B7FFF]/10 blur-3xl dark:bg-[#2B7FFF]/15"
      />

      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="mx-auto flex max-w-135 flex-col items-center text-center">
          <div className="sw-label rounded-full border border-[#2B7FFF]/25 bg-[#2B7FFF]/10 px-3.5 py-1 text-xs font-medium text-[#2B7FFF]">
            Shipped Work
          </div>

          <h2 className="mt-5 text-4xl font-bold uppercase tracking-tighter sm:text-5xl">
            <span className="inline-block overflow-hidden py-1 align-bottom">
              <span className="sw-word inline-block">Proof not</span>
            </span>{" "}
            <span className="inline-block overflow-hidden py-1 pr-2 align-bottom">
              <span className="sw-word inline-block bg-linear-to-r from-[#2B7FFF] to-[#0085FF] bg-clip-text pr-1 italic text-transparent">
                promises
              </span>
            </span>
          </h2>

          <p className="sw-sub mt-5 text-muted-foreground">
            Real products I designed, built and shipped solo. Click any of them
            and try it yourself.
          </p>
        </div>

        {/* Projects */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} index={i} />
          ))}
        </div>

        {/* Process */}
        <div className="sw-process mx-auto mt-20 max-w-5xl">
          <h3 className="sw-process-title text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            How I work
          </h3>

          <div className="relative mt-10">
            <div
              aria-hidden
              className="sw-line absolute left-0 right-0 top-5.5 hidden h-px bg-linear-to-r from-[#2B7FFF]/50 via-[#0085FF]/30 to-transparent lg:block"
            />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="sw-step relative flex flex-col gap-3">
                  <div className="relative z-10 flex size-11 items-center justify-center rounded-full border border-[#2B7FFF]/30 bg-background text-[#2B7FFF]">
                    <s.icon className="size-5" aria-hidden />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#2B7FFF]">0{i + 1}</p>
                    <h4 className="mt-0.5 font-semibold">{s.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}