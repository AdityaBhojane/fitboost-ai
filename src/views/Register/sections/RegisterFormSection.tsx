"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, User, Lock, Mail, UserCircle } from "lucide-react";

const RegisterFormSection = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const router = useRouter();

    return (
        <section className="relative w-full min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] flex items-center justify-center overflow-hidden transition-colors duration-300">
            {/* Background decorations */}
            <div className="absolute right-[-100px] top-[8%] w-[450px] h-[450px] pointer-events-none">
                <svg viewBox="0 0 450 450" fill="none" className="w-full h-full opacity-[0.1] dark:opacity-[0.05]" aria-hidden="true">
                    <circle cx="350" cy="200" r="200" stroke="#d1d1c7" className="dark:stroke-[#333]" strokeWidth="55" fill="none" />
                </svg>
            </div>
            <div className="absolute left-[-60px] bottom-[8%] w-[300px] h-[300px] pointer-events-none">
                <svg viewBox="0 0 300 300" fill="none" className="w-full h-full opacity-[0.08] dark:opacity-[0.04]" aria-hidden="true">
                    <circle cx="60" cy="150" r="140" stroke="#e0e0d8" className="dark:stroke-[#2a2a2a]" strokeWidth="35" fill="none" />
                </svg>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[450px] h-[450px] bg-[#e85d2a]/5 dark:bg-[#e85d2a]/8 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-[440px] mx-auto px-6 py-12">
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
                            Create Your{" "}
                            <span className="bg-gradient-to-r from-[#f06835] to-[#e85d2a] bg-clip-text text-transparent">
                                Account
                            </span>
                        </h1>
                        <p className="mt-2 text-[#666] dark:text-[#999] text-sm">
                            Start your AI-powered fitness journey today
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={(e) => { e.preventDefault(); router.push("/thank-you"); }} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label htmlFor="register-email" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Email
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <Mail size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="register-email"
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    className="w-full pl-11 pr-4 py-3 bg-[#f5f5f0] dark:bg-[#0a0a0a] border border-[#e0e0d8] dark:border-[#222] rounded-xl text-sm text-[#111] dark:text-[#f0f0f0] placeholder-[#aaa] dark:placeholder-[#555] focus:outline-none focus:border-[#e85d2a] focus:ring-1 focus:ring-[#e85d2a]/30 transition-all duration-200"
                                />
                            </div>
                        </div>

                        {/* Username */}
                        <div>
                            <label htmlFor="register-username" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Username
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <User size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="register-username"
                                    type="text"
                                    placeholder="Choose a username"
                                    autoComplete="username"
                                    className="w-full pl-11 pr-4 py-3 bg-[#f5f5f0] dark:bg-[#0a0a0a] border border-[#e0e0d8] dark:border-[#222] rounded-xl text-sm text-[#111] dark:text-[#f0f0f0] placeholder-[#aaa] dark:placeholder-[#555] focus:outline-none focus:border-[#e85d2a] focus:ring-1 focus:ring-[#e85d2a]/30 transition-all duration-200"
                                />
                            </div>
                        </div>

                        {/* Full Name */}
                        <div>
                            <label htmlFor="register-fullname" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Full Name
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <UserCircle size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="register-fullname"
                                    type="text"
                                    placeholder="Your full name"
                                    autoComplete="name"
                                    className="w-full pl-11 pr-4 py-3 bg-[#f5f5f0] dark:bg-[#0a0a0a] border border-[#e0e0d8] dark:border-[#222] rounded-xl text-sm text-[#111] dark:text-[#f0f0f0] placeholder-[#aaa] dark:placeholder-[#555] focus:outline-none focus:border-[#e85d2a] focus:ring-1 focus:ring-[#e85d2a]/30 transition-all duration-200"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="register-password" className="block text-xs font-medium text-[#666] dark:text-[#999] mb-2 uppercase tracking-wider">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <Lock size={16} className="text-[#aaa] dark:text-[#555]" />
                                </div>
                                <input
                                    id="register-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a strong password"
                                    autoComplete="new-password"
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
                            className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#f06835] to-[#e85d2a] text-white rounded-xl text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-[#e85d2a]/30 transition-all duration-300 cursor-pointer"
                        >
                            Create Account
                        </motion.button>
                    </form>

                    {/* Footer */}
                    <p className="mt-6 text-center text-sm text-[#999] dark:text-[#666]">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-[#e85d2a] font-medium hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default RegisterFormSection;
