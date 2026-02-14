import type { Metadata } from "next";
import LoginPage from "@/src/views/Login";

export const metadata: Metadata = {
    title: "Sign In",
    description:
        "Sign in to FitBoost AI to access your personalized workout plans, AI-driven diet suggestions, and health tracking dashboard.",
};

export default function Login() {
    return <LoginPage />;
}
