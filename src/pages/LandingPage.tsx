import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import HowItWorks from "@/components/marketing/HowItWorks";
import SocialProof from "@/components/marketing/SocialProof";
import Footer from "@/components/marketing/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <HowItWorks />
      <SocialProof />
      <Footer />
    </div>
  );
}

export default LandingPage;
