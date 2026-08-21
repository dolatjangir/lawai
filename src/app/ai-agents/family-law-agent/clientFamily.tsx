"use client";

import React, { useState } from "react";
import {
  Star,
  CheckCircle,
  Send,
  BookOpen,
  FileText,
  ShieldCheck,
  List,
  Bell,
  Lock,
  MessageCircle,
  Cpu,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Users,
  Target,
  Clock,
  Heart,
  Baby,
  Wallet,
  Scale,
  UserCheck,
  ScrollText,
  Shield,
  Scale as ScaleIcon,
} from "lucide-react";

const heroBullets = [
  "Expert guidance on family law matters",
  "Documents, Agreements & Drafts",
  "Laws, Rights, Procedures & Remedies",
  "Confidential, accurate & up-to-date",
];

const floatingCards = [
  {
    icon: Heart,
    title: "Divorce & Separation",
    desc: "Laws & procedures, grounds, mutual consent & more",
    position: "top-[2%] left-[2%]",
  },
  {
    icon: Shield,
    title: "Domestic Violence",
    desc: "Protection, rights, complaints & remedies",
    position: "top-[2%] right-[2%]",
  },
  {
    icon: Baby,
    title: "Child Custody & Guardianship",
    desc: "Custody rights, visitation, maintenance & more",
    position: "top-[28%] left-[-4%]",
  },
  {
    icon: Scale,
    title: "Matrimonial Disputes",
    desc: "Dowry, cruelty, desertion, annulment & more",
    position: "top-[28%] right-[-4%]",
  },
  {
    icon: Wallet,
    title: "Maintenance & Alimony",
    desc: "Rights, amount calculation, reclaim & modification",
    position: "bottom-[32%] left-[0%]",
  },
  {
    icon: UserCheck,
    title: "Adoption & Surrogacy",
    desc: "Laws, procedures, eligibility & guidelines",
    position: "bottom-[32%] right-[0%]",
  },
];

const suggestionChips = [
  "How to file for divorce?",
  "Child custody rights",
  "Maintenance calculation",
  "Domestic violence complaint",
];

const capabilities = [
  {
    icon: BookOpen,
    title: "Legal Research",
    desc: "Find laws, sections, case laws & judgments related to family law instantly.",
  },
  {
    icon: FileText,
    title: "Document Support",
    desc: "Generate, review & customize petitions, affidavits, agreements and more.",
  },
  {
    icon: ShieldCheck,
    title: "Rights & Remedies",
    desc: "Understand your rights, legal options & available remedies clearly.",
  },
  {
    icon: List,
    title: "Step-by-Step Guidance",
    desc: "Get procedure guidance for filing cases, notices and legal processes.",
  },
  {
    icon: Bell,
    title: "Law Updates",
    desc: "Stay updated with latest amendments, notifications & important judgments.",
  },
  {
    icon: Lock,
    title: "Confidential & Secure",
    desc: "Your queries are private, secure and handled with complete confidentiality.",
  },
];

const stats = [
  { value: "30K+", label: "Family Law Queries Answered", icon: MessageSquare },
  { value: "10K+", label: "Documents Generated", icon: FileText },
  { value: "5K+", label: "Happy Users", icon: Users },
  { value: "1000+", label: "Cases Assisted", icon: FileCheck },
  { value: "99.5%", label: "Accuracy & Reliable Answers", icon: Target },
  { value: "24/7", label: "AI Legal Assistance", icon: Clock },
];

const steps = [
  {
    icon: MessageCircle,
    step: "1",
    title: "Ask Your Question",
    desc: "Type your family law query in simple words.",
  },
  {
    icon: Cpu,
    step: "2",
    title: "AI Analyzes",
    desc: "Our AI understands the issue and analyzes laws & cases.",
  },
  {
    icon: FileCheck,
    step: "3",
    title: "Get Expert Answer",
    desc: "Receive accurate, relevant answers, guidance and document support.",
  },
  {
    icon: ShieldCheck,
    step: "4",
    title: "Take Action",
    desc: "Use guidance to take appropriate legal action with confidence.",
  },
];

