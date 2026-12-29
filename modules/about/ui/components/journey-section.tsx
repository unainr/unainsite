"use client";

import { MotionConfig, motion } from "motion/react";
import { Rocket, Code, Sparkles, Trophy } from "lucide-react";

const journeySteps = [
	{
		year: "2020",
		title: "Started Web Development Journey",
		description:
			"Began learning HTML, CSS, and JavaScript. Built first portfolio website and discovered passion for creating digital experiences.",
		icon: Code,
	},
	{
		year: "2021",
		title: "Mastered Modern Frameworks",
		description:
			"Dove deep into React, Next.js, and TypeScript. Started building complex web applications with modern tech stacks.",
		icon: Rocket,
	},
	{
		year: "2022",
		title: "Full-Stack Development",
		description:
			"Expanded to backend development with Node.js, Laravel, and databases. Completed 20+ full-stack projects for clients worldwide.",
		icon: Sparkles,
	},
	{
		year: "2023-Present",
		title: "AI Integration Specialist",
		description:
			"Pioneered AI-powered web solutions using Gemini, Vercel AI SDK, and LLMs. Building the future of intelligent web applications.",
		icon: Trophy,
	},
];

const SHADOW =
	"shadow-[0_2px_5px_-1px_rgba(50,50,93,0.12),0_12px_28px_-8px_rgba(50,50,93,0.18)] dark:shadow-none";

const reveal = {
	initial: { opacity: 0, y: 20 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: "-60px" },
	transition: { duration: 0.5 },
};

export default function JourneySection() {
	return (
		<MotionConfig reducedMotion="user">
			<section className="bg-slate-50 px-6 py-20 dark:bg-zinc-950 md:py-28">
				<div className="mx-auto max-w-4xl">
					<motion.header {...reveal} className="mb-16 text-center">
						<h2 className="mb-4 text-4xl font-bold uppercase tracking-tighter text-foreground md:text-5xl">
							My{" "}
							<span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text pr-1 italic text-transparent">
								Journey
							</span>
						</h2>
						<p className="mx-auto max-w-xl text-muted-foreground">
							From curious beginner to AI-powered web development specialist
						</p>
					</motion.header>

					<ol>
						{journeySteps.map(({ year, title, description, icon: Icon }, i) => {
							const isLast = i === journeySteps.length - 1;
							return (
								<motion.li key={year} {...reveal} className="relative flex gap-4 pb-8 last:pb-0 md:gap-8">
									{!isLast && (
										<span aria-hidden className="absolute bottom-0 left-5 top-10 w-px bg-blue-500/30 md:left-6 md:top-12" />
									)}
									<span
										aria-hidden
										className={`flex size-10 shrink-0 items-center justify-center rounded-full md:size-12 ${
											isLast
												? "bg-blue-600 text-white ring-4 ring-blue-500/20"
												: "border border-blue-500/30 bg-card text-blue-500"
										}`}>
										<Icon className="size-5" />
									</span>
									<div
										className={`min-w-0 flex-1 rounded-2xl border border-border/60 bg-card p-6 transition-colors hover:border-blue-500/50 md:p-8 ${SHADOW}`}>
										<p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{year}</p>
										<h3 className="mt-1 text-xl font-semibold tracking-tight text-card-foreground">{title}</h3>
										<p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
									</div>
								</motion.li>
							);
						})}
					</ol>

					<motion.div
						{...reveal}
						className="mt-16 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-600 p-8 text-center text-white md:p-10">
						<h3 className="mb-3 text-2xl font-bold tracking-tight">
							Continuous Growth & Learning
						</h3>
						<p className="mx-auto max-w-2xl text-blue-50">
							Every project is an opportunity to learn, innovate, and push the
							boundaries of what&apos;s possible with modern web technologies and AI.
						</p>
					</motion.div>
				</div>
			</section>
		</MotionConfig>
	);
}