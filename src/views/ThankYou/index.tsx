"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";

const ThankYouPage = () => {
    return (
        <section className="relative w-full min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] flex items-center justify-center overflow-hidden transition-colors duration-300">
            {/* Background decorations */}
            <div className="absolute left-[-100px] top-[10%] w-[400px] h-[400px] pointer-events-none">
                <svg viewBox="0 0 400 400" fill="none" className="w-full h-full opacity-[0.1] dark:opacity-[0.05]" aria-hidden="true">
                    <circle cx="100" cy="200" r="180" stroke="#d1d1c7" className="dark:stroke-[#333]" strokeWidth="50" fill="none" />
                </svg>
            </div>
            <div className="absolute right-[-80px] bottom-[5%] w-[350px] h-[350px] pointer-events-none">
                <svg viewBox="0 0 350 350" fill="none" className="w-full h-full opacity-[0.08] dark:opacity-[0.04]" aria-hidden="true">
                    <circle cx="250" cy="150" r="150" stroke="#e0e0d8" className="dark:stroke-[#2a2a2a]" strokeWidth="40" fill="none" />
                </svg>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[400px] h-[400px] bg-[#e85d2a]/5 dark:bg-[#e85d2a]/8 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-[500px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="bg-white dark:bg-[#111] rounded-2xl border border-[#eee] dark:border-[#1e1e1e] p-8 md:p-12 shadow-xl shadow-black/5 dark:shadow-black/20 text-center"
                >
                    {/* Animated icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        className="mx-auto mb-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#f06835] to-[#e85d2a] flex items-center justify-center"
                    >
                        <Heart size={28} className="text-white" fill="white" />
                    </motion.div>

                    {/* Heading */}
                    <h1
                        className="font-display font-medium text-[#111] dark:text-[#f0f0f0] tracking-[-0.02em] transition-colors duration-300"
                        style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)" }}
                    >
                        Thank You for Your{" "}
                        <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                            Interest!
                        </span>
                    </h1>

                    {/* Message */}
                    <p className="mt-4 text-[#666] dark:text-[#999] text-sm leading-relaxed max-w-[360px] mx-auto">
                        We&apos;re working hard to bring FitBoost AI to you. We&apos;ll let you know as soon as our service is available. Stay tuned!
                    </p>

                    {/* Status badge */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f06835]/10 dark:bg-[#e85d2a]/10 border border-[#f06835]/20 dark:border-[#e85d2a]/20"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#e85d2a] animate-pulse" />
                        <span className="text-xs font-medium text-[#e85d2a]">Under Development</span>
                    </motion.div>

                    {/* Back link */}
                    <div className="mt-8">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm text-[#999] dark:text-[#666] hover:text-[#e85d2a] dark:hover:text-[#e85d2a] transition-colors"
                        >
                            <ArrowLeft size={14} />
                            Back to Home
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ThankYouPage;
