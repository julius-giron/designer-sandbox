import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader2, AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'
import { BrandLogo } from '../../components/BrandLogo'

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

export function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const newErrors: { email?: string; password?: string } = {}
    if (!email) newErrors.email = 'Email is required'
    if (!password) newErrors.password = 'Password is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 px-6 py-12">
      <div className="w-full max-w-[420px]">
        <div className="flex items-center justify-center gap-2.5 mb-6">
          <BrandLogo className="w-6 h-5 text-[#0077B6]" />
          <span className="text-[15px] font-medium text-slate-900 dark:text-slate-100">
            Brand Mentality
          </span>
        </div>

        <div className="text-center space-y-2 mb-6">
          <h1 className="text-[32px] font-light tracking-tight text-slate-900 dark:text-slate-100">
            Sign in
          </h1>
          <p className="text-[15px] leading-6 text-slate-500 dark:text-slate-400">
            Continue to Brand Mentality.
          </p>
        </div>

        <div className="space-y-6">
          <button
            type="button"
            className={cn(
              'w-full h-11 flex items-center justify-center gap-2.5 rounded-lg text-[14px] font-medium transition-all duration-150',
              'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700',
              'text-slate-700 dark:text-slate-200',
              'hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900'
            )}
          >
            <GoogleIcon className="w-4 h-4" />
            Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-[240px] border-t border-slate-200/70 dark:border-slate-700/70" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-slate-50 dark:bg-slate-900 px-3 text-[12px] text-slate-400 dark:text-slate-500">
                or
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-[13px] font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={cn(
                  'w-full h-11 px-3 text-[15px] rounded-lg border transition-all duration-150',
                  'bg-white dark:bg-slate-800',
                  'text-slate-900 dark:text-slate-100',
                  'placeholder:text-slate-400 dark:placeholder:text-slate-500',
                  'focus:outline-none focus:ring-2 focus:ring-[#0077B6] focus:ring-offset-2 focus:border-[#0077B6] dark:focus:ring-offset-slate-900',
                  errors.email
                    ? 'border-rose-300 dark:border-rose-700'
                    : 'border-slate-300 dark:border-slate-700'
                )}
              />
              {errors.email && (
                <p className="mt-1.5 text-[12px] text-rose-600 dark:text-rose-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-[13px] font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={cn(
                    'w-full h-11 px-3 pr-14 text-[15px] rounded-lg border transition-all duration-150',
                    'bg-white dark:bg-slate-800',
                    'text-slate-900 dark:text-slate-100',
                    'placeholder:text-slate-400 dark:placeholder:text-slate-500',
                    'focus:outline-none focus:ring-2 focus:ring-[#0077B6] focus:ring-offset-2 focus:border-[#0077B6] dark:focus:ring-offset-slate-900',
                    errors.password
                      ? 'border-rose-300 dark:border-rose-700'
                      : 'border-slate-300 dark:border-slate-700'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-[14px] font-normal text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-[12px] text-rose-600 dark:text-rose-400">{errors.password}</p>
              )}
              <div className="flex justify-end mt-2">
                <Link
                  to="/reset-password"
                  className="text-[13px] font-medium leading-5 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                'w-full h-12 flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium transition-all duration-150',
                'bg-[#0077B6] text-white',
                'hover:bg-[#006494]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[13px] leading-5 text-slate-500 dark:text-slate-400 mt-8">
          New here?{' '}
          <Link
            to="/signup"
            className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium transition-colors"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
