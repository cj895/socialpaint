import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import {
  User,
  Building2,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  X,
  Palette,
  Users,
} from 'lucide-react'

const STEPS = [
  { label: 'Account', icon: User },
  { label: 'Company', icon: Building2 },
  { label: 'Plan', icon: Palette },
  { label: 'Team', icon: Users },
]

const INDUSTRIES = [
  'Technology',
  'Fashion',
  'Finance',
  'Healthcare',
  'Education',
  'Retail',
  'Agency',
  'Other',
]

const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-1000', '1000+']

const ROLES: { value: 'designer' | 'creator' | 'admin'; label: string; description: string }[] = [
  { value: 'designer', label: 'Designer', description: 'Create and manage brand designs' },
  { value: 'creator', label: 'Creator', description: 'Generate content using AI tools' },
  { value: 'admin', label: 'Admin', description: 'Full access and team management' },
]

interface Plan {
  id: 'starter' | 'professional' | 'enterprise'
  name: string
  price: string
  priceLabel: string
  features: string[]
  highlighted: boolean
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    priceLabel: '/month',
    features: [
      '3 designer seats',
      '50 AI generations/month',
      'Basic Style DNA',
      '5 GB storage',
      'Email support',
    ],
    highlighted: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$99',
    priceLabel: '/month',
    features: [
      '10 designer seats',
      '500 AI generations/month',
      'Advanced Style DNA',
      '50 GB storage',
      'Priority support',
      'Custom templates',
    ],
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    priceLabel: '',
    features: [
      'Unlimited seats',
      'Unlimited AI generations',
      'Full Style DNA suite',
      'Unlimited storage',
      'Dedicated support',
      'SSO & advanced security',
      'Custom integrations',
    ],
    highlighted: false,
  },
]

interface TeamMember {
  email: string
  role: 'designer' | 'creator' | 'admin'
}

