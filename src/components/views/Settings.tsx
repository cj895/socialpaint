import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { DEMO_STATS } from '@/services/demo-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import {
  Building2, Globe, Save, Palette, Type, RotateCcw,
  AlertTriangle, Figma, MessageSquare, FolderOpen, Zap,
  Key, CreditCard, ArrowUpRight, Bell, Mail,
  Users, Sparkles, Trash2,
} from 'lucide-react'

const BRAND_PALETTE = [
  { hex: '#001B42', name: 'Navy Dark', category: 'primary' },
  { hex: '#00328F', name: 'Navy', category: 'primary' },
  { hex: '#2563EB', name: 'Blue Bright', category: 'primary' },
  { hex: '#CDFF2A', name: 'Neon Lime', category: 'accent' },
  { hex: '#6B7280', name: 'Gray', category: 'secondary' },
  { hex: '#F3F4F6', name: 'Light Gray', category: 'secondary' },
]

const INTEGRATIONS = [
  {
    name: 'Figma',
    description: 'Sync designs and observe style changes in real time',
    icon: Figma,
    connected: true,
  },
  {
    name: 'Slack',
    description: 'Get notifications about new generations and team activity',
    icon: MessageSquare,
    connected: false,
  },
  {
    name: 'Google Drive',
    description: 'Auto-export generated assets to your shared drive',
    icon: FolderOpen,
    connected: false,
  },
  {
    name: 'Zapier',
    description: 'Connect socialpAInt to 5,000+ apps via automation workflows',
    icon: Zap,
    connected: false,
  },
]

const PLAN_FEATURES = [
  '1,000 AI generations / month',
  '5 designer seats',
  '10 creator seats',
  'Style DNA analysis',
  'All integrations',
  'Priority support',
]

const BILLING_HISTORY = [
  { date: '2026-03-01', description: 'Professional Plan - Monthly', amount: '$79.00', status: 'Paid' },
  { date: '2026-02-01', description: 'Professional Plan - Monthly', amount: '$79.00', status: 'Paid' },
  { date: '2026-01-01', description: 'Professional Plan - Monthly', amount: '$79.00', status: 'Paid' },
]

