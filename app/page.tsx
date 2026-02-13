import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] overflow-x-hidden transition-colors duration-300">
      <Navbar />
      <Hero />
    </main>
  );
}
