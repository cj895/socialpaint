import type { StyleDNAProfile, DesignElement, ColorEntry, FontEntry } from '@/types'
import { generateId } from '@/lib/utils'

const STORAGE_KEY = 'socialpaint_style_dna'

function getDefaultProfile(companyId: string): StyleDNAProfile {
  return {
    id: generateId(),
    companyId,
    confidenceScore: 0,
    designCount: 0,
    primaryColors: [],
    secondaryColors: [],
    accentColors: [],
    headingFonts: [{ family: 'Inter', weights: [700], usage: 1 }],
    bodyFonts: [{ family: 'Inter', weights: [400], usage: 1 }],
    fontSizes: { h1: 48, h2: 36, h3: 24, body: 16, small: 14 },
    fontWeights: { heading: 700, subheading: 600, body: 400 },
    alignmentPreference: 'center',
    whitespaceStyle: 'balanced',
    hierarchyStrength: 'strong',
    spacingRhythm: 8,
    commonPaddings: [16, 24, 32, 48],
    borderRadiusStyle: 'rounded',
    shadowUsage: 'subtle',
    iconStyle: 'outline',
    toneAttributes: { formality: 0.7, energy: 0.6, warmth: 0.5, boldness: 0.6, playfulness: 0.3 },
    updatedAt: new Date().toISOString(),
    categoryConfidence: { colors: 0, typography: 0, layout: 0, spacing: 0, visual: 0, tone: 0 },
  }
}

export function getStyleDNA(companyId: string): StyleDNAProfile {
  const stored = localStorage.getItem(`${STORAGE_KEY}_${companyId}`)
  if (stored) return JSON.parse(stored)
  const profile = getDefaultProfile(companyId)
  saveStyleDNA(profile)
  return profile
}

export function saveStyleDNA(profile: StyleDNAProfile): void {
  profile.updatedAt = new Date().toISOString()
  localStorage.setItem(`${STORAGE_KEY}_${profile.companyId}`, JSON.stringify(profile))
}

export function extractPatternsFromElements(elements: DesignElement[]): {
  colors: string[]
  fonts: string[]
  fontSizes: number[]
  alignments: string[]
} {
  const colors: string[] = []
  const fonts: string[] = []
  const fontSizes: number[] = []
  const alignments: string[] = []

  for (const el of elements) {
    if (el.color) colors.push(el.color)
    if (el.backgroundColor) colors.push(el.backgroundColor)
    if (el.fontFamily) fonts.push(el.fontFamily)
    if (el.fontSize) fontSizes.push(el.fontSize)
    if (el.textAlign) alignments.push(el.textAlign)
  }

  return { colors, fonts, fontSizes, alignments }
}

function mergeColorEntry(existing: ColorEntry[], hex: string, context: string): ColorEntry[] {
  const found = existing.find(c => c.hex.toLowerCase() === hex.toLowerCase())
  if (found) {
    found.usage++
    if (!found.contexts.includes(context)) found.contexts.push(context)
    return existing
  }
  return [...existing, { hex, usage: 1, contexts: [context] }]
}

function mergeFontEntry(existing: FontEntry[], family: string, weight?: number): FontEntry[] {
  const found = existing.find(f => f.family.toLowerCase() === family.toLowerCase())
  if (found) {
    found.usage++
    if (weight && !found.weights.includes(weight)) found.weights.push(weight)
    return existing
  }
  return [...existing, { family, weights: weight ? [weight] : [400], usage: 1 }]
}

export function updateStyleDNAFromDesign(
  profile: StyleDNAProfile,
  elements: DesignElement[],
  backgroundColor?: string
): StyleDNAProfile {
  const patterns = extractPatternsFromElements(elements)
  const updated = { ...profile }

  // Update colors
  for (const hex of patterns.colors) {
    if (hex === 'transparent' || hex === 'white' || hex === '#ffffff' || hex === '#FFFFFF') continue
    if (updated.primaryColors.length < 4) {
      updated.primaryColors = mergeColorEntry(updated.primaryColors, hex, 'element')
    } else if (updated.secondaryColors.length < 4) {
      updated.secondaryColors = mergeColorEntry(updated.secondaryColors, hex, 'element')
    } else {
      updated.accentColors = mergeColorEntry(updated.accentColors, hex, 'element')
    }
  }
  if (backgroundColor && backgroundColor !== '#ffffff' && backgroundColor !== '#FFFFFF') {
    updated.primaryColors = mergeColorEntry(updated.primaryColors, backgroundColor, 'background')
  }

  // Update fonts
  for (const font of patterns.fonts) {
    updated.headingFonts = mergeFontEntry(updated.headingFonts, font)
  }

  // Update alignment
  if (patterns.alignments.length > 0) {
    const counts: Record<string, number> = {}
    for (const a of patterns.alignments) counts[a] = (counts[a] || 0) + 1
    const top = Object.entries(counts).sort(([, a], [, b]) => b - a)[0]
    if (top) updated.alignmentPreference = top[0] as 'left' | 'center' | 'right'
  }

  // Update counts
  updated.designCount++

  // Recalculate confidence
  updated.categoryConfidence = {
    colors: Math.min(100, updated.primaryColors.length * 15 + updated.secondaryColors.length * 10),
    typography: Math.min(100, updated.headingFonts.length * 20 + updated.bodyFonts.length * 15),
    layout: Math.min(100, updated.designCount * 8),
    spacing: Math.min(100, updated.designCount * 6),
    visual: Math.min(100, updated.designCount * 5),
    tone: Math.min(100, updated.designCount * 4),
  }

  const cats = updated.categoryConfidence
  updated.confidenceScore = Math.round(
    (cats.colors + cats.typography + cats.layout + cats.spacing + cats.visual + cats.tone) / 6
  )

  saveStyleDNA(updated)
  return updated
}

export function getObservations(elements: DesignElement[], backgroundColor?: string): string[] {
  const observations: string[] = []
  const patterns = extractPatternsFromElements(elements)

  if (backgroundColor && backgroundColor !== '#ffffff') {
    observations.push(`Background: ${backgroundColor} detected`)
  }

  const uniqueColors = [...new Set(patterns.colors.filter(c => c !== 'transparent'))]
  if (uniqueColors.length > 0) {
    observations.push(`Color palette: ${uniqueColors.length} colors identified`)
    for (const c of uniqueColors.slice(0, 3)) {
      observations.push(`Color choice: ${c}`)
    }
  }

  const uniqueFonts = [...new Set(patterns.fonts)]
  for (const f of uniqueFonts) {
    observations.push(`Font: ${f} - noted for brand profile`)
  }

  if (patterns.alignments.length > 0) {
    const primary = patterns.alignments[0]
    observations.push(`Layout: ${primary}-aligned composition`)
  }

  const textElements = elements.filter(e => e.type === 'text')
  if (textElements.length > 0) {
    const sizes = textElements.map(e => e.fontSize).filter(Boolean).sort((a, b) => (b || 0) - (a || 0))
    if (sizes.length >= 2) {
      observations.push(`Hierarchy: Strong with ${sizes.length} text levels`)
    }
  }

  return observations
}

export function getConfidenceLabel(score: number): string {
  if (score <= 20) return 'Getting Started'
  if (score <= 40) return 'Basic Patterns'
  if (score <= 60) return 'Reliable Profile'
  if (score <= 80) return 'Strong Intelligence'
  return 'Expert Level'
}
