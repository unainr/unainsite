"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Brain, Flag, GitBranch, Globe, Play, ShieldCheck, SquareTerminal, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// One shared timer: it runs only while the card is on screen
function useTick(length: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!visible || reduce) return;
    const id = setInterval(() => setTick((t) => (t + 1) % length), ms);
    return () => clearInterval(id);
  }, [visible, reduce, length, ms]);

  return { ref, tick, reduce };
}

const SHADOW =
  "shadow-[0_2px_5px_-1px_rgba(50,50,93,0.12),0_12px_28px_-8px_rgba(50,50,93,0.18)] dark:shadow-none";
const PANEL = `rounded-xl border border-border/60 bg-card ${SHADOW}`;

export function FeatCard({ title, description, children, className }: {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-2 transition-transform duration-300 hover:border-blue-500/40 motion-safe:hover:-translate-y-1",
        SHADOW,
        className,
      )}>
      <div aria-hidden className="relative h-60 overflow-hidden rounded-xl bg-slate-50 dark:bg-white/3">
        {children}
      </div>
      <div className="px-5 pb-5 pt-6">
        <h3 className="text-lg font-semibold tracking-tight text-card-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}

/* Workflow graph: positions are percentages of the preview */
const NODES: { label: string; icon: LucideIcon; x: number; y: number }[] = [
  { label: "Start", icon: Play, x: 10, y: 50 },
  { label: "Agent", icon: Brain, x: 34, y: 50 },
  { label: "Condition", icon: GitBranch, x: 60, y: 50 },
  { label: "HTTP", icon: Globe, x: 87, y: 24 },
  { label: "End", icon: Flag, x: 87, y: 76 },
];
const WIRES = [
  "M10 50 H34",
  "M34 50 H60",
  "M60 50 C74 50 72 24 87 24",
  "M60 50 C74 50 72 76 87 76",
];

