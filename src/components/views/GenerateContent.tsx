import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { generateContent, getTemplatePrompts } from '@/services/ai-service'
import { useStyleDNA } from '@/hooks/useStyleDNA'
import { cn } from '@/lib/utils'
import type { GeneratedContent, Platform } from '@/types'
import { PLATFORMS } from '@/types'
import { DEMO_GENERATIONS } from '@/services/demo-data'
import {
  Sparkles,
  Send,
  Rocket,
  Tag,
  Calendar,
  Quote,
  Users,
  Share2,
  Download,
  Heart,
  PenTool,
  ChevronDown,
  ChevronUp,
  Loader2,
  History,
  Zap,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Smartphone,
  Image,
} from 'lucide-react'

const TEMPLATE_ICONS: Record<string, React.ReactNode> = {
  rocket: <Rocket className="h-5 w-5" />,
  tag: <Tag className="h-5 w-5" />,
  calendar: <Calendar className="h-5 w-5" />,
  quote: <Quote className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  share: <Share2 className="h-5 w-5" />,
}

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  instagram: <Instagram className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  twitter: <Twitter className="h-4 w-4" />,
  facebook: <Facebook className="h-4 w-4" />,
  story: <Smartphone className="h-4 w-4" />,
  custom: <Image className="h-4 w-4" />,
}

const VARIATION_LABELS = ['Primary', 'Alternative', 'Creative']

const TEMPLATE_DESCRIPTIONS: Record<string, string> = {
  'Product Launch': 'Announce new products with impact',
  'Sale Promotion': 'Drive urgency and conversions',
  'Event Invitation': 'Invite attendees with style',
  'Customer Testimonial': 'Showcase authentic stories',
  'Team Update': 'Keep your team informed',
  'Social Media': 'Create scroll-stopping posts',
}

type Audience = 'b2b' | 'b2c' | 'internal'
type Tone = 'professional' | 'casual' | 'bold' | 'minimal'
type ActiveTab = 'generate' | 'history'

