import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Palette, Type, Layout, Grid3x3, ArrowRight } from 'lucide-react'
import { DEMO_STATS } from '@/services/demo-data'

function getConfidenceLabel(score: number): string {
  if (score >= 90) return 'Expert'
  if (score >= 75) return 'Advanced'
  if (score >= 50) return 'Learning'
  if (score >= 25) return 'Emerging'
  return 'Getting Started'
}

interface StyleDNACardProps {
  confidence?: number
  designCount?: number
  primaryColors?: string[]
}

export function StyleDNACard({
  confidence = 67,
  designCount = DEMO_STATS.designsAnalyzed,
  primaryColors = ['#001B42', '#2563EB', '#CDFF2A', '#00328F', '#e94560'],
}: StyleDNACardProps) {
  const radius = 70
  const strokeWidth = 10
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (confidence / 100) * circumference
  const label = getConfidenceLabel(confidence)

  const breakdownItems = [
    { icon: Palette, label: 'Colors', value: '8 identified' },
    { icon: Type, label: 'Typography', value: '3 families' },
    { icon: Layout, label: 'Layouts', value: 'center 73%' },
    { icon: Grid3x3, label: 'Spacing', value: '24px rhythm' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Style DNA</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          {/* Circular progress ring */}
          <div className="relative flex-shrink-0">
            <svg width="180" height="180" viewBox="0 0 180 180">
              {/* Background circle */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth={strokeWidth}
              />
              {/* Progress circle */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke="#2563EB"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 90 90)"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-navy-dark">{confidence}%</span>
              <span className="text-sm font-medium text-gray-500">{label}</span>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-4">
            <p className="text-sm text-gray-500">
              AI has learned from {designCount} designs
            </p>

            {/* Breakdown list */}
            <ul className="space-y-3">
              {breakdownItems.map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-sm">
                  <item.icon className="h-4 w-4 text-blue-bright" />
                  <span className="font-medium text-gray-700">{item.label}</span>
                  <span className="ml-auto text-gray-500">{item.value}</span>
                </li>
              ))}
            </ul>

            {/* Color swatches */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Colors</p>
              <div className="flex gap-2">
                {primaryColors.map((color) => (
                  <div
                    key={color}
                    className="h-8 w-8 rounded-lg border border-gray-200 shadow-sm"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button variant="lime" asChild>
              <Link to="/studio">
                Train AI More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
