import { HeroSection } from "@/components/landing/HeroSection";
import { DimensionesGrid } from "@/components/landing/DimensionesGrid";
import { StatsBar } from "@/components/landing/StatsBar";

export default function HomePage() {
  return (
    <main className="min-h-screen" role="main">
      <HeroSection />
      <DimensionesGrid />
      <StatsBar />
    </main>
  );
}
