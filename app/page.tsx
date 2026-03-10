import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { TypePreview } from "@/components/type-preview";
import { CentersPreview } from "@/components/centers-preview";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TypePreview />
      <CentersPreview />
      <Footer />
    </main>
  );
}
