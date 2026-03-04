import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, Company } from '@/types'
import * as authService from '@/services/auth-service'

interface AuthContextType {
  user: User | null
  company: Company | null
  isAuthenticated: boolean
  signUp: (data: Parameters<typeof authService.signUp>[0]) => { user: User; company: Company }
  login: (email: string, password: string) => { user: User; company: Company } | null
  logout: () => void
  updateCompany: (updates: Partial<Company>) => void
  updateUser: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser())
  const [company, setCompany] = useState<Company | null>(() => authService.getCurrentCompany())

  const signUp = useCallback((data: Parameters<typeof authService.signUp>[0]) => {
    const result = authService.signUp(data)
    setUser(result.user)
    setCompany(result.company)
    return result
  }, [])

  const login = useCallback((email: string, password: string) => {
    const result = authService.login(email, password)
    if (result) {
      setUser(result.user)
      setCompany(result.company)
    }
    return result
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
    setCompany(null)
  }, [])

  const updateCompanyCtx = useCallback((updates: Partial<Company>) => {
    const updated = authService.updateCompany(updates)
    if (updated) setCompany(updated)
  }, [])

  const updateUserCtx = useCallback((updates: Partial<User>) => {
    const updated = authService.updateUser(updates)
    if (updated) setUser(updated)
  }, [])

  return (
    <AuthContext.Provider value={{
      user, company, isAuthenticated: !!user,
      signUp, login, logout,
      updateCompany: updateCompanyCtx, updateUser: updateUserCtx,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
