"use client";

import React from 'react';
import Head from 'next/head';
import { 
  Bot, 
  Brain, 
  Zap, 
  Shield, 
  Clock, 
  Target, 
  Sparkles, 
  Workflow, 
  Users, 
  TrendingUp,
  MessageSquare,
  Search,
  Share2,
  PenTool,
  Repeat,
  Globe,
  CheckCircle2,
  ArrowRight,
  Play
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] as const
    } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.15, 
      delayChildren: 0.2 
    }
  }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 0.6 } 
  }
};

// Types
interface Agent {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  features: string[];
}

// Data using CSS variables for colors
const agents: Agent[] = [
  {
    icon: Users,
    title: "Indian Legal Research Agent",
    description: "The brain of your LawAI — researches statutes, precedents, and legal opinions instantly.",
    gradient: "from-[var(--color-primary-500)] to-[var(--color-primary-300)]"
  },
  {
    icon: Target,
    title: "Contract & Agreement Agent",
    description: "Drafts, reviews, and validates contracts with clause-level precision.",
    gradient: "from-[var(--color-secondary-600)] to-[var(--color-secondary-400)]"
  },
  {
    icon: Search,
    title: "Indian Criminal Law Agent",
    description: "Navigate BNS, BNSS, and criminal procedure with AI-powered case strategy.",
    gradient: "from-[var(--color-primary-600)] to-[var(--color-primary-400)]"
  },
  {
    icon: MessageSquare,
    title: "Property & Land Law Agent",
    description: "Resolve title disputes, RERA compliance, and land acquisition queries.",
    gradient: "from-[var(--color-secondary-500)] to-[var(--color-primary-300)]"
  },
  {
    icon: Workflow,
    title: "Family Law Agent",
    description: "Handle divorce, custody, inheritance, and domestic matters sensitively.",
    gradient: "from-[var(--color-primary-700)] to-[var(--color-primary-500)]"
  },
  {
    icon: Brain,
    title: "Consumer Law Agent",
    description: "Empower clients to fight defective products and service fraud under CPA.",
    gradient: "from-[var(--color-secondary-700)] to-[var(--color-secondary-500)]"
  },
  {
    icon: Share2,
    title: "Business & Corporate Law Agent",
    description: "Company formation, compliance, and governance for B2B legal teams.",
    gradient: "from-[var(--color-primary-500)] to-[var(--color-secondary-400)]"
  },
  {
    icon: PenTool,
    title: "Employment & Labour Law Agent",
    description: "Draft employment contracts and resolve industrial disputes efficiently.",
    gradient: "from-[var(--color-secondary-600)] to-[var(--color-primary-400)]"
  },
  {
    icon: Repeat,
    title: "Legal Notice & Document Agent",
    description: "Generate demand notices, affidavits, and legal drafts in minutes.",
    gradient: "from-[var(--color-primary-400)] to-[var(--color-secondary-300)]"
  },
  {
    icon: Globe,
    title: "Case Analysis & Court Strategy Agent",
    description: "Analyze facts, predict outcomes, and build winning court strategies.",
    gradient: "from-[var(--color-secondary-500)] to-[var(--color-primary-300)]"
  }
];

