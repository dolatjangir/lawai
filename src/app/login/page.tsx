"use client";

import React, { useState } from "react";
import { 
  User, 
  Lock, 
  EyeOff, 
  Eye, 
  Scale, 
  FileText, 
  Lightbulb, 
  Building, 
  ClipboardCheck, 
  Users, 
  Settings, 
  Shield, 
  Brain, 
  Briefcase, 
  Gavel 
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  // Replicating the 10 agents from the right-side graphic
  const agents = [
    { name: "Contracts", icon: FileText },
    { name: "IP", icon: Lightbulb },
    { name: "Corporate", icon: Building },
    { name: "Compliance", icon: ClipboardCheck },
    { name: "HR", icon: Users },
    { name: "Corporate", icon: Briefcase },
    { name: "Compliance", icon: Scale },
    { name: "Security", icon: Shield },
    { name: "CAQ", icon: Brain },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-dvh bg-[#0a1128] bg-[url('/login-bg-img.png')] bg-cover bg-center bg-no-repeat flex flex-col justify-between font-sans relative overflow-hidden">
      
      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-around sm:mr-40 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto gap-8 lg:gap-16 z-10">
        
        {/* Left Side: Login Card */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] w-full max-w-[440px]  z-20">
          
          {/* Logo */}
          {/* <div className="flex items-center justify-center mb-6">
            <div className="bg-[var(--color-primary-900)] p-1.5 rounded-lg mr-2">
              <Scale className="text-white w-6 h-6" />
            </div>
            <span className="text-3xl font-bold text-[var(--color-primary-920)]">LawAI</span>
          </div> */}
          
          {/* Headings */}
          <h1 className="text-2xl font-bold text-center text-[var(--color-primary-920)] mb-1">
            Log in to LawAI
          </h1>
          <p className="text-center text-[var(--color-primary-600)] text-sm mb-8 font-medium">
            Access your 10 specialized Legal AI Agents
          </p>

          {/* Form */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  placeholder="hello@example.com" 
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-1 focus:ring-[var(--color-primary-500)] text-gray-900 placeholder-gray-400 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="w-full pl-11 pr-11 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-1 focus:ring-[var(--color-primary-500)] text-gray-900 placeholder-gray-400 transition-colors"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button 
              type="submit" 
              className="w-full bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] text-white font-semibold py-3 rounded-full shadow-md transition-all duration-300 transform active:scale-[0.98] mt-2"
            >
              LOG IN
            </button>

            {/* Options */}
            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[var(--color-primary-600)] focus:ring-[var(--color-primary-600)]" />
                <span className="ml-2 text-sm text-gray-700 font-medium">Remember Me</span>
              </label>
              <a href="#" className="text-sm text-[var(--color-primary-900)] font-semibold hover:underline">
                Forgot Password?
              </a>
            </div>

            {/* Divider */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink-0 mx-4 text-gray-500 text-sm">Or log in with</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            {/* Social Logins */}
            <div className="flex justify-center gap-4">
              <button type="button" className="p-2 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors bg-white shadow-sm">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </button>
              <button type="button" className="p-2 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors bg-white shadow-sm">
                <svg className="w-6 h-6" fill="#0077B5" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </button>
              <button type="button" className="p-2 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors bg-white shadow-sm">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#F25022" d="M11.4 11.4H1.5V1.5h9.9v9.9z" />
                  <path fill="#7FBA00" d="M22.5 11.4h-9.9V1.5h9.9v9.9z" />
                  <path fill="#00A4EF" d="M11.4 22.5H1.5h-9.9h9.9z" />
                  <path fill="#FFB900" d="M22.5 22.5h-9.9h-9.9h9.9z" />
                </svg>
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{' '}
              <a href="#" className="text-[var(--color-primary-600)] font-bold hover:underline">
                Sign Up Free
              </a>
            </p>
          </form>
        </div>

        {/* Right Side: Graphic & Text (Visible on Desktop) */}
        {/* <div className="hidden lg:flex flex-col items-center justify-center w-full max-w-xl xl:max-w-2xl">
          
         
          <div className="relative w-full aspect-[4/3] flex items-center justify-center mb-6">
            
         
            <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            
           
            <div className="relative z-10 grid grid-cols-5 gap-4">
               {agents.map((agent, index) => (
                 <div key={index} className="flex flex-col items-center justify-center w-20 h-24">
                   <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-[var(--color-primary-400)] shadow-[0_0_15px_rgba(156,92,196,0.5)] flex items-center justify-center mb-2 animate-float" style={{ animationDelay: `${index * 150}ms` }}>
                      <agent.icon className="text-white w-6 h-6 drop-shadow-md" />
                   </div>
                   <span className="text-[10px] text-blue-200 font-medium uppercase tracking-wider text-center">{agent.name}</span>
                 </div>
               ))}
            </div>
            
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300px] h-[300px] border border-blue-400/20 rounded-full border-dashed animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute w-[400px] h-[400px] border border-[var(--color-primary-300)]/20 rounded-full border-dotted animate-[spin_40s_linear_infinite_reverse]"></div>
            </div>
          </div>

          <h2 className="text-3xl xl:text-4xl font-bold text-white text-center leading-tight drop-shadow-lg">
            Unleash the Power of<br />10 Legal AI Agents
          </h2>
        </div> */}
      </main>

      {/* Footer */}
      {/* <footer className="py-6 text-center z-10">
        <p className="text-sm text-gray-300 font-light">
          LawAI © 2024. All Rights Reserved. <span className="mx-1">|</span> 
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a> <span className="mx-1">|</span> 
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </p>
      </footer> */}
    </div>
  );
}