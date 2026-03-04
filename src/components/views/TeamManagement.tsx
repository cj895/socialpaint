import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { cn, getInitials } from '@/lib/utils'
import { DEMO_TEAM, DEMO_INVITES } from '@/services/demo-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  UserPlus, Mail, ChevronDown, ChevronUp, Check, X,
  Clock, Shield,
} from 'lucide-react'

const ROLE_COLORS: Record<string, string> = {
  designer: 'bg-blue-100 text-blue-800',
  creator: 'bg-green-100 text-green-800',
  admin: 'bg-purple-100 text-purple-800',
}

const PERMISSIONS = [
  { name: 'Design Studio', designer: true, creator: false, admin: true },
  { name: 'AI Generation', designer: true, creator: true, admin: true },
  { name: 'Upload Assets', designer: true, creator: false, admin: true },
  { name: 'View Style DNA', designer: true, creator: true, admin: true },
  { name: 'Edit Style DNA', designer: false, creator: false, admin: true },
  { name: 'Manage Team', designer: false, creator: false, admin: true },
  { name: 'Billing', designer: false, creator: false, admin: true },
  { name: 'Integrations', designer: false, creator: false, admin: true },
]

export default function TeamManagement() {
  const { company } = useAuth()
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<string>('creator')
  const [showPermissions, setShowPermissions] = useState(false)

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-dark">Team Management</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage members and roles for {company?.name || 'your team'}
          </p>
        </div>
        <Button variant="lime" onClick={() => setShowInviteForm(!showInviteForm)}>
          <UserPlus className="w-4 h-4" />
          Invite Team Member
        </Button>
      </div>

      {/* Invite Section */}
      {showInviteForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Invite Team Member</CardTitle>
            <CardDescription>Send an invitation to join your team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="colleague@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <div className="w-40">
                <label className="text-sm font-medium text-gray-700 mb-1 block">Role</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                >
                  <option value="designer">Designer</option>
                  <option value="creator">Creator</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <Button variant="primary">
                <Mail className="w-4 h-4" />
                Send Invite
              </Button>
            </div>

            {/* Pending Invites */}
            {DEMO_INVITES.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-2">Pending Invites</p>
                <div className="space-y-2">
                  {DEMO_INVITES.map((invite) => (
                    <div
                      key={invite.id}
                      className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{invite.email}</span>
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold',
                            ROLE_COLORS[invite.role]
                          )}
                        >
                          {invite.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="warning" className="text-[10px]">
                          {invite.status}
                        </Badge>
                        <span className="text-xs text-gray-400">
                          Sent {new Date(invite.sentAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Team Members Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Team Members</CardTitle>
          <CardDescription>{DEMO_TEAM.length} members</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-3 font-medium text-gray-500">Member</th>
                  <th className="text-left py-3 px-3 font-medium text-gray-500">Email</th>
                  <th className="text-left py-3 px-3 font-medium text-gray-500">Role</th>
                  <th className="text-left py-3 px-3 font-medium text-gray-500">Status</th>
                  <th className="text-right py-3 px-3 font-medium text-gray-500">Designs</th>
                  <th className="text-right py-3 px-3 font-medium text-gray-500">Generations</th>
                  <th className="text-left py-3 px-3 font-medium text-gray-500">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_TEAM.map((member) => (
                  <tr key={member.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-white text-xs font-semibold shrink-0">
                          {getInitials(member.fullName)}
                        </div>
                        <span className="font-medium text-navy-dark">{member.fullName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-gray-500">{member.email}</td>
                    <td className="py-3 px-3">
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          ROLE_COLORS[member.role]
                        )}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant="success" className="text-[10px]">Active</Badge>
                    </td>
                    <td className="py-3 px-3 text-right text-gray-600">{member.designsCreated}</td>
                    <td className="py-3 px-3 text-right text-gray-600">{member.generationsMade}</td>
                    <td className="py-3 px-3 text-gray-500">
                      {new Date(member.lastActiveAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Role Permissions Matrix */}
      <Card>
        <CardHeader
          className="cursor-pointer"
          onClick={() => setShowPermissions(!showPermissions)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-navy" />
              <CardTitle className="text-base">Role Permissions</CardTitle>
            </div>
            {showPermissions ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </CardHeader>
        {showPermissions && (
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-3 font-medium text-gray-500">Permission</th>
                    <th className="text-center py-3 px-3">
                      <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', ROLE_COLORS.designer)}>
                        Designer
                      </span>
                    </th>
                    <th className="text-center py-3 px-3">
                      <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', ROLE_COLORS.creator)}>
                        Creator
                      </span>
                    </th>
                    <th className="text-center py-3 px-3">
                      <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', ROLE_COLORS.admin)}>
                        Admin
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PERMISSIONS.map((perm) => (
                    <tr key={perm.name} className="border-b border-gray-100">
                      <td className="py-3 px-3 font-medium text-gray-700">{perm.name}</td>
                      <td className="py-3 px-3 text-center">
                        {perm.designer ? (
                          <Check className="w-4 h-4 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {perm.creator ? (
                          <Check className="w-4 h-4 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {perm.admin ? (
                          <Check className="w-4 h-4 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-300 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
