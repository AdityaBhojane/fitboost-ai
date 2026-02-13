"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] overflow-hidden transition-colors duration-300">
            {/* Decorative arc shapes on the right */}
            <div className="absolute right-0 top-1/4 w-[500px] h-[500px] pointer-events-none z-0">
                <svg
                    viewBox="0 0 500 500"
                    fill="none"
                    className="w-full h-full opacity-[0.15] dark:opacity-[0.08]"
                >
                    <circle
                        cx="350"
                        cy="250"
                        r="200"
                        stroke="#d1d1c7"
                        className="dark:stroke-[#333]"
                        strokeWidth="60"
                        fill="none"
                    />
                </svg>
            </div>
            <div className="absolute right-[-50px] bottom-[5%] w-[400px] h-[400px] pointer-events-none z-0">
                <svg
                    viewBox="0 0 400 400"
                    fill="none"
                    className="w-full h-full opacity-[0.12] dark:opacity-[0.06]"
                >
                    <circle
                        cx="280"
                        cy="200"
                        r="160"
                        stroke="#e0e0d8"
                        className="dark:stroke-[#2a2a2a]"
                        strokeWidth="50"
                        fill="none"
                    />
                </svg>
            </div>

            {/* Main Content Container */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-28 md:pt-36 pb-12 flex flex-col min-h-screen">
                {/* Hero Content Area */}
                <div className="flex-1 flex flex-col justify-center relative">
                    {/* Small circular badge - top right */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="absolute top-0 right-0 md:right-8 lg:right-16 w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#e85d2a] flex items-center justify-center bg-white/50 dark:bg-white/10"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="w-7 h-7 md:w-8 md:h-8 text-[#e85d2a]"
                        >
                            <path
                                d="M13 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
                                fill="currentColor"
                            />
                            <path
                                d="M6 20l3-7 2 2.5 3-4.5 2 3 2-4"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </motion.div>

                    {/* Large Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-display font-medium text-[#111111] dark:text-[#f0f0f0] leading-[0.92] tracking-[-0.02em] transition-colors duration-300"
                        style={{
                            fontSize: "clamp(3.5rem, 10vw, 10rem)",
                        }}
                    >
                        Fitness &<br />
                        Health Training
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="mt-6 md:mt-8 text-[#666666] dark:text-[#999] text-sm md:text-base max-w-[500px] leading-relaxed transition-colors duration-300"
                    >
                        Strong is the simplest, most intuitive workout tracking
                        experience.
                        <br />
                        Trusted by over 3 million users worldwide.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.7 }}
                        className="mt-8 md:mt-10"
                    >
                        <button className="px-8 py-3.5 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-full text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-[#e85d2a]/30 transition-all duration-300 hover:scale-[1.03] cursor-pointer">
                            Get Started
                        </button>
                    </motion.div>
                </div>

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="relative z-20 flex items-center gap-8 md:gap-12 pt-8 pb-6 border-t border-[#ddd] dark:border-[#222] transition-colors duration-300"
                >
                    <div>
                        <span className="text-2xl md:text-3xl font-bold text-[#111] dark:text-[#f0f0f0] transition-colors duration-300">
                            3.2k
                        </span>
                        <p className="text-xs md:text-sm text-[#999] dark:text-[#666] mt-1">
                            Happy User
                        </p>
                    </div>
                    <div>
                        <span className="text-2xl md:text-3xl font-bold text-[#111] dark:text-[#f0f0f0] transition-colors duration-300">
                            350k
                        </span>
                        <p className="text-xs md:text-sm text-[#999] dark:text-[#666] mt-1">
                            Running Track
                        </p>
                    </div>
                    <div>
                        <span className="text-2xl md:text-3xl font-bold text-[#111] dark:text-[#f0f0f0] transition-colors duration-300">
                            100+
                        </span>
                        <p className="text-xs md:text-sm text-[#999] dark:text-[#666] mt-1">
                            Workout Type
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
