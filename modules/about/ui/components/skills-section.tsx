"use client";

import { MotionConfig, motion } from "motion/react";
import {
	Bot, Brain, Building2, Code2, Database, Layers, Radio, Search,
	type LucideIcon,
} from "lucide-react";

const skillCategories = [
	{
		title: "Frontend",
		blurb: "Fast, type-safe interfaces that feel polished on every screen.",
		icon: Code2,
		skills: ["Next.js", "React","Tanstack", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "TanStack Query"],
	},
	{
		title: "Backend & Data",
		blurb: "End-to-end typed APIs on top of a database that scales.",
		icon: Database,
		skills: ["Hono & Hono RPC", "Node.js","Express", "PostgreSQL (Neon)", "Drizzle ORM", "Prisma", "Supabase", "Zod"],
	},
	{
		title: "AI & Agents",
		blurb: "AI features that do real work, from chat to tool-using agents.",
		icon: Brain,
		skills: ["Vercel AI SDK", "OpenRouter & Groq", "Gemini", "RAG & semantic search", "Agent tool calling", "Voice AI (Vapi)"],
	},
	{
		title: "Product Infrastructure",
		blurb: "Everything a real SaaS needs besides the core feature.",
		icon: Layers,
		skills: ["Clerk auth & billing", "Multi-tenant workspaces", "Liveblocks real-time", "Cloudflare Workers", "Vercel", "Cloudinary & ImageKit", "Sanity CMS"],
	},
];

// Brand logos come from thesvg.org's library; the rest are lucide icons
const logo = (slug: string) =>
	`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${slug}/default.svg`;

// These logos are white or very light, so they need a dark tile
const DARK_TILE = new Set([
	"shadcn/ui", "Framer Motion", "Drizzle ORM", "Vercel AI SDK", "Vercel",
	"OpenRouter & Groq", "Clerk auth & billing", "Sanity CMS",
]);

// A string is an image, anything else is a lucide icon
const ICONS: Record<string, string | LucideIcon> = {
	"Next.js": logo("nextjs"),
	React: logo("react"),
	Tanstack: logo("tanstack"),
	TypeScript: logo("typescript"),
	"Tailwind CSS": logo("tailwindcss"),
	"shadcn/ui": logo("shadcn-ui"),
	"Framer Motion": logo("motion"),
	"TanStack Query": logo("react-query"),
	"Hono & Hono RPC": logo("hono"),
	"Node.js": logo("nodejs"),
	"Express":logo("express"),
	"PostgreSQL (Neon)": logo("postgresql"),
	"Drizzle ORM": logo("drizzle-orm"),
	Prisma: logo("prisma"),
	Supabase: logo("supabase"),
	Zod: logo("zod"),
	"Vercel AI SDK": logo("vercel"),
	"OpenRouter & Groq": logo("openrouter"),
	Gemini: logo("gemini"),
	"RAG & semantic search": Search,
	"Agent tool calling": Bot,
	"Voice AI (Vapi)": logo("vapi"),
	"Clerk auth & billing": logo("clerk"),
	"Multi-tenant workspaces": Building2,
	"Liveblocks real-time": Radio,
	"Cloudflare Workers": logo("cloudflare"),
	Vercel: logo("vercel"),
	"Cloudinary & ImageKit": logo("cloudinary"),
	"Sanity CMS": logo("sanity"),
};

function SkillIcon({ name }: { name: string }) {
	const Icon = ICONS[name] ?? Code2;
	return (
		<span
			aria-hidden
			className={`flex size-12 shrink-0 items-center justify-center rounded-xl border shadow-sm transition-transform duration-300 motion-safe:group-hover:scale-110 ${
				DARK_TILE.has(name) ? "border-zinc-800 bg-zinc-900 text-white" : "border-slate-200 bg-white text-blue-600"
			}`}>
			{typeof Icon === "string" ? (
				<img src={Icon} alt="" loading="lazy" className="size-7 object-contain" />
			) : (
				<Icon className="size-6" />
			)}
		</span>
	);
}

const SHADOW =
	"shadow-[0_2px_5px_-1px_rgba(50,50,93,0.12),0_12px_28px_-8px_rgba(50,50,93,0.18)] dark:shadow-none";

const reveal = {
	initial: { opacity: 0, y: 20 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: "-60px" },
};

export default function SkillsSection() {
	return (
		<MotionConfig reducedMotion="user">
			<section className="bg-slate-50 px-6 py-20 dark:bg-zinc-950 md:py-28">
				<div className="mx-auto max-w-6xl">
					<motion.header {...reveal} transition={{ duration: 0.5 }} className="mb-14 text-center">
						<h2 className="mb-4 text-4xl font-bold uppercase tracking-tighter text-foreground md:text-5xl">
							The stack I{" "}
							<span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text pr-1 italic text-transparent">
								ship with
							</span>
						</h2>
						<p className="mx-auto max-w-xl text-muted-foreground">
							Tools I use every day, chosen for speed, type safety, and code
							that stays easy to maintain.
						</p>
					</motion.header>

					<motion.div
						{...reveal}
						transition={{ duration: 0.5, delay: 0.1 }}
						className="grid gap-6 lg:grid-cols-2">
						{skillCategories.map(({ title, blurb, icon: Icon, skills }) => (
							<div
								key={title}
								className={`rounded-3xl border border-border/60 bg-card p-6 transition-colors hover:border-blue-500/50 md:p-8 ${SHADOW}`}>
								<h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-card-foreground">
									<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
										<Icon className="size-5" aria-hidden />
									</span>
									{title}
								</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">{blurb}</p>
								<ul className="mt-6 flex flex-wrap justify-center gap-3">
									{skills.map((skill) => (
										<li
											key={skill}
											className="group flex w-[calc((100%-1.5rem)/3)] flex-col items-center gap-2.5 rounded-2xl border border-border bg-background px-2 py-4 text-center text-xs font-medium text-foreground transition-all hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 motion-safe:hover:-translate-y-1 sm:w-[calc((100%-2.25rem)/4)]">
											<SkillIcon name={skill} />
											{skill}
										</li>
									))}
								</ul>
							</div>
						))}
					</motion.div>
				</div>
			</section>
		</MotionConfig>
	);
}