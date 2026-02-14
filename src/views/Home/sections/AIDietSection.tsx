"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ChefHat } from "lucide-react";

const DIET_CARDS = [
    {
        input: "I have chicken, rice, and vegetables",
        suggestion:
            "Balanced macro-optimized meal plan with 3 recipe variations",
        tag: "Balanced",
    },
    {
        input: "Vegetarian, limited time to cook",
        suggestion:
            "Quick 20-minute meals hitting your protein targets",
        tag: "Quick Prep",
    },
    {
        input: "Building muscle, 3000 calories needed",
        suggestion:
            "High-protein meal prep plan using your available ingredients",
        tag: "Muscle Gain",
    },
] as const;

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
    }),
};

const AIDietSection = () => {
    return (
        <section
            id="diet"
            className="relative w-full py-24 md:py-32 bg-[#f5f5f0] dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden"
            aria-labelledby="diet-heading"
        >
            {/* Background decoration */}
            <div className="absolute left-[-80px] bottom-[10%] w-[400px] h-[400px] pointer-events-none">
                <svg
                    viewBox="0 0 400 400"
                    fill="none"
                    className="w-full h-full opacity-[0.08] dark:opacity-[0.04]"
                    aria-hidden="true"
                >
                    <circle cx="120" cy="200" r="180" stroke="#e0e0d8" className="dark:stroke-[#222]" strokeWidth="60" fill="none" />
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
                        AI Diet Intelligence
                    </span>
                    <h2
                        id="diet-heading"
                        className="font-display font-medium text-[#111] dark:text-[#f0f0f0] leading-tight tracking-[-0.02em] transition-colors duration-300"
                        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                    >
                        Eat What You Have.{" "}
                        <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                            Optimize What You Need.
                        </span>
                    </h2>
                    <p className="mt-4 text-[#666] dark:text-[#999] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
                        Tell our AI what&apos;s in your kitchen get a perfect meal plan in return.
                    </p>
                </motion.div>

                {/* Diet Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {DIET_CARDS.map((card, index) => (
                        <motion.article
                            key={card.tag}
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            className="group relative flex flex-col rounded-2xl bg-white dark:bg-[#111] border border-[#eee] dark:border-[#1e1e1e] overflow-hidden hover:border-[#e85d2a]/30 dark:hover:border-[#e85d2a]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#e85d2a]/5"
                        >
                            {/* User input bubble */}
                            <div className="p-6 pb-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-6 h-6 rounded-full bg-[#f06835]/10 flex items-center justify-center">
                                        <ChefHat size={13} className="text-[#e85d2a]" />
                                    </div>
                                    <span className="text-xs text-[#999] dark:text-[#666] font-medium">You say:</span>
                                </div>
                                <p className="text-[#111] dark:text-[#f0f0f0] text-sm md:text-base font-medium leading-relaxed italic transition-colors duration-300">
                                    &ldquo;{card.input}&rdquo;
                                </p>
                            </div>

                            {/* Divider with arrow */}
                            <div className="flex items-center gap-3 px-6 py-2">
                                <div className="flex-1 h-px bg-[#eee] dark:bg-[#222]" />
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#f06835] to-[#e85d2a] flex items-center justify-center shadow-md shadow-[#e85d2a]/20 group-hover:scale-110 transition-transform duration-300">
                                    <ArrowRight size={14} className="text-white" />
                                </div>
                                <div className="flex-1 h-px bg-[#eee] dark:bg-[#222]" />
                            </div>

                            {/* AI suggestion */}
                            <div className="p-6 pt-4 flex-1 flex flex-col">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#f06835] to-[#e85d2a] flex items-center justify-center">
                                        <Sparkles size={13} className="text-white" />
                                    </div>
                                    <span className="text-xs text-[#e85d2a] font-medium">AI suggests:</span>
                                </div>
                                <p className="text-[#444] dark:text-[#bbb] text-sm leading-relaxed flex-1 transition-colors duration-300">
                                    {card.suggestion}
                                </p>

                                {/* Tag */}
                                <div className="mt-4 pt-4 border-t border-[#f0f0ea] dark:border-[#1e1e1e]">
                                    <span className="inline-block px-3 py-1 bg-[#f06835]/10 dark:bg-[#f06835]/10 text-[#e85d2a] text-xs font-semibold rounded-full">
                                        {card.tag}
                                    </span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AIDietSection;
