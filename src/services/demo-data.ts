import type { ActivityLogEntry, GeneratedContent, User, TeamInvite, Asset } from '@/types'

export const DEMO_TEAM: (User & { designsCreated: number; generationsMade: number })[] = [
  {
    id: '1', companyId: 'demo', email: 'sarah@acme.com', fullName: 'Sarah Chen',
    role: 'designer', createdAt: '2026-01-15', lastActiveAt: '2026-03-04',
    designsCreated: 12, generationsMade: 34,
  },
  {
    id: '2', companyId: 'demo', email: 'michael@acme.com', fullName: 'Michael Torres',
    role: 'creator', createdAt: '2026-01-20', lastActiveAt: '2026-03-03',
    designsCreated: 0, generationsMade: 67,
  },
  {
    id: '3', companyId: 'demo', email: 'emma@acme.com', fullName: 'Emma Johansson',
    role: 'designer', createdAt: '2026-02-01', lastActiveAt: '2026-03-04',
    designsCreated: 8, generationsMade: 23,
  },
  {
    id: '4', companyId: 'demo', email: 'alex@acme.com', fullName: 'Alex Kim',
    role: 'creator', createdAt: '2026-02-10', lastActiveAt: '2026-03-02',
    designsCreated: 0, generationsMade: 45,
  },
  {
    id: '5', companyId: 'demo', email: 'priya@acme.com', fullName: 'Priya Patel',
    role: 'admin', createdAt: '2026-01-15', lastActiveAt: '2026-03-04',
    designsCreated: 3, generationsMade: 12,
  },
]

export const DEMO_ACTIVITY: ActivityLogEntry[] = [
  {
    id: '1', companyId: 'demo', userId: '1', userName: 'Sarah Chen',
    action: 'Created Instagram post using Style DNA', entityType: 'generation', entityId: 'g1',
    metadata: { styleScore: 94, platform: 'instagram' }, createdAt: '2026-03-04T14:30:00Z',
  },
  {
    id: '2', companyId: 'demo', userId: '3', userName: 'Emma Johansson',
    action: 'Added 3 new designs to Design Studio', entityType: 'design', entityId: 'd1',
    metadata: { count: 3, confidenceBoost: 4 }, createdAt: '2026-03-04T13:15:00Z',
  },
  {
    id: '3', companyId: 'demo', userId: '1', userName: 'Sarah Chen',
    action: 'Figma: AI observed 5 design changes', entityType: 'figma', entityId: 'f1',
    metadata: { observations: 5 }, createdAt: '2026-03-04T11:45:00Z',
  },
  {
    id: '4', companyId: 'demo', userId: '2', userName: 'Michael Torres',
    action: 'Generated LinkedIn post', entityType: 'generation', entityId: 'g2',
    metadata: { styleScore: 88, platform: 'linkedin' }, createdAt: '2026-03-04T10:20:00Z',
  },
  {
    id: '5', companyId: 'demo', userId: '4', userName: 'Alex Kim',
    action: 'Downloaded 3 generated assets', entityType: 'download', entityId: 'dl1',
    metadata: { count: 3 }, createdAt: '2026-03-04T09:00:00Z',
  },
  {
    id: '6', companyId: 'demo', userId: '5', userName: 'Priya Patel',
    action: 'Invited 2 new team members', entityType: 'team', entityId: 't1',
    metadata: { count: 2 }, createdAt: '2026-03-03T16:30:00Z',
  },
]

