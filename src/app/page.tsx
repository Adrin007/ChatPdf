import { FeaturesSection } from "./components/fearures";
import { HeroSection } from "./components/hero_section";
import { HowItWorks } from "./components/how_it_works";
import { Navbar } from "./components/navbar";
import { PricingSection } from "./components/pricing";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white/50 font-recursive">
      <Navbar />
      <HeroSection />
      <HowItWorks/>
      <FeaturesSection/>
      <PricingSection/>
      <Footer/>
    </div>
  );
}
