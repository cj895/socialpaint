import { Eye, Dna, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Eye,
    title: "Observes Designers",
    description:
      "Our AI watches how your design team works in real-time, learning the nuances of color choices, typography pairings, spacing preferences, and compositional patterns that make your brand unique.",
    gradient: "from-blue-bright to-navy",
    iconColor: "text-blue-bright",
    bgAccent: "bg-blue-bright/10",
  },
  {
    icon: Dna,
    title: "Builds Style DNA",
    description:
      "From thousands of micro-decisions, socialpAInt constructs a living Style DNA profile. It captures not just rules, but the creative intuition behind your brand, the feel that no style guide can document.",
    gradient: "from-neon-lime to-blue-bright",
    iconColor: "text-neon-lime",
    bgAccent: "bg-neon-lime/10",
  },
  {
    icon: Sparkles,
    title: "Generates On-Brand",
    description:
      "Every piece of content is infused with your brand essence. Social posts, ad creatives, presentations, all generated in seconds and indistinguishable from work your own team would produce.",
    gradient: "from-navy to-neon-lime",
    iconColor: "text-neon-lime",
    bgAccent: "bg-navy/10",
  },
];

function Features() {
  return (
    <section className="bg-white py-24 sm:py-32" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-bright uppercase">
            How It Works
          </p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-navy-dark sm:text-5xl">
            Your Brand DNA,{" "}
            <span className="text-blue-bright">Decoded by AI</span>
          </h2>
          <p className="text-lg leading-relaxed text-gray-500">
            Three powerful capabilities that transform how your team creates
            content, from observation to generation.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "animate-slide-up group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
              )}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Gradient top bar */}
              <div
                className={cn(
                  "absolute top-0 right-4 left-4 h-1 rounded-b-full bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                  feature.gradient,
                )}
              />

              {/* Icon */}
              <div
                className={cn(
                  "mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                  feature.bgAccent,
                )}
              >
                <feature.icon className={cn("h-7 w-7", feature.iconColor)} />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-bold text-navy-dark">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-gray-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
