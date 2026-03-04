import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Palette, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-navy-dark">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background:
            "linear-gradient(135deg, #001B42 0%, #00328F 30%, #2563EB 60%, #00328F 80%, #001B42 100%)",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-[10%] animate-float opacity-20">
        <Palette className="h-16 w-16 text-neon-lime" />
      </div>
      <div
        className={cn("absolute top-40 right-[15%] animate-float opacity-15")}
        style={{ animationDelay: "2s" }}
      >
        <Layers className="h-20 w-20 text-blue-bright" />
      </div>
      <div
        className="absolute bottom-32 left-[20%] animate-float opacity-20"
        style={{ animationDelay: "4s" }}
      >
        <Sparkles className="h-14 w-14 text-neon-lime" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-blue-bright/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-neon-lime/5 blur-3xl" />
      <div className="absolute top-1/2 right-1/3 h-48 w-48 rounded-full bg-navy/30 blur-2xl" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <div className="animate-fade-in mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-neon-lime" />
            <span className="text-sm font-medium text-white/80">
              AI-Powered Brand Design Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-slide-up mb-6 text-5xl leading-tight font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            AI That Learns{" "}
            <span className="bg-gradient-to-r from-neon-lime to-blue-bright bg-clip-text text-transparent">
              Your Brand
            </span>
            ,<br />
            Not Templates
          </h1>

          {/* Description */}
          <p
            className={cn("animate-slide-up mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl")}
            style={{ animationDelay: "0.15s" }}
          >
            socialpAInt observes how your designers work, extracts your unique
            style DNA, and generates on-brand content that looks like your team
            made it.
          </p>

          {/* CTAs */}
          <div
            className={cn("animate-slide-up flex flex-col items-center justify-center gap-4 sm:flex-row")}
            style={{ animationDelay: "0.3s" }}
          >
            <Button variant="lime" size="xl" asChild>
              <Link to="/signup">
                Start Free Trial
                <ArrowRight className="ml-1 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/pricing">See Pricing</Link>
            </Button>
          </div>

          {/* Stats row */}
          <div
            className={cn("animate-fade-in mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3")}
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { value: "10x", label: "Faster Content Creation" },
              { value: "98%", label: "Brand Consistency Score" },
              { value: "500+", label: "Design Teams Trust Us" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-neon-lime">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

export default Hero;
