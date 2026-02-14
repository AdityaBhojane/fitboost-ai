import type { Metadata } from "next";
import ThankYouPage from "@/src/views/ThankYou";

export const metadata: Metadata = {
    title: "Thank You",
    description:
        "Thank you for your interest in FitBoost AI. We'll notify you when our services are available.",
};

export default function ThankYou() {
    return <ThankYouPage />;
}
