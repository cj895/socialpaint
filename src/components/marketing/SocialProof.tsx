import { Zap, Shield, Users, BarChart3, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const companies = [
  { name: "NovaTech", icon: Zap },
  { name: "ShieldCorp", icon: Shield },
  { name: "CrowdWave", icon: Users },
  { name: "MetricFlow", icon: BarChart3 },
  { name: "NovaTech Labs", icon: Zap },
  { name: "ShieldAI", icon: Shield },
];

const testimonials = [
  {
    quote:
      "socialpAInt cut our content production time by 80%. The AI genuinely understands our brand in a way no other tool has come close to achieving.",
    name: "Sarah Chen",
    role: "Head of Design",
    company: "NovaTech",
  },
  {
    quote:
      "We used to spend hours ensuring brand consistency across channels. Now socialpAInt does it automatically, and the quality is remarkable.",
    name: "Marcus Rivera",
    role: "Creative Director",
    company: "CrowdWave",
  },
  {
    quote:
      "The Style DNA feature is a game-changer. It captured our brand nuances that even our own style guide missed. Absolutely essential for scaling teams.",
    name: "Emily Nakamura",
    role: "VP of Marketing",
    company: "MetricFlow",
  },
];

const stats = [
  { value: "10,000+", label: "Designs Generated Daily" },
  { value: "500+", label: "Design Teams" },
  { value: "98%", label: "Brand Accuracy" },
  { value: "4.9/5", label: "Customer Rating" },
];

function SocialProof() {
  return (
    <section className="bg-white py-24 sm:py-32" id="social-proof">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trusted by section */}
        <div className="mb-20 text-center">
          <p className="mb-8 text-sm font-semibold tracking-widest text-gray-400 uppercase">
            Trusted by Leading Design Teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {companies.map((company) => (
              <div
                key={company.name}
                className="flex items-center gap-2 text-gray-300 transition-colors duration-200 hover:text-gray-500"
              >
                <company.icon className="h-5 w-5" />
                <span className="text-lg font-bold tracking-wide">
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats banner */}
        <div className="mb-20 rounded-2xl bg-navy-dark p-8 sm:p-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-neon-lime sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Section header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-bright uppercase">
            Testimonials
          </p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-navy-dark sm:text-5xl">
            Loved by{" "}
            <span className="text-blue-bright">Design Teams Everywhere</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={cn(
                "animate-slide-up group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Stars rendered with Check icons */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Check
                    key={i}
                    className="h-4 w-4 rounded-full bg-neon-lime/20 p-0.5 text-navy-dark"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 leading-relaxed text-gray-600">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-dark text-sm font-bold text-neon-lime">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy-dark">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SocialProof;