export default function Settings() {
  const { company } = useAuth()
  const [companyName, setCompanyName] = useState(company?.name || 'Acme Inc')
  const [website, setWebsite] = useState('https://acme.com')
  const [industry, setIndustry] = useState(company?.industry || 'technology')
  const [companySize, setCompanySize] = useState(company?.companySize || '11-50')
  const [timezone, setTimezone] = useState('America/New_York')

  const [emailDigest, setEmailDigest] = useState(true)
  const [emailNewGen, setEmailNewGen] = useState(true)
  const [emailTeam, setEmailTeam] = useState(false)
  const [inAppGeneration, setInAppGeneration] = useState(true)
  const [inAppTeam, setInAppTeam] = useState(true)
  const [inAppStyleDNA, setInAppStyleDNA] = useState(true)

  const usagePercent = Math.round(
    (DEMO_STATS.aiGenerationsUsed / DEMO_STATS.aiGenerationsLimit) * 100
  )

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-navy-dark">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your company profile, brand settings, and preferences
        </p>
      </div>

      <Tabs defaultValue="company">
        <TabsList>
          <TabsTrigger value="company">Company Profile</TabsTrigger>
          <TabsTrigger value="brand">Brand Guidelines</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* Company Profile Tab */}
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-navy" />
                <CardTitle className="text-base">Company Profile</CardTitle>
              </div>
              <CardDescription>Update your company information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Company Name
                  </label>
                  <Input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Website</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourcompany.com"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Industry</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                  >
                    <option value="technology">Technology</option>
                    <option value="marketing">Marketing & Advertising</option>
                    <option value="ecommerce">E-Commerce</option>
                    <option value="finance">Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="education">Education</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Company Size
                  </label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                  >
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-1000">201-1,000 employees</option>
                    <option value="1000+">1,000+ employees</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Timezone</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="Europe/London">GMT / UTC</option>
                    <option value="Europe/Berlin">Central European (CET)</option>
                    <option value="Asia/Tokyo">Japan Standard (JST)</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <Button variant="lime">
                  <Save className="w-4 h-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Brand Guidelines Tab */}
        <TabsContent value="brand">
          <div className="space-y-6">
            {/* Color Palette Editor */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-navy" />
                  <CardTitle className="text-base">Color Palette</CardTitle>
                </div>
                <CardDescription>Your brand colors extracted from Style DNA</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {BRAND_PALETTE.map((color) => (
                    <div key={color.hex} className="group">
                      <div
                        className="w-full h-16 rounded-lg border border-gray-200 shadow-sm cursor-pointer group-hover:ring-2 group-hover:ring-blue-bright transition-all"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="text-xs font-medium text-navy-dark mt-1.5">{color.name}</p>
                      <p className="text-[10px] text-gray-400 font-mono">{color.hex}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Typography Settings */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Type className="w-5 h-5 text-navy" />
                  <CardTitle className="text-base">Typography</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Heading Font Family
                    </label>
                    <Input defaultValue="Inter" placeholder="e.g. Inter, Poppins" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Body Font Family
                    </label>
                    <Input defaultValue="Inter" placeholder="e.g. Inter, Open Sans" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Spacing Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Spacing Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-navy-dark">Whitespace</p>
                    <p className="text-lg font-semibold text-blue-bright mt-1">Balanced</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-navy-dark">Border Radius</p>
                    <p className="text-lg font-semibold text-blue-bright mt-1">Rounded</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-navy-dark">Shadow Usage</p>
                    <p className="text-lg font-semibold text-blue-bright mt-1">Subtle</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reset Style DNA */}
            <Card className="border-red-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <RotateCcw className="w-5 h-5 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-navy-dark">Reset Style DNA</p>
                    <p className="text-sm text-gray-500 mt-1">
                      This will clear all learned brand patterns and start fresh. You will need to
                      re-upload designs for AI to learn your brand style. This action cannot be
                      undone.
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-amber-600">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Warning: This is a destructive action</span>
                    </div>
                    <Button variant="destructive" className="mt-3" size="sm">
                      <RotateCcw className="w-3 h-3" />
                      Reset Style DNA
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <p className="text-xs text-gray-400 italic flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Auto-populated from your Style DNA
            </p>
          </div>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INTEGRATIONS.map((integration) => (
                <Card key={integration.name}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                        <integration.icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-navy-dark">{integration.name}</p>
                          {integration.connected ? (
                            <Badge variant="success">Connected</Badge>
                          ) : (
                            <Button variant="outline" size="sm">
                              Connect
                            </Button>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{integration.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* API Access */}
            <Card className="border-dashed border-gray-300">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                    <Key className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-navy-dark">API Access</p>
                      <Badge variant="outline">Enterprise</Badge>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Programmatically generate on-brand content with our REST API. Integrate
                      socialpAInt directly into your existing tools and workflows.
                    </p>
                    <Button variant="outline" size="sm" className="mt-3">
                      <ArrowUpRight className="w-3 h-3" />
                      Upgrade to Enterprise
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing">
          <div className="space-y-6">
            {/* Current Plan */}
            <Card className="border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-blue-bright" />
                      <p className="font-semibold text-navy-dark text-lg">Professional Plan</p>
                    </div>
                    <p className="text-2xl font-bold text-navy-dark mt-2">
                      $79<span className="text-sm font-normal text-gray-500">/month</span>
                    </p>
                    <ul className="mt-3 space-y-1">
                      {PLAN_FEATURES.map((feature) => (
                        <li key={feature} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-bright shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button variant="lime">
                    <ArrowUpRight className="w-4 h-4" />
                    Upgrade Plan
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI Generation Usage</CardTitle>
                <CardDescription>Current billing period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {DEMO_STATS.aiGenerationsUsed} / {DEMO_STATS.aiGenerationsLimit} AI
                      generations this month
                    </span>
                    <span className="font-medium text-navy-dark">{usagePercent}%</span>
                  </div>
                  <Progress value={usagePercent} />
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-3 font-medium text-gray-500">Date</th>
                        <th className="text-left py-3 px-3 font-medium text-gray-500">
                          Description
                        </th>
                        <th className="text-right py-3 px-3 font-medium text-gray-500">Amount</th>
                        <th className="text-right py-3 px-3 font-medium text-gray-500">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BILLING_HISTORY.map((row) => (
                        <tr key={row.date} className="border-b border-gray-100">
                          <td className="py-3 px-3 text-gray-600">
                            {new Date(row.date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-3 text-gray-700">{row.description}</td>
                          <td className="py-3 px-3 text-right font-medium text-navy-dark">
                            {row.amount}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <Badge variant="success" className="text-[10px]">
                              {row.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Cancel */}
            <div className="flex justify-end">
              <button className="text-sm text-red-500 hover:text-red-700 underline underline-offset-2 flex items-center gap-1 cursor-pointer">
                <Trash2 className="w-3 h-3" />
                Cancel Subscription
              </button>
            </div>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <div className="space-y-6">
            {/* Email Preferences */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-navy" />
                  <CardTitle className="text-base">Email Preferences</CardTitle>
                </div>
                <CardDescription>Choose which emails you would like to receive</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-navy-dark">Weekly Digest</p>
                      <p className="text-xs text-gray-400">
                        Summary of team activity and AI generations
                      </p>
                    </div>
                    <Switch checked={emailDigest} onCheckedChange={setEmailDigest} />
                  </div>
                  <div className="border-t border-gray-100" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-navy-dark">New Generations</p>
                      <p className="text-xs text-gray-400">
                        Notified when new content is generated by your team
                      </p>
                    </div>
                    <Switch checked={emailNewGen} onCheckedChange={setEmailNewGen} />
                  </div>
                  <div className="border-t border-gray-100" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-navy-dark">Team Activity</p>
                      <p className="text-xs text-gray-400">
                        Updates when team members join, upload assets, or change settings
                      </p>
                    </div>
                    <Switch checked={emailTeam} onCheckedChange={setEmailTeam} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* In-App Notifications */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-navy" />
                  <CardTitle className="text-base">In-App Notifications</CardTitle>
                </div>
                <CardDescription>Manage notifications within the application</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-navy-dark">AI Generations</p>
                        <p className="text-xs text-gray-400">
                          When content generation completes
                        </p>
                      </div>
                    </div>
                    <Switch checked={inAppGeneration} onCheckedChange={setInAppGeneration} />
                  </div>
                  <div className="border-t border-gray-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-navy-dark">Team Updates</p>
                        <p className="text-xs text-gray-400">
                          New members, role changes, and invites
                        </p>
                      </div>
                    </div>
                    <Switch checked={inAppTeam} onCheckedChange={setInAppTeam} />
                  </div>
                  <div className="border-t border-gray-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-navy-dark">Style DNA Changes</p>
                        <p className="text-xs text-gray-400">
                          When brand patterns are updated from new designs
                        </p>
                      </div>
                    </div>
                    <Switch checked={inAppStyleDNA} onCheckedChange={setInAppStyleDNA} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
