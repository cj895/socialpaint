import { useState, useEffect, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Figma,
  Upload,
  Database,
  PenTool,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Download,
  Palette,
  Type,
  Layout,
  Zap,
} from "lucide-react"

const TOTAL_STEPS = 4

const EXTRACTED_COLORS = [
  { name: "Deep Navy", hex: "#1a2744" },
  { name: "Electric Blue", hex: "#3b82f6" },
  { name: "Neon Lime", hex: "#c4f93e" },
  { name: "Warm Gray", hex: "#9ca3af" },
  { name: "Pure White", hex: "#ffffff" },
]

const EXTRACTED_FONTS = [
  { name: "Inter", weight: "Primary - Headings" },
  { name: "DM Sans", weight: "Secondary - Body" },
]

const GENERATION_RESULTS = [
  {
    id: 1,
    title: "Variation A",
    subtitle: "Bold and Dynamic",
    gradient: "from-blue-600 via-indigo-500 to-purple-600",
    accent: "bg-blue-100 text-blue-800",
  },
  {
    id: 2,
    title: "Variation B",
    subtitle: "Clean and Minimal",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    accent: "bg-emerald-100 text-emerald-800",
  },
  {
    id: 3,
    title: "Variation C",
    subtitle: "Warm and Inviting",
    gradient: "from-orange-500 via-rose-500 to-pink-500",
    accent: "bg-orange-100 text-orange-800",
  },
]

function StepIndicator({ currentStep }: { currentStep: number }) {
  const progressValue = (currentStep / TOTAL_STEPS) * 100

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between mb-2 text-sm text-gray-500">
        <span>Step {currentStep} of {TOTAL_STEPS}</span>
        <span>{Math.round(progressValue)}% complete</span>
      </div>
      <Progress value={progressValue} />
      <div className="flex justify-between mt-2">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <div
            key={i}
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-300",
              i + 1 <= currentStep ? "bg-blue-500" : "bg-gray-200"
            )}
          />
        ))}
      </div>
    </div>
  )
}

function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-8 shadow-lg">
        <Sparkles className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Let's Build Your Style DNA
      </h1>
      <p className="text-lg text-gray-600 max-w-lg mb-2">
        Your AI design assistant learns from your existing designs, brand
        guidelines, and creative preferences to generate on-brand content
        every time.
      </p>
      <p className="text-sm text-gray-500 max-w-md mb-10">
        In just a few steps, we will analyze your design patterns and create a
        unique Style DNA profile that powers all your AI-generated designs.
      </p>
      <div className="flex items-center gap-3 text-sm text-gray-400 mb-8">
        <span>0 / {TOTAL_STEPS} steps</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>About 3 minutes</span>
      </div>
      <Button variant="lime" size="xl" onClick={onNext}>
        Get Started
        <ArrowRight className="w-5 h-5 ml-1" />
      </Button>
    </div>
  )
}

interface DesignSource {
  id: string
  label: string
  description: string
  icon: React.ReactNode
  comingSoon?: boolean
  recommended?: boolean
  linkTo?: string
}

const DESIGN_SOURCES: DesignSource[] = [
  {
    id: "figma",
    label: "Install Figma Plugin",
    description: "Sync your Figma files directly for real-time analysis",
    icon: <Figma className="w-5 h-5" />,
    comingSoon: true,
  },
  {
    id: "upload",
    label: "Upload Brand Assets",
    description: "Drag and drop logos, style guides, and design files",
    icon: <Upload className="w-5 h-5" />,
  },
  {
    id: "import",
    label: "Import Design System",
    description: "Connect your existing component library or tokens",
    icon: <Database className="w-5 h-5" />,
  },
  {
    id: "studio",
    label: "Use Design Studio",
    description: "Create designs directly and let AI learn from your style",
    icon: <PenTool className="w-5 h-5" />,
    recommended: true,
    linkTo: "/studio",
  },
]

