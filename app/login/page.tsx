'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // TODO: Implement authentication logic
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = '/dashboard';
    }, 1000);
  };

  return (
    <div className="h-dvh flex overflow-hidden">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Content Container with Flexbox Layout */}
        <div className="relative z-10 flex flex-col justify-between w-full px-8 py-10 xl:px-12 xl:py-12 min-h-0">
          {/* Top Section - Logo & Branding */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 xl:w-14 xl:h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                <svg className="w-7 h-7 xl:w-8 xl:h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div className="text-white">
                <h1 className="text-xl xl:text-2xl font-bold">KASAANA</h1>
                <p className="text-xs xl:text-sm text-primary-100">Herbal Products</p>
              </div>
            </div>
          </div>

          {/* Middle Section - Main Content */}
          <div className="flex-1 flex flex-col justify-center min-h-0 py-6">
            <div className="text-white space-y-4 xl:space-y-6">
              <h2 className="text-3xl xl:text-4xl font-bold leading-tight">
                Manage Your<br />
                Herbal Business<br />
                <span className="text-primary-200">Efficiently</span>
              </h2>
              <p className="text-base xl:text-lg text-primary-100 max-w-md">
                Complete manufacturing, inventory, sales, and financial management system for herbal beverage production in Uganda.
              </p>
              
              <div className="space-y-3 xl:space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 xl:w-12 xl:h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                    <svg className="w-5 h-5 xl:w-6 xl:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm xl:text-base">Production Tracking</p>
                    <p className="text-xs xl:text-sm text-primary-100">Complete batch traceability</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 xl:w-12 xl:h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                    <svg className="w-5 h-5 xl:w-6 xl:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm xl:text-base">Real-time Analytics</p>
                    <p className="text-xs xl:text-sm text-primary-100">Business intelligence at your fingertips</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 xl:w-12 xl:h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                    <svg className="w-5 h-5 xl:w-6 xl:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm xl:text-base">Secure & Compliant</p>
                    <p className="text-xs xl:text-sm text-primary-100">UNBS & URA standards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Copyright */}
          <div className="flex-shrink-0 text-primary-100 text-xs xl:text-sm">
            © 2024 Kasaana Herbal Products. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 bg-neutral-50 overflow-y-auto min-w-0">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-neutral-900">KASAANA</h1>
              <p className="text-xs text-neutral-700">Herbal Products</p>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-10 border border-neutral-200">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Welcome Back</h2>
              <p className="text-sm sm:text-base text-neutral-700">Sign in to access your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Username or Email"
                type="text"
                placeholder="Enter your username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                error={errors.username}
                disabled={isLoading}
                required
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={errors.password}
                disabled={isLoading}
                required
              />

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label className="flex items-center cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 mr-2 rounded border-neutral-300 text-primary-600 focus:ring-primary-500 cursor-pointer" 
                  />
                  <span className="text-neutral-700 group-hover:text-neutral-900">Remember me</span>
                </label>
                <a href="#" className="text-primary-600 hover:text-primary-700 font-medium hover:underline">
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-5"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Sign In
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-neutral-200">
              <p className="text-xs text-center text-neutral-600">
                Kasaana Herbal Products Management System v1.0<br />
                Authorized personnel only
              </p>
            </div>
          </div>

          {/* Support Link */}
          <p className="text-center text-xs sm:text-sm text-neutral-700 mt-4">
            Need help? <a href="#" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}
