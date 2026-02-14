"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, User, Lock } from "lucide-react";

const LoginFormSection = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const router = useRouter();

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

            {/* Glow effect behind card */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[400px] h-[400px] bg-[#e85d2a]/5 dark:bg-[#e85d2a]/8 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-[440px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="bg-white dark:bg-[#111] rounded-2xl border border-[#eee] dark:border-[#1e1e1e] p-8 md:p-10 shadow-xl shadow-black/5 dark:shadow-black/20"
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1
                            className="font-display font-medium text-[#111] dark:text-[#f0f0f0] tracking-[-0.02em] transition-colors duration-300"
                            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)" }}
                        >
                            Welcome{" "}
                            <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                                Back
                            </span>
                        </h1>
                        <p className="mt-2 text-[#666] dark:text-[#999] text-sm">
                            Sign in to continue your fitness journey
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={(e) => { e.preventDefault(); router.push("/thank-you"); }} className="space-y-5">
                        {/* Username */}
                        <div>
                            <label htmlFor="login-username" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Username
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <User size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="login-username"
                                    type="text"
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    className="w-full pl-11 pr-4 py-3 bg-[#f5f5f0] dark:bg-[#0a0a0a] border border-[#e0e0d8] dark:border-[#222] rounded-xl text-sm text-[#111] dark:text-[#f0f0f0] placeholder-[#aaa] dark:placeholder-[#555] focus:outline-none focus:border-[#e85d2a] focus:ring-1 focus:ring-[#e85d2a]/30 transition-all duration-200"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="login-password" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <Lock size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="w-full pl-11 pr-12 py-3 bg-[#f5f5f0] dark:bg-[#0a0a0a] border border-[#e0e0d8] dark:border-[#222] rounded-xl text-sm text-[#111] dark:text-[#f0f0f0] placeholder-[#aaa] dark:placeholder-[#555] focus:outline-none focus:border-[#e85d2a] focus:ring-1 focus:ring-[#e85d2a]/30 transition-all duration-200"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#aaa] dark:text-[#555] hover:text-[#e85d2a] transition-colors cursor-pointer"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-xl text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-[#e85d2a]/30 transition-all duration-300 cursor-pointer"
                        >
                            Sign In
                        </motion.button>
                    </form>

                    {/* Footer */}
                    <p className="mt-6 text-center text-sm text-[#999] dark:text-[#666]">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/register"
                            className="text-[#e85d2a] font-medium hover:underline"
                        >
                            Create one
                        </Link>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default LoginFormSection;
