// app/contract-analysis/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Filter, 
  Target, 
  Clock, 
  MessageSquare, 
  BarChart3,
  Zap,
  ArrowRight,
  Play,
  CheckCircle2,
  ChevronRight,
  Star,
  Phone,
  Mail,
  MoreHorizontal,
  Search,
  Plus,
  AlertCircle,
  TrendingUp,
  Brain,
  Inbox,
  Bell,
  Settings,
  Menu,
  X
} from 'lucide-react';

// 1. Hero Section
const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[var(--color-primary-50)] via-white to-white">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-primary-200)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-secondary-200)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-100)] border border-[var(--color-primary-200)] mb-8">
            <Target className="w-4 h-4 text-[var(--color-primary-600)]" />
            <span className="text-sm font-semibold text-[var(--color-primary-700)]">Never miss a hidden liability</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--color-primary-900)] tracking-tight mb-6 leading-tight">
            Review Contracts Faster with{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-[var(--color-primary-600)]">AI-Powered</span>
              <svg className="absolute -bottom-2 left-0 w-full h-4 text-[var(--color-primary-200)] -z-0" viewBox="0 0 200 8" preserveAspectRatio="none">
                <path d="M0,4 Q100,0 200,4" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            {' '}Analysis
          </h1>
          
          <p className="text-xl lg:text-2xl text-[var(--color-primary-800)]/70 leading-relaxed max-w-2xl mx-auto mb-10">
            Upload, review, and validate agreements automatically. 
            makemylead's Contract & Agreement Agent works 24/7 to identify risks, flag non-standard clauses, and suggest precision edits.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group w-full sm:w-auto px-8 py-4 bg-[var(--color-primary-600)] text-white rounded-xl font-semibold shadow-xl shadow-[var(--color-primary-600)]/25 hover:shadow-[var(--color-primary-600)]/40 hover:bg-[var(--color-primary-700)] transition-all duration-300 flex items-center justify-center gap-2 text-lg">
              Start Analyzing Contracts
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group w-full sm:w-auto px-8 py-4 bg-white text-[var(--color-primary-700)] border-2 border-[var(--color-primary-200)] rounded-xl font-semibold hover:border-[var(--color-primary-400)] hover:bg-[var(--color-primary-50)] transition-all duration-300 flex items-center justify-center gap-2 text-lg">
              <Play className="w-5 h-5 fill-current" />
              See AI Redlining in Action
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-primary-600)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Trained on Indian Law</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Bank-grade encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Clause-level precision</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 2. Core Features Section
const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Filter className="w-6 h-6" />,
      title: "Smart Clause Extraction",
      description: "Automatically identify, categorize, and extract key clauses like indemnities, warranties, and jurisdiction from any legal text.",
      metric: "99% accuracy"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "AI Risk Scoring",
      description: "Rank contracts by liability, financial risk, and compliance gaps using our Business & Corporate Law Agent models.",
      metric: "Real-time"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Instant AI Redlining",
      description: "The AI agent suggests inline edits and alternative clauses within seconds to protect your client's best interests.",
      metric: "< 1 min avg"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Regulatory Compliance",
      description: "Auto-crosscheck agreements against BNS, RERA, CPA, and the latest Indian corporate laws automatically.",
      metric: "Auto-flagged"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Precedent Intelligence",
      description: "Compare terms against historical agreements and standard market practices to ensure favorable negotiation terms.",
      metric: "Predictive"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automated Versioning",
      description: "Never lose track of edits. Smart sequences handle multi-party negotiations and track every single modification.",
      metric: "Zero leakage"
    }
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary-900)] mb-4">
            Everything You Need to De-Risk Contracts
          </h2>
          <p className="text-lg text-[var(--color-primary-700)]/70">
            Intelligent document analysis that works while you focus on strategy
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-6 rounded-2xl bg-white border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] hover:shadow-xl hover:shadow-[var(--color-primary-600)]/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-600)] group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm">
                  {feature.icon}
                </div>
                <span className="text-xs font-bold text-[var(--color-primary-600)] bg-[var(--color-primary-50)] px-3 py-1 rounded-full border border-[var(--color-primary-100)]">
                  {feature.metric}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-primary-900)] mb-2 group-hover:text-[var(--color-primary-600)] transition-colors">
                {feature.title}
              </h3>
              <p className="text-[var(--color-primary-700)]/70 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3. Visual Showcase Section
const ShowcaseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    { id: 'inbox', label: 'Review Inbox', icon: <Inbox className="w-4 h-4" /> },
    { id: 'pipeline', label: 'Clause Analysis', icon: <Search className="w-4 h-4" /> },
    { id: 'analytics', label: 'Risk Analytics', icon: <TrendingUp className="w-4 h-4" /> }
  ];

  const contracts = [
    { id: '1', name: 'TechCorp Master Services Agreement', email: 'techcorp_msa_v2.pdf', source: 'Corporate Law', score: 96, status: 'high-risk', time: '2m ago', avatar: 'MS', action: 'AI Recommended: Revise Indemnity' },
    { id: '2', name: 'Prime Towers Commercial Lease', email: 'prime_lease_final.docx', source: 'Property Law', score: 88, status: 'high-risk', time: '15m ago', avatar: 'CL', action: 'Auto-flagged: Liability mismatch' },
    { id: '3', name: 'Startup Inc Non-Disclosure', email: 'nda_startup_signed.pdf', source: 'Business Law', score: 12, status: 'low-risk', time: '1h ago', avatar: 'ND', action: 'Compliant: Ready to execute' },
    { id: '4', name: 'Senior Developer Employment', email: 'employment_contract_rc.pdf', source: 'Labour Law', score: 45, status: 'medium-risk', time: '3h ago', avatar: 'EC', action: 'Review: Missing jurisdiction' }
  ];

  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-50)]/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-100)] border border-[var(--color-primary-200)] mb-6">
              <Brain className="w-4 h-4 text-[var(--color-primary-600)]" />
              <span className="text-sm font-semibold text-[var(--color-primary-700)]">AI-Powered Dashboard</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-primary-900)] mb-6 leading-tight">
              See Every Clause, Know Every Risk
            </h2>
            
            <p className="text-lg text-[var(--color-primary-700)]/70 mb-8 leading-relaxed">
              Your command center for contract lifecycle management. Real-time risk scoring, automated redlining, 
              and predictive insights help you focus on the clauses that truly matter.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Unified inbox for all legal agreements",
                "AI-generated liability scores and risk indicators",
                "One-click clause replacement and redlining",
                "Automated compliance alerts for Indian law changes",
                "Real-time negotiation and version tracking"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--color-primary-100)] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-primary-600)]" />
                  </div>
                  <span className="text-[var(--color-primary-800)] font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="group px-6 py-3 bg-[var(--color-primary-600)] text-white rounded-xl font-semibold hover:bg-[var(--color-primary-700)] transition-colors flex items-center gap-2">
              Explore the Platform
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Interactive UI Mockup */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-secondary-400)] rounded-3xl opacity-20 blur-2xl" />
            
            <div className="relative bg-white rounded-2xl shadow-2xl border border-[var(--color-primary-100)] overflow-hidden">
              {/* Mock Header */}
              <div className="px-6 py-4 border-b border-[var(--color-primary-100)] flex items-center justify-between bg-gradient-to-r from-[var(--color-primary-50)] to-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-primary-600)] flex items-center justify-center text-white text-xs font-bold">ML</div>
                  <span className="font-semibold text-[var(--color-primary-900)]">Contract Command Center</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-[var(--color-primary-100)]">
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(index)}
                    className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === index ? 'text-[var(--color-primary-600)] border-b-2 border-[var(--color-primary-600)] bg-[var(--color-primary-50)]' : 'text-[var(--color-primary-500)] hover:text-[var(--color-primary-700)]'}`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Contract List */}
              <div className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-primary-400)]" />
                    <input 
                      type="text" 
                      placeholder="Search agreements..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--color-primary-200)] text-sm focus:outline-none focus:border-[var(--color-primary-400)] bg-[var(--color-primary-50)]/50"
                    />
                  </div>
                  <button className="px-3 py-2 bg-[var(--color-primary-600)] text-white rounded-lg text-sm font-medium flex items-center gap-1">
                    <Plus className="w-4 h-4" />
                    Upload
                  </button>
                </div>

                <div className="space-y-3">
                  {contracts.map((contract, index) => (
                    <div 
                      key={contract.id}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${index === 0 ? 'border-[var(--color-primary-400)] bg-[var(--color-primary-50)] shadow-md' : 'border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] bg-white'}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary-200)] to-[var(--color-primary-300)] flex items-center justify-center text-[var(--color-primary-800)] font-semibold text-xs flex-shrink-0">
                          {contract.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[var(--color-primary-900)] text-sm truncate max-w-[200px]">{contract.name}</span>
                              {contract.score >= 90 && <AlertCircle className="w-3 h-3 text-red-500" />}
                            </div>
                            <span className="text-xs text-[var(--color-primary-400)]">{contract.time}</span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-[var(--color-primary-500)] bg-[var(--color-primary-50)] px-2 py-0.5 rounded-full border border-[var(--color-primary-100)]">
                              {contract.source}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${contract.status === 'high-risk' ? 'bg-red-100 text-red-700' : contract.status === 'medium-risk' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>
                              {contract.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-1">
                              <span className={`text-lg font-bold ${contract.score >= 80 ? 'text-red-600' : 'text-[var(--color-primary-600)]'}`}>
                                {contract.score}
                              </span>
                              <span className="text-xs text-[var(--color-primary-400)]">Risk Score</span>
                            </div>
                            <span className="text-xs text-[var(--color-primary-600)] font-medium bg-[var(--color-primary-100)] px-2 py-1 rounded">
                              {contract.action}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Footer */}
              <div className="px-4 py-3 bg-[var(--color-primary-50)] border-t border-[var(--color-primary-100)] flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="text-[var(--color-primary-700)]"><strong className="text-[var(--color-primary-900)]">24</strong> Reviewed today</span>
                  <span className="text-[var(--color-primary-700)]"><strong className="text-[var(--color-primary-900)]">99%</strong> Accuracy rate</span>
                </div>
                <span className="text-red-600 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-4 h-4" />
                  3 high-risk flagged
                </span>
              </div>
            </div>

            {/* Floating AI Card */}
            <div className="absolute -bottom-6 -right-6 p-4 bg-white rounded-xl shadow-xl border border-[var(--color-primary-100)] max-w-xs animate-pulse">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary-600)] flex items-center justify-center text-white flex-shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-primary-900)]">AI Insight</p>
                  <p className="text-xs text-[var(--color-primary-600)] mt-1">TechCorp MSA has a 94% match with standard templates, but contains a non-standard limitation of liability clause.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 4. Benefits Section
const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "3x Faster Reviews",
      description: "AI-analyzed contracts cut review time by 70%. Focus your energy on negotiation and strategy, not reading boilerplate text.",
      stat: "3x",
      statLabel: "faster turnaround"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Save 15+ Hours Weekly",
      description: "Automated clause extraction and risk flagging eliminate manual reading. Spend time advising clients, not scrolling through pages.",
      stat: "15h",
      statLabel: "saved weekly"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Zero Missed Liabilities",
      description: "Every clause is scanned and validated against current Indian laws. Never expose your clients to hidden risks or unfavorable terms.",
      stat: "100%",
      statLabel: "clause visibility"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Risk-Adjusted Decisions",
      description: "Ensure every agreement aligns with your firm's playbooks and standard practices with objective AI scoring.",
      stat: "99%",
      statLabel: "compliance accuracy"
    }
  ];

  return (
    <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary-900)] mb-4">
            Real Results for Legal Professionals
          </h2>
          <p className="text-lg text-[var(--color-primary-700)]/70">
            Measurable impact that protects your clients and saves your firm time
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white to-[var(--color-primary-50)] border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-100)] rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500" />
              
              <div className="relative flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-[var(--color-primary-600)] text-white flex items-center justify-center shadow-lg shadow-[var(--color-primary-600)]/20 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-bold text-[var(--color-primary-600)]">{benefit.stat}</span>
                    <span className="text-sm font-bold text-[var(--color-primary-500)] uppercase tracking-wider">{benefit.statLabel}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--color-primary-900)] mb-3 group-hover:text-[var(--color-primary-600)] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-[var(--color-primary-700)]/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. How It Works Section
const WorkflowSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Upload",
      description: "Ingest NDAs, MSAs, and leases securely. Works with PDFs, DOCX, and scanned images via advanced OCR technology.",
      icon: <Inbox className="w-6 h-6" />,
      details: ["Secure portal upload", "Email parsing", "Bulk import", "Advanced OCR"]
    },
    {
      number: "02",
      title: "Analyze",
      description: "The Contract & Agreement Agent instantly analyzes clauses against Indian law and your firm's custom playbooks.",
      icon: <Brain className="w-6 h-6" />,
      details: ["Clause detection", "Risk scoring 0-100", "Deviation tracking", "Compliance check"]
    },
    {
      number: "03",
      title: "Review",
      description: "View AI-generated redlines, risk summaries, and alternative clause suggestions directly in your dashboard.",
      icon: <Search className="w-6 h-6" />,
      details: ["Inline redlining", "Alternative suggestions", "Risk summary", "Collaborative comments"]
    },
    {
      number: "04",
      title: "Finalize",
      description: "Approve edits, export the finalized document, and send it for secure execution with confidence.",
      icon: <CheckCircle2 className="w-6 h-6" />,
      details: ["One-click export", "Version history", "Audit trails", "Ready to sign"]
    }
  ];

  return (
    <section id="workflow" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-900)] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            From Upload to Execution
          </h2>
          <p className="text-lg text-[var(--color-primary-200)]">
            Four steps to effortless contract analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-[var(--color-primary-400)] to-transparent z-0" />
              )}
              
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-[var(--color-primary-400)] transition-all duration-300 h-full z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-5xl font-bold text-[var(--color-primary-400)]/30 group-hover:text-[var(--color-primary-400)]/50 transition-colors font-mono">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-600)] flex items-center justify-center text-white shadow-lg">
                    {step.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[var(--color-primary-200)] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[var(--color-primary-200)]/80 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
                
                <ul className="space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-[var(--color-primary-200)]/60">
                      <ChevronRight className="w-3 h-3 text-[var(--color-primary-400)]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 6. Final CTA Section
const CTASection: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-secondary-700)] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Stop Missing Clauses. Start Closing Agreements.
        </h2>
        <p className="text-xl text-[var(--color-primary-100)] mb-10 max-w-2xl mx-auto">
          Join 2,500+ legal professionals using makemylead to review, redline, and execute contracts on autopilot.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="group w-full sm:w-auto px-10 py-5 bg-white text-[var(--color-primary-700)] rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border-2 border-white/30 rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
            Schedule Demo
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Free 14-day trial</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>No setup fees</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Cancel anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>24/7 dedicated support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Page Component
export default function ContractAnalysisPage() {
  return (
    <main className="min-h-screen bg-white">
      
      <HeroSection />
      <FeaturesSection />
      <ShowcaseSection />
      <BenefitsSection />
      <WorkflowSection />
      <CTASection />
  
    </main>
  );
}