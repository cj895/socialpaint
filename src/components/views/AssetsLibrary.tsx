import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { DEMO_ASSETS } from '@/services/demo-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Upload, Image, Type, Palette, FileText, Search,
  Tag, BarChart3, Sun, Moon, CloudUpload,
} from 'lucide-react'

const ASSET_TYPE_ICONS: Record<string, typeof Image> = {
  image: Image,
  font: Type,
  logo: Palette,
  design_system: FileText,
}

const BRAND_COLORS = {
  primary: [
    { hex: '#001B42', name: 'Navy Dark' },
    { hex: '#00328F', name: 'Navy' },
    { hex: '#2563EB', name: 'Blue Bright' },
  ],
  secondary: [
    { hex: '#1E3A5F', name: 'Steel Blue' },
    { hex: '#4A90D9', name: 'Sky Blue' },
    { hex: '#6B7280', name: 'Gray' },
  ],
  accent: [
    { hex: '#CDFF2A', name: 'Neon Lime' },
    { hex: '#A3E635', name: 'Lime Dark' },
    { hex: '#FDE68A', name: 'Warm Yellow' },
  ],
}

const LOGO_ITEMS = [
  { name: 'Primary Logo', variant: 'light', color: '#001B42', aiUsage: 45 },
  { name: 'Icon Mark', variant: 'dark', color: '#2563EB', aiUsage: 23 },
  { name: 'Wordmark', variant: 'light', color: '#00328F', aiUsage: 18 },
  { name: 'Favicon', variant: 'dark', color: '#CDFF2A', aiUsage: 31 },
]

const FONT_FAMILIES = [
  {
    family: 'Inter',
    category: 'Primary',
    sample: 'The quick brown fox jumps over the lazy dog',
    weights: [400, 500, 600, 700],
  },
  {
    family: 'Space Grotesk',
    category: 'Display',
    sample: 'The quick brown fox jumps over the lazy dog',
    weights: [400, 500, 700],
  },
]

const HEADING_STYLES = [
  { level: 'H1', size: '36px', weight: 700, lineHeight: '1.2' },
  { level: 'H2', size: '28px', weight: 600, lineHeight: '1.3' },
  { level: 'H3', size: '22px', weight: 600, lineHeight: '1.4' },
]

function formatFileSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`
  if (bytes >= 1000) return `${(bytes / 1000).toFixed(0)} KB`
  return `${bytes} B`
}

export default function AssetsLibrary() {
  const { company } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAssets = DEMO_ASSETS.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-dark">Assets Library</h1>
          <p className="text-gray-500 text-sm mt-1">
            Central repository of brand assets for {company?.name || 'your company'}
          </p>
        </div>
        <Button variant="lime">
          <Upload className="w-4 h-4" />
          Upload Asset
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search assets by name or tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Assets</TabsTrigger>
          <TabsTrigger value="logos">Logos</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="typography">Typography</TabsTrigger>
        </TabsList>

        {/* All Assets Tab */}
        <TabsContent value="all">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAssets.map((asset) => {
              const IconComponent = ASSET_TYPE_ICONS[asset.type] || FileText
              return (
                <Card key={asset.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-navy-dark truncate">
                          {asset.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {formatFileSize(asset.fileSize)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <BarChart3 className="w-3 h-3" />
                        <span>{asset.usageCount} uses</span>
                      </div>
                      <div className="flex gap-1">
                        {asset.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                            <Tag className="w-2.5 h-2.5 mr-0.5" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          {filteredAssets.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Search className="w-8 h-8 mx-auto mb-2" />
              <p>No assets match your search.</p>
            </div>
          )}
        </TabsContent>

        {/* Logos Tab */}
        <TabsContent value="logos">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOGO_ITEMS.map((logo) => (
              <Card key={logo.name} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div
                    className="w-full h-28 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: logo.color }}
                  >
                    Logo
                  </div>
                  <div className="mt-3">
                    <p className="font-medium text-sm text-navy-dark">{logo.name}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        {logo.variant === 'light' ? (
                          <Sun className="w-3 h-3" />
                        ) : (
                          <Moon className="w-3 h-3" />
                        )}
                        <span>{logo.variant} variant</span>
                      </div>
                      <span className="text-xs text-gray-400">{logo.aiUsage} AI uses</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Colors Tab */}
        <TabsContent value="colors">
          <div className="space-y-6">
            {Object.entries(BRAND_COLORS).map(([category, colors]) => (
              <Card key={category}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base capitalize">{category} Colors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 flex-wrap">
                    {colors.map((color) => (
                      <div key={color.hex} className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full border border-gray-200 shadow-sm"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div>
                          <p className="text-sm font-medium text-navy-dark">{color.name}</p>
                          <p className="text-xs text-gray-400 font-mono">{color.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
            <p className="text-xs text-gray-400 italic flex items-center gap-1">
              <Palette className="w-3 h-3" />
              These colors were learned from your Style DNA
            </p>
          </div>
        </TabsContent>

        {/* Typography Tab */}
        <TabsContent value="typography">
          <div className="space-y-6">
            {/* Font Families */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Font Families</CardTitle>
                <CardDescription>Fonts detected from your brand assets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {FONT_FAMILIES.map((font) => (
                    <div key={font.family} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-sm text-navy-dark">{font.family}</p>
                          <p className="text-xs text-gray-400">{font.category}</p>
                        </div>
                        <div className="flex gap-1">
                          {font.weights.map((w) => (
                            <Badge key={w} variant="secondary" className="text-[10px]">
                              {w}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600" style={{ fontFamily: font.family }}>
                        {font.sample}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Heading Styles */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Heading Styles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {HEADING_STYLES.map((style) => (
                    <div key={style.level} className="flex items-baseline gap-4">
                      <Badge variant="outline" className="shrink-0 w-10 justify-center">
                        {style.level}
                      </Badge>
                      <p
                        className="text-navy-dark"
                        style={{
                          fontSize: style.size,
                          fontWeight: style.weight,
                          lineHeight: style.lineHeight,
                        }}
                      >
                        Heading Example
                      </p>
                      <span className="text-xs text-gray-400 shrink-0">
                        {style.size} / {style.weight}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Body Text */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Body Text</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 leading-relaxed">
                  This is an example of body text rendered with the default paragraph style.
                  Font: Inter, 14px, weight 400, line-height 1.6. Used for descriptions,
                  captions, and long-form content across all generated designs.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Upload Zone */}
      <Card>
        <CardContent className="p-6">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-bright transition-colors">
            <CloudUpload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="font-medium text-navy-dark">Drag and drop files here</p>
            <p className="text-sm text-gray-400 mt-1">
              Accepts: .fig, .sketch, .pdf, .png, .jpg, .svg
            </p>
            <p className="text-xs text-gray-400 mt-2 italic">
              AI will auto-categorize uploads
            </p>
            <Button variant="outline" className="mt-4">
              <Upload className="w-4 h-4" />
              Browse Files
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
