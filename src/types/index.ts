export interface Company {
  id: string
  name: string
  logoUrl?: string
  industry: string
  companySize: string
  primaryColor: string
  secondaryColor?: string
  subscriptionPlan: 'starter' | 'professional' | 'enterprise'
  subscriptionStatus: 'trial' | 'active' | 'cancelled' | 'past_due'
  trialEndsAt: string
  createdAt: string
}

export interface User {
  id: string
  companyId: string
  email: string
  fullName: string
  role: 'designer' | 'creator' | 'admin'
  avatarUrl?: string
  createdAt: string
  lastActiveAt: string
}

export interface StyleDNAProfile {
  id: string
  companyId: string
  confidenceScore: number
  designCount: number
  primaryColors: ColorEntry[]
  secondaryColors: ColorEntry[]
  accentColors: ColorEntry[]
  headingFonts: FontEntry[]
  bodyFonts: FontEntry[]
  fontSizes: Record<string, number>
  fontWeights: Record<string, number>
  alignmentPreference: 'left' | 'center' | 'right'
  whitespaceStyle: 'tight' | 'balanced' | 'generous'
  hierarchyStrength: 'flat' | 'moderate' | 'strong'
  spacingRhythm: number
  commonPaddings: number[]
  borderRadiusStyle: 'sharp' | 'rounded' | 'pill'
  shadowUsage: 'none' | 'subtle' | 'moderate' | 'dramatic'
  iconStyle: 'outline' | 'filled' | 'duotone'
  toneAttributes: ToneAttributes
  updatedAt: string
  categoryConfidence: {
    colors: number
    typography: number
    layout: number
    spacing: number
    visual: number
    tone: number
  }
}

export interface ColorEntry {
  hex: string
  name?: string
  usage: number
  contexts: string[]
}

export interface FontEntry {
  family: string
  weights: number[]
  usage: number
}

export interface ToneAttributes {
  formality: number
  energy: number
  warmth: number
  boldness: number
  playfulness: number
}

export interface Design {
  id: string
  companyId: string
  createdBy: string
  name: string
  format: string
  dimensions: { width: number; height: number }
  backgroundColor: string
  elements: DesignElement[]
  thumbnailUrl?: string
  status: 'draft' | 'published' | 'archived'
  addedToStyleDNA: boolean
  createdAt: string
  updatedAt: string
}

export interface DesignElement {
  id: string
  type: 'text' | 'shape' | 'image' | 'logo' | 'divider'
  x: number
  y: number
  width: number
  height: number
  rotation?: number
  content?: string
  fontSize?: number
  fontFamily?: string
  fontWeight?: number
  color?: string
  backgroundColor?: string
  borderRadius?: number
  opacity?: number
  textAlign?: 'left' | 'center' | 'right'
  zIndex: number
}

export interface GeneratedContent {
  id: string
  companyId: string
  createdBy: string
  prompt: string
  platform: string
  contentType: string
  useStyleDNA: boolean
  styleIntensity: number
  headline: string
  subtext: string
  colors: { primary: string; secondary: string; accent: string; background: string }
  layout: string
  typography: { heading: FontEntry; body: FontEntry }
  composition: Record<string, unknown>
  designNotes: string
  styleScore: number
  status: 'generated' | 'approved' | 'rejected'
  downloadCount: number
  createdAt: string
}

export interface Asset {
  id: string
  companyId: string
  uploadedBy: string
  type: 'logo' | 'font' | 'image' | 'design_system'
  name: string
  fileUrl: string
  fileSize: number
  mimeType: string
  metadata: Record<string, unknown>
  usageCount: number
  tags: string[]
  createdAt: string
}

export interface ActivityLogEntry {
  id: string
  companyId: string
  userId: string
  userName: string
  userAvatar?: string
  action: string
  entityType: string
  entityId: string
  metadata: Record<string, unknown>
  createdAt: string
}

export interface TeamInvite {
  id: string
  email: string
  role: 'designer' | 'creator' | 'admin'
  status: 'pending' | 'accepted' | 'expired'
  sentAt: string
}

export interface Subscription {
  plan: 'starter' | 'professional' | 'enterprise'
  status: 'trial' | 'active' | 'cancelled'
  currentPeriodEnd: string
  aiGenerationsUsed: number
  aiGenerationsLimit: number
  designerSeatsUsed: number
  designerSeatsLimit: number
  creatorSeatsUsed: number
  creatorSeatsLimit: number
  storageUsedMb: number
  storageLimitMb: number
}

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'facebook' | 'story' | 'custom'

export interface PlatformConfig {
  name: string
  width: number
  height: number
  icon: string
  aspectRatio: string
}

export const PLATFORMS: Record<Platform, PlatformConfig> = {
  instagram: { name: 'Instagram Post', width: 1080, height: 1080, icon: 'instagram', aspectRatio: '1:1' },
  linkedin: { name: 'LinkedIn Post', width: 1200, height: 627, icon: 'linkedin', aspectRatio: '1.91:1' },
  twitter: { name: 'Twitter/X Post', width: 1200, height: 675, icon: 'twitter', aspectRatio: '16:9' },
  facebook: { name: 'Facebook Post', width: 1200, height: 630, icon: 'facebook', aspectRatio: '1.91:1' },
  story: { name: 'Instagram Story', width: 1080, height: 1920, icon: 'smartphone', aspectRatio: '9:16' },
  custom: { name: 'Custom Size', width: 1080, height: 1080, icon: 'maximize', aspectRatio: 'custom' },
}
