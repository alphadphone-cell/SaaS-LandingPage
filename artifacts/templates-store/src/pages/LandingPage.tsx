import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Products } from "@/components/landing/Products";
import { Features } from "@/components/landing/Features";
import { Pricing } from "@/components/landing/Pricing";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { CustomCursor } from "@/components/landing/CustomCursor";
import { LogoMarquee } from "@/components/landing/LogoMarquee";
import { Stats } from "@/components/landing/Stats";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ShaderBackground } from "@/components/landing/ShaderBackground";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export default function LandingPage() {
  useSmoothScroll();

  return (
    <>
      {/* Shader canvas at z-index:0 fixed behind all content */}
      <ShaderBackground />

      {/* Page content elevated above canvas */}
      <div className="relative min-h-screen text-foreground font-sans selection:bg-primary/30" style={{ zIndex: 1 }}>
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <LogoMarquee />
          <HowItWorks />
          <Products />
          <Features />
          <Pricing />
          <Testimonials />
          <Stats />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
