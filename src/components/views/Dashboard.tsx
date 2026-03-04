import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { DEMO_STATS, DEMO_TEAM } from '@/services/demo-data'
import { StyleDNACard } from '@/components/dashboard/StyleDNACard'
import { RecentGenerations } from '@/components/dashboard/RecentGenerations'
import { ActivityFeed } from '@/components/dashboard/ActivityFeed'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { TrendingUp, Palette, Eye, UserPlus } from 'lucide-react'
import { cn } from '@/lib/utils'

const statCards = [
  {
    label: 'Total Generations',
    value: DEMO_STATS.totalGenerations,
    icon: TrendingUp,
    color: 'text-blue-bright',
    bgColor: 'bg-blue-50',
  },
  {
    label: 'Avg Style Match %',
    value: `${DEMO_STATS.avgStyleMatch}%`,
    icon: Palette,
    color: 'text-neon-lime',
    bgColor: 'bg-lime-50',
  },
  {
    label: 'Designs Analyzed',
    value: DEMO_STATS.designsAnalyzed,
    icon: Eye,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    label: 'Team Members',
    value: DEMO_TEAM.length,
    icon: UserPlus,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
]

export default function Dashboard() {
  const { user } = useAuth()
  const firstName = user?.fullName?.split(' ')[0] || 'there'

  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* Top section: Welcome + Stats */}
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-dark lg:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-gray-500">
            Here is what is happening with your brand today.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 p-5">
                <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', stat.bgColor)}>
                  <stat.icon className={cn('h-5 w-5', stat.color)} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-dark">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main content: two-column layout */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left column (2/3) */}
        <div className="space-y-8 lg:col-span-2">
          <StyleDNACard />
          <RecentGenerations />
        </div>

        {/* Right column (1/3) */}
        <div className="space-y-8">
          <QuickActions />
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
