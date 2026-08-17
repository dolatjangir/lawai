"use client"
import { ArrowRight, Play, Sparkles, Star } from 'lucide-react'
import Link from 'next/link'

interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'member' | 'moderator' | 'admin' | 'expert';
  reputation: number;
  joinedAt: string;
  location?: string;
  bio?: string;
  badges: string[];
}

const topUsers: User[] = [
  { id: '1', name: 'Adv. Priya Sharma', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', role: 'admin', reputation: 5420, joinedAt: '2022-01-10', badges: ['Founding Member', 'Community Hero'] },
  { id: '2', name: 'Adv. Rajesh Mehta', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', role: 'moderator', reputation: 3890, joinedAt: '2022-08-22', badges: ['Technical Expert'] },
  { id: '3', name: 'Adv. Ananya Gupta', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face', role: 'expert', reputation: 3150, joinedAt: '2023-02-14', badges: ['Rising Star'] },
  { id: '4', name: 'Adv. Vikram Patel', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', role: 'member', reputation: 1280, joinedAt: '2023-11-05', badges: [] },
];


function Hero() {
  return (
    <div>
         {/* Hero Section */}
            <section className="relative mt-12 pt-28 pb-8 lg:pt-24  overflow-hidden">
              <div className="absolute inset-0 bg-[url('/assets/mobile-screen-hero-image.png')] sm:bg-[url('https://res.cloudinary.com/djipgt6vc/image/upload/v1774335521/hero-2_daxnm1.png')] bg-center bg-cover lg:h-screen after:bg-slate-900/10 after:absolute after:top-0 after:left-0 after:w-full after:h-full bg-no-repeat " />
              <div className="absolute top-0 right-0 w-1/2 h-full  to-transparent " />
              
              <div className="relative w-full h-full  px-[var(--space-4)] sm:px-[var(--space-6)] lg:px-[var(--space-8)]">
                <div className="grid sm:grid-cols-2   items-center">
                  <div className="space-y-[var(--space-4)]">
                    <div className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-2)] py-[var(--space-2)] rounded-[var(--radius-full)] bg-[var(--color-primary-100)] text-[var(--color-primary-700)] text-sm font-semibold">
                      <Sparkles className="w-4 h-4" />
                      <span>Helping 10,000+ legal professionals practice smarter</span>
                    </div>
                    
                    <h1 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white ">
                      Research Faster, Draft Smarter, and Win More Cases{" "}
                      <span className="bg-white bg-clip-text text-transparent">
                        with AI-Powered Legal Intelligence
                      </span>
                      
                    </h1>
                    
                    <p className="text-xl text-[var(--color-secondary-50)] leading-relaxed max-w-xl">
                      From statute research to contract drafting and case strategy — let 10 specialized Indian law AI agents handle the heavy lifting while you focus on advocacy.
                    </p>
      
                    <div className="flex flex-col sm:flex-row gap-[var(--space-4)]">
                      <Link href='https://app.lawai.in/register' className="cursor-pointer">
                      <button className="group px-[var(--space-8)] py-[var(--space-4)] bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] text-[var(--text-inverse)] font-semibold rounded-[var(--radius-full)] transition-all duration-[var(--duration-fast)] shadow-xl hover:shadow-2xl flex items-center justify-center gap-[var(--space-2)]" style={{ boxShadow: '0 20px 25px -5px var(--color-primary-600)/25' }}>
                        Get Started Free
                        <ArrowRight className="w-5 h-5 hover:translate-x-1 transition-transform duration-[var(--duration-fast)]" />
                      </button></Link>
                    </div>
      
                   
                  </div>
      
                 <div className="hero-visual relative">
                       <div className="bg-transparent   rounded-3xl   relative z-10 ">
                        <img
                          src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335519/hero-right-img-estateai_qvw9of.png" 
                           alt="LawAI Dashboard" 
                           
                           className="rounded-2xl w-full h-full object-cover"
                         />
                      
                       </div>
                     </div>
                </div>
              </div>
            </section>
    </div>
  )
}

export default Hero