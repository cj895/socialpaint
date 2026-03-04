import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, Clock } from 'lucide-react'
import { DEMO_ACTIVITY } from '@/services/demo-data'
import { cn, getInitials } from '@/lib/utils'
import type { ActivityLogEntry } from '@/types'

function relativeTime(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  const diffHr = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHr / 24)

  if (diffMin < 1) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffHr < 24) return `${diffHr}h ago`
  if (diffDay === 1) return 'yesterday'
  return `${diffDay}d ago`
}

const entityColors: Record<string, string> = {
  generation: 'bg-blue-bright',
  design: 'bg-neon-lime',
  figma: 'bg-purple-500',
  download: 'bg-green-500',
  team: 'bg-orange-500',
}

interface ActivityFeedProps {
  activities?: ActivityLogEntry[]
}

export function ActivityFeed({
  activities = DEMO_ACTIVITY,
}: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2">
        <Activity className="h-5 w-5 text-blue-bright" />
        <CardTitle>Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {/* Vertical timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gray-200" />

          {activities.map((entry, idx) => (
            <div key={entry.id} className="relative flex gap-4 py-3">
              {/* Avatar circle */}
              <div
                className={cn(
                  'relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white',
                  entityColors[entry.entityType] || 'bg-gray-400'
                )}
              >
                {getInitials(entry.userName)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700">
                  <span className="font-medium text-navy-dark">{entry.userName}</span>
                  {' '}
                  {entry.action}
                </p>
                <span className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="h-3 w-3" />
                  {relativeTime(entry.createdAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
