import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import KeyFigures from "@/components/sections/KeyFigures";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import PerformanceBanner from "@/components/sections/PerformanceBanner";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <KeyFigures />
        <Services />
        <Team />
        <Testimonials />
      </main>
      <Footer />
      <PerformanceBanner />
      <FloatingCTA />
    </>
  );
}
