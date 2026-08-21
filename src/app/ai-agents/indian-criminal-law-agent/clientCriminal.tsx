"use client";

import React, { useState } from "react";
import {
  Star,
  CheckCircle,
  Send,
  BookOpen,
  Gavel,
  Search,
  List,
  Edit3,
  Bell,
  MessageCircle,
  Cpu,
  FileCheck,
  Download,
  Shield,
  Lock,
  FileText,
  Eye,
  Repeat,
  HelpCircle,
  Users,
  Target,
  Clock,
  ChevronLeft,
  ChevronRight,
  Scale,
  MessageSquare,
} from "lucide-react";

const heroBullets = [
  "Instant answers to criminal law queries",
  "IPC, CrPC, Evidence Act & more",
  "Case law & judgments at your fingertips",
  "Reliable, accurate & up-to-date",
];

const suggestionChips = [
  "What is bail under CrPC?",
  "Difference between FIR & Complaint?",
  "Section 498A IPC",
];

const capabilities = [
  {
    icon: BookOpen,
    title: "Legal Research",
    desc: "Search across IPC, CrPC, Evidence Act and other criminal laws instantly.",
  },
  {
    icon: Gavel,
    title: "Case Law & Judgments",
    desc: "Access landmark judgments and case law with key insights.",
  },
  {
    icon: Search,
    title: "Section Explained",
    desc: "Get simple explanations of sections with examples and relevance.",
  },
  {
    icon: List,
    title: "Legal Procedures",
    desc: "Step-by-step procedures for FIR, Bail, Appeals, Chargesheet & more.",
  },
  {
    icon: Edit3,
    title: "Draft Assistance",
    desc: "AI helps in drafting bail applications, complaints and legal documents.",
  },
  {
    icon: Bell,
    title: "Updates & Alerts",
    desc: "Stay updated with latest amendments, judgments and legal news.",
  },
];

const steps = [
  {
    icon: MessageCircle,
    step: "1",
    title: "Ask a Question",
    desc: "Type your legal question in simple words.",
  },
  {
    icon: Cpu,
    step: "2",
    title: "AI Analyzes",
    desc: "Our AI analyzes laws, sections & case law.",
  },
  {
    icon: FileCheck,
    step: "3",
    title: "Get Accurate Answer",
    desc: "Receive accurate, relevant and easy to understand legal answers.",
  },
  {
    icon: Download,
    step: "4",
    title: "Use with Confidence",
    desc: "Apply insights in your cases and practice.",
  },
];

const coverageAreas = [
  {
    icon: Shield,
    title: "Crime & Offences",
    desc: "IPC Sections & Offences",
  },
  {
    icon: Search,
    title: "Investigation",
    desc: "Police Powers, FIR, Investigation",
  },
  {
    icon: Lock,
    title: "Bail & Arrest",
    desc: "Bail Provisions, Anticipatory Bail",
  },
  {
    icon: FileText,
    title: "Trial & Procedure",
    desc: "CrPC Procedures & Trial Process",
  },
  {
    icon: Eye,
    title: "Evidence",
    desc: "Indian Evidence Act Provisions",
  },
  {
    icon: Repeat,
    title: "Appeals & Revision",
    desc: "Appeals, Revision & Quashing",
  },
];

const stats = [
  { value: "50K+", label: "Legal Questions Answered", icon: MessageSquare },
  { value: "1L+", label: "Users & Legal Professionals", icon: Users },
  { value: "1000+", label: "IPC & CrPC Sections Explained", icon: BookOpen },
  { value: "5000+", label: "Judgments & Case Laws", icon: Scale },
  { value: "99.5%", label: "Accuracy & Reliable Insights", icon: Target },
  { value: "24/7", label: "AI Legal Assistance", icon: Clock },
];

