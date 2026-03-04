import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Eye, Download } from 'lucide-react'
import { DEMO_GENERATIONS } from '@/services/demo-data'
import type { GeneratedContent } from '@/types'

function platformLabel(platform: string): string {
  const labels: Record<string, string> = {
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    twitter: 'Twitter/X',
    facebook: 'Facebook',
    story: 'Story',
    custom: 'Custom',
  }
  return labels[platform] || platform
}

function scoreVariant(score: number) {
  if (score >= 90) return 'lime' as const
  if (score >= 80) return 'success' as const
  return 'secondary' as const
}

interface RecentGenerationsProps {
  generations?: GeneratedContent[]
}

export function RecentGenerations({
  generations = DEMO_GENERATIONS,
}: RecentGenerationsProps) {
  const handlePreview = (gen: GeneratedContent) => {
    console.log('Preview generation:', gen.id, gen.headline)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Generations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {generations.slice(0, 6).map((gen) => (
            <button
              key={gen.id}
              type="button"
              onClick={() => handlePreview(gen)}
              className="group cursor-pointer rounded-xl border border-gray-200 overflow-hidden text-left transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
            >
              {/* Color preview with headline overlay */}
              <div
                className="relative flex items-center justify-center p-6"
                style={{
                  backgroundColor: gen.colors.background,
                  minHeight: '140px',
                }}
              >
                {(gen.composition.hasAccentBar as boolean) && (
                  <div
                    className="absolute top-0 left-0 h-1 w-full"
                    style={{ backgroundColor: gen.colors.accent }}
                  />
                )}
                <div className="text-center">
                  <p
                    className="text-lg font-bold leading-tight"
                    style={{ color: gen.colors.accent }}
                  >
                    {gen.headline}
                  </p>
                  <p
                    className="mt-1 text-xs opacity-80"
                    style={{ color: gen.colors.accent }}
                  >
                    {gen.subtext}
                  </p>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                  <Eye className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </div>

              {/* Card footer info */}
              <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-white">
                <Badge variant="secondary" className="text-[10px]">
                  {platformLabel(gen.platform)}
                </Badge>
                <Badge variant={scoreVariant(gen.styleScore)} className="text-[10px]">
                  {gen.styleScore}% match
                </Badge>
                <span className="ml-auto flex items-center gap-1 text-xs text-gray-400">
                  <Download className="h-3 w-3" />
                  {gen.downloadCount}
                </span>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