export default function GenerateContent() {
  const { profile, confidenceLabel } = useStyleDNA()
  const templateScrollRef = useRef<HTMLDivElement>(null)

  const [prompt, setPrompt] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('instagram')
  const [styleIntensity, setStyleIntensity] = useState(80)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GeneratedContent[]>([])
  const [activeTab, setActiveTab] = useState<ActiveTab>('generate')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [audience, setAudience] = useState<Audience>('b2c')
  const [tone, setTone] = useState<Tone>('professional')
  const [variationCount, setVariationCount] = useState(3)
  const [brandElements, setBrandElements] = useState({
    logo: true,
    tagline: false,
    cta: true,
  })
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const templates = getTemplatePrompts()

  function handleTemplateClick(templatePrompt: string) {
    setPrompt(templatePrompt)
  }

  async function handleGenerate() {
    if (!prompt.trim() || isGenerating) return
    setIsGenerating(true)
    setResults([])
    try {
      const generated = await generateContent({
        prompt: prompt.trim(),
        platform: selectedPlatform,
        styleDNA: profile,
        styleIntensity,
        tone,
        audience,
        count: variationCount,
      })
      setResults(generated)
    } catch {
      // generation failed silently
    } finally {
      setIsGenerating(false)
    }
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function getScoreBadgeVariant(score: number) {
    if (score >= 90) return 'success' as const
    if (score >= 75) return 'lime' as const
    return 'warning' as const
  }

  function renderPreviewCard(item: GeneratedContent, index: number) {
    const label = VARIATION_LABELS[index] || `Variation ${index + 1}`
    return (
      <Card key={item.id} className="overflow-hidden">
        {/* Colored preview */}
        <div
          className="relative flex flex-col items-center justify-center p-8 min-h-[200px]"
          style={{ backgroundColor: item.colors.background }}
        >
          {(item.composition?.hasAccentBar as boolean) && (
            <div
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{ backgroundColor: item.colors.accent }}
            />
          )}
          <h3
            className="text-xl font-bold text-center mb-2"
            style={{ color: item.colors.accent }}
          >
            {item.headline}
          </h3>
          <p
            className="text-sm text-center opacity-90 max-w-[280px]"
            style={{ color: item.colors.secondary !== item.colors.background ? item.colors.secondary : '#ffffff' }}
          >
            {item.subtext}
          </p>
        </div>

        <CardContent className="p-4 space-y-3">
          {/* Label and score */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">{label}</span>
            <Badge variant={getScoreBadgeVariant(item.styleScore)}>
              {item.styleScore}% match
            </Badge>
          </div>

          {/* Design notes */}
          <p className="text-xs text-gray-500 leading-relaxed">{item.designNotes}</p>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <Button variant="outline" size="sm" className="flex-1 gap-1.5">
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="flex-1 gap-1.5" asChild>
              <a href="/studio">
                <PenTool className="h-3.5 w-3.5" />
                Edit in Studio
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'shrink-0',
                favorites.has(item.id) && 'text-red-500'
              )}
              onClick={() => toggleFavorite(item.id)}
            >
              <Heart
                className={cn('h-4 w-4', favorites.has(item.id) && 'fill-current')}
              />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-blue-600" />
          Generate On-Brand Content
        </h1>
        <p className="mt-1 text-gray-500">
          Describe what you need and let AI create branded content that matches your Style DNA.
        </p>
      </div>

      {/* Tab toggle */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-md transition-colors',
            activeTab === 'generate'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          )}
          onClick={() => setActiveTab('generate')}
        >
          <span className="flex items-center gap-1.5">
            <Zap className="h-4 w-4" />
            New Generation
          </span>
        </button>
        <button
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-md transition-colors',
            activeTab === 'history'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          )}
          onClick={() => setActiveTab('history')}
        >
          <span className="flex items-center gap-1.5">
            <History className="h-4 w-4" />
            History
          </span>
        </button>
      </div>

      {activeTab === 'generate' ? (
        <>
          {/* Template Library */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Quick Templates</h2>
            <div
              ref={templateScrollRef}
              className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin"
            >
              {templates.map((tpl) => (
                <button
                  key={tpl.name}
                  onClick={() => handleTemplateClick(tpl.prompt)}
                  className={cn(
                    'flex-shrink-0 flex items-start gap-3 p-3 rounded-lg border border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50 transition-colors text-left w-[200px]',
                    prompt === tpl.prompt && 'border-blue-400 bg-blue-50/70'
                  )}
                >
                  <div className="mt-0.5 text-blue-600 shrink-0">
                    {TEMPLATE_ICONS[tpl.icon] || <Sparkles className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{tpl.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {TEMPLATE_DESCRIPTIONS[tpl.name] || tpl.prompt}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main content area: left + right */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left side - Prompt and Controls (60%) */}
            <div className="lg:col-span-3 space-y-5">
              {/* Prompt textarea */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Describe the content you want to create
                </label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g., Create a product launch announcement for our new AI design tool, targeting creative professionals..."
                  className="min-h-[120px] resize-y"
                />
              </div>

              {/* Platform selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Platform
                </label>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(PLATFORMS) as Platform[])
                    .filter((p) => p !== 'custom')
                    .map((platform) => (
                      <button
                        key={platform}
                        onClick={() => setSelectedPlatform(platform)}
                        className={cn(
                          'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors',
                          selectedPlatform === platform
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                        )}
                      >
                        {PLATFORM_ICONS[platform]}
                        {PLATFORMS[platform].name}
                      </button>
                    ))}
                </div>
              </div>

              {/* Style DNA intensity */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Style DNA Intensity
                  </label>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      Confidence: {confidenceLabel}
                    </Badge>
                    <span className="text-sm font-semibold text-blue-600">
                      {styleIntensity}%
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={styleIntensity}
                  onChange={(e) => setStyleIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>More Creative</span>
                  <span>More On-Brand</span>
                </div>
              </div>

              {/* Advanced Controls */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors rounded-lg"
                >
                  <span>Advanced Controls</span>
                  {showAdvanced ? (
                    <ChevronUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  )}
                </button>
                {showAdvanced && (
                  <div className="px-4 pb-4 space-y-4 border-t border-gray-100 pt-4">
                    {/* Target Audience */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Audience
                      </label>
                      <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                        {(['b2b', 'b2c', 'internal'] as Audience[]).map((a) => (
                          <button
                            key={a}
                            onClick={() => setAudience(a)}
                            className={cn(
                              'flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                              audience === a
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            )}
                          >
                            {a.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tone
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(['professional', 'casual', 'bold', 'minimal'] as Tone[]).map((t) => (
                          <button
                            key={t}
                            onClick={() => setTone(t)}
                            className={cn(
                              'px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors capitalize',
                              tone === t
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Variation Count */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Variations
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3].map((n) => (
                          <button
                            key={n}
                            onClick={() => setVariationCount(n)}
                            className={cn(
                              'w-10 h-10 rounded-lg border text-sm font-medium transition-colors',
                              variationCount === n
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            )}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Brand Elements */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Include Brand Elements
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {([
                          { key: 'logo' as const, label: 'Logo' },
                          { key: 'tagline' as const, label: 'Tagline' },
                          { key: 'cta' as const, label: 'CTA Button' },
                        ]).map(({ key, label }) => (
                          <label
                            key={key}
                            className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={brandElements[key]}
                              onChange={(e) =>
                                setBrandElements((prev) => ({
                                  ...prev,
                                  [key]: e.target.checked,
                                }))
                              }
                              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Generate Button */}
              <Button
                variant="lime"
                size="xl"
                className="w-full gap-2"
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating on-brand content...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate with AI
                  </>
                )}
              </Button>
            </div>

            {/* Right side - Results Panel (40%) */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-sm font-semibold text-gray-700">Results</h2>

              {isGenerating ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
                    <div className="relative">
                      <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                      <Sparkles className="h-4 w-4 text-yellow-500 absolute -top-1 -right-1" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-700">
                        Creating your content...
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Analyzing Style DNA and generating {variationCount} variation{variationCount > 1 ? 's' : ''}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : results.length > 0 ? (
                <>
                  <div className="space-y-4">
                    {results.map((item, idx) => renderPreviewCard(item, idx))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full gap-2 mt-2"
                    onClick={handleGenerate}
                  >
                    <Send className="h-4 w-4" />
                    Regenerate
                  </Button>
                </>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                    <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Enter a prompt to generate on-brand content
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Choose a template or write your own description
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </>
      ) : (
        /* History Tab */
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Generation History</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {DEMO_GENERATIONS.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                {/* Compact preview */}
                <div
                  className="relative flex flex-col items-center justify-center p-6 min-h-[140px]"
                  style={{ backgroundColor: item.colors.background }}
                >
                  {(item.composition?.hasAccentBar as boolean) && (
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: item.colors.accent }}
                    />
                  )}
                  <h3
                    className="text-base font-bold text-center"
                    style={{ color: item.colors.accent }}
                  >
                    {item.headline}
                  </h3>
                  <p
                    className="text-xs text-center mt-1 opacity-80 max-w-[220px]"
                    style={{
                      color:
                        item.colors.secondary !== item.colors.background
                          ? item.colors.secondary
                          : '#ffffff',
                    }}
                  >
                    {item.subtext}
                  </p>
                </div>

                <CardContent className="p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 truncate max-w-[140px]">
                      {item.prompt}
                    </span>
                    <Badge variant={getScoreBadgeVariant(item.styleScore)} className="text-[10px] px-1.5">
                      {item.styleScore}%
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="capitalize">{item.platform}</span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <Button variant="outline" size="sm" className="flex-1 gap-1 text-xs h-7">
                      <Download className="h-3 w-3" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-1 text-xs h-7" asChild>
                      <a href="/studio">
                        <PenTool className="h-3 w-3" />
                        Edit
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        'h-7 w-7 shrink-0',
                        favorites.has(item.id) && 'text-red-500'
                      )}
                      onClick={() => toggleFavorite(item.id)}
                    >
                      <Heart
                        className={cn('h-3.5 w-3.5', favorites.has(item.id) && 'fill-current')}
                      />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