const testimonials = [
  {
    text: "LawSetu Criminal Law Agent has become my daily companion. It saves hours of research and provides reliable legal insights instantly.",
    author: "Advocate Rahul Sharma",
    role: "Criminal Lawyer, Delhi",
    rating: 5,
  },
  {
    text: "The explanations of sections and procedures are so simple and accurate. A must-have tool for every advocate and law student.",
    author: "Advocate Priya Verma",
    role: "High Court Lawyer, Mumbai",
    rating: 5,
  },
  {
    text: "From bail to appeals, everything is covered. LawSetu is transforming how we practice criminal law.",
    author: "Legal Associate Arjun Mehta",
    role: "Corporate Law Firm",
    rating: 5,
  },
];

export default function IndianCriminalLawAgent() {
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
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary-700)]">
                <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
                AI Powered Legal Assistant
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem]">
                Indian Criminal
                <br />
                Law{" "}
                <span className="text-[var(--color-primary-600)]">Agent</span>
              </h1>

              {/* Subtext */}
              <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Your AI partner for Indian Criminal Law. Get instant legal insights,
                case law, sections, procedures, and guidance – all in one place.
              </p>

              {/* Bullets */}
              <ul className="space-y-2.5">
                {heroBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)]"
                  >
                    <CheckCircle
                      size={16}
                      className="shrink-0 text-[var(--color-primary-600)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 pt-1">
                <button className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary-600)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-primary-600)]/25 transition-all hover:bg-[var(--color-primary-700)]">
                  Ask Legal Question
                  <MessageSquare size={16} />
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-white px-6 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-all hover:bg-[var(--bg-secondary)]">
                  Book a Demo
                  <Star size={16} />
                </button>
              </div>
            </div>

            {/* ── Right Content — Image + Chat ── */}
            <div className="relative flex flex-col items-center">
              {/* Robot Image */}
              <div className="relative w-full max-w-lg">
                <img
                  src="/hero-indian-criminal-img.png"
                  alt="Indian Criminal Law AI Agent"
                  className="h-auto w-full object-contain"
                  draggable={false}
                />
              </div>

              {/* Chat Input Box */}
              <div className="relative z-10 -mt-4 w-full max-w-lg sm:-mt-6">
                <div className="rounded-xl border border-[var(--border-light)] bg-white p-1.5 shadow-xl shadow-[var(--color-primary-600)]/5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask anything about Indian Criminal Law..."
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
              Everything You Need for Criminal Law Practice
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
              <span className="text-[var(--color-primary-600)]">Legal Answers</span>
            </h2>
          </div>

          <div className="relative">
            {/* Connecting dotted line */}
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
              Covers All Major Areas
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Wide Coverage of Indian Criminal Law
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coverageAreas.map((area) => (
              <div
                key={area.title}
                className="flex items-start gap-4 rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-5 shadow-sm transition-all hover:border-[var(--color-primary-200)] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] ring-1 ring-[var(--color-primary-100)]">
                  <area.icon size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="mb-0.5 text-sm font-bold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {area.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════ */}
      <section className="mx-4 rounded-2xl sm:mx-6 lg:mx-8">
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
          TESTIMONIALS SECTION
      ═══════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]" />
              Trusted by Legal Professionals
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              What Legal Professionals Say
            </h2>
          </div>

          <div className="relative">
            {/* Navigation Arrows */}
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

            {/* Cards */}
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 shadow-sm transition-all sm:p-8 ${
                    idx === activeTestimonial ? "ring-2 ring-[var(--color-primary-200)]" : ""
                  }`}
                >
                  {/* Quote marks */}
                  <div className="mb-3 text-3xl leading-none text-[var(--color-primary-200)]">
                    &ldquo;&ldquo;
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t.text}
                  </p>

                  {/* Stars */}
                  <div className="mb-5 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="border-t border-[var(--border-light)] pt-4">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      — {t.author}
                    </p>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      {t.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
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
              <Scale size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Your AI Partner in Indian Criminal Law
              </h3>
              <p className="mt-1 text-sm text-purple-200">
                Get instant legal insights, save time, and win cases with confidence.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button className="rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-700)] shadow-lg transition-all hover:bg-purple-50">
              Ask Now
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