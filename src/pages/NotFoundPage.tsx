import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-navy-dark flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-neon-lime mb-4">404</div>
        <h1 className="text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-gray-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" asChild>
            <Link to="/" className="text-white border-white/20 hover:bg-white/10">
              <Home className="w-4 h-4 mr-2" /> Home
            </Link>
          </Button>
          <Button variant="lime" asChild>
            <Link to="/dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" /> Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