const coverageAreas = [
  { icon: Heart, title: "Divorce & Separation" },
  { icon: Baby, title: "Child Custody & Visitation" },
  { icon: Wallet, title: "Maintenance & Alimony" },
  { icon: Shield, title: "Domestic Violence & Protection" },
  { icon: ScaleIcon, title: "Matrimonial Disputes" },
  { icon: UserCheck, title: "Adoption & Surrogacy" },
  { icon: Users, title: "Guardianship & Parenting Rights" },
  { icon: ScrollText, title: "Inheritance & Succession" },
];

const testimonials = [
  {
    text: "LawSetu Family Law Agent helped me understand my divorce process and maintenance rights clearly. It's like having a legal expert with me 24/7.",
    author: "Neha Sharma",
    role: "Working Professional, Delhi",
    rating: 5,
    avatar: "N",
    avatarBg: "bg-rose-100 text-rose-600",
  },
  {
    text: "The AI guidance on child custody was extremely helpful. Got the right legal direction and won my case with confidence.",
    author: "Rajeev Verma",
    role: "Business Owner, Jaipur",
    rating: 5,
    avatar: "R",
    avatarBg: "bg-emerald-100 text-emerald-600",
  },
  {
    text: "I use it daily for drafts, case laws and procedures. Very accurate, reliable and time saving!",
    author: "Adv. Priya Mehta",
    role: "Family Lawyer, Mumbai",
    rating: 5,
    avatar: "P",
    avatarBg: "bg-amber-100 text-amber-600",
  },
];