export default function SignUpPage() {
  const navigate = useNavigate()
  const { signUp } = useAuth()

  const [currentStep, setCurrentStep] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Step 1: Account
  const [companyName, setCompanyName] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'designer' | 'creator' | 'admin'>('designer')

  // Step 2: Company Profile
  const [industry, setIndustry] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [primaryColor, setPrimaryColor] = useState('#2563EB')
  const [logoFile, setLogoFile] = useState<File | null>(null)

  // Step 3: Plan
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'professional' | 'enterprise'>('professional')

  // Step 4: Team
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<'designer' | 'creator' | 'admin'>('designer')

  function validateStep(step: number): boolean {
    const newErrors: Record<string, string> = {}

    if (step === 0) {
      if (!companyName.trim()) newErrors.companyName = 'Company name is required'
      if (!fullName.trim()) newErrors.fullName = 'Full name is required'
      if (!email.trim()) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email address'
      if (!password) newErrors.password = 'Password is required'
      else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    }

    if (step === 1) {
      if (!industry) newErrors.industry = 'Select an industry'
      if (!companySize) newErrors.companySize = 'Select company size'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleNext() {
    if (!validateStep(currentStep)) return
    setCurrentStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(s - 1, 0))
  }

  function handleAddTeamMember() {
    if (!inviteEmail.trim()) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail)) return
    if (teamMembers.some((m) => m.email === inviteEmail)) return

    setTeamMembers((prev) => [...prev, { email: inviteEmail, role: inviteRole }])
    setInviteEmail('')
    setInviteRole('designer')
  }

  function handleRemoveTeamMember(emailToRemove: string) {
    setTeamMembers((prev) => prev.filter((m) => m.email !== emailToRemove))
  }

  function handleComplete() {
    signUp({
      companyName,
      fullName,
      email,
      password,
      role,
      industry,
      companySize,
      primaryColor,
      plan: selectedPlan,
      logoUrl: logoFile ? URL.createObjectURL(logoFile) : undefined,
    })
    navigate('/onboarding')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="py-6 px-8">
        <Link to="/" className="text-2xl font-bold text-navy-dark">
          social<span className="text-blue-bright">p</span>
          <span className="text-neon-lime">AI</span>nt
        </Link>
      </div>

      <div className="flex-1 flex items-start justify-center px-4 pb-12">
        <div className="w-full max-w-2xl">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {STEPS.map((step, index) => {
                const Icon = step.icon
                const isCompleted = index < currentStep
                const isCurrent = index === currentStep

                return (
                  <div key={step.label} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
                          isCompleted && 'bg-neon-lime text-navy-dark',
                          isCurrent && 'bg-blue-bright text-white',
                          !isCompleted && !isCurrent && 'bg-gray-200 text-gray-400'
                        )}
                      >
                        {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                      </div>
                      <span
                        className={cn(
                          'text-xs mt-1.5 font-medium',
                          isCurrent ? 'text-navy-dark' : 'text-gray-400'
                        )}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < STEPS.length - 1 && (
                      <div
                        className={cn(
                          'flex-1 h-0.5 mx-3 mt-[-1rem] transition-all duration-300',
                          index < currentStep ? 'bg-neon-lime' : 'bg-gray-200'
                        )}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Step Content */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              {/* Step 1: Create Account */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-dark">Create your account</h2>
                    <p className="text-gray-500 mt-1">Get started with socialpAInt in minutes</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company name</label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Your company name"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className={cn('pl-10', errors.companyName && 'border-red-500')}
                        />
                      </div>
                      {errors.companyName && (
                        <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Your full name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={cn('pl-10', errors.fullName && 'border-red-500')}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Work email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={cn('pl-10', errors.email && 'border-red-500')}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="password"
                          placeholder="Minimum 8 characters"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={cn('pl-10', errors.password && 'border-red-500')}
                        />
                      </div>
                      {errors.password && (
                        <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Your role</label>
                      <div className="grid grid-cols-3 gap-3">
                        {ROLES.map((r) => (
                          <button
                            key={r.value}
                            type="button"
                            onClick={() => setRole(r.value)}
                            className={cn(
                              'p-3 rounded-lg border-2 text-left transition-all duration-200 cursor-pointer',
                              role === r.value
                                ? 'border-blue-bright bg-blue-bright/5'
                                : 'border-gray-200 hover:border-gray-300'
                            )}
                          >
                            <div className="text-sm font-semibold text-navy-dark">{r.label}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{r.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Company Profile */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-dark">Company profile</h2>
                    <p className="text-gray-500 mt-1">Tell us about your business to personalize your experience</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry</label>
                      <Select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className={cn(errors.industry && 'border-red-500')}
                      >
                        <option value="">Select your industry</option>
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </Select>
                      {errors.industry && (
                        <p className="text-red-500 text-xs mt-1">{errors.industry}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company size</label>
                      <Select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className={cn(errors.companySize && 'border-red-500')}
                      >
                        <option value="">Select company size</option>
                        {COMPANY_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {size} employees
                          </option>
                        ))}
                      </Select>
                      {errors.companySize && (
                        <p className="text-red-500 text-xs mt-1">{errors.companySize}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Primary brand color
                      </label>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <input
                            type="color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="w-12 h-10 rounded-lg border border-gray-300 cursor-pointer p-0.5"
                          />
                        </div>
                        <Input
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          placeholder="#2563EB"
                          className="flex-1 font-mono"
                          maxLength={7}
                        />
                        <div
                          className="w-10 h-10 rounded-lg border border-gray-200 shrink-0"
                          style={{ backgroundColor: primaryColor }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Company logo <span className="text-gray-400 font-normal">(optional)</span>
                      </label>
                      <div
                        className={cn(
                          'border-2 border-dashed rounded-lg p-6 text-center transition-colors',
                          logoFile ? 'border-blue-bright bg-blue-bright/5' : 'border-gray-300 hover:border-gray-400'
                        )}
                      >
                        {logoFile ? (
                          <div className="flex items-center justify-center gap-3">
                            <Palette className="w-5 h-5 text-blue-bright" />
                            <span className="text-sm text-navy-dark font-medium">{logoFile.name}</span>
                            <button
                              type="button"
                              onClick={() => setLogoFile(null)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer">
                            <Palette className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-gray-400 mt-1">SVG, PNG, or JPG (max 2 MB)</p>
                            <input
                              type="file"
                              accept="image/svg+xml,image/png,image/jpeg"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files?.[0]) setLogoFile(e.target.files[0])
                              }}
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Choose Plan */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-dark">Choose your plan</h2>
                    <p className="text-gray-500 mt-1">
                      Start with a 14-day free trial. No credit card required.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlan(plan.id)}
                        className={cn(
                          'relative rounded-xl border-2 p-5 text-left transition-all duration-200 cursor-pointer',
                          selectedPlan === plan.id
                            ? plan.highlighted
                              ? 'border-blue-bright bg-blue-bright/5 shadow-md'
                              : 'border-blue-bright bg-blue-bright/5'
                            : plan.highlighted
                              ? 'border-gray-200 bg-white shadow-sm'
                              : 'border-gray-200 bg-white'
                        )}
                      >
                        {plan.highlighted && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                            <span className="bg-neon-lime text-navy-dark text-xs font-bold px-3 py-1 rounded-full">
                              Most Popular
                            </span>
                          </div>
                        )}
                        <div className="mb-3">
                          <h3 className="font-semibold text-navy-dark">{plan.name}</h3>
                          <div className="mt-1">
                            <span className="text-2xl font-bold text-navy-dark">{plan.price}</span>
                            {plan.priceLabel && (
                              <span className="text-sm text-gray-500">{plan.priceLabel}</span>
                            )}
                          </div>
                        </div>
                        <ul className="space-y-2">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                              <Check className="w-4 h-4 text-neon-lime shrink-0 mt-0.5" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        {selectedPlan === plan.id && (
                          <div className="mt-4 flex items-center justify-center">
                            <div className="bg-blue-bright text-white text-xs font-medium px-3 py-1 rounded-full">
                              Selected
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Invite Team */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-dark">Invite your team</h2>
                    <p className="text-gray-500 mt-1">
                      Collaboration is better together. Add team members now or skip for later.
                    </p>
                  </div>

                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="email"
                          placeholder="colleague@company.com"
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          className="pl-10"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              handleAddTeamMember()
                            }
                          }}
                        />
                      </div>
                    </div>
                    <div className="w-36">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                      <Select
                        value={inviteRole}
                        onChange={(e) => setInviteRole(e.target.value as 'designer' | 'creator' | 'admin')}
                      >
                        <option value="designer">Designer</option>
                        <option value="creator">Creator</option>
                        <option value="admin">Admin</option>
                      </Select>
                    </div>
                    <Button
                      type="button"
                      variant="primary"
                      onClick={handleAddTeamMember}
                      className="shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>
                  </div>

                  {teamMembers.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">
                        Team members ({teamMembers.length})
                      </p>
                      {teamMembers.map((member) => (
                        <div
                          key={member.email}
                          className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-bright/10 flex items-center justify-center">
                              <Mail className="w-4 h-4 text-blue-bright" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-navy-dark">{member.email}</p>
                              <p className="text-xs text-gray-500 capitalize">{member.role}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveTeamMember(member.email)}
                            className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {teamMembers.length === 0 && (
                    <div className="rounded-lg bg-gray-50 border border-dashed border-gray-300 p-8 text-center">
                      <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">No team members added yet</p>
                      <p className="text-xs text-gray-400 mt-1">
                        Add colleagues above or skip this step for now
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div>
                  {currentStep > 0 && (
                    <Button variant="ghost" onClick={handleBack} type="button">
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </Button>
                  )}
                  {currentStep === 0 && (
                    <p className="text-sm text-gray-500">
                      Already have an account?{' '}
                      <Link to="/login" className="text-blue-bright font-medium hover:underline">
                        Sign in
                      </Link>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {currentStep === 3 && (
                    <Button variant="ghost" onClick={handleComplete} type="button">
                      Skip for now
                    </Button>
                  )}
                  {currentStep < STEPS.length - 1 ? (
                    <Button variant="lime" onClick={handleNext} type="button">
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button variant="lime" onClick={handleComplete} type="button">
                      Complete Setup
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
