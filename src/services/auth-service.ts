import type { User, Company } from '@/types'
import { generateId } from '@/lib/utils'

const USER_KEY = 'socialpaint_user'
const COMPANY_KEY = 'socialpaint_company'

export function getCurrentUser(): User | null {
  const stored = localStorage.getItem(USER_KEY)
  return stored ? JSON.parse(stored) : null
}

export function getCurrentCompany(): Company | null {
  const stored = localStorage.getItem(COMPANY_KEY)
  return stored ? JSON.parse(stored) : null
}

export function signUp(data: {
  companyName: string
  fullName: string
  email: string
  password: string
  role: 'designer' | 'creator' | 'admin'
  industry: string
  companySize: string
  primaryColor: string
  plan: 'starter' | 'professional' | 'enterprise'
  logoUrl?: string
}): { user: User; company: Company } {
  const companyId = generateId()
  const userId = generateId()
  const now = new Date().toISOString()
  const trialEnd = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()

  const company: Company = {
    id: companyId,
    name: data.companyName,
    logoUrl: data.logoUrl,
    industry: data.industry,
    companySize: data.companySize,
    primaryColor: data.primaryColor || '#2563EB',
    subscriptionPlan: data.plan,
    subscriptionStatus: 'trial',
    trialEndsAt: trialEnd,
    createdAt: now,
  }

  const user: User = {
    id: userId,
    companyId,
    email: data.email,
    fullName: data.fullName,
    role: data.role,
    createdAt: now,
    lastActiveAt: now,
  }

  localStorage.setItem(COMPANY_KEY, JSON.stringify(company))
  localStorage.setItem(USER_KEY, JSON.stringify(user))

  return { user, company }
}

export function login(email: string, _password: string): { user: User; company: Company } | null {
  const user = getCurrentUser()
  const company = getCurrentCompany()

  if (user && company && user.email === email) {
    user.lastActiveAt = new Date().toISOString()
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    return { user, company }
  }

  // Demo account
  if (email === 'demo@socialpaint.com') {
    return signUp({
      companyName: 'Acme Design Co',
      fullName: 'Demo User',
      email: 'demo@socialpaint.com',
      password: 'demo',
      role: 'admin',
      industry: 'Technology',
      companySize: '51-200',
      primaryColor: '#2563EB',
      plan: 'professional',
    })
  }

  return null
}

export function logout(): void {
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(COMPANY_KEY)
}

export function updateCompany(updates: Partial<Company>): Company | null {
  const company = getCurrentCompany()
  if (!company) return null
  const updated = { ...company, ...updates }
  localStorage.setItem(COMPANY_KEY, JSON.stringify(updated))
  return updated
}

export function updateUser(updates: Partial<User>): User | null {
  const user = getCurrentUser()
  if (!user) return null
  const updated = { ...user, ...updates }
  localStorage.setItem(USER_KEY, JSON.stringify(updated))
  return updated
}

export function isAuthenticated(): boolean {
  return !!getCurrentUser()
}
