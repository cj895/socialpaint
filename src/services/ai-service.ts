import type { StyleDNAProfile, GeneratedContent, Platform } from '@/types'
import { generateId, delay } from '@/lib/utils'

const CONTENT_TEMPLATES = {
  'product-launch': {
    headlines: [
      'Introducing {product}',
      '{product} is Here',
      'Meet {product}',
      'The Future of {industry}',
      'Something New is Coming',
    ],
    subtexts: [
      'Designed to transform the way you {action}. Available now.',
      'Built for teams who demand excellence. Get started today.',
      'A new standard in {industry}. Experience the difference.',
      'Power meets simplicity. Discover what\'s possible.',
      'Your {industry} workflow, reimagined from the ground up.',
    ],
  },
  'sale-promo': {
    headlines: [
      'Limited Time Offer',
      'Save Big This {season}',
      'Exclusive Deal Inside',
      'Don\'t Miss Out',
      'Flash Sale: Up to {discount}% Off',
    ],
    subtexts: [
      'Get {discount}% off everything. Use code {code} at checkout.',
      'Our biggest sale of the year. Shop now before it\'s gone.',
      'Premium quality at unbeatable prices. Limited stock available.',
      'Treat yourself to something special. Sale ends {date}.',
      'The deals you\'ve been waiting for are finally here.',
    ],
  },
  'event-invite': {
    headlines: [
      'You\'re Invited',
      'Join Us for {event}',
      'Save the Date',
      'Don\'t Miss {event}',
      'An Evening of {theme}',
    ],
    subtexts: [
      'Join us on {date} for an unforgettable experience.',
      'Connect, learn, and grow with industry leaders.',
      'Limited seats available. Register now to secure your spot.',
      'An exclusive gathering of forward-thinking professionals.',
      'Be part of something extraordinary. RSVP today.',
    ],
  },
  'testimonial': {
    headlines: [
      'Real Results',
      'See What\'s Possible',
      'Trusted by Thousands',
      'Our Customers Speak',
      'Success Stories',
    ],
    subtexts: [
      '"This completely transformed our workflow." — {name}',
      '"The best decision we made this year." — {name}',
      '"I can\'t imagine going back." — {name}',
      '"Exceeded every expectation." — {name}',
      '"A game-changer for our entire team." — {name}',
    ],
  },
  general: {
    headlines: [
      'Elevate Your Brand',
      'Design Without Limits',
      'Create. Inspire. Grow.',
      'Your Vision, Amplified',
      'Where Ideas Take Shape',
    ],
    subtexts: [
      'Professional design made effortless for every team.',
      'From concept to creation in minutes, not hours.',
      'Stand out with designs that capture your unique voice.',
      'Empower your team with on-brand content creation.',
      'Beautiful, consistent, and always on-brand.',
    ],
  },
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function inferContentType(prompt: string): keyof typeof CONTENT_TEMPLATES {
  const lower = prompt.toLowerCase()
  if (lower.includes('launch') || lower.includes('introducing') || lower.includes('new product'))
    return 'product-launch'
  if (lower.includes('sale') || lower.includes('discount') || lower.includes('promo') || lower.includes('offer'))
    return 'sale-promo'
  if (lower.includes('event') || lower.includes('invite') || lower.includes('webinar') || lower.includes('conference'))
    return 'event-invite'
  if (lower.includes('testimonial') || lower.includes('review') || lower.includes('customer'))
    return 'testimonial'
  return 'general'
}

function generateColorScheme(styleDNA: StyleDNAProfile | null, variation: number) {
  const defaultSchemes = [
    { primary: '#001B42', secondary: '#2563EB', accent: '#CDFF2A', background: '#001B42' },
    { primary: '#1a1a2e', secondary: '#e94560', accent: '#0f3460', background: '#16213e' },
    { primary: '#2d3436', secondary: '#6c5ce7', accent: '#00cec9', background: '#0c0c0c' },
  ]

  if (styleDNA && styleDNA.primaryColors.length > 0) {
    const primary = styleDNA.primaryColors[0]?.hex || '#001B42'
    const secondary = styleDNA.secondaryColors[0]?.hex || styleDNA.primaryColors[1]?.hex || '#2563EB'
    const accent = styleDNA.accentColors[0]?.hex || '#CDFF2A'

    if (variation === 0) return { primary, secondary, accent, background: primary }
    if (variation === 1) return { primary: secondary, secondary: primary, accent, background: secondary }
    return { primary: accent, secondary: primary, accent: secondary, background: primary }
  }

  return defaultSchemes[variation % defaultSchemes.length]
}

function generateDesignNotes(styleDNA: StyleDNAProfile | null, contentType: string, variation: number): string {
  const notes: string[] = []
  if (styleDNA && styleDNA.confidenceScore > 0) {
    notes.push(`Based on ${styleDNA.designCount} analyzed designs`)
    notes.push(`${styleDNA.alignmentPreference}-aligned layout matching brand preference`)
    if (styleDNA.primaryColors.length > 0) {
      notes.push(`Using brand color ${styleDNA.primaryColors[0].hex}`)
    }
    notes.push(`${styleDNA.hierarchyStrength} visual hierarchy applied`)
  }
  const variationLabels = ['Primary (most brand-aligned)', 'Alternative layout', 'Creative variation']
  notes.push(variationLabels[variation] || 'Standard')
  notes.push(`Content type: ${contentType}`)
  return notes.join('. ')
}

export interface GenerateOptions {
  prompt: string
  platform: Platform
  styleDNA: StyleDNAProfile | null
  styleIntensity?: number
  tone?: string
  audience?: string
  count?: number
}

export async function generateContent(options: GenerateOptions): Promise<GeneratedContent[]> {
  const { prompt, platform, styleDNA, styleIntensity = 80, count = 3 } = options

  // Simulate AI processing
  await delay(1500 + Math.random() * 2000)

  const contentType = inferContentType(prompt)
  const templates = CONTENT_TEMPLATES[contentType]
  const results: GeneratedContent[] = []

  for (let i = 0; i < count; i++) {
    const colors = generateColorScheme(styleDNA, i)
    const headlineTemplate = pickRandom(templates.headlines)
    const subtextTemplate = pickRandom(templates.subtexts)

    const headline = headlineTemplate
      .replace('{product}', 'Our Latest Creation')
      .replace('{industry}', 'design')
      .replace('{season}', 'Season')
      .replace('{discount}', '40')
      .replace('{event}', 'Design Summit 2026')
      .replace('{theme}', 'Innovation')

    const subtext = subtextTemplate
      .replace('{action}', 'create')
      .replace('{industry}', 'design')
      .replace('{discount}', '40')
      .replace('{code}', 'STYLE40')
      .replace('{date}', 'March 15')
      .replace('{name}', 'Sarah Chen, Design Lead')

    const baseScore = styleDNA && styleDNA.confidenceScore > 0 ? 70 : 60
    const variationPenalty = i * 8
    const intensityBonus = Math.round((styleIntensity / 100) * 15)
    const styleScore = Math.min(99, baseScore + intensityBonus - variationPenalty + Math.round(Math.random() * 10))

    const headingFont = styleDNA?.headingFonts[0] || { family: 'Inter', weights: [700], usage: 1 }
    const bodyFont = styleDNA?.bodyFonts[0] || { family: 'Inter', weights: [400], usage: 1 }
    const layout = styleDNA?.alignmentPreference || 'center'

    results.push({
      id: generateId(),
      companyId: styleDNA?.companyId || 'demo',
      createdBy: 'current-user',
      prompt,
      platform,
      contentType,
      useStyleDNA: !!styleDNA,
      styleIntensity,
      headline,
      subtext,
      colors,
      layout,
      typography: { heading: headingFont, body: bodyFont },
      composition: {
        backgroundType: i === 0 ? 'gradient' : i === 1 ? 'solid' : 'pattern',
        hasAccentBar: i !== 2,
        logoPosition: 'bottom-center',
        textPosition: 'center',
        decorativeElements: i === 0 ? ['gradient-orbs'] : i === 1 ? ['geometric-lines'] : ['abstract-shapes'],
      },
      designNotes: generateDesignNotes(styleDNA, contentType, i),
      styleScore,
      status: 'generated',
      downloadCount: 0,
      createdAt: new Date().toISOString(),
    })
  }

  return results
}

export function getTemplatePrompts(): { name: string; prompt: string; icon: string }[] {
  return [
    { name: 'Product Launch', prompt: 'Exciting product launch announcement, professional and innovative', icon: 'rocket' },
    { name: 'Sale Promotion', prompt: 'Limited time sale promotion, urgent and eye-catching', icon: 'tag' },
    { name: 'Event Invitation', prompt: 'Professional event invitation, elegant and engaging', icon: 'calendar' },
    { name: 'Customer Testimonial', prompt: 'Customer success story, authentic and inspiring', icon: 'quote' },
    { name: 'Team Update', prompt: 'Internal team announcement, warm and inclusive', icon: 'users' },
    { name: 'Social Media', prompt: 'Engaging social media post, trendy and shareable', icon: 'share' },
  ]
}
