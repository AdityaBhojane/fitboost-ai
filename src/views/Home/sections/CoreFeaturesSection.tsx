"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeartPulse, Dumbbell, CalendarSync, Salad } from "lucide-react";

const FEATURES = [
    {
        icon: HeartPulse,
        title: "Smart Health Insights",
        description:
            "Get personalized health recommendations based on your goals, fitness level, and progress tracking.",
        gradient: "from-[#f06835]/10 to-[#e85d2a]/5",
        iconColor: "text-[#f06835]",
    },
    {
        icon: Dumbbell,
        title: "Intelligent Workouts",
        description:
            "AI-driven exercise plans that adapt to your performance and help you train smarter, not harder.",
        gradient: "from-[#e85d2a]/10 to-[#f06835]/5",
        iconColor: "text-[#e85d2a]",
    },
    {
        icon: CalendarSync,
        title: "Dynamic Training Plans",
        description:
            "Customized workout routines that evolve with your progress and adjust to your schedule.",
        gradient: "from-[#f06835]/10 to-[#e85d2a]/5",
        iconColor: "text-[#f06835]",
    },
    {
        icon: Salad,
        title: "Nutrition Made Simple",
        description:
            "AI analyzes your available meals and creates optimal diet plans to fuel your results.",
        gradient: "from-[#e85d2a]/10 to-[#f06835]/5",
        iconColor: "text-[#e85d2a]",
    },
] as const;

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
    },
};

const CoreFeaturesSection = () => {
    return (
        <section
            id="features"
            className="relative w-full py-24 md:py-32 bg-[#f5f5f0] dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden"
            aria-labelledby="features-heading"
        >
            {/* Subtle background decoration */}
            <div className="absolute left-0 top-0 w-[300px] h-[300px] pointer-events-none">
                <svg
                    viewBox="0 0 300 300"
                    fill="none"
                    className="w-full h-full opacity-[0.08] dark:opacity-[0.04]"
                    aria-hidden="true"
                >
                    <circle cx="50" cy="150" r="200" stroke="#d1d1c7" className="dark:stroke-[#333]" strokeWidth="40" fill="none" />
                </svg>
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16 md:mb-20"
                >
                    <span className="inline-block px-4 py-1.5 bg-[#f06835]/10 dark:bg-[#f06835]/15 text-[#e85d2a] text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
                        Core Features
                    </span>
                    <h2
                        id="features-heading"
                        className="font-display font-medium text-[#111] dark:text-[#f0f0f0] leading-tight tracking-[-0.02em] transition-colors duration-300"
                        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                    >
                        AI-Powered Fitness,{" "}
                        <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                            Tailored to You
                        </span>
                    </h2>
                    <p className="mt-4 text-[#666] dark:text-[#999] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
                        Everything you need to transform your fitness journey, powered by intelligent AI that learns and adapts with you.
                    </p>
                </motion.div>

                {/* Feature Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
                >
                    {FEATURES.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <motion.article
                                key={feature.title}
                                variants={cardVariants}
                                className="group relative p-8 md:p-10 rounded-2xl bg-white dark:bg-[#111] border border-[#eee] dark:border-[#1e1e1e] hover:border-[#e85d2a]/30 dark:hover:border-[#e85d2a]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#e85d2a]/5"
                            >
                                {/* Card gradient background on hover */}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} dark:from-[#f06835]/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#f06835]/10 dark:bg-[#f06835]/10 mb-5 group-hover:scale-110 transition-transform duration-300">
                                        <Icon size={24} className={feature.iconColor} />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-lg md:text-xl font-semibold text-[#111] dark:text-[#f0f0f0] mb-3 transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm md:text-base text-[#666] dark:text-[#999] leading-relaxed transition-colors duration-300">
                                        {feature.description}
                                    </p>
                                </div>

                                {/* Corner accent */}
                                <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <svg viewBox="0 0 80 80" fill="none" className="w-full h-full" aria-hidden="true">
                                        <circle cx="80" cy="0" r="60" stroke="#e85d2a" strokeWidth="1" fill="none" className="opacity-20" />
                                    </svg>
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default CoreFeaturesSection;
