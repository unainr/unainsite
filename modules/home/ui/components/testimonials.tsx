import Link from "next/link";
import { CalendarDays, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import LiveFrame from "./live-site";

const BOOKING_URL = "https://cal.com/unain/meeting";

const projects = [
  {
    name: "Seerforge",
    tagline: "AI agent workflow builder",
    problem: "Teams can design, test and ship AI agent workflows on a live, multiplayer canvas without writing glue code.",
    tags: ["React Flow", "Liveblocks", "Multi-tenant"],
    href: "https://seerforge.vercel.app",
    image: "/projects/seerforge.png",
  },
  {
    name: "Clario AI",
    tagline: "AI interview prep",
    problem: "Practice real interviews out loud with a voice AI, so you walk into the actual one already warmed up.",
    tags: ["Vapi", "Clerk Billing", "Credits"],
    href: "https://clario-sh.vercel.app",
    image: "/projects/clario.png",
  },
  {
    name: "TraceLayer",
    tagline: "AI observability",
    problem: "See what your LLM calls are doing in production: one SDK, one dashboard, no guessing why an agent misbehaved.",
    tags: ["Hono", "Next.js", "npm SDK"],
    href: "https://tracelayerio.vercel.app",
    image: "/projects/tracelayer.png",
  },
  {
    name: "Amanises",
    tagline: "AI agent platform",
    problem: "Agents that actually connect to the tools you use and get work done, not just chat.",
    tags: ["Cloudflare Workers", "Composio", "AI SDK"],
    href: "https://amanises.vercel.app",
    image: "/projects/amanises.png",
  },
  {
    name: "Zyro",
    tagline: "AI wireframing",
    problem: "Go from a rough idea to a wireframe and working code in minutes instead of days.",
    tags: ["Codegen", "Next.js", "Tailwind"],
    href: "https://zyrosite.vercel.app",
    image: "/projects/zyro.png",
  },
  {
    name: "Glowna",
    tagline: "AI receptionist for salons",
    problem: "Salons stop missing bookings: clients book by chat or voice, even while the team is busy or closed.",
    tags: ["AI chat", "Voice", "Booking dashboard"],
    href: "https://glownaa.vercel.app",
    image: "/projects/glownaa.png",
  },
];

const steps = [
  { title: "Understand the problem", text: "A short call or message to figure out what you actually need, not just what you asked for." },
  { title: "Show a working demo", text: "You see something real early, so you can react to it instead of imagining it." },
  { title: "Build it properly", text: "Typed, tested on real flows, and structured so it's easy to extend later." },
  { title: "Ship and support", text: "Deployed, handed over cleanly, and I stay around for fixes after launch." },
];

export default function ShippedWork() {
  return (
    <section className="bg-stone-50 px-6 py-20 dark:bg-neutral-950 md:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-5xl font-bold uppercase tracking-tighter text-foreground">
            Proof not{" "}
            <span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text pr-1 italic text-transparent">
              promises
            </span>
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Real products I designed, built and shipped solo. Open any of them and try it yourself.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ name, problem, href }) => (
            <div
              key={name}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-foreground/20">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <div className="absolute inset-0 transition-transform duration-500 motion-safe:group-hover:scale-105">
                  <LiveFrame href={href} name={name} />
                </div>
              </div>

              <div className="p-5">
                <h3 className="mb-1 font-medium text-foreground">{name}</h3>
                <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{problem}</p>

                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                    <ExternalLink size={14} aria-hidden />
                    Live Demo
                  </Link>
                  <Button asChild>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      <CalendarDays size={14} aria-hidden />
                      Book a call
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32">
          <h3 className="mb-10 text-3xl font-medium tracking-tight text-foreground">How I work</h3>
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="border-t border-foreground/20 pt-5">
                <span className="text-sm tabular-nums text-muted-foreground">{i + 1}</span>
                <h4 className="mt-6 font-medium text-foreground">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}