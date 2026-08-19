// app/compliance-tracking/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  Activity, 
  Target, 
  Eye, 
  TrendingUp, 
  TrendingDown,
  ArrowRight,
  Play,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Zap,
  Brain,
  Database,
  Filter,
  Download,
  Share2,
  Clock,
  Users,
  MousePointer,
  DollarSign,
  Calendar,
  MoreHorizontal,
  RefreshCw,
  Check,
  AlertCircle,
  Lightbulb,
  Search,
  Settings,
  Bell,
  Mail,
  Shield,
  FileCheck,
  LayoutDashboard,
  Scale,
  Building2,
  AlertTriangle
} from 'lucide-react';

// 1. Hero Section
const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[var(--color-primary-50)] via-white to-white">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-primary-200)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-secondary-200)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[var(--color-primary-300)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-100)] border border-[var(--color-primary-200)] mb-8">
            <Shield className="w-4 h-4 text-[var(--color-primary-600)]" />
            <span className="text-sm font-semibold text-[var(--color-primary-700)]">Proactive risk management</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--color-primary-900)] tracking-tight mb-6 leading-tight">
            Automate Compliance.{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-[var(--color-primary-600)]">Eliminate</span>
              <svg className="absolute -bottom-2 left-0 w-full h-4 text-[var(--color-primary-200)] -z-0" viewBox="0 0 200 8" preserveAspectRatio="none">
                <path d="M0,4 Q100,0 200,4" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            {' '}Risks.
          </h1>
          
          <p className="text-xl lg:text-2xl text-[var(--color-primary-800)]/70 leading-relaxed max-w-2xl mx-auto mb-10">
            AI-powered tracking that monitors regulatory updates, audits internal policies, and ensures your firm and clients stay 100% compliant with Indian laws.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group w-full sm:w-auto px-8 py-4 bg-[var(--color-primary-600)] text-white rounded-xl font-semibold shadow-xl shadow-[var(--color-primary-600)]/25 hover:shadow-[var(--color-primary-600)]/40 hover:bg-[var(--color-primary-700)] transition-all duration-300 flex items-center justify-center gap-2 text-lg">
              <Shield className="w-5 h-5" />
              Start Tracking Compliance
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group w-full sm:w-auto px-8 py-4 bg-white text-[var(--color-primary-700)] border-2 border-[var(--color-primary-200)] rounded-xl font-semibold hover:border-[var(--color-primary-400)] hover:bg-[var(--color-primary-50)] transition-all duration-300 flex items-center justify-center gap-2 text-lg">
              <Play className="w-5 h-5 fill-current" />
              See Dashboard
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-primary-600)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>MCA, GST & Labour Laws</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Real-time AI alerts</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Board-ready reporting</span>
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
      icon: <Activity className="w-6 h-6" />,
      title: "Real-Time Regulatory Updates",
      description: "Monitor government gazettes, RBI notifications, and MCA circulars automatically. Instantly know when laws change that affect your clients.",
      color: "from-[var(--color-primary-500)] to-[var(--color-primary-600)]",
      badge: "Live"
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Automated Audit Readiness",
      description: "Continuously scan internal policies, contracts, and filings against current statutory requirements. Generate compliance certificates on demand.",
      color: "from-[var(--color-secondary-500)] to-[var(--color-secondary-600)]",
      badge: "End-to-End"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Risk Scoring",
      description: "Machine learning models analyze corporate governance gaps and predict exposure risks. Get automated recommendations to mitigate liabilities.",
      color: "from-[var(--color-primary-400)] to-[var(--color-primary-500)]",
      badge: "Predictive"
    },
    {
      icon: <LayoutDashboard className="w-6 h-6" />,
      title: "Custom Compliance Dashboards",
      description: "Build personalized views for legal ops, HR, and executives. Track department-wise compliance health and outstanding tasks perfectly.",
      color: "from-[var(--color-secondary-400)] to-[var(--color-secondary-500)]",
      badge: "Flexible"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Smart Deadline Tracking",
      description: "Never miss a statutory filing, license renewal, or tax deadline. Automated escalation workflows ensure timely submissions across the board.",
      color: "from-[var(--color-primary-600)] to-[var(--color-primary-700)]",
      badge: "Zero Delays"
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Penalty & Liability Forecasting",
      description: "Quantify the financial risk of non-compliance. Track potential fines and reputational damages to prioritize critical legal tasks.",
      color: "from-[var(--color-secondary-600)] to-[var(--color-secondary-700)]",
      badge: "Risk-Focused"
    }
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-50)] border border-[var(--color-primary-100)] mb-4">
            <Sparkles className="w-4 h-4 text-[var(--color-primary-600)]" />
            <span className="text-sm font-semibold text-[var(--color-primary-700)]">Spot risks before they escalate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary-900)] mb-4">
            Governance That Drives Confidence
          </h2>
          <p className="text-lg text-[var(--color-primary-700)]/70">
            Everything you need to track, understand, and optimize corporate compliance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-6 rounded-2xl bg-white border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] hover:shadow-xl hover:shadow-[var(--color-primary-600)]/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-10 rounded-bl-full group-hover:scale-110 transition-transform duration-500`} />
              
              <div className="flex items-start justify-between mb-4 relative">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <span className="text-xs font-bold text-white bg-[var(--color-primary-600)] px-3 py-1 rounded-full">
                  {feature.badge}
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
  const [activeTab, setActiveTab] = useState<'overview' | 'audits' | 'insights'>('overview');
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);

  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-50)]/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-100)] border border-[var(--color-primary-200)] mb-6">
              <LayoutDashboard className="w-4 h-4 text-[var(--color-primary-600)]" />
              <span className="text-sm font-semibold text-[var(--color-primary-700)]">Track every regulation</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-primary-900)] mb-6 leading-tight">
              Your Legal Health, Visualized in Real Time
            </h2>
            
            <p className="text-lg text-[var(--color-primary-700)]/70 mb-8 leading-relaxed">
              Beautiful, intuitive dashboards that transform complex regulatory data into clear action items. 
              See compliance gaps, spot risks, and ensure audit readiness with AI-powered insights.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Real-time compliance score with instant refresh",
                "Interactive risk heatmaps and gap analysis",
                "AI anomaly detection for policy violations",
                "Drill-down from corporate level to individual clauses",
                "Automated board-ready compliance reports"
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
              Explore Dashboards
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Interactive Analytics Dashboard */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-secondary-400)] rounded-3xl opacity-20 blur-2xl" />
            
            <div className="relative bg-white rounded-2xl shadow-2xl border border-[var(--color-primary-100)] overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[var(--color-primary-100)] flex items-center justify-between bg-gradient-to-r from-[var(--color-primary-50)] to-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-primary-600)] flex items-center justify-center text-white">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-[var(--color-primary-900)]">Compliance Command Center</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live Audit
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-[var(--color-primary-100)]">
                {[
                  { id: 'overview', icon: <Activity className="w-4 h-4" />, label: 'Overview' },
                  { id: 'audits', icon: <FileCheck className="w-4 h-4" />, label: 'Audit Status' },
                  { id: 'insights', icon: <Lightbulb className="w-4 h-4" />, label: 'AI Alerts' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === tab.id ? 'text-[var(--color-primary-600)] border-b-2 border-[var(--color-primary-600)] bg-[var(--color-primary-50)]' : 'text-[var(--color-primary-500)] hover:text-[var(--color-primary-700)]'}`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="p-6 h-[480px] overflow-y-auto">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: 'Overall Compliance', value: '98.5%', change: '+1.2%', up: true, icon: Shield },
                      { label: 'High-Risk Gaps', value: '2', change: '-3', up: true, icon: AlertTriangle },
                      { label: 'Upcoming Filings', value: '14', change: '+2', up: false, icon: Calendar },
                      { label: 'Avg Resolution Time', value: '2.4 Days', change: '-1.1 Days', up: true, icon: Clock }
                    ].map((metric, idx) => (
                      <div 
                        key={idx}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${hoveredMetric === idx ? 'border-[var(--color-primary-400)] bg-[var(--color-primary-50)] shadow-md' : 'border-[var(--color-primary-100)] bg-white'}`}
                        onMouseEnter={() => setHoveredMetric(idx)}
                        onMouseLeave={() => setHoveredMetric(null)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-[var(--color-primary-500)]">{metric.label}</span>
                          <metric.icon className="w-4 h-4 text-[var(--color-primary-400)]" />
                        </div>
                        <div className="flex items-end justify-between">
                          <span className="text-2xl font-bold text-[var(--color-primary-900)]">{metric.value}</span>
                          <span className={`text-xs font-medium flex items-center gap-1 ${metric.up ? 'text-green-600' : 'text-red-600'}`}>
                            {metric.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {metric.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main Chart */}
                  <div className="p-4 bg-white rounded-xl border border-[var(--color-primary-100)] mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-[var(--color-primary-900)] text-sm">Compliance Health Score</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[var(--color-primary-500)]">Last 6 Months</span>
                        <RefreshCw className="w-4 h-4 text-[var(--color-primary-400)] animate-spin" />
                      </div>
                    </div>
                    <div className="h-40 flex items-end gap-2">
                      {[75, 78, 82, 80, 85, 88, 87, 90, 92, 95, 94, 98].map((height, idx) => (
                        <div key={idx} className="flex-1 flex flex-col gap-1">
                          <div 
                            className="w-full bg-[var(--color-primary-300)] rounded-t-sm transition-all duration-300 hover:bg-[var(--color-primary-500)]" 
                            style={{ height: `${height * 0.9}%` }} 
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-3 text-xs text-[var(--color-primary-400)]">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>
                  </div>

                  {/* Department Performance */}
                  <div className="p-4 bg-[var(--color-primary-50)] rounded-xl">
                    <h4 className="font-semibold text-[var(--color-primary-900)] text-sm mb-3">Status by Department</h4>
                    <div className="space-y-3">
                      {[
                        { name: 'Corporate/MCA', value: 100, status: 'Fully Compliant' },
                        { name: 'Labour & HR', value: 92, status: '2 Minor Flags' },
                        { name: 'Data Privacy', value: 85, status: 'Review Needed' },
                        { name: 'Tax & GST', value: 98, status: 'Up to date' }
                      ].map((dept, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <span className="text-xs text-[var(--color-primary-600)] w-24">{dept.name}</span>
                          <div className="flex-1 h-2 bg-[var(--color-primary-100)] rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${dept.value === 100 ? 'bg-green-500' : dept.value > 90 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                              style={{ width: `${dept.value}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-[var(--color-primary-700)]">{dept.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Audits Tab */}
              {activeTab === 'audits' && (
                <div className="p-6 h-[480px] overflow-y-auto">
                  <h4 className="font-semibold text-[var(--color-primary-900)] text-sm mb-6">Audit Resolution Pipeline</h4>
                  
                  <div className="space-y-4">
                    {[
                      { stage: 'Risks Identified', count: '24', rate: 'Current Month', color: 'bg-[var(--color-primary-400)]', width: '100%' },
                      { stage: 'Legal Review', count: '18', rate: 'In Progress', color: 'bg-[var(--color-primary-500)]', width: '80%' },
                      { stage: 'Action Plan Set', count: '12', rate: 'Mitigating', color: 'bg-[var(--color-primary-600)]', width: '60%' },
                      { stage: 'Fully Resolved', count: '10', rate: 'Closed', color: 'bg-green-500', width: '45%' }
                    ].map((stage, idx) => (
                      <div key={idx} className="relative">
                        <div 
                          className={`${stage.color} text-white rounded-lg p-3 transition-all duration-300 hover:scale-105 cursor-pointer`}
                          style={{ width: stage.width, margin: '0 auto' }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm">{stage.stage}</span>
                            <div className="text-right">
                              <span className="font-bold block">{stage.count}</span>
                              <span className="text-xs opacity-80">{stage.rate}</span>
                            </div>
                          </div>
                        </div>
                        {idx < 3 && (
                          <div className="flex justify-center my-2">
                            <ArrowRight className="w-4 h-4 text-[var(--color-primary-300)] rotate-90" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-yellow-800">Pipeline Alert</p>
                        <p className="text-xs text-yellow-700 mt-1">Legal review phase is taking 20% longer this month. AI suggests assigning additional counsel to data privacy checks.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Insights Tab */}
              {activeTab === 'insights' && (
                <div className="p-6 h-[480px] overflow-y-auto">
                  <h4 className="font-semibold text-[var(--color-primary-900)] text-sm mb-4">Regulatory Alerts & Insights</h4>
                  
                  <div className="space-y-4">
                    {[
                      { 
                        type: 'High Priority', 
                        icon: AlertCircle, 
                        color: 'red', 
                        title: 'DPDP Act Compliance Gap', 
                        desc: 'Your customer data collection forms lack the newly mandated explicit consent checkboxes under the DPDP Act. Immediate update required.',
                        action: 'View Affected Forms'
                      },
                      { 
                        type: 'Upcoming Deadline', 
                        icon: Calendar, 
                        color: 'blue', 
                        title: 'GST Annual Return', 
                        desc: 'Form GSTR-9 filing deadline is in 14 days. 92% of required data is verified and ready for submission.',
                        action: 'Review Filing'
                      },
                      { 
                        type: 'Policy Update', 
                        icon: Scale, 
                        color: 'purple', 
                        title: 'Labour Law Shift', 
                        desc: 'New occupational safety guidelines issued for commercial spaces. AI has drafted a policy addendum for review.',
                        action: 'Review Addendum'
                      },
                      { 
                        type: 'Success', 
                        icon: CheckCircle2, 
                        color: 'green', 
                        title: 'Quarterly Board Report Ready', 
                        desc: 'AI has compiled the Q2 Compliance & Governance report. All major risks have been successfully mitigated.',
                        action: 'Download Report'
                      }
                    ].map((insight, idx) => (
                      <div key={idx} className="p-4 bg-white rounded-xl border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] transition-colors shadow-sm">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${insight.color === 'green' ? 'bg-green-100 text-green-600' : insight.color === 'red' ? 'bg-red-100 text-red-600' : insight.color === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                            <insight.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-bold uppercase ${insight.color === 'green' ? 'text-green-600' : insight.color === 'red' ? 'text-red-600' : insight.color === 'blue' ? 'text-blue-600' : 'text-purple-600'}`}>
                                {insight.type}
                              </span>
                            </div>
                            <h5 className="font-semibold text-[var(--color-primary-900)] text-sm mb-1">{insight.title}</h5>
                            <p className="text-xs text-[var(--color-primary-600)] mb-3 leading-relaxed">{insight.desc}</p>
                            <button className="text-xs font-medium text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)] flex items-center gap-1">
                              {insight.action}
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Floating Insight Card */}
            <div className="absolute -bottom-6 -right-6 p-4 bg-white rounded-xl shadow-xl border border-[var(--color-primary-100)] max-w-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary-600)] flex items-center justify-center text-white flex-shrink-0">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-primary-900)]">AI Alert</p>
                  <p className="text-xs text-[var(--color-primary-600)] mt-1">"RBI Master Direction updated. 3 vendor contracts need immediate compliance review."</p>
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
      icon: <Shield className="w-8 h-8" />,
      title: "Avoid Costly Penalties",
      description: "Stop relying on manual tracking. AI flags regulatory mismatches and impending deadlines before they turn into financial or reputational damage.",
      stat: "0",
      statLabel: "missed deadlines",
      details: ["Automated alerts", "Risk forecasting", "Filing tracking"]
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Reduce Audit Time by 60%",
      description: "Instantly generate compliance certificates, policy audit trails, and data maps. Ensure your team is always ready for external or internal audits.",
      stat: "60%",
      statLabel: "faster audits",
      details: ["One-click reports", "Auto-documentation", "Central repository"]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Always-On Monitoring",
      description: "As Indian laws evolve, so do your checks. The AI updates its internal rules engine automatically based on new gazettes and judgments.",
      stat: "24/7",
      statLabel: "active tracking",
      details: ["Law updates", "Contract scanning", "Continuous audits"]
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Complete Corporate Visibility",
      description: "Give stakeholders confidence. Track every department's compliance health from a single dashboard, keeping the Board informed and secure.",
      stat: "360°",
      statLabel: "governance view",
      details: ["Board reports", "Role-based views", "Executive summaries"]
    }
  ];

  return (
    <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-50)] border border-[var(--color-primary-100)] mb-4">
            <Target className="w-4 h-4 text-[var(--color-primary-600)]" />
            <span className="text-sm font-semibold text-[var(--color-primary-700)]">Govern with confidence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary-900)] mb-4">
            Security That Drives Business
          </h2>
          <p className="text-lg text-[var(--color-primary-700)]/70">
            Transform regulatory burden into your competitive advantage
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white to-[var(--color-primary-50)] border border-[var(--color-primary-100)] hover:border-[var(--color-primary-300)] hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-100)] rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500" />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary-600)] text-white flex items-center justify-center shadow-lg shadow-[var(--color-primary-600)]/20 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-4xl font-bold text-[var(--color-primary-600)] block">{benefit.stat}</span>
                    <span className="text-xs font-bold text-[var(--color-primary-500)] uppercase tracking-wider">{benefit.statLabel}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-[var(--color-primary-900)] mb-3 group-hover:text-[var(--color-primary-600)] transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-[var(--color-primary-700)]/70 leading-relaxed mb-4">
                  {benefit.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {benefit.details.map((detail, idx) => (
                    <span key={idx} className="text-xs font-medium text-[var(--color-primary-600)] bg-[var(--color-primary-50)] px-3 py-1 rounded-full border border-[var(--color-primary-100)]">
                      {detail}
                    </span>
                  ))}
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
      title: "Map Regulations",
      description: "Select applicable laws and jurisdictions. AI creates a custom regulatory map tailored specifically to your industry and operations.",
      icon: <Database className="w-6 h-6" />,
      color: "from-[var(--color-primary-400)] to-[var(--color-primary-600)]"
    },
    {
      number: "02",
      title: "Monitor Operations",
      description: "Connect policies, contracts, and filings. The system continuously scans internal documents against current external statutory requirements.",
      icon: <Eye className="w-6 h-6" />,
      color: "from-[var(--color-secondary-400)] to-[var(--color-secondary-600)]"
    },
    {
      number: "03",
      title: "Identify Gaps",
      description: "AI transforms complex regulatory changes into clear, actionable alerts. Know exactly which processes or documents are non-compliant.",
      icon: <AlertTriangle className="w-6 h-6" />,
      color: "from-[var(--color-primary-500)] to-[var(--color-primary-700)]"
    },
    {
      number: "04",
      title: "Resolve & Report",
      description: "Assign remediation tasks, track resolution, and automatically generate board-ready reports to prove adherence.",
      icon: <Shield className="w-6 h-6" />,
      color: "from-[var(--color-secondary-500)] to-[var(--color-secondary-700)]"
    }
  ];

  return (
    <section id="workflow" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-900)] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--color-primary-600)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[var(--color-secondary-600)] rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-4">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-primary-200)]" />
            <span className="text-sm font-semibold text-[var(--color-primary-200)]">Seamless integration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            From Risk to Resolution
          </h2>
          <p className="text-lg text-[var(--color-primary-200)]">
            Four steps to data-driven compliance automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-white/30 to-transparent z-0">
                  <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                </div>
              )}
              
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-[var(--color-primary-400)] transition-all duration-300 h-full z-10 group-hover:-translate-y-1">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl font-bold text-white/20 font-mono group-hover:text-white/40 transition-colors">
                    {step.number}
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[var(--color-primary-200)] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[var(--color-primary-200)]/80 text-sm leading-relaxed">
                  {step.description}
                </p>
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
          <Shield className="w-4 h-4 text-white" />
          <span className="text-sm font-semibold text-white">Your legal safeguard is ready</span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Make Every Operation Fully Compliant
        </h2>
        <p className="text-xl text-[var(--color-primary-100)] mb-10 max-w-2xl mx-auto">
          Join leading enterprises and legal teams using AI to track regulations, avoid penalties, and ensure perfect corporate governance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="group w-full sm:w-auto px-10 py-5 bg-white text-[var(--color-primary-700)] rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
            <Eye className="w-5 h-5" />
            Start Tracking Compliance
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border-2 border-white/30 rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Sample Audit Report
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto text-sm text-white/70">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Free 14-day trial</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>No credit card</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Cancel anytime</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Expert setup help</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Page Component
export default function ComplianceTrackingPage() {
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