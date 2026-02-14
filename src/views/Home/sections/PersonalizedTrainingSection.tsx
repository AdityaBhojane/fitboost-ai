"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, Clock, BarChart3 } from "lucide-react";

const KEY_POINTS = [
    {
        icon: TrendingUp,
        text: "Adaptive workout intensity based on performance",
    },
    {
        icon: Clock,
        text: "Flexible scheduling around your lifestyle",
    },
    {
        icon: BarChart3,
        text: "Real-time adjustments to prevent plateaus",
    },
    {
        icon: CheckCircle,
        text: "Progress tracking with actionable insights",
    },
] as const;

const pointVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: { delay: i * 0.12, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
    }),
};

const PersonalizedTrainingSection = () => {
    return (
        <section
            id="training"
            className="relative w-full py-24 md:py-32 bg-white dark:bg-[#0e0e0e] transition-colors duration-300 overflow-hidden"
            aria-labelledby="training-heading"
        >
            {/* Background decoration */}
            <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
                <svg
                    viewBox="0 0 500 500"
                    fill="none"
                    className="w-full h-full opacity-[0.06] dark:opacity-[0.03]"
                    aria-hidden="true"
                >
                    <circle cx="250" cy="250" r="200" stroke="#e85d2a" strokeWidth="80" fill="none" />
                    <circle cx="250" cy="250" r="100" stroke="#f06835" strokeWidth="40" fill="none" />
                </svg>
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="inline-block px-4 py-1.5 bg-[#f06835]/10 dark:bg-[#f06835]/15 text-[#e85d2a] text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
                            Personalized Training
                        </span>
                        <h2
                            id="training-heading"
                            className="font-display font-medium text-[#111] dark:text-[#f0f0f0] leading-tight tracking-[-0.02em] transition-colors duration-300"
                            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                        >
                            Your Plan. Your Pace.{" "}
                            <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                                Your Results.
                            </span>
                        </h2>
                        <p className="mt-4 md:mt-6 text-[#666] dark:text-[#999] text-sm md:text-base max-w-[500px] leading-relaxed transition-colors duration-300">
                            Build custom training plans in seconds with AI that understands your body and goals.
                        </p>

                        {/* Key Points */}
                        <div className="mt-8 md:mt-10 space-y-4">
                            {KEY_POINTS.map((point, index) => {
                                const Icon = point.icon;
                                return (
                                    <motion.div
                                        key={point.text}
                                        custom={index}
                                        variants={pointVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, margin: "-50px" }}
                                        className="flex items-start gap-4 group"
                                    >
                                        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg bg-[#f06835]/10 dark:bg-[#f06835]/10 group-hover:bg-[#f06835]/20 transition-colors duration-300">
                                            <Icon size={20} className="text-[#e85d2a]" />
                                        </div>
                                        <p className="text-[#444] dark:text-[#bbb] text-sm md:text-base leading-relaxed pt-2 transition-colors duration-300">
                                            {point.text}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right: Visual/Graphic */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                            {/* Decorative rings */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className="w-[85%] h-[85%] rounded-full border border-[#e85d2a]/15 dark:border-[#e85d2a]/10"
                                />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                                    className="w-[65%] h-[65%] rounded-full border border-dashed border-[#f06835]/20 dark:border-[#f06835]/10"
                                />
                            </div>

                            {/* Center content */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-[50%] h-[50%] rounded-2xl bg-gradient-to-br from-[#f06835] to-[#e85d2a] flex flex-col items-center justify-center shadow-2xl shadow-[#e85d2a]/20">
                                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider">AI Powered</span>
                                    <span className="text-white text-3xl md:text-4xl font-bold mt-1">100%</span>
                                    <span className="text-white/70 text-xs mt-1">Personalized</span>
                                </div>
                            </div>

                            {/* Floating stat cards */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-[10%] right-[5%] px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a1a] border border-[#eee] dark:border-[#222] shadow-lg"
                            >
                                <p className="text-xs text-[#999] dark:text-[#666]">Intensity</p>
                                <p className="text-sm font-bold text-[#111] dark:text-[#f0f0f0]">Adaptive</p>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute bottom-[10%] left-[5%] px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a1a] border border-[#eee] dark:border-[#222] shadow-lg"
                            >
                                <p className="text-xs text-[#999] dark:text-[#666]">Schedule</p>
                                <p className="text-sm font-bold text-[#e85d2a]">Flexible</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PersonalizedTrainingSection;
