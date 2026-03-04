import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, PenTool, Sparkles, FolderOpen,
  Users, Settings, Dna, ChevronLeft, ChevronRight,
  HelpCircle, Zap,
} from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/studio', label: 'Design Studio', icon: PenTool },
  { path: '/generate', label: 'Generate Content', icon: Sparkles, badge: 'AI' },
  { path: '/assets', label: 'Assets', icon: FolderOpen },
  { path: '/team', label: 'Team', icon: Users },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const location = useLocation()
  const { company } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'h-full bg-navy-dark flex flex-col transition-all duration-300 shrink-0',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Company branding */}
      <div className="h-16 flex items-center px-4 border-b border-white/10 gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-sm"
          style={{ backgroundColor: company?.primaryColor || '#2563EB', color: 'white' }}
        >
          {company?.name?.charAt(0) || 'S'}
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white font-semibold text-sm truncate">{company?.name || 'socialpAInt'}</p>
            <p className="text-gray-400 text-xs truncate">{company?.subscriptionPlan || 'Professional'} Plan</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map(item => {
          const isActive = location.pathname === item.path ||
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path))
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={cn('w-5 h-5 shrink-0', isActive && 'text-neon-lime')} />
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant="lime" className="text-[10px] px-1.5 py-0">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Style DNA mini card */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-lg bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Dna className="w-4 h-4 text-neon-lime" />
            <span className="text-white text-xs font-medium">Style DNA</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-neon-lime rounded-full transition-all duration-500" style={{ width: '67%' }} />
          </div>
          <p className="text-gray-400 text-[10px] mt-1">67% confidence</p>
        </div>
      )}

      {/* Bottom section */}
      <div className="border-t border-white/10 p-2 space-y-1">
        {!collapsed && (
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 text-sm transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Help & Support</span>
          </a>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 text-sm transition-colors w-full cursor-pointer',
            collapsed && 'justify-center px-2'
          )}
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>

      {/* Powered by */}
      {!collapsed && (
        <div className="px-4 py-2 border-t border-white/10">
          <p className="text-gray-500 text-[10px] flex items-center gap-1">
            <Zap className="w-3 h-3" /> Powered by socialpAInt
          </p>
        </div>
      )}
    </aside>
  )
}
