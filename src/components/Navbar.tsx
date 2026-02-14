"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";

const NAV_LINKS = [
    { href: "#hero", label: "Home", active: true },
    { href: "#features", label: "Features", active: false },
    { href: "#training", label: "Training", active: false },
    { href: "#diet", label: "Diet AI", active: false },
] as const;

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isDark, setIsDark] = React.useState(false);

    React.useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
            setIsDark(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        if (!isDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#111]/80 backdrop-blur-md border-b border-[#eee] dark:border-[#222] transition-colors duration-300">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
                <div className="flex items-center">
                    <Image
                        src={"/logo.png"}
                        alt="FitBoost AI - AI-Powered Fitness Platform"
                        width={200}
                        height={80}
                        className="h-12 md:h-16 w-auto border-0 outline-none"
                        priority
                    />
                </div>

                {/* Desktop Links + Theme Toggle */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-sm font-medium transition-colors ${link.active
                                ? "text-[#111] dark:text-white border-b-2 border-[#111] dark:border-white pb-0.5"
                                : "text-[#666] dark:text-[#aaa] hover:text-[#111] dark:hover:text-white"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[#f0f0ea] dark:bg-[#222] hover:bg-[#e5e5dd] dark:hover:bg-[#333] transition-colors cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: isDark ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {isDark ? (
                                <Moon size={18} className="text-[#e85d2a]" />
                            ) : (
                                <Sun size={18} className="text-[#e85d2a]" />
                            )}
                        </motion.div>
                    </button>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-3 ml-2 pl-4 border-l border-[#e0e0d8] dark:border-[#222]">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-[#666] dark:text-[#aaa] hover:text-[#111] dark:hover:text-white transition-colors"
                        >
                            Log In
                        </Link>
                        <Link
                            href="/register"
                            className="px-5 py-2 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-full text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-[#e85d2a]/30 transition-all duration-300 hover:scale-[1.03]"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>

                {/* Mobile: Theme Toggle + Menu */}
                <div className="md:hidden flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#f0f0ea] dark:bg-[#222] cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        {isDark ? (
                            <Moon size={16} className="text-[#e85d2a]" />
                        ) : (
                            <Sun size={16} className="text-[#e85d2a]" />
                        )}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-[#111] dark:text-white p-1 cursor-pointer"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white dark:bg-[#111] border-t border-[#eee] dark:border-[#222] px-6 py-4 flex flex-col gap-3 transition-colors"
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-sm font-medium py-2 ${link.active
                                ? "text-[#111] dark:text-white"
                                : "text-[#666] dark:text-[#aaa]"
                                }`}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Auth Buttons */}
                    <div className="flex flex-col gap-2 pt-3 mt-2 border-t border-[#eee] dark:border-[#222]">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-[#666] dark:text-[#aaa] py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            Log In
                        </Link>
                        <Link
                            href="/register"
                            className="text-center px-5 py-2.5 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-full text-sm font-semibold tracking-wide"
                            onClick={() => setIsOpen(false)}
                        >
                            Sign Up
                        </Link>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
