import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, PenTool, Upload, UserPlus } from 'lucide-react'

const actions = [
  {
    label: 'Generate Content',
    to: '/generate',
    icon: Sparkles,
    variant: 'lime' as const,
    primary: true,
  },
  {
    label: 'Open Design Studio',
    to: '/studio',
    icon: PenTool,
    variant: 'primary' as const,
    primary: false,
  },
  {
    label: 'Upload Assets',
    to: '/assets',
    icon: Upload,
    variant: 'outline' as const,
    primary: false,
  },
  {
    label: 'Invite Team',
    to: '/team',
    icon: UserPlus,
    variant: 'outline' as const,
    primary: false,
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.to}
              variant={action.variant}
              size={action.primary ? 'lg' : 'default'}
              className={action.primary ? 'col-span-2' : ''}
              asChild
            >
              <Link to={action.to}>
                <action.icon className="h-4 w-4" />
                {action.label}
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
