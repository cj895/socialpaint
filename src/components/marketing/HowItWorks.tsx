import { Globe, Eye, Dna, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    icon: Globe,
    title: "Connect Sources",
    description:
      "Link your design tools, brand assets, and existing content. socialpAInt integrates seamlessly with Figma, Adobe Creative Suite, Canva, and more.",
    accent: "bg-blue-bright",
    iconBg: "bg-blue-bright/10",
    iconColor: "text-blue-bright",
  },
  {
    number: "02",
    icon: Eye,
    title: "AI Observes",
    description:
      "Our AI silently watches your designers at work, analyzing thousands of micro-decisions around color, layout, typography, and visual hierarchy.",
    accent: "bg-navy",
    iconBg: "bg-navy/10",
    iconColor: "text-navy",
  },
  {
    number: "03",
    icon: Dna,
    title: "Style DNA Builds",
    description:
      "Over time, a comprehensive Style DNA profile emerges, a living blueprint of your brand that captures creative intuition, not just rules.",
    accent: "bg-neon-lime",
    iconBg: "bg-neon-lime/10",
    iconColor: "text-navy-dark",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Generate Content",
    description:
      "Start generating on-brand social posts, ads, presentations, and more. Every output matches your brand DNA perfectly, in seconds.",
    accent: "bg-blue-bright",
    iconBg: "bg-blue-bright/10",
    iconColor: "text-blue-bright",
  },
];

function HowItWorks() {
  return (
    <section className="bg-gray-50 py-24 sm:py-32" id="how-it-works">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-bright uppercase">
            Step by Step
          </p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-navy-dark sm:text-5xl">
            From Setup to{" "}
            <span className="text-blue-bright">On-Brand Content</span>
          </h2>
          <p className="text-lg leading-relaxed text-gray-500">
            Get started in minutes. Our AI learns continuously, getting
            better with every design your team creates.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connector arrow (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="absolute top-12 -right-4 z-10 hidden lg:block">
                  <ArrowRight className="h-6 w-6 text-gray-300" />
                </div>
              )}

              <div
                className={cn(
                  "animate-slide-up group relative flex h-full flex-col rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                )}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Step number */}
                <span className="mb-4 text-sm font-bold text-gray-300">
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className={cn(
                    "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                    step.iconBg,
                  )}
                >
                  <step.icon className={cn("h-6 w-6", step.iconColor)} />
                </div>

                {/* Accent bar */}
                <div
                  className={cn("mb-4 h-1 w-10 rounded-full", step.accent)}
                />

                {/* Content */}
                <h3 className="mb-2 text-lg font-bold text-navy-dark">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