export default function FamilyLawAgent() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [chatInput, setChatInput] = useState("");

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary-50) 0%, #ffffff 50%, #f8f7ff 100%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            {/* ── Left Content ── */}
            <div className="space-y-6 sm:space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary-700)]">
                <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
                AI Powered Legal Assistant
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem]">
                Family Law
                <br />
                <span className="text-[var(--color-primary-600)]">Agent</span>
              </h1>

              <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Your trusted AI legal partner for all family law matters. Get
                instant answers, document support, guidance and more.
              </p>

              <ul className="space-y-2.5">
                {heroBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)]"
                  >
                    <CheckCircle size={16} className="shrink-0 text-[var(--color-primary-600)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 pt-1">
                <button className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary-600)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-primary-600)]/25 transition-all hover:bg-[var(--color-primary-700)]">
                  Ask Family Law Question
                  <MessageCircle size={16} />
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-white px-6 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-all hover:bg-[var(--bg-secondary)]">
                  Book a Demo
                  <Star size={16} />
                </button>
              </div>
            </div>

            {/* ── Right Content — Images + Floating Cards + Chat ── */}
            <div className="relative flex flex-col items-center">
              {/* Floating Cards — Desktop only */}
              <div className="pointer-events-none absolute inset-0 hidden lg:block">
                {floatingCards.map((card) => (
                  <div
                    key={card.title}
                    className={`absolute ${card.position} z-20 rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg shadow-[var(--color-primary-600)]/5`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                        <card.icon size={16} strokeWidth={1.8} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {card.title}
                        </p>
                        <p className="max-w-[8rem] text-[10px] leading-tight text-[var(--text-tertiary)]">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Images Container */}
              <div className="relative z-10 w-full max-w-lg">
                {/* Robot Image */}
                <img
                  src="/hero-robo-img.png"
                  alt="Family Law AI Agent"
                  className="relative z-10 h-auto w-full object-contain"
                  draggable={false}
                />

                {/* Family Silhouette — positioned to the right/bottom */}
                <img
                  src="/family-hero-img.png"
                  alt="Family"
                  className="pointer-events-none absolute -right-4 bottom-0 z-0 h-auto w-[45%] object-contain opacity-90 sm:-right-8 lg:-right-12"
                  draggable={false}
                />
              </div>

              {/* Chat Input */}
              <div className="relative z-10 -mt-4 w-full max-w-lg sm:-mt-6">
                <div className="rounded-xl border border-[var(--border-light)] bg-white p-1.5 shadow-xl shadow-[var(--color-primary-600)]/5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask anything about Family Law..."
                      className="flex-1 bg-transparent px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                    />
                    <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-600)] text-white transition-all hover:bg-[var(--color-primary-700)]">
                      <Send size={18} />
                    </button>
                  </div>
                </div>

                {/* Suggestion Chips */}
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {suggestionChips.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setChatInput(chip)}
                      className="rounded-full border border-[var(--border-light)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-all hover:border-[var(--color-primary-300)] hover:text-[var(--color-primary-600)]"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CAPABILITIES SECTION
      ═══════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
              Powerful Capabilities
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Everything You Need for{" "}
              <span className="text-[var(--color-primary-600)]">Family Law Matters</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary-200)] hover:shadow-lg hover:shadow-[var(--color-primary-600)]/5"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] ring-1 ring-[var(--color-primary-100)] transition-colors group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
                  <item.icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="mb-2 text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════ */}
      <section className="mx-4 sm:mx-6 lg:mx-8">
        <div
          className="mx-auto max-w-7xl rounded-2xl px-4 py-10 sm:px-6 lg:px-8"
          style={{
            background: "linear-gradient(135deg, #4c1d95 0%, #5b21b6 50%, #4338ca 100%)",
          }}
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20">
                  <stat.icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium leading-tight text-purple-200">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW IT WORKS SECTION
      ═══════════════════════════════════════ */}
      <section className="bg-[var(--bg-secondary)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
              How It Works
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Simple Steps to Get{" "}
              <span className="text-[var(--color-primary-600)]">Legal Help</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-[2.5rem] hidden h-0 border-t-2 border-dashed border-[var(--border-medium)] lg:block" />

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.title} className="relative text-center">
                  <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[var(--bg-secondary)] bg-[var(--color-primary-600)] text-white shadow-lg shadow-[var(--color-primary-600)]/20">
                    <step.icon size={24} strokeWidth={1.8} />
                  </div>
                  <div className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                    {step.step}
                  </div>
                  <h3 className="mb-1.5 text-base font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mx-auto max-w-[14rem] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          COVERAGE SECTION
      ═══════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
              Covers All Family Law Areas
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              We Cover All Family Law Matters
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {coverageAreas.map((area) => (
              <div
                key={area.title}
                className="flex flex-col items-center gap-3 rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-4 text-center shadow-sm transition-all hover:border-[var(--color-primary-200)] hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] ring-1 ring-[var(--color-primary-100)]">
                  <area.icon size={20} strokeWidth={1.8} />
                </div>
                <p className="text-xs font-bold leading-tight text-[var(--text-primary)]">
                  {area.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS SECTION
      ═══════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
              What Our Users Say
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Trusted by{" "}
              <span className="text-[var(--color-primary-600)]">Families & Legal Professionals</span>
            </h2>
          </div>

          <div className="relative">
            <button
              onClick={prevTestimonial}
              className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-white p-2 text-[var(--text-secondary)] shadow-sm transition-all hover:border-[var(--color-primary-300)] hover:text-[var(--color-primary-600)] lg:flex"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-white p-2 text-[var(--text-secondary)] shadow-sm transition-all hover:border-[var(--color-primary-300)] hover:text-[var(--color-primary-600)] lg:flex"
            >
              <ChevronRight size={20} />
            </button>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 shadow-sm transition-all sm:p-8 ${
                    idx === activeTestimonial ? "ring-2 ring-[var(--color-primary-200)]" : ""
                  }`}
                >
                  <div className="mb-3 text-3xl leading-none text-[var(--color-primary-200)]">
                    &ldquo;&ldquo;
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t.text}
                  </p>

                  <div className="mb-5 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 border-t border-[var(--border-light)] pt-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${t.avatarBg}`}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        — {t.author}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)]">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeTestimonial
                      ? "w-6 bg-[var(--color-primary-600)]"
                      : "w-2.5 bg-[var(--border-medium)] hover:bg-[var(--color-primary-300)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════ */}
      <section className="mx-4 mb-0 sm:mx-6 lg:mx-8">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-2xl px-6 py-10 sm:flex-row sm:px-10 sm:py-12 lg:px-14"
          style={{
            background: "linear-gradient(135deg, #5b21b6 0%, #4c1d95 50%, #312e81 100%)",
          }}
        >
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
              <ScaleIcon size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Your AI Partner for Every Family Law Matter
              </h3>
              <p className="mt-1 text-sm text-purple-200">
                Get instant legal insights, save time, reduce stress and protect your rights.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button className="rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-700)] shadow-lg transition-all hover:bg-purple-50">
              Ask a Question
            </button>
            <button className="rounded-xl border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}