export function WorkflowNodesCard() {
  const { ref, tick } = useTick(NODES.length, 1600);
  return (
    <div ref={ref} className="relative h-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
        {WIRES.map((d, i) => (
          <path
            key={d}
            d={d}
            vectorEffect="non-scaling-stroke"
            strokeWidth={tick === i + 1 ? 2.5 : 1.5}
            className={tick === i + 1 ? "stroke-blue-500" : "stroke-muted-foreground/30"}
          />
        ))}
      </svg>
      {NODES.map(({ label, icon: Icon, x, y }, i) => (
        <div
          key={label}
          style={{ left: `${x}%`, top: `${y}%` }}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl border transition-all duration-500 sm:size-16",
              i === tick
                ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                : "border-border bg-card text-blue-500 shadow-md",
            )}>
            <Icon className="size-5 sm:size-6" />
          </div>
          <span className="absolute top-full mt-2.5 text-[10px] font-medium text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}

/* Live canvas: one connected flow with teammates working on it */
const FLOW: { label: string; icon: LucideIcon; x: number }[] = [
  { label: "Start", icon: Play, x: 18 },
  { label: "Agent", icon: Brain, x: 50 },
  { label: "End", icon: Flag, x: 82 },
];

// spots are [left %, top %] and each cursor moves between them
const CURSORS = [
  { name: "Klein", color: "#2563eb", spots: [[18, 58], [46, 60], [30, 26]] },
  { name: "Theo", color: "#0891b2", spots: [[52, 26], [70, 58], [54, 62]] },
  { name: "Amanises", color: "#1e40af", spots: [[68, 72], [16, 22], [66, 20]] },
];

export function CollabCanvasCard() {
  const { ref, tick } = useTick(3, 2200);
  return (
    <div ref={ref} className="relative h-full bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px]">
      <div className="absolute left-[18%] right-[18%] top-1/2 h-0.5 bg-linear-to-r from-blue-500 to-cyan-500" />
      {FLOW.map(({ label, icon: Icon, x }, i) => (
        <div
          key={label}
          style={{ left: `${x}%` }}
          className={cn(
            "absolute top-1/2 flex w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 py-2.5 transition-shadow duration-500",
            PANEL,
            i === tick && "ring-2 ring-blue-500",
          )}>
          <Icon className="size-4 text-blue-500" />
          <span className="text-[10px] font-medium">{label}</span>
        </div>
      ))}
      {CURSORS.map((c) => (
        <div
          key={c.name}
          style={{ left: `${c.spots[tick][0]}%`, top: `${c.spots[tick][1]}%` }}
          className="absolute transition-all duration-1000 ease-in-out motion-reduce:transition-none">
          <svg viewBox="0 0 16 16" className="size-4 drop-shadow-sm" style={{ fill: c.color }}>
            <path d="M2 1v13l3.5-3.2L7.8 15l1.8-1-2.3-4.2H12z" />
          </svg>
          <span
            style={{ backgroundColor: c.color }}
            className="ml-3 block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium text-white shadow-md">
            {c.name}
          </span>
        </div>
      ))}
      <span className="absolute bottom-3 left-4 flex items-center gap-2 text-[11px] text-muted-foreground">
        <span className="size-1.5 rounded-full bg-cyan-500" />3 editing now
      </span>
    </div>
  );
}

/* Test chat */
export function TestChatCard() {
  const { ref, tick, reduce } = useTick(5, 1400);
  const shown = reduce ? 3 : tick;
  const step = (i: number) =>
    cn("transition-opacity duration-500", shown > i ? "opacity-100" : "opacity-0");

  return (
    <div ref={ref} className={cn("absolute inset-x-5 inset-y-6 flex flex-col justify-center gap-3 px-4 text-xs", PANEL)}>
      <p className="border-b border-border pb-2 font-medium">Test panel</p>
      <p className={cn("self-end rounded-2xl bg-blue-600 px-3.5 py-2 text-white", step(0))}>
        Where&apos;s my order #4021?
      </p>
      <p className={cn("flex items-center gap-2 self-start font-mono text-[10px] text-muted-foreground", step(1))}>
        <SquareTerminal className="size-3.5 text-blue-500" />
        http_request → orders/4021
      </p>
      <p className={cn("self-start rounded-2xl border border-border px-3.5 py-2", step(2))}>
        Shipped yesterday, arriving Thursday.
      </p>
    </div>
  );
}

/* Tenant isolation */
export function TenantIsolationCard() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-5">
      <div className="grid grid-cols-3 gap-3">
        {["Org A", "Org B", "Org C"].map((org) => (
          <div key={org} className="flex flex-col items-center gap-3 rounded-2xl border border-blue-500/30 bg-card py-8 shadow-md">
            <ShieldCheck className="size-6 text-blue-500" />
            <span className="text-xs font-medium">{org}</span>
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-muted-foreground">
        Scoped at the database layer, fails closed
      </p>
    </div>
  );
}

/* RAG retrieval */
const SOURCES = [
  { name: "docs", hits: 218, width: "w-[72%]", query: "refund policy — 30 day window" },
  { name: "codebase", hits: 96, width: "w-[34%]", query: "checkout flow error handling" },
  { name: "slack", hits: 61, width: "w-[22%]", query: "#support pricing question thread" },
  { name: "notion", hits: 40, width: "w-[15%]", query: "onboarding FAQ — page 2" },
];

export function RagRetrievalCard() {
  const { ref, tick } = useTick(SOURCES.length, 2000);
  return (
    <div ref={ref} className={cn("absolute inset-x-6 inset-y-6 flex flex-col justify-center gap-4 px-5", PANEL)}>
      <p className="border-b border-border pb-2 text-xs font-medium">Sources</p>
      {SOURCES.map((s, i) => (
        <div key={s.name} className={cn("flex items-center gap-3 text-xs transition-opacity duration-500", i !== tick && "opacity-40")}>
          <span className="w-16 shrink-0 font-medium">{s.name}</span>
          <div className="h-1.5 w-20 shrink-0 rounded-full bg-muted">
            <div className={cn("h-full rounded-full bg-linear-to-r from-blue-500 to-cyan-500", s.width)} />
          </div>
          <span className="w-8 shrink-0 tabular-nums text-muted-foreground">{s.hits}</span>
          <span className="hidden truncate text-muted-foreground sm:block">{s.query}</span>
        </div>
      ))}
    </div>
  );
}

const CARDS = [
  { title: "Agent Workflow Graph", description: "Start, Agent, Condition, HTTP Request, End — every run is one of these nodes.", visual: <WorkflowNodesCard />, span: "lg:col-span-3" },
  { title: "RAG Retrieval", description: "Semantic search across docs, code, and chat history for grounded answers.", visual: <RagRetrievalCard />, span: "lg:col-span-3" },
  { title: "Live Collaborative Canvas", description: "Everyone on the team edits the same workflow, live — cursors and all.", visual: <CollabCanvasCard />, span: "lg:col-span-2" },
  { title: "Test-in-Canvas Chat", description: "Chat with the workflow directly on the canvas, tool calls visible inline.", visual: <TestChatCard />, span: "lg:col-span-2" },
  { title: "Tenant Isolation", description: "Every workspace is scoped to its org at the database layer, and fails closed.", visual: <TenantIsolationCard />, span: "lg:col-span-2" },
];

export function FeaturesSection({ className }: { className?: string }) {
  return (
    <section id="features" className={cn("mx-auto w-full max-w-6xl px-6 py-20 md:py-28", className)}>
      <header className="mb-12 text-center">
        <h2 className="my-4 text-4xl font-bold uppercase tracking-tighter md:text-5xl">
          Built-In{" "}
          <span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text pr-1 italic text-transparent">
            Features
          </span>
        </h2>
        <p className="mx-auto max-w-xl text-muted-foreground">
          Real features from real projects: multi-tenant workspaces, live
          collaborative canvases, and semantic retrieval, shipped and running today.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
        {CARDS.map((card) => (
          <FeatCard key={card.title} title={card.title} description={card.description} className={card.span}>
            {card.visual}
          </FeatCard>
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;