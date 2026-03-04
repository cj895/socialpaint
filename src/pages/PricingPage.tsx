import { useState } from "react"
import { Link } from "react-router-dom"
import { Check, X, Zap, Star, Building2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PlanFeature {
  text: string
  included: boolean
}

interface Plan {
  name: string
  icon: React.ReactNode
  description: string
  monthlyPrice: number | null
  annualPrice: number | null
  customPricing: boolean
  features: PlanFeature[]
  highlighted: boolean
  badge?: string
}

const plans: Plan[] = [
  {
    name: "Starter",
    icon: <Zap className="h-6 w-6" />,
    description: "Perfect for small teams getting started with AI-powered design.",
    monthlyPrice: 29,
    annualPrice: 23,
    customPricing: false,
    highlighted: false,
    features: [
      { text: "1 designer seat", included: true },
      { text: "5 creator seats", included: true },
      { text: "Basic Style DNA (50 designs)", included: true },
      { text: "100 AI generations / month", included: true },
      { text: "Figma plugin", included: true },
      { text: "Email support", included: true },
      { text: "Adobe plugins", included: false },
      { text: "Design system import", included: false },
      { text: "Custom fonts", included: false },
      { text: "API access", included: false },
    ],
  },
  {
    name: "Professional",
    icon: <Star className="h-6 w-6" />,
    description: "For growing teams that need advanced AI design capabilities.",
    monthlyPrice: 99,
    annualPrice: 79,
    customPricing: false,
    highlighted: true,
    badge: "Most Popular",
    features: [
      { text: "5 designer seats", included: true },
      { text: "25 creator seats", included: true },
      { text: "Advanced Style DNA (unlimited)", included: true },
      { text: "1,000 AI generations / month", included: true },
      { text: "Figma + Adobe plugins", included: true },
      { text: "Design system import", included: true },
      { text: "Priority support", included: true },
      { text: "Custom fonts", included: true },
      { text: "API access", included: false },
      { text: "White-label", included: false },
    ],
  },
  {
    name: "Enterprise",
    icon: <Building2 className="h-6 w-6" />,
    description: "For organizations that need full control, security, and scale.",
    monthlyPrice: null,
    annualPrice: null,
    customPricing: true,
    highlighted: false,
    features: [
      { text: "Unlimited seats", included: true },
      { text: "Enterprise Style DNA with version control", included: true },
      { text: "Unlimited AI generations", included: true },
      { text: "Figma + Adobe plugins", included: true },
      { text: "White-label", included: true },
      { text: "API access", included: true },
      { text: "SSO / SAML", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "SLA guarantee", included: true },
      { text: "Custom integrations", included: true },
    ],
  },
]

interface FaqItem {
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    question: "What is Style DNA?",
    answer:
      "Style DNA is socialpAInt's proprietary technology that learns your brand's visual identity -- colors, typography, spacing, layout patterns, and more. It ensures every AI-generated design is on-brand and consistent with your existing design language.",
  },
  {
    question: "How do AI generations work?",
    answer:
      "Each AI generation is a single request to our design AI, such as creating a social media post, banner, or layout variation. Unused generations do not roll over to the next month.",
  },
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes. You can upgrade or downgrade your plan at any time. When upgrading, you will be prorated for the remainder of your billing cycle. When downgrading, the change takes effect at the start of your next billing cycle.",
  },
  {
    question: "What happens when my free trial ends?",
    answer:
      "Your 14-day free trial includes full access to all features of your selected plan. When it ends, you will be prompted to enter payment details to continue. No charges are made during the trial period.",
  },
  {
    question: "What is the difference between designer and creator seats?",
    answer:
      "Designer seats have full access to Style DNA configuration, design system management, and advanced AI generation settings. Creator seats can use the AI tools to generate on-brand content within the guardrails set by designers.",
  },
  {
    question: "Do you offer discounts for nonprofits or education?",
    answer:
      "Yes. We offer special pricing for qualified nonprofit organizations and educational institutions. Contact our sales team for details.",
  },
]