export const DEMO_GENERATIONS: GeneratedContent[] = [
  {
    id: 'g1', companyId: 'demo', createdBy: '1', prompt: 'Product launch announcement',
    platform: 'instagram', contentType: 'product-launch', useStyleDNA: true, styleIntensity: 85,
    headline: 'Introducing Our Latest Creation', subtext: 'Designed to transform the way you create. Available now.',
    colors: { primary: '#001B42', secondary: '#2563EB', accent: '#CDFF2A', background: '#001B42' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 5 }, body: { family: 'Inter', weights: [400], usage: 5 } },
    composition: { backgroundType: 'gradient', hasAccentBar: true }, designNotes: 'Primary brand-aligned variant',
    styleScore: 94, status: 'approved', downloadCount: 12, createdAt: '2026-03-04T14:30:00Z',
  },
  {
    id: 'g2', companyId: 'demo', createdBy: '2', prompt: 'Professional networking post',
    platform: 'linkedin', contentType: 'general', useStyleDNA: true, styleIntensity: 80,
    headline: 'Elevate Your Brand', subtext: 'Professional design made effortless for every team.',
    colors: { primary: '#00328F', secondary: '#001B42', accent: '#CDFF2A', background: '#00328F' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 3 }, body: { family: 'Inter', weights: [400], usage: 3 } },
    composition: { backgroundType: 'solid', hasAccentBar: false }, designNotes: 'Alternative professional variant',
    styleScore: 88, status: 'generated', downloadCount: 5, createdAt: '2026-03-04T10:20:00Z',
  },
  {
    id: 'g3', companyId: 'demo', createdBy: '1', prompt: 'Team celebration post',
    platform: 'instagram', contentType: 'general', useStyleDNA: true, styleIntensity: 90,
    headline: 'Create. Inspire. Grow.', subtext: 'From concept to creation in minutes, not hours.',
    colors: { primary: '#2563EB', secondary: '#CDFF2A', accent: '#001B42', background: '#2563EB' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 2 }, body: { family: 'Inter', weights: [400], usage: 2 } },
    composition: { backgroundType: 'gradient', hasAccentBar: true }, designNotes: 'Creative variation',
    styleScore: 91, status: 'approved', downloadCount: 8, createdAt: '2026-03-03T15:00:00Z',
  },
  {
    id: 'g4', companyId: 'demo', createdBy: '4', prompt: 'Flash sale announcement',
    platform: 'story', contentType: 'sale-promo', useStyleDNA: true, styleIntensity: 75,
    headline: 'Flash Sale: Up to 40% Off', subtext: 'Our biggest sale of the year. Shop now before it\'s gone.',
    colors: { primary: '#001B42', secondary: '#e94560', accent: '#CDFF2A', background: '#001B42' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 1 }, body: { family: 'Inter', weights: [400], usage: 1 } },
    composition: { backgroundType: 'pattern', hasAccentBar: true }, designNotes: 'Sale-optimized variant',
    styleScore: 82, status: 'generated', downloadCount: 3, createdAt: '2026-03-02T11:00:00Z',
  },
  {
    id: 'g5', companyId: 'demo', createdBy: '3', prompt: 'Event invitation design',
    platform: 'facebook', contentType: 'event-invite', useStyleDNA: true, styleIntensity: 85,
    headline: 'You\'re Invited', subtext: 'Join us on March 15 for an unforgettable experience.',
    colors: { primary: '#00328F', secondary: '#2563EB', accent: '#CDFF2A', background: '#00328F' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 4 }, body: { family: 'Inter', weights: [400], usage: 4 } },
    composition: { backgroundType: 'gradient', hasAccentBar: false }, designNotes: 'Event-optimized variant',
    styleScore: 87, status: 'approved', downloadCount: 6, createdAt: '2026-03-01T09:30:00Z',
  },
  {
    id: 'g6', companyId: 'demo', createdBy: '2', prompt: 'Customer testimonial highlight',
    platform: 'twitter', contentType: 'testimonial', useStyleDNA: true, styleIntensity: 80,
    headline: 'Real Results', subtext: '"This completely transformed our workflow." \u2014 Sarah Chen, Design Lead',
    colors: { primary: '#001B42', secondary: '#2563EB', accent: '#CDFF2A', background: '#001B42' },
    layout: 'center', typography: { heading: { family: 'Inter', weights: [700], usage: 2 }, body: { family: 'Inter', weights: [400], usage: 2 } },
    composition: { backgroundType: 'solid', hasAccentBar: true }, designNotes: 'Testimonial-optimized variant',
    styleScore: 85, status: 'generated', downloadCount: 2, createdAt: '2026-02-28T14:00:00Z',
  },
]

export const DEMO_INVITES: TeamInvite[] = [
  { id: '1', email: 'jordan@acme.com', role: 'creator', status: 'pending', sentAt: '2026-03-03T16:30:00Z' },
  { id: '2', email: 'lisa@acme.com', role: 'designer', status: 'pending', sentAt: '2026-03-03T16:30:00Z' },
]

export const DEMO_ASSETS: Asset[] = [
  { id: '1', companyId: 'demo', uploadedBy: '1', type: 'logo', name: 'Primary Logo', fileUrl: '', fileSize: 45000, mimeType: 'image/svg+xml', metadata: {}, usageCount: 45, tags: ['logo', 'primary'], createdAt: '2026-01-15' },
  { id: '2', companyId: 'demo', uploadedBy: '1', type: 'logo', name: 'Icon Mark', fileUrl: '', fileSize: 12000, mimeType: 'image/svg+xml', metadata: {}, usageCount: 23, tags: ['logo', 'icon'], createdAt: '2026-01-15' },
  { id: '3', companyId: 'demo', uploadedBy: '3', type: 'image', name: 'Hero Banner', fileUrl: '', fileSize: 2400000, mimeType: 'image/png', metadata: {}, usageCount: 8, tags: ['hero', 'banner'], createdAt: '2026-02-01' },
  { id: '4', companyId: 'demo', uploadedBy: '1', type: 'font', name: 'Inter Variable', fileUrl: '', fileSize: 320000, mimeType: 'font/woff2', metadata: {}, usageCount: 156, tags: ['font', 'primary'], createdAt: '2026-01-15' },
  { id: '5', companyId: 'demo', uploadedBy: '5', type: 'design_system', name: 'Brand Guidelines v2', fileUrl: '', fileSize: 8500000, mimeType: 'application/pdf', metadata: {}, usageCount: 12, tags: ['guidelines', 'brand'], createdAt: '2026-02-15' },
]

export const DEMO_STATS = {
  totalGenerations: 156,
  avgStyleMatch: 94,
  designsAnalyzed: 23,
  teamMembers: 12,
  storageUsedMb: 245,
  aiGenerationsUsed: 234,
  aiGenerationsLimit: 1000,
}
