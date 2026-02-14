import type { Metadata } from "next";
import RegisterPage from "@/src/views/Register";

export const metadata: Metadata = {
    title: "Create Account",
    description:
        "Create your FitBoost AI account and start your AI-powered fitness journey with personalized workouts, health tracking, and smart diet plans.",
};

export default function Register() {
    return <RegisterPage />;
}
