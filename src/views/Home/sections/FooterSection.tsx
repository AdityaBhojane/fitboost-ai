"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
    { label: "Features", href: "#features" },
    { label: "Training", href: "#training" },
    { label: "Diet AI", href: "#diet" },
] as const;

const FooterSection = () => {
    return (
        <footer
            className="relative w-full bg-[#111] dark:bg-[#080808] overflow-hidden transition-colors duration-300"
            role="contentinfo"
        >
            {/* Top CTA band */}
            <div className="relative z-10 border-b border-[#222]">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-28 text-center">
                    {/* Background glow */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[600px] h-[300px] bg-[#e85d2a]/8 rounded-full blur-[120px]" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="relative z-10"
                    >
                        <h2
                            className="font-display font-medium text-white leading-tight tracking-[-0.02em]"
                            style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
                        >
                            Transform your fitness journey with{" "}
                            <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                                AI-powered precision.
                            </span>
                        </h2>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="mt-8"
                        >
                            <button className="px-8 py-3.5 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-full text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-[#e85d2a]/40 transition-all duration-300 hover:scale-[1.03] cursor-pointer">
                                Start Your Free Trial
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-[#666] text-xs md:text-sm">
                    &copy; {CURRENT_YEAR} FitBoost AI. All rights reserved.
                </p>
                <nav className="flex items-center gap-6" aria-label="Footer navigation">
                    {FOOTER_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-[#666] hover:text-[#e85d2a] text-xs md:text-sm transition-colors duration-200"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </footer>
    );
};

export default FooterSection;
