"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ParticleRays from "./page-background-rays";




interface PageHeroProps {
    title: string;
    breadcrumbs: { label: string; href: string }[];
}

export default function PageBanner({ title, breadcrumbs }: PageHeroProps) {
    return (
        <div className="relative h-[40vh] min-h-75 flex items-center justify-center overflow-hidden">
            {/* Animated blue rays */}
            <div className="absolute inset-0">
                <ParticleRays
                    color="#3b82f6"
                    particleColor="#67e8f9"
                    particleCount={7000} // lower than the default 16500, for speed
                />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
                    {title}
                </motion.h1>

                {/* Breadcrumb */}
                <motion.nav
                    aria-label="Breadcrumb"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-center justify-center gap-2 text-sm">
                    {breadcrumbs.map((crumb, index) => (
                        <div key={index} className="flex items-center gap-2">
                            {index > 0 && <ChevronRight className="w-4 h-4" />}
                            {index === breadcrumbs.length - 1 ? (
                                <span className=" font-medium">{crumb.label}</span>
                            ) : (
                                <Link
                                    href={crumb.href}
                                    className=" transition-colors">
                                    {crumb.label}
                                </Link>
                            )}
                        </div>
                    ))}
                </motion.nav>
            </div>
        </div>
    );
}