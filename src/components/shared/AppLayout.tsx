import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import AppNav from '@/components/shared/Navigation'
import Sidebar from '@/components/shared/Sidebar'
import { useEffect } from 'react'
import { useStyleDNA } from '@/hooks/useStyleDNA'

export default function AppLayout() {
  const { isAuthenticated, company } = useAuth()
  const { loadProfile } = useStyleDNA()

  useEffect(() => {
    if (company) {
      loadProfile(company.id)
    }
  }, [company, loadProfile])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppNav />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
