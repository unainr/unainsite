"use client";

import { MotionConfig, motion } from "motion/react";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import Link from "next/link";

const projects = [
	{
		name: "Seerforge",
		href: "https://seerforge.vercel.app",
		desc: "Multi-tenant AI workflow builder. Teams edit the same canvas live and test agents right inside it.",
		tags: ["React Flow", "Liveblocks", "Multi-tenant"],
	},
	{
		name: "Clario AI",
		href: "https://clario-sh.vercel.app",
		desc: "AI interview coach with voice conversations, credit-based billing, and shareable agents.",
		tags: ["Vapi", "Billing", "Next.js"],
	},
	{
		name: "Amanises",
		href: "https://amanises.vercel.app",
		desc: "Agent platform where agents use 19+ connected tools to get real work done.",
		tags: ["Hono", "Composio", "AI SDK", "Next.js"],
	},
];

const SHADOW =
	"shadow-[0_2px_5px_-1px_rgba(50,50,93,0.12),0_12px_28px_-8px_rgba(50,50,93,0.18)] dark:shadow-none";

export default function IntroSection() {
	return (
		<MotionConfig reducedMotion="user">
			<section className="bg-slate-50 px-6 py-20 dark:bg-zinc-950 md:py-28">
				<div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-100px" }}
						transition={{ duration: 0.5 }}>
						<p className="mb-5 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
							<span className="size-2 rounded-full bg-blue-600" />
							Full-Stack Developer & AI Specialist
						</p>

						<h2 className="mb-6 text-balance text-4xl font-bold leading-[1.1] tracking-tighter text-foreground md:text-5xl">
							I turn AI ideas into products people{" "}
							<span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text pr-1 italic text-transparent">
								actually use
							</span>
						</h2>

						<p className="mb-4 text-lg leading-relaxed text-muted-foreground">
							I&apos;m Muhammad Unain, a full-stack developer based in Karachi
							who builds AI-powered SaaS. I work solo, so you talk directly to
							the person writing your code, with no handoffs and no account
							managers.
						</p>
						<p className="mb-8 leading-relaxed text-muted-foreground">
							I handle the whole build: product thinking, UI, backend, AI
							features, payments, and deployment. You get a working product you
							can put in front of users, not a prototype.
						</p>

						<div className="flex flex-wrap items-center gap-3">
							<a
								href="https://cal.com/unain/meeting"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700">
								Book a Free Call
								<CalendarCheck className="size-4" />
							</a>
							<Link
								href="/project"
								className="rounded-full border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors hover:border-blue-500">
								View My Work
							</Link>
							<Link
								href="/UNAIN_FullStack_AI_Developer_Resume.pdf"
								target="_blank"
								className="px-3 py-3 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
								Resume
							</Link>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-100px" }}
						transition={{ duration: 0.5, delay: 0.15 }}>
						<p className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<span className="size-2 rounded-full bg-emerald-500" />
							Live products you can try today
						</p>

						<div className={`divide-y divide-border overflow-hidden rounded-2xl border border-border/60 bg-card ${SHADOW}`}>
							{projects.map((project) => (
								<a
									key={project.name}
									href={project.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex gap-4 p-6 transition-colors hover:bg-blue-500/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500">
									<span
										aria-hidden
										className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 font-bold text-white">
										{project.name[0]}
									</span>
									<div className="min-w-0 flex-1">
										<div className="flex items-center justify-between gap-4">
											<h3 className="text-lg font-semibold tracking-tight text-card-foreground">
												{project.name}
											</h3>
											<ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-500" />
										</div>
										<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
											{project.desc}
										</p>
										<p className="mt-3 flex flex-wrap gap-2">
											{project.tags.map((tag) => (
												<span
													key={tag}
													className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
													{tag}
												</span>
											))}
										</p>
									</div>
								</a>
							))}
						</div>
					</motion.div>
				</div>
			</section>
		</MotionConfig>
	);
}