import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { StyleDNAProfile, DesignElement } from '@/types'
import * as styleDNAService from '@/services/style-dna-service'

interface StyleDNAContextType {
  profile: StyleDNAProfile | null
  loadProfile: (companyId: string) => void
  updateFromDesign: (elements: DesignElement[], backgroundColor?: string) => void
  getObservations: (elements: DesignElement[], backgroundColor?: string) => string[]
  confidenceLabel: string
}

const StyleDNAContext = createContext<StyleDNAContextType | null>(null)

export function StyleDNAProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StyleDNAProfile | null>(null)

  const loadProfile = useCallback((companyId: string) => {
    const p = styleDNAService.getStyleDNA(companyId)
    setProfile(p)
  }, [])

  const updateFromDesign = useCallback((elements: DesignElement[], backgroundColor?: string) => {
    if (!profile) return
    const updated = styleDNAService.updateStyleDNAFromDesign(profile, elements, backgroundColor)
    setProfile(updated)
  }, [profile])

  const getObservations = useCallback((elements: DesignElement[], backgroundColor?: string) => {
    return styleDNAService.getObservations(elements, backgroundColor)
  }, [])

  const confidenceLabel = profile ? styleDNAService.getConfidenceLabel(profile.confidenceScore) : 'Not Started'

  return (
    <StyleDNAContext.Provider value={{ profile, loadProfile, updateFromDesign, getObservations, confidenceLabel }}>
      {children}
    </StyleDNAContext.Provider>
  )
}

export function useStyleDNA(): StyleDNAContextType {
  const ctx = useContext(StyleDNAContext)
  if (!ctx) throw new Error('useStyleDNA must be used within StyleDNAProvider')
  return ctx
}