function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-navy-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-white">
                social<span className="text-neon-lime">pAInt</span>
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/10">
                  Home
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="lime" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero / Header Section */}
      <section className="bg-navy-dark pb-24 pt-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-gray-300">
            Start free for 14 days. No credit card required. Scale as your team grows.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !isAnnual ? "text-white" : "text-gray-400"
              )}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              onClick={() => setIsAnnual(!isAnnual)}
              className={cn(
                "relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime focus-visible:ring-offset-2 focus-visible:ring-offset-navy-dark",
                isAnnual ? "bg-neon-lime" : "bg-gray-500"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-5.5 w-5.5 rounded-full bg-white shadow-lg ring-0 transition-transform",
                  isAnnual ? "translate-x-5" : "translate-x-0.5"
                )}
                style={{ height: "22px", width: "22px", marginTop: "0.5px" }}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                isAnnual ? "text-white" : "text-gray-400"
              )}
            >
              Annual
            </span>
            {isAnnual && (
              <Badge variant="lime" className="ml-1">
                Save 20%
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="-mt-16 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-start">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={cn(
                  "relative flex flex-col transition-all duration-300",
                  plan.highlighted
                    ? "border-2 border-blue-bright shadow-xl shadow-blue-bright/10 scale-[1.03] z-10 md:-mt-4 md:mb-[-16px]"
                    : "border border-gray-200 shadow-md hover:shadow-lg"
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="lime" className="px-3 py-1 text-xs font-bold">
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-4 pt-8">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        plan.highlighted
                          ? "bg-blue-bright text-white"
                          : "bg-gray-100 text-gray-600"
                      )}
                    >
                      {plan.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">{plan.description}</p>

                  {/* Price */}
                  <div className="mt-6">
                    {plan.customPricing ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-gray-900">Custom</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-gray-900">
                          ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-sm text-gray-500">/ month</span>
                      </div>
                    )}
                    {!plan.customPricing && isAnnual && (
                      <p className="mt-1 text-xs text-gray-400">
                        Billed annually (${(plan.annualPrice ?? 0) * 12}/yr)
                      </p>
                    )}
                    {!plan.customPricing && !isAnnual && (
                      <p className="mt-1 text-xs text-gray-400">Billed monthly</p>
                    )}
                    {plan.customPricing && (
                      <p className="mt-1 text-xs text-gray-400">
                        Tailored to your organization
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pt-2">
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature.text} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-bright" />
                        ) : (
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-gray-300" />
                        )}
                        <span
                          className={cn(
                            "text-sm",
                            feature.included ? "text-gray-700" : "text-gray-400"
                          )}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6">
                  <Link to="/signup" className="w-full">
                    {plan.highlighted ? (
                      <Button variant="lime" size="lg" className="w-full gap-2">
                        Start Free Trial
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : plan.customPricing ? (
                      <Button variant="outline" size="lg" className="w-full gap-2">
                        Contact Sales
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button variant="primary" size="lg" className="w-full gap-2">
                        Start Free Trial
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Note */}
      <section className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500">
            All plans include a 14-day free trial with full feature access. No credit card
            required to start. Cancel anytime.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-gray-500">
              Everything you need to know about socialpAInt pricing and plans.
            </p>
          </div>

          <div className="mt-12 divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={index} className="py-5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-base font-medium text-gray-900">{faq.question}</span>
                  <span
                    className={cn(
                      "ml-4 shrink-0 text-gray-400 transition-transform duration-200",
                      openFaq === index ? "rotate-45" : "rotate-0"
                    )}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </button>
                {openFaq === index && (
                  <p className="mt-3 text-sm leading-relaxed text-gray-500 animate-fade-in">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-navy-dark py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Ready to transform your design workflow?</h2>
          <p className="mt-4 text-gray-300">
            Join thousands of teams creating on-brand content at scale with socialpAInt.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/signup">
              <Button variant="lime" size="xl" className="gap-2">
                Start Your Free Trial
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/">
              <Button
                variant="ghost"
                size="lg"
                className="text-gray-300 hover:text-white hover:bg-white/10"
              >
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-gray-400">
            &copy; 2026 socialpAInt. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default PricingPage
