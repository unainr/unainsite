"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { GodRays } from "@paper-design/shaders-react";

import { words } from "@/constants";
import { FlipWords } from "@/modules/home/ui/components/flip-text";

export default function HeroSection() {
    // Performance: only animate the background when it can actually be seen
    const heroRef = useRef<HTMLDivElement>(null);
    const isVisible = useInView(heroRef);
    const reduceMotion = useReducedMotion();
    const raysSpeed = isVisible && !reduceMotion ? 0.5 : 0;

    return (
        <div ref={heroRef} className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white dark:bg-zinc-950 px-4 sm:px-6 py-12 sm:py-20 transition-colors duration-300">
            {/* GodRays Background - Adjusted to be subtle in both modes */}
            <div className="absolute inset-0 pointer-events-none">
                <GodRays
                    colorBack="#00000000"
                    // Using slightly transparent grays/whites to work on both dark/light backgrounds
                    colors={["#a1a1aa40", "#e4e4e740", "#71717a40", "#52525b40"]}
                    colorBloom="#a1a1aa"
                    offsetX={0.85}
                    offsetY={-1}
                    intensity={0.5}
                    spotty={0.45}
                    midSize={10}
                    midIntensity={0}
                    density={0.38}
                    bloom={0.3}
                    speed={raysSpeed}
                    minPixelRatio={1}
                    maxPixelCount={1280 * 720}
                    scale={1.6}
                    frame={3332042.8159981333}
                    style={{
                        height: "100%",
                        width: "100%",
                        position: "absolute",
                        top: 0,
                        left: 0,
                    }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 px-3 py-1 text-sm font-medium text-zinc-800 dark:text-zinc-200 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                    Full-Stack Developer & AI Specialist
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-4xl">
                    We Build Scalable AI-Powered Web Apps for{" "}
                    <FlipWords words={words} />
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl px-4 leading-relaxed">
                    Smart Scalable Stunning We bring your ideas to life with AI-powered
                    web experiences that stand out
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4">
                    <Link
                        href="/project"
                        className="flex items-center gap-2 h-14 rounded-full bg-blue-600 px-8 text-lg font-medium text-white tracking-wide hover:opacity-90 transition-opacity">
                        Explore My Projects
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}