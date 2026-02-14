import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import HomePage from "@/src/views/Home";

export const metadata: Metadata = {
  title: "FitBoost AI — AI-Powered Fitness, Health & Diet Platform",
  description:
    "Transform your fitness journey with FitBoost AI. Get personalized workout plans, smart health insights, and AI-driven diet suggestions tailored to your goals, body, and schedule.",
  keywords: [
    "AI fitness",
    "personalized workout plans",
    "AI diet planner",
    "health tracking",
    "smart fitness app",
    "FitBoost AI",
    "exercise guidance",
    "nutrition AI",
    "workout management",
    "fitness technology",
  ],
  openGraph: {
    title: "FitBoost AI — AI-Powered Fitness & Diet Platform",
    description:
      "Get personalized workout plans, smart health insights, and AI-driven diet suggestions tailored to your goals.",
    type: "website",
    siteName: "FitBoost AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "FitBoost AI — AI-Powered Fitness & Diet Platform",
    description:
      "Get personalized workout plans, smart health insights, and AI-driven diet suggestions tailored to your goals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] overflow-x-hidden transition-colors duration-300">
      <Navbar />
      <HomePage />
    </main>
  );
}
