"use client"
import React, { useState } from 'react';
import {
  Scale,
  ShieldCheck,
  Lock,
  Zap,
  Clock,
  Mail,
  Phone,
  Eye,
  EyeOff,
  Info,
  ArrowRight,
} from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'email' | 'phone'>('email');

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[var(--color-neutral-50)]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row w-full bg-white">
        
        {/* Left Column - Branding & Info */}
        <div className="hidden lg:flex max-w-dvh relative flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c051a] to-[var(--color-primary-920)] text-white">
          {/* Subtle Background Pattern Simulation */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute top-1/4 right-0 grid grid-cols-6 gap-2 p-8 opacity-20">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-white rounded-full" />
            ))}
          </div>

          <div className="p-12 relative z-10 flex-1 flex flex-col">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-16">
              <div className="w-10 h-10 rounded-lg border-2 border-white/20 bg-white/10 flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-wide">LawSetu</h1>
                <p className="text-[10px] tracking-wider text-white/70 uppercase">AI Powered Legal Platform</p>
              </div>
            </div>

            {/* Hero Copy */}
            <h2 className="text-5xl font-serif font-bold leading-tight mb-4">
              Intelligent Legal <br /> Solutions. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-600)]">
                Powered by AI.
              </span>
            </h2>
            
            <p className="text-[var(--color-neutral-200)] text-lg mb-12 max-w-md leading-relaxed">
              Get accurate legal answers, analyze cases, draft documents and much more with specialized AI legal agents.
            </p>

            <div className="w-16 h-[1px] bg-white/20 mb-10" />

            {/* Features List */}
            <div className="space-y-8 flex-1">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg border border-white/20 bg-white/5">
                  <ShieldCheck className="w-5 h-5 text-[var(--color-primary-200)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Trusted by 10,000+ Users</h3>
                  <p className="text-sm text-[var(--color-neutral-300)]">Lawyers, businesses & individuals across India</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg border border-white/20 bg-white/5">
                  <Lock className="w-5 h-5 text-[var(--color-primary-200)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Secure & Confidential</h3>
                  <p className="text-sm text-[var(--color-neutral-300)]">Your data and conversations are always safe</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg border border-white/20 bg-white/5">
                  <Zap className="w-5 h-5 text-[var(--color-primary-200)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">AI-Powered Accuracy</h3>
                  <p className="text-sm text-[var(--color-neutral-300)]">Advanced AI with Indian legal expertise</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg border border-white/20 bg-white/5">
                  <Clock className="w-5 h-5 text-[var(--color-primary-200)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">24/7 Legal Support</h3>
                  <p className="text-sm text-[var(--color-neutral-300)]">Get help anytime, anywhere</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Illustration (Simulated with a styled block matching the aesthetic) */}
          <div className="h-64 w-full relative z-0 mt-auto">
             <img 
               src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1200&auto=format&fit=crop" 
               alt="Legal Concept"
               className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay border-t-4 border-[var(--color-primary-800)]"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0c051a] via-transparent to-transparent" />
             {/* Text overlay on image like in the screenshot */}
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[var(--color-warning-500)] font-serif border-y border-[var(--color-warning-600)] py-1 px-8 bg-black/40 backdrop-blur-sm">
                <span className="block text-xl tracking-widest uppercase">Constitution</span>
                <span className="block text-sm tracking-widest uppercase">Of India</span>
             </div>
          </div>
        </div>

        {/* Right Column - Login Form */}
        <div className="flex-1 relative flex flex-col justify-center items-center p-6 lg:p-12 bg-[#f8fafc]">
          {/* Top Right Actions */}
          <div className="absolute top-8 right-12 text-sm text-[var(--color-neutral-600)] hidden md:block">
            Don't have an account?{' '}
            <a href="#" className="text-[var(--color-primary-600)] font-semibold hover:underline">
              Sign Up
            </a>
          </div>

          {/* Login Card */}
          <div className="w-full max-w-[480px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[var(--color-neutral-100)] p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--color-neutral-900)] mb-2">Welcome Back!</h2>
              <p className="text-[var(--color-neutral-500)] text-sm">Login to your LawSetu account to continue</p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[var(--color-neutral-200)] mb-8">
              <button
                onClick={() => setActiveTab('email')}
                className={`flex-1 pb-3 text-sm font-medium flex items-center justify-center gap-2 relative ${
                  activeTab === 'email'
                    ? 'text-[var(--color-primary-600)]'
                    : 'text-[var(--color-neutral-500)] hover:text-[var(--color-neutral-700)]'
                }`}
              >
                <Mail className="w-4 h-4" />
                Email Login
                {activeTab === 'email' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary-600)] rounded-t-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('phone')}
                className={`flex-1 pb-3 text-sm font-medium flex items-center justify-center gap-2 relative ${
                  activeTab === 'phone'
                    ? 'text-[var(--color-primary-600)]'
                    : 'text-[var(--color-neutral-500)] hover:text-[var(--color-neutral-700)]'
                }`}
              >
                <Phone className="w-4 h-4" />
                Phone Login
                {activeTab === 'phone' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary-600)] rounded-t-full" />
                )}
              </button>
            </div>

            {/* Form */}
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[var(--color-neutral-900)] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-[var(--color-neutral-400)]" />
                  </div>
                  <input
                    type="email"
                    className="block w-full pl-11 pr-3 py-3 border border-[var(--color-neutral-200)] rounded-lg text-sm text-[var(--color-neutral-900)] placeholder-[var(--color-neutral-400)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-100)] focus:border-[var(--color-primary-500)] transition-all"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-[var(--color-neutral-900)]">
                    Password
                  </label>
                  <a href="#" className="text-sm font-medium text-[var(--color-primary-600)] hover:underline">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-[var(--color-neutral-400)]" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="block w-full pl-11 pr-10 py-3 border border-[var(--color-neutral-200)] rounded-lg text-sm text-[var(--color-neutral-900)] placeholder-[var(--color-neutral-400)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-100)] focus:border-[var(--color-primary-500)] transition-all"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5 text-[var(--color-neutral-400)] hover:text-[var(--color-neutral-600)]" />
                    ) : (
                      <EyeOff className="h-5 w-5 text-[var(--color-neutral-400)] hover:text-[var(--color-neutral-600)]" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-[var(--color-neutral-300)] text-[var(--color-primary-600)] focus:ring-[var(--color-primary-500)]"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-[var(--color-neutral-700)]">
                    Remember me
                  </label>
                </div>
                <div className="flex items-center gap-1 text-sm text-[var(--color-neutral-500)] cursor-help">
                  Keep me signed in
                  <Info className="w-4 h-4" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary-500)] transition-colors mt-6"
              >
                Login to LawSetu
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--color-neutral-200)]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-[var(--color-neutral-400)]">OR</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-[var(--color-neutral-200)] rounded-lg shadow-sm bg-white text-sm font-medium text-[var(--color-neutral-700)] hover:bg-[var(--color-neutral-50)] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
              </button>
              <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-[var(--color-neutral-200)] rounded-lg shadow-sm bg-white text-sm font-medium text-[var(--color-neutral-700)] hover:bg-[var(--color-neutral-50)] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 21 21">
                  <path fill="#f25022" d="M1 1h9v9H1z"/>
                  <path fill="#00a4ef" d="M1 11h9v9H1z"/>
                  <path fill="#7fba00" d="M11 1h9v9h-9z"/>
                  <path fill="#ffb900" d="M11 11h9v9h-9z"/>
                </svg>
                Continue with Microsoft
              </button>
            </div>

            <div className="mt-8 flex items-start gap-3 bg-[var(--color-neutral-50)] p-4 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-[var(--color-primary-600)] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[var(--color-neutral-600)] leading-relaxed">
                Your data is protected with end-to-end encryption and we never share your information.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Global Footer */}
      <footer className="w-full bg-white border-t border-[var(--color-neutral-200)] py-5 px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--color-neutral-600)]">
        <p>© 2025 LawSetu. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[var(--color-primary-600)] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[var(--color-primary-600)] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[var(--color-primary-600)] transition-colors">Help Center</a>
        </div>
      </footer>
    </div>
  );
}