const stats: Stat[] = [
  { value: "10+", label: "Legal AI Agents", icon: Bot },
  { value: "24/7", label: "Legal Automation", icon: Clock },
  { value: "10k+", label: "Cases Automated", icon: Zap }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-primary-50)] text-[var(--color-primary-900)] overflow-x-hidden">
      <Head>
        <title>About Us | LawAI</title>
        <meta name="description" content="India's most advanced legal AI platform — 10 specialized agents trained on Indian law to automate your legal practice" />
      </Head>

      {/* Background Effects - Subtle for light mode */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-primary-200)]/30 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--color-secondary-200)]/30 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-primary-100)]/20 rounded-full blur-[150px]" />
      </div>

  
      {/* Hero Section */}
      <section className="relative z-10 pt-20 lg:pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-100)] border border-[var(--color-primary-200)]">
                <Sparkles className="w-4 h-4 text-[var(--color-primary-600)]" />
                <span className="text-sm font-medium text-[var(--color-primary-700)]">India's Legal AI Revolution</span>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-5xl lg:text-7xl font-bold leading-tight text-[var(--color-primary-920)]"
              >
                Building the Future of{' '}
                <span className="bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-secondary-500)] to-[var(--color-primary-800)] bg-clip-text text-transparent">
                  Legal Practice
                </span>
              </motion.h1>
              
              <motion.p 
                variants={fadeInUp}
                className="text-lg text-[var(--color-primary-800)]/80 leading-relaxed max-w-xl"
              >
                LawAI is India's first comprehensive legal AI platform with 10 specialized agents 
                trained on Indian statutes, precedents, and procedural law. From legal research to 
                court strategy, our agents work 24/7 to transform how legal professionals practice 
                law — faster, smarter, and with unmatched precision.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <button className="group px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-primary-600)] to-[var(--color-primary-800)] text-white font-semibold hover:shadow-[0_0_40px_-10px_rgba(0,102,204,0.5)] transition-all flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-full bg-white border border-[var(--color-primary-300)] text-[var(--color-primary-800)] font-semibold hover:bg-[var(--color-primary-50)] transition-all flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-400)]/20 to-[var(--color-secondary-400)]/20 rounded-3xl blur-3xl" />
                
                <div className="relative bg-white/80 backdrop-blur-xl border border-[var(--color-primary-200)] rounded-3xl p-8 shadow-2xl shadow-[var(--color-primary-200)]">
                  <div className="grid grid-cols-2 gap-4">
                    {agents.slice(0, 4).map((agent, idx) => {
                      const IconComponent = agent.icon;
                      return (
                        <div 
                          key={idx}
                          className="bg-[var(--color-primary-50)] backdrop-blur-md border border-[var(--color-primary-200)] rounded-2xl p-4 hover:border-[var(--color-primary-400)] transition-colors"
                        >
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center mb-3`}>
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          <div className="h-2 w-16 bg-[var(--color-primary-200)] rounded-full mb-2" />
                          <div className="h-2 w-12 bg-[var(--color-primary-100)] rounded-full" />
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24">
                    <div className="absolute inset-0 bg-[var(--color-primary-400)]/20 rounded-full blur-xl animate-pulse" />
                    <div className="relative w-full h-full bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] rounded-full flex items-center justify-center border-4 border-white">
                      <Brain className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-[var(--color-secondary-500)] to-[var(--color-primary-500)] rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-[var(--color-primary-500)] to-[var(--color-secondary-600)] rounded-2xl flex items-center justify-center shadow-lg animate-bounce delay-1000">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative z-10 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold mb-6 text-[var(--color-primary-920)]">
              Our Mission
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-[var(--color-primary-800)]/80 leading-relaxed">
              To democratize access to legal expertise through intelligent AI agents trained on 
              Indian law, enabling lawyers and legal teams to deliver faster, more accurate, and 
              more affordable legal services to every client.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[ 
              { 
                icon: Zap, 
                title: "Legal Automation", 
                desc: "Eliminate hours of manual legal research, drafting, and document review with AI agents that work at the speed of thought.",
                gradient: "from-[var(--color-primary-500)] to-[var(--color-primary-300)]"
              },
              { 
                icon: TrendingUp, 
                title: "Practice Efficiency", 
                desc: "Multiply your firm's output without adding headcount — handle more cases, serve more clients, and grow your practice.",
                gradient: "from-[var(--color-secondary-500)] to-[var(--color-secondary-300)]"
              },
              { 
                icon: Brain, 
                title: "Strategic Intelligence", 
                desc: "Leverage AI-powered case analysis and outcome prediction to build stronger arguments and winning court strategies.",
                gradient: "from-[var(--color-primary-600)] to-[var(--color-primary-400)]"
              }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div 
                  key={idx}
                  variants={fadeInUp}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-200)]/50 to-[var(--color-secondary-200)]/50 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-[var(--color-primary-200)] hover:border-[var(--color-primary-400)] transition-all h-full shadow-lg shadow-[var(--color-primary-100)]">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-[var(--color-primary-900)]">{item.title}</h3>
                    <p className="text-[var(--color-primary-800)]/70 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* AI Ecosystem Grid */}
      <section className="relative z-10 py-24 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-secondary-100)] border border-[var(--color-secondary-200)] mb-6">
              <Bot className="w-4 h-4 text-[var(--color-secondary-700)]" />
              <span className="text-sm font-medium text-[var(--color-secondary-800)]">Legal AI Ecosystem</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold mb-6 text-[var(--color-primary-920)]">
              Meet Your Legal AI Workforce
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-[var(--color-primary-800)]/70 max-w-2xl mx-auto">
              Ten specialized agents trained on Indian law — from legal research to court strategy, 
              working together to automate every aspect of your legal practice.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          >
            {agents.map((agent, idx) => {
              const IconComponent = agent.icon;
              return (
                <motion.div
                  key={idx}
                  variants={scaleIn}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-300)]/30 to-[var(--color-secondary-300)]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative h-full p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-[var(--color-primary-200)] hover:border-[var(--color-primary-400)] transition-all overflow-hidden shadow-lg shadow-[var(--color-primary-100)]">
                    <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${agent.gradient} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`} />
                    
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 text-[var(--color-primary-900)] group-hover:text-[var(--color-primary-600)] transition-colors">
                      {agent.title}
                    </h3>
                    <p className="text-sm text-[var(--color-primary-800)]/70 leading-relaxed">
                      {agent.description}
                    </p>
                    
                    <div className="mt-4 flex items-center gap-2 text-xs text-[var(--color-primary-600)]">
                      <span>Active</span>
                      <div className="w-2 h-2 rounded-full bg-[var(--color-secondary-500)] animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why We Built This */}
      <section className="relative z-10 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-[var(--color-primary-920)]">
                Why We Built LawAI
              </motion.h2>
              
              <motion.div variants={fadeInUp} className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-red-700">The Problem</h3>
                    <p className="text-[var(--color-primary-800)]/70 leading-relaxed">
                      Indian legal professionals spend over 40% of their time on repetitive tasks — 
                      manual legal research, contract drafting, document review, and case law hunting. 
                      This delays justice, increases costs, and limits access to quality legal help.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-green-700">Our Solution</h3>
                    <p className="text-[var(--color-primary-800)]/70 leading-relaxed">
                      LawAI deploys 10 specialized legal agents trained on Indian statutes, case law, 
                      and procedural rules — handling research, drafting, analysis, and strategy 24/7, 
                      so lawyers can focus on advocacy, client relationships, and courtroom excellence.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="p-6 rounded-2xl bg-gradient-to-r from-[var(--color-primary-100)] to-[var(--color-secondary-100)] border border-[var(--color-primary-200)]">
                <p className="text-lg italic text-[var(--color-primary-800)]">
                  "We didn't just want to build another legal tool. We wanted to create digital legal 
                  associates that truly understand Indian law and work alongside advocates and firms 
                  to deliver justice faster and more efficiently."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)]" />
                  <div>
                    <div className="font-semibold text-[var(--color-primary-900)]">Sarah Chen</div>
                    <div className="text-sm text-[var(--color-primary-700)]">CEO & Co-Founder</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-300)]/20 to-[var(--color-secondary-300)]/20 rounded-3xl blur-3xl" />
              <div className="relative space-y-4">
                {[
                  { label: "Legal Research", value: 85, color: "bg-[var(--color-primary-500)]" },
                  { label: "Contract Drafting", value: 70, color: "bg-[var(--color-secondary-500)]" },
                  { label: "Case Analysis", value: 60, color: "bg-[var(--color-primary-400)]" },
                  { label: "Document Generation", value: 90, color: "bg-[var(--color-primary-600)]" }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white/80 backdrop-blur-md border border-[var(--color-primary-200)] rounded-2xl p-6 shadow-lg">
                    <div className="flex justify-between mb-3">
                      <span className="font-medium text-[var(--color-primary-800)]">{stat.label}</span>
                      <span className="text-[var(--color-primary-600)] font-bold">{stat.value}% Automated</span>
                    </div>
                    <div className="h-3 bg-[var(--color-primary-100)] rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stat.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: idx * 0.2 }}
                        className={`h-full ${stat.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
                
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 border border-green-200 rounded-2xl p-6 mt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                    <span className="font-bold text-green-800">Result</span>
                  </div>
                  <p className="text-[var(--color-primary-800)]">
                    Legal teams using LawAI report <span className="text-green-600 font-bold">3x faster case preparation</span> and 
                    <span className="text-green-600 font-bold"> 60% reduction</span> in research and drafting time.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="relative z-10 py-24 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold mb-6 text-[var(--color-primary-920)]">
              Technology Behind LawAI
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-[var(--color-primary-800)]/70 max-w-2xl mx-auto">
              Built on cutting-edge AI infrastructure and trained specifically on Indian legal corpora 
              for accuracy, compliance, and reliability.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Brain,
                title: "Indian Legal LLM Architecture",
                desc: "Powered by advanced language models fine-tuned on Indian statutes, case law, and legal precedents for domain-specific accuracy.",
                features: ["BNS, BNSS & IPC Trained", "Custom Legal Fine-tuning", "Multi-modal Document Processing"]
              },
              {
                icon: Workflow,
                title: "Legal Automation Pipelines",
                desc: "Intelligent workflow orchestration that connects multiple legal agents into seamless automated processes from research to filing.",
                features: ["Visual Workflow Builder", "Conditional Legal Logic", "Error Handling & Validation"]
              },
              {
                icon: Share2,
                title: "Practice Integrations",
                desc: "Native connections to case management systems, e-filing portals, and legal research databases used by Indian law firms.",
                features: ["REST API & Webhooks", "OAuth 2.0 Security", "Real-time Case Sync"]
              }
            ].map((tech, idx) => {
              const IconComponent = tech.icon;
              return (
                <motion.div 
                  key={idx}
                  variants={fadeInUp}
                  className="group relative p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-[var(--color-primary-200)] hover:border-[var(--color-primary-400)] transition-all duration-500 shadow-lg shadow-[var(--color-primary-100)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-200)]/50 to-[var(--color-secondary-200)]/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] flex items-center justify-center mb-6 shadow-lg shadow-[var(--color-primary-300)]">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-[var(--color-primary-900)]">{tech.title}</h3>
                    <p className="text-[var(--color-primary-800)]/70 mb-6 leading-relaxed">{tech.desc}</p>
                    <ul className="space-y-3">
                      {tech.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-3 text-sm text-[var(--color-primary-800)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-500)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Trust & Reliability */}
      <section className="relative z-10 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-300)]/30 to-[var(--color-secondary-300)]/30 rounded-3xl blur-3xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  {stats.map((stat, idx) => {
                    const IconComponent = stat.icon;
                    return (
                      <div 
                        key={idx}
                        className={`p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-[var(--color-primary-200)] shadow-lg ${idx === 2 ? 'col-span-2' : ''}`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                        </div>
                        <div className="text-4xl font-bold text-[var(--color-primary-900)] mb-1">
                          {stat.value}
                        </div>
                        <div className="text-[var(--color-primary-700)]">{stat.label}</div>
                      </div>
                    );
                  })}
                  
                  <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-r from-green-100 to-emerald-100 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-800">Client Confidentiality</span>
                    </div>
                    <p className="text-sm text-[var(--color-primary-800)]">
                      End-to-end encryption • Attorney-client privilege compliant • GDPR ready
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-8"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-[var(--color-primary-920)]">
                Trust & Reliability
              </motion.h2>
              
              <motion.p variants={fadeInUp} className="text-xl text-[var(--color-primary-800)]/70 leading-relaxed">
                Your client data and case information are protected by enterprise-grade security. 
                Our legal AI agents are built to be accurate, consistent, and uphold the highest 
                standards of legal ethics and confidentiality.
              </motion.p>

              <motion.div variants={fadeInUp} className="space-y-4">
                {[
                  { icon: Shield, title: "Bank-Level Security", desc: "256-bit encryption and secure data handling for sensitive legal documents" },
                  { icon: Clock, title: "99.9% Uptime", desc: "Redundant infrastructure ensuring your legal agents are always available" },
                  { icon: CheckCircle2, title: "Audit Logs", desc: "Complete transparency in all AI actions for compliance and review" },
                  { icon: Users, title: "Human Oversight", desc: "Keep advocates in the loop for all critical legal decisions and final review" }
                ].map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/80 border border-[var(--color-primary-200)] hover:border-[var(--color-primary-400)] transition-colors shadow-sm">
                      <div className="w-10 h-10 rounded-lg bg-[var(--color-primary-100)] flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-[var(--color-primary-600)]" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 text-[var(--color-primary-900)]">{item.title}</h4>
                        <p className="text-sm text-[var(--color-primary-800)]/70">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative z-10 py-32 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary-100)]/50 via-transparent to-[var(--color-secondary-100)]/50" />
        
        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-secondary-100)] border border-[var(--color-secondary-200)] mb-8">
              <Sparkles className="w-4 h-4 text-[var(--color-secondary-700)]" />
              <span className="text-sm font-medium text-[var(--color-secondary-800)]">The Future of Law</span>
            </motion.div>
            
            <motion.h2 variants={fadeInUp} className="text-4xl lg:text-7xl font-bold mb-8 leading-tight text-[var(--color-primary-920)]">
              A World Where Legal AI Agents{' '}
              <span className="bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-secondary-500)] to-[var(--color-primary-800)] bg-clip-text text-transparent">
                Empower Every Advocate
              </span>
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-xl lg:text-2xl text-[var(--color-primary-800)]/70 leading-relaxed max-w-3xl mx-auto mb-12">
              We envision a future where every lawyer, from solo practitioners to large firms, 
              has an army of AI legal agents handling research, drafting, and analysis — while 
              advocates focus on strategy, courtroom advocacy, and delivering justice. 
              Not replacing lawyers — amplifying them.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4 text-sm text-[var(--color-primary-700)]">
              <span className="px-4 py-2 rounded-full bg-white/80 border border-[var(--color-primary-200)]">Autonomous Legal Workflows</span>
              <span className="px-4 py-2 rounded-full bg-white/80 border border-[var(--color-primary-200)]">Human-AI Legal Collaboration</span>
              <span className="px-4 py-2 rounded-full bg-white/80 border border-[var(--color-primary-200)]">Intelligent Case Orchestration</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6 lg:px-8 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-12 lg:p-20 rounded-[2.5rem] bg-gradient-to-br from-[var(--color-primary-600)]/90 via-[var(--color-primary-700)]/90 to-[var(--color-secondary-700)]/90 border border-[var(--color-primary-400)] overflow-hidden"
          >
            {/* Background effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-[var(--color-primary-400)]/30 rounded-full blur-[100px]" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[var(--color-secondary-400)]/30 rounded-full blur-[100px]" />
            </div>

            <div className="relative text-center space-y-8">
              <h2 className="text-3xl lg:text-5xl font-bold text-white">
                Ready to Transform Your Legal Practice?
              </h2>
              <p className="text-xl text-[var(--color-primary-100)] max-w-2xl mx-auto">
                Join hundreds of Indian law firms and legal professionals already using LawAI's 
                specialized agents to automate research, drafting, and case strategy.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <button className="group px-8 py-4 rounded-full bg-white text-[var(--color-primary-800)] font-semibold hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] transition-all flex items-center gap-2">
                  Explore Our Legal AI Agents
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-full bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/20 transition-all">
                  Get Started Free
                </button>
              </div>

              <p className="text-sm text-[var(--color-primary-200)] pt-4">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
}