function StepConnectSources({
  selected,
  onToggle,
  onNext,
  onBack,
}: {
  selected: Set<string>
  onToggle: (id: string) => void
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Connect Your Design Sources
      </h2>
      <p className="text-gray-600 text-center mb-8">
        Choose at least one source so AI can start learning your style.
      </p>

      <div className="grid gap-4 mb-8">
        {DESIGN_SOURCES.map((source) => {
          const isSelected = selected.has(source.id)
          const isDisabled = !!source.comingSoon

          return (
            <Card
              key={source.id}
              className={cn(
                "cursor-pointer transition-all duration-200 hover:shadow-md",
                isSelected && !isDisabled && "ring-2 ring-blue-500 border-blue-500",
                isDisabled && "opacity-60 cursor-not-allowed"
              )}
              onClick={() => !isDisabled && onToggle(source.id)}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                    isSelected && !isDisabled
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600"
                  )}
                >
                  {source.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">
                      {source.label}
                    </span>
                    {source.comingSoon && (
                      <Badge variant="warning">Coming Soon</Badge>
                    )}
                    {source.recommended && (
                      <Badge variant="lime">Recommended</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {source.description}
                  </p>
                </div>
                <div
                  className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                    isSelected && !isDisabled
                      ? "bg-blue-500 border-blue-500"
                      : "border-gray-300"
                  )}
                >
                  {isSelected && !isDisabled && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selected.has("upload") && (
        <Card className="mb-8 border-dashed border-2 border-gray-300 bg-gray-50">
          <CardContent className="flex flex-col items-center justify-center py-10 text-center">
            <Upload className="w-8 h-8 text-gray-400 mb-3" />
            <p className="text-sm font-medium text-gray-700 mb-1">
              Drag and drop files here, or click to browse
            </p>
            <p className="text-xs text-gray-500">
              Supports PNG, SVG, PDF, and Sketch files up to 25MB
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          variant="primary"
          onClick={onNext}
          disabled={selected.size === 0}
        >
          Continue
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  )
}

function StepAnalysis({
  onNext,
  onBack,
}: {
  onNext: () => void
  onBack: () => void
}) {
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [phase, setPhase] = useState<"scanning" | "extracting" | "complete">(
    "scanning"
  )

  useEffect(() => {
    const timer1 = setTimeout(() => setAnalysisProgress(30), 400)
    const timer2 = setTimeout(() => {
      setAnalysisProgress(60)
      setPhase("extracting")
    }, 1200)
    const timer3 = setTimeout(() => {
      setAnalysisProgress(100)
      setPhase("complete")
    }, 2400)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Initial Design Analysis
      </h2>
      <p className="text-gray-600 text-center mb-8">
        AI is scanning your design sources to build your Style DNA.
      </p>

      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center",
                phase === "complete"
                  ? "bg-green-100 text-green-600"
                  : "bg-blue-100 text-blue-600"
              )}
            >
              {phase === "complete" ? (
                <Check className="w-4 h-4" />
              ) : (
                <Zap className="w-4 h-4 animate-pulse" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {phase === "scanning" && "Scanning design patterns..."}
                {phase === "extracting" && "Extracting style elements..."}
                {phase === "complete" && "Analysis complete"}
              </p>
            </div>
          </div>
          <Progress value={analysisProgress} className="mb-3" />
          <p className="text-xs text-gray-500 text-right">
            {analysisProgress}%
          </p>
        </CardContent>
      </Card>

      <div
        className={cn(
          "transition-all duration-500",
          phase === "complete"
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-gray-900">
                Findings
              </span>
            </div>
            <p className="text-sm text-gray-700 mb-6 bg-blue-50 rounded-lg p-3">
              Found 5 primary colors, 2 font families, centered layouts
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Palette className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    Extracted Colors
                  </span>
                </div>
                <div className="flex gap-3">
                  {EXTRACTED_COLORS.map((color) => (
                    <div key={color.hex} className="flex flex-col items-center gap-1">
                      <div
                        className="w-10 h-10 rounded-lg shadow-sm border border-gray-200"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-xs text-gray-500">{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Type className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    Font Families
                  </span>
                </div>
                <div className="flex gap-4">
                  {EXTRACTED_FONTS.map((font) => (
                    <div
                      key={font.name}
                      className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2"
                    >
                      <span className="font-semibold text-sm text-gray-900">
                        {font.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {font.weight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layout className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    Layout Preference
                  </span>
                </div>
                <Badge variant="secondary">Centered / Symmetric</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">
                Style DNA Confidence
              </p>
              <p className="text-xs text-gray-500">
                Create more designs to increase accuracy
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={15} className="w-24" />
              <span className="text-sm font-bold text-blue-600">15%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          variant="primary"
          onClick={onNext}
          disabled={phase !== "complete"}
        >
          Continue
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  )
}

function StepCreateDesign({
  onNext,
  onBack,
}: {
  onNext: () => void
  onBack: () => void
}) {
  const navigate = useNavigate()

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Create Your First Design
      </h2>
      <p className="text-gray-600 text-center mb-8">
        Every design you create in the Studio helps train your AI. The more you
        create, the better it understands your style.
      </p>

      <Card className="mb-6">
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
            <PenTool className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Open Design Studio
          </h3>
          <p className="text-sm text-gray-600 mb-4 max-w-sm">
            Jump into the canvas to create a design. Your AI assistant will
            watch and learn from every choice you make.
          </p>
          <Button
            variant="lime"
            size="lg"
            onClick={() => navigate("/studio")}
          >
            <PenTool className="w-4 h-4 mr-2" />
            Open Design Studio
          </Button>
        </CardContent>
      </Card>

      <Card className="mb-8 bg-blue-50 border-blue-200">
        <CardContent className="p-4 flex items-center gap-3">
          <Zap className="w-5 h-5 text-blue-500 shrink-0" />
          <p className="text-sm text-blue-800">
            Creating a design in the Studio would boost your Style DNA
            confidence to approximately <strong>25%</strong>.
          </p>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onNext}>
            Skip for now
          </Button>
          <Button variant="primary" onClick={onNext}>
            Continue
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function StepFirstGeneration({
  onNext,
  onBack,
}: {
  onNext: () => void
  onBack: () => void
}) {
  const [prompt, setPrompt] = useState(
    "Product launch announcement, professional and exciting"
  )
  const [isGenerating, setIsGenerating] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleGenerate = useCallback(() => {
    setIsGenerating(true)
    const timer = setTimeout(() => {
      setIsGenerating(false)
      setShowResults(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Your First AI Generation
      </h2>
      <p className="text-gray-600 text-center mb-8">
        See your Style DNA in action. Generate your first AI-powered design.
      </p>

      <Card className="mb-6">
        <CardContent className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Design Prompt
          </label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              rows={3}
              placeholder="Describe the design you want to create..."
            />
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              variant="lime"
              size="lg"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
            >
              {isGenerating ? (
                <>
                  <Zap className="w-4 h-4 mr-2 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate with AI
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {isGenerating && (
        <Card className="mb-6 animate-in fade-in duration-300">
          <CardContent className="p-6 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
            </div>
            <p className="text-sm text-gray-600">
              Applying your Style DNA to the generation...
            </p>
            <Progress value={60} className="w-48 mt-3" />
          </CardContent>
        </Card>
      )}

      {showResults && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-3 gap-4 mb-6">
            {GENERATION_RESULTS.map((result) => (
              <Card
                key={result.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div
                  className={cn(
                    "h-40 bg-gradient-to-br flex items-center justify-center",
                    result.gradient
                  )}
                >
                  <Sparkles className="w-8 h-8 text-white/80" />
                </div>
                <CardContent className="p-3">
                  <p className="text-sm font-semibold text-gray-900">
                    {result.title}
                  </p>
                  <p className="text-xs text-gray-500 mb-2">
                    {result.subtitle}
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mb-8 bg-green-50 border-green-200">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-green-800">
                  Your Style DNA is active!
                </p>
                <p className="text-xs text-green-700">
                  Each generation improves your AI's understanding of your brand.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          variant="primary"
          onClick={onNext}
          disabled={!showResults}
        >
          Complete Setup
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  )
}

function CompletionScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showCheck, setShowCheck] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowCheck(true), 300)
    const t2 = setTimeout(() => setShowContent(true), 800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
      <div
        className={cn(
          "w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-8 transition-all duration-700",
          showCheck
            ? "scale-100 opacity-100"
            : "scale-50 opacity-0"
        )}
      >
        <div
          className={cn(
            "w-16 h-16 rounded-full bg-green-500 flex items-center justify-center transition-all duration-500 delay-200",
            showCheck
              ? "scale-100 opacity-100"
              : "scale-0 opacity-0"
          )}
        >
          <Check className="w-8 h-8 text-white" />
        </div>
      </div>

      <div
        className={cn(
          "transition-all duration-500",
          showContent
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4"
        )}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          You're All Set{user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""}!
        </h1>
        <p className="text-lg text-gray-600 max-w-md mb-2">
          Your Style DNA is active! Invite your team to start creating.
        </p>
        <p className="text-sm text-gray-500 max-w-sm mb-10">
          The more you design and generate, the smarter your AI becomes. Head
          to the dashboard to explore everything socialpAInt has to offer.
        </p>

        <Button
          variant="lime"
          size="xl"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
          <ArrowRight className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedSources, setSelectedSources] = useState<Set<string>>(
    new Set()
  )

  const goNext = useCallback(
    () => setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS + 1)),
    []
  )
  const goBack = useCallback(
    () => setCurrentStep((s) => Math.max(s - 1, 0)),
    []
  )

  const toggleSource = useCallback((id: string) => {
    setSelectedSources((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const isWelcome = currentStep === 0
  const isCompletion = currentStep > TOTAL_STEPS

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex flex-col">
      {!isWelcome && !isCompletion && (
        <div className="pt-8 px-4">
          <StepIndicator currentStep={currentStep} />
        </div>
      )}

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {currentStep === 0 && <WelcomeScreen onNext={goNext} />}
        {currentStep === 1 && (
          <StepConnectSources
            selected={selectedSources}
            onToggle={toggleSource}
            onNext={goNext}
            onBack={goBack}
          />
        )}
        {currentStep === 2 && (
          <StepAnalysis onNext={goNext} onBack={goBack} />
        )}
        {currentStep === 3 && (
          <StepCreateDesign onNext={goNext} onBack={goBack} />
        )}
        {currentStep === 4 && (
          <StepFirstGeneration onNext={goNext} onBack={goBack} />
        )}
        {isCompletion && <CompletionScreen />}
      </div>
    </div>
  )
}
