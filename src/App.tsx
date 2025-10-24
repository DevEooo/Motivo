import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { FeaturedCars } from "./components/FeaturedCars";
import { HowItWorks } from "./components/HowItWorks";
import { Features } from "./components/Features";
import { AboutSection } from "./components/AboutSection";
import { Testimonials } from "./components/Testimonials";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Background overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-5"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1513563326940-e76e4641069e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG5pZ2h0fGVufDF8fHx8MTc2MTMxMzQyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10">
        <Navigation />
        
        <main>
          <HeroSection />
          <FeaturedCars />
          <HowItWorks />
          <Features />
          <AboutSection />
          <Testimonials />
          <CTASection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
