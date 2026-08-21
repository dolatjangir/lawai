"use client"

import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  ChevronDown,
  Briefcase,
  Scale,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Lightbulb,
  FileText,
  BookOpen,
  Eye,
  MessageSquare,
  Gavel,
  AlertTriangle,
  Send,
  CheckCircle2,
  Users,
  Clock,
  Award,
  ArrowRight,
  Star,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

export default function CaseCourtStrategyPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[var(--text-primary)]">

      {/* ==================== HERO SECTION ==================== */}
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-primary-200)] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary-600)] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-600)]" />
                AI Powered Legal Agent
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--color-neutral-900)] sm:text-5xl lg:text-[3.5rem]">
                Case Analysis & <br />
                <span className="text-[var(--color-primary-600)]">
                  Court Strategy
                </span>{" "}
                Agent
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--color-neutral-600)] sm:text-lg">
                Advanced AI to analyze cases, evaluate legal strengths, predict
                outcomes and build winning court strategies with confidence.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "In-depth Case Analysis",
                  "Legal Precedent Research",
                  "Outcome Prediction",
                  "Court Strategy & Arguments",
                  "Risk Assessment & Recommendations",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-neutral-700)]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-primary-600)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary-600)] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[var(--color-primary-600)]/30 transition-all hover:bg-[var(--color-primary-700)]">
                  Analyze Your Case <Briefcase className="h-4 w-4" />
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--color-primary-600)] bg-white px-6 py-3.5 text-sm font-bold text-[var(--color-primary-600)] transition-all hover:bg-[var(--color-primary-50)]">
                  Book a Demo <CalendarIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Content - Robot + Floating Cards */}
            <div className="relative hidden items-center justify-center lg:flex">
              {/* Floating Cards */}
              <div className="absolute left-0 top-4 z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Briefcase className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Case Breakdown
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  Understand facts, issues, claims and reliefs deeply.
                </p>
              </div>

              <div className="absolute right-0 top-4 z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Target className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Strategy Builder
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  Get tailored court strategy and line of arguments.
                </p>
              </div>

              <div className="absolute left-0 top-[38%] z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Scale className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Precedent Search
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  Find relevant judgments and legal precedents.
                </p>
              </div>

              <div className="absolute right-0 top-[38%] z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Outcome Prediction
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  AI predicts possible outcomes with reasoning.
                </p>
              </div>

              <div className="absolute bottom-12 left-4 z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Strength Assessment
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  Evaluate legal strengths, weaknesses & risks.
                </p>
              </div>

              <div className="absolute bottom-12 right-4 z-10 max-w-[180px] rounded-xl border border-[var(--border-light)] bg-white p-3 shadow-lg">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Lightbulb className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-[var(--color-neutral-900)]">
                  Actionable Insights
                </h4>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--color-neutral-500)]">
                  Clear recommendations for next best actions.
                </p>
              </div>

              {/* Hero Image */}
              <div className="animate-float relative z-0">
                <Image
                  src="/hero-case-image.png"
                  alt="AI Legal Assistant"
                  width={400}
                  height={400}
                  className="drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Mobile Hero Image */}
          <div className="mt-8 flex justify-center lg:hidden">
            <Image
              src="/hero-case-image.png"
              alt="AI Legal Assistant"
              width={300}
              height={300}
              className="drop-shadow-xl"
              priority
            />
          </div>

          {/* Search Bar */}
          <div className="mx-auto mt-12 max-w-3xl">
            <div className="flex items-center gap-2 rounded-2xl border border-[var(--border-medium)] bg-white p-2 shadow-lg shadow-[var(--color-primary-600)]/5">
              <input
                type="text"
                placeholder="Describe your case in detail..."
                className="flex-1 bg-transparent px-4 py-3 text-sm text-[var(--color-neutral-700)] outline-none placeholder:text-[var(--color-neutral-400)]"
              />
              <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-white transition-transform hover:scale-105">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {[
                "Breach of contract case",
                "Property dispute",
                "Cheque bounce case",
                "Divorce case",
                "Consumer complaint",
              ].map((tag) => (
                <span
                  key={tag}
                  className="cursor-pointer rounded-full border border-[var(--color-primary-200)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-primary-600)] transition-all hover:bg-[var(--color-primary-50)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURES SECTION ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-primary-600)]">
              Powerful Capabilities
            </span>
            <h2 className="text-3xl font-bold text-[var(--color-neutral-900)] sm:text-4xl">
              Everything You Need for Case Analysis & Court Strategy
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <FileText className="h-6 w-6" />,
                title: "Case Summary",
                desc: "Get an AI-generated summary of facts, issues and reliefs.",
              },
              {
                icon: <BookOpen className="h-6 w-6" />,
                title: "Legal Research",
                desc: "Search relevant laws, sections, and landmark judgments.",
              },
              {
                icon: <Eye className="h-6 w-6" />,
                title: "Issue Spotting",
                desc: "Identify key legal issues and hidden case complexities.",
              },
              {
                icon: <MessageSquare className="h-6 w-6" />,
                title: "Argument Builder",
                desc: "Generate strong legal arguments for your case.",
              },
              {
                icon: <Gavel className="h-6 w-6" />,
                title: "Court Strategy",
                desc: "Get personalized court strategy and procedural advice.",
              },
              {
                icon: <AlertTriangle className="h-6 w-6" />,
                title: "Risk & Outcome",
                desc: "Assess risks and predict possible outcomes with probability.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group rounded-2xl border border-[var(--border-light)] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[var(--color-primary-200)] hover:shadow-xl hover:shadow-[var(--color-primary-600)]/5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] transition-colors group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--color-neutral-900)]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-neutral-500)]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== STATS SECTION ==================== */}
      <section className="mx-4 mb-20 sm:mx-6 lg:mx-8">
        <div
          className="mx-auto max-w-7xl overflow-hidden rounded-3xl"
          style={{ background: "var(--gradient-primary)" }}
        >
          <div className="grid grid-cols-2 gap-8 px-6 py-10 md:grid-cols-3 lg:grid-cols-6 lg:px-12">
            {[
              { icon: <MessageSquare />, value: "15K+", label: "Cases Analyzed" },
              { icon: <FileText />, value: "10K+", label: "Strategies Generated" },
              { icon: <Users />, value: "5K+", label: "Lawyers Supported" },
              { icon: <Scale />, value: "1000+", label: "Legal Precedents" },
              { icon: <Award />, value: "98.8%", label: "Accuracy Rate" },
              { icon: <Clock />, value: "24/7", label: "AI Legal Assistance" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center text-white"
              >
                <div className="mb-2 text-white/80">{stat.icon}</div>
                <div className="text-2xl font-extrabold sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-white/80 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-primary-600)]">
              How It Works
            </span>
            <h2 className="text-3xl font-bold text-[var(--color-neutral-900)] sm:text-4xl">
              Simple Steps to Get Your Case Strategy
            </h2>
          </div>

          <div className="relative grid gap-8 md:grid-cols-4">
            {/* Connector Line (desktop) */}
            <div className="absolute left-0 right-0 top-12 hidden h-0.5 md:block">
              <div className="mx-auto h-full w-3/4 border-t-2 border-dashed border-[var(--color-primary-200)]" />
            </div>

            {[
              {
                step: "1",
                icon: <MessageSquare className="h-6 w-6" />,
                title: "Share Your Case",
                desc: "Provide case details, documents and concerns in simple steps.",
              },
              {
                step: "2",
                icon: <Search className="h-6 w-6" />,
                title: "AI Analyzes",
                desc: "Our AI analyzes facts, laws, precedents and probabilities.",
              },
              {
                step: "3",
                icon: <FileText className="h-6 w-6" />,
                title: "Get Strategy",
                desc: "Receive court strategy, key arguments and recommendations.",
              },
              {
                step: "4",
                icon: <CheckCircle2 className="h-6 w-6" />,
                title: "Take Action",
                desc: "Use insights to prepare better and win your case.",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-600)] text-white shadow-lg shadow-[var(--color-primary-600)]/30">
                  {item.icon}
                </div>
                <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--color-neutral-900)]">
                  {item.title}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-[var(--color-neutral-500)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PRACTICE AREAS ==================== */}
      <section className="bg-[var(--color-neutral-50)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-primary-600)]">
              We Cover All Major Practice Areas
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: <Gavel className="h-5 w-5" />, label: "Civil Disputes" },
              { icon: <Scale className="h-5 w-5" />, label: "Criminal Cases" },
              { icon: <HomeIcon className="h-5 w-5" />, label: "Property Law" },
              { icon: <Users className="h-5 w-5" />, label: "Family Law" },
              { icon: <ShoppingCart className="h-5 w-5" />, label: "Consumer Cases" },
              { icon: <Briefcase className="h-5 w-5" />, label: "Employment Law" },
              { icon: <Building className="h-5 w-5" />, label: "Corporate Law" },
              { icon: <MoreHorizontal className="h-5 w-5" />, label: "More Areas" },
            ].map((area, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-full border border-[var(--border-medium)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-neutral-700)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary-300)] hover:text-[var(--color-primary-600)]"
              >
                <span className="text-[var(--color-primary-600)]">{area.icon}</span>
                {area.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-primary-600)]">
              Trusted by Legal Professionals
            </span>
            <h2 className="text-3xl font-bold text-[var(--color-neutral-900)] sm:text-4xl">
              What Our Users Say
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "LawSetu's case analysis is incredibly accurate. It saves hours of research and helps me build stronger arguments.",
                name: "Adv. Neha Sharma",
                role: "High Court Lawyer, Delhi",
                stars: 5,
              },
              {
                quote:
                  "The outcome predictions and strategy suggestions are very insightful and reliable. A must-have for every advocate.",
                name: "Adv. Rajeev Menon",
                role: "Legal Consultant, Bengaluru",
                stars: 4,
              },
              {
                quote:
                  "Excellent AI tool for case evaluation and strategy planning. Highly recommended!",
                name: "Adv. Priya Iyer",
                role: "Practicing Lawyer, Mumbai",
                stars: 5,
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-sm"
              >
                <div className="mb-4 text-4xl leading-none text-[var(--color-primary-200)]">
                  &ldquo;&ldquo;
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[var(--color-neutral-600)]">
                  {t.quote}
                </p>
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < t.stars
                          ? "fill-amber-400 text-amber-400"
                          : "fill-[var(--color-neutral-200)] text-[var(--color-neutral-200)]"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-sm font-bold text-[var(--color-primary-700)]">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--color-neutral-900)]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[var(--color-neutral-500)]">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[var(--color-primary-600)]" />
            <div className="h-2 w-2 rounded-full bg-[var(--color-neutral-300)]" />
            <div className="h-2 w-2 rounded-full bg-[var(--color-neutral-300)]" />
          </div>
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section className="mx-4 mb-0 sm:mx-6 lg:mx-8">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-t-3xl px-8 py-10 lg:flex-row lg:px-16"
          style={{ background: "var(--gradient-secondary)" }}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Stronger Strategy. Better Outcomes.
              </h3>
              <p className="mt-1 text-sm text-white/80">
                Let AI analyze your case and build the right court strategy.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[var(--color-primary-700)] shadow-lg transition-transform hover:scale-105">
              Analyze Your Case
            </button>
            <button className="rounded-xl border-2 border-white/30 bg-transparent px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white/10">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

  
    </div>
  );
}

/* ==================== EXTRA ICONS ==================== */
function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function ShoppingCart(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}

function Building(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
  );
}

function MoreHorizontal(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}