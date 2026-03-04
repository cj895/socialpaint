import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/hooks/useAuth'
import { StyleDNAProvider } from '@/hooks/useStyleDNA'
import { lazy, Suspense } from 'react'
import AppLayout from '@/components/shared/AppLayout'

const LandingPage = lazy(() => import('@/pages/LandingPage'))
const PricingPage = lazy(() => import('@/pages/PricingPage'))
const SignUpPage = lazy(() => import('@/pages/SignUpPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const Dashboard = lazy(() => import('@/components/views/Dashboard'))
const DesignStudio = lazy(() => import('@/components/views/DesignStudio'))
const GenerateContent = lazy(() => import('@/components/views/GenerateContent'))
const AssetsLibrary = lazy(() => import('@/components/views/AssetsLibrary'))
const TeamManagement = lazy(() => import('@/components/views/TeamManagement'))
const Settings = lazy(() => import('@/components/views/Settings'))

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-10 h-10 border-3 border-blue-bright border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <StyleDNAProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />

              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/studio" element={<DesignStudio />} />
                <Route path="/generate" element={<GenerateContent />} />
                <Route path="/assets" element={<AssetsLibrary />} />
                <Route path="/team" element={<TeamManagement />} />
                <Route path="/settings" element={<Settings />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </StyleDNAProvider>
    </AuthProvider>
  )
}
