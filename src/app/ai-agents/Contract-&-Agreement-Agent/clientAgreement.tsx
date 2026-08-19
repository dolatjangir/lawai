// app/page.tsx
"use client";

import React, { useState } from "react";
import {
  Shield,
  FileText,
  Search,
  Bell,
  CheckCircle,
  Building2,
  Users,
  Briefcase,
  Home,
  UserCircle,
  Upload,
  Cpu,
  Edit3,
  Download,
  ChevronDown,
  Star,
  Mail,
  Phone,
  MapPin,
 
  Menu,
  X,
  ArrowRight,
  Scale,
  Gavel,
  Landmark,
  FileCheck,
  Rocket,
  Factory,
} from "lucide-react";
import { FaFacebookMessenger, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function LawSetuLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#features" },
    { label: "Use Cases", href: "#usecases" },
    { label: "How It Works", href: "#howitworks" },
    { label: "Pricing", href: "#pricing" },
  ];

  const stats = [
    { value: "10K+", label: "Contracts Generated", icon: FileText },
    { value: "5K+", label: "Happy Legal Professionals", icon: Users },
    { value: "98%", label: "Accuracy & Compliance", icon: CheckCircle },
    { value: "24/7", label: "AI Legal Assistance", icon: Cpu },
  ];

  const trustedLogos = [
    "LexCorp",
    "JustLegal",
    "LAW FIRM ASSOCIATES",
    "VERITAS LEGAL SOLUTIONS",
    "JurisPro",
    "LegalEase",
  ];

  const features = [
    {
      icon: FileText,
      title: "AI Contract Drafting",
      desc: "Create accurate, customized contracts in seconds.",
    },
    {
      icon: Search,
      title: "Smart Review & Risk",
      desc: "AI reviews contracts and highlights risks and loopholes.",
    },
    {
      icon: Scale,
      title: "Clause Analysis",
      desc: "Understand complex clauses with simple explanations.",
    },
    {
      icon: Briefcase,
      title: "Agreement Management",
      desc: "Organize, store and track all agreements in one place.",
    },
    {
      icon: Bell,
      title: "Alerts & Reminders",
      desc: "Never miss important dates, renewals & obligations.",
    },
    {
      icon: Shield,
      title: "Legally Compliant",
      desc: "Ensure compliance with latest laws and best practices.",
    },
  ];

  const useCases = [
    {
      icon: Gavel,
      title: "Law Firms",
      desc: "Draft & review contracts for clients faster.",
    },
    {
      icon: Rocket,
      title: "Startups",
      desc: "Create investor, NDAs, founder agreements.",
    },
    {
      icon: Factory,
      title: "Businesses",
      desc: "Manage vendor, partner & employee agreements.",
    },
    {
      icon: Home,
      title: "Real Estate",
      desc: "Handle lease, sale & rental agreements.",
    },
    {
      icon: Users,
      title: "HR Teams",
      desc: "Manage employment & policy agreements.",
    },
    {
      icon: UserCircle,
      title: "Freelancers",
      desc: "Create professional agreements with ease.",
    },
  ];

  const steps = [
    {
      icon: Upload,
      step: "1",
      title: "Upload / Input",
      desc: "Upload your document or provide details.",
    },
    {
      icon: Cpu,
      step: "2",
      title: "AI Processes",
      desc: "Our AI drafts or reviews and analyzes instantly.",
    },
    {
      icon: Edit3,
      step: "3",
      title: "Review & Customize",
      desc: "Review AI suggestions and make changes.",
    },
    {
      icon: Download,
      step: "4",
      title: "Download & Manage",
      desc: "Export, share and manage your agreement.",
    },
  ];

  const pricing = [
    {
      name: "Starter",
      desc: "Perfect for individuals & freelancers",
      price: "₹999",
      period: "/month",
      features: [
        "Up to 20 Contracts / month",
        "AI Contract Drafting",
        "Basic Review & Analysis",
        "Email Support",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Professional",
      desc: "For professionals & small teams",
      price: "₹2,499",
      period: "/month",
      features: [
        "Up to 100 Contracts / month",
        "Advanced Review & Risk Analysis",
        "Clause Explanation",
        "Priority Support",
      ],
      cta: "Get Started",
      popular: true,
    },
    {
      name: "Enterprise",
      desc: "For large teams & organizations",
      price: "₹6,999",
      period: "/month",
      features: [
        "Unlimited Contracts",
        "Advanced AI Insights",
        "Custom Workflows",
        "Dedicated Account Manager",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const testimonials = [
    {
      text: "LawSetu has transformed how we draft and review contracts. It\'s fast, accurate, and incredibly reliable.",
      author: "Adv. Rahul Mehta",
      role: "Corporate Lawyer",
      rating: 5,
    },
    {
      text: "The AI review feature catches risks that we might miss. It\'s like having an extra legal expert on our team.",
      author: "Priya Sharma",
      role: "Legal Counsel",
      rating: 5,
    },
    {
      text: "Managing all our agreements in one place with reminders has saved us so much time and effort.",
      author: "Amit Verma",
      role: "Operations Head",
      rating: 5,
    },
  ];

  const footerLinks = {
    Product: ["Features", "Use Cases", "Pricing", "How It Works"],
    Resources: ["Blog", "Help Center", "Templates", "Guides"],
    Company: ["About Us", "Careers", "Privacy Policy", "Terms of Service"],
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] font-sans text-[var(--text-primary)]">
      <style jsx global>{`
        :root {
          --color-primary-50: #f5f3ff;
          --color-primary-100: #ede9fe;
          --color-primary-200: #ddd6fe;
          --color-primary-300: #c4b5fd;
          --color-primary-400: #a78bfa;
          --color-primary-500: #8b5cf6;
          --color-primary-600: #7c3aed;
          --color-primary-700: #6d28d9;
          --color-secondary-500: #ec4899;
          --bg-primary: #ffffff;
          --bg-secondary: #f8fafc;
          --text-primary: #0f172a;
          --text-secondary: #475569;
          --text-tertiary: #94a3b8;
          --border-light: #e2e8f0;
          --border-medium: #cbd5e1;
          --gradient-hero: linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%);
          --shadow-color: #7c3aed;
        }
      `}</style>

     

      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "var(--gradient-hero)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 pb-8 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-4 py-1.5 text-xs font-semibold text-[var(--color-primary-700)]">
                <Star size={12} className="fill-[var(--color-primary-500)]" /> AI
                Powered Legal Assistant
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                Contract & <br />
                Agreement{" "}
                <span className="text-[var(--color-primary-600)]">Agent</span>
              </h1>

              <p className="max-w-lg text-lg text-[var(--text-secondary)]">
                Create, review, analyze, and manage contracts & agreements
                effortlessly with AI. Save time, reduce risk, and stay legally
                secure with LawSetu.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary-600)] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[var(--color-primary-600)]/25 transition-all hover:bg-[var(--color-primary-700)]">
                  Try Contract Agent Now <ArrowRight size={16} />
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-all hover:bg-[var(--bg-secondary)]">
                  Book a Demo <FileText size={16} />
                </button>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                {[
                  "AI-Powered Drafting",
                  "Smart Review & Insights",
                  "Legally Compliant",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]"
                  >
                    <CheckCircle
                      size={16}
                      className="text-[var(--color-primary-600)]"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative ">
              <img src="/contract-agent-hero-img.png" alt="Contract Agent Hero" />

                <div className="absolute -right-8 -top-8">
                  <div className="relative">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[var(--color-primary-50)] shadow-lg">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-600)] text-white">
                        <Scale size={28} />
                      </div>
                    </div>
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-secondary-500)] text-white shadow-lg">
                      <Shield size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-lg shadow-[var(--shadow-color)]/5 sm:grid-cols-4 lg:p-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-row items-center gap-2 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <stat.icon size={22} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--color-primary-700)]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-y border-[var(--border-light)] bg-[var(--bg-secondary)] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-center text-sm font-medium text-[var(--text-tertiary)]">
            Trusted by leading companies and legal teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 opacity-60 grayscale transition-all hover:grayscale-0 sm:gap-8">
            {trustedLogos.map((logo) => (
              <div
                key={logo}
                className="flex items-center gap-2 text-lg font-bold text-[var(--text-secondary)]"
              >
                {logo.includes("VERITAS") ? (
                  <Landmark size={20} />
                ) : logo.includes("LAW") ? (
                  <Gavel size={20} />
                ) : (
                  <Building2 size={20} />
                )}
                <span className="tracking-wide">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center border border-[var(--color-primary-600)] bg-[var(--bg-primary-100)] p-2 rounded-2xl gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)]" />{" "}
              Features
            </div>
            <h2 className="mb-4 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Everything You Need to <br />
              Manage Contracts{" "}
              <span className="text-[var(--color-primary-600)]">Smarter</span>
            </h2>
            <p className="mx-auto max-w-2xl text-[var(--text-secondary)]">
              AI-powered tools to draft, review, analyze and manage your
              agreements with speed, accuracy and confidence.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary-600)] hover:underline"
            >
              Explore All Features <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary-200)] hover:shadow-lg hover:shadow-[var(--color-primary-600)]/5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] transition-colors group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
                  <feature.icon size={22} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="usecases" className="bg-[var(--bg-secondary)] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center gap-2 border border-[var(--color-primary-600)] bg-[var(--bg-primary-100)] p-2 rounded-2xl text-xs font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)]" /> Use
              Cases
            </div>
            <h2 className="mb-4 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Built for Every{" "}
              <span className="text-[var(--color-primary-600)]">Legal Need</span>
            </h2>
            <p className="mx-auto max-w-2xl text-[var(--text-secondary)]">
              Our AI Contract Agent adapts to your industry and use case.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="group rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-600)] transition-colors group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
                  <useCase.icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">
                  {useCase.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {useCase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="howitworks" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center border border-[var(--color-primary-600)] bg-[var(--bg-primary-100)] p-2 rounded-2xl gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)]" /> How
              It Works
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Simple Steps to{" "}
              <span className="text-[var(--color-primary-600)]">
                Smarter Contracts
              </span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-[var(--border-medium)] lg:block" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.title} className="relative text-center">
                 
                  <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                    {step.step}
                  </div>
                   <div className="mx-auto -mb-4 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[var(--color-primary-600)] text-white shadow-lg shadow-[var(--color-primary-600)]/20">
                    <step.icon size={24} />
                  </div>
                  <h3 className="mb-2 mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-[var(--bg-secondary)] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center gap-2 text-xs  border border-[var(--color-primary-600)] bg-[var(--bg-primary-100)] p-2 rounded-2xl font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)]" />{" "}
              Pricing
            </div>
            <h2 className="mb-4 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Simple, Transparent{" "}
              <span className="text-[var(--color-primary-600)]">Pricing</span>
            </h2>
            <p className="text-[var(--text-secondary)]">
              Choose the plan that fits your needs.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "border-[var(--color-primary-400)] bg-[var(--bg-primary)] shadow-xl shadow-[var(--color-primary-600)]/10"
                    : "border-[var(--border-light)] bg-[var(--bg-primary)] shadow-sm hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-primary-600)] px-4 py-1 text-xs font-bold text-white shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="mb-1 text-lg font-bold text-[var(--text-primary)]">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-[var(--text-tertiary)]">
                    {plan.desc}
                  </p>
                </div>

                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[var(--text-primary)]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[var(--text-tertiary)]">
                    {plan.period}
                  </span>
                </div>

                <ul className="mb-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle
                        size={18}
                        className="mt-0.5 shrink-0 text-[var(--color-primary-600)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                    plan.popular
                      ? "bg-[var(--color-primary-600)] text-white shadow-lg shadow-[var(--color-primary-600)]/25 hover:bg-[var(--color-primary-700)]"
                      : "border border-[var(--border-medium)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center gap-2 text-xs  border border-[var(--color-primary-600)] bg-[var(--bg-primary-100)] p-2 rounded-2xl font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
              <Star size={12} className="fill-[var(--color-primary-500)]" /> What
              Our Users Say
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Trusted by{" "}
              <span className="text-[var(--color-primary-600)]">Legal Professionals</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-8 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mb-4 text-4xl leading-none text-[var(--color-primary-200)]">
                  &ldquo;
                </div>
                <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {testimonial.text}
                </p>
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-sm font-bold text-[var(--color-primary-700)]">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden mb-6 max-w-7xl mx-auto rounded-2xl bg-gradient-to-r from-[var(--color-primary-700)] to-[var(--color-primary-600)] py-5 sm:py-10">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="flex items-start gap-6">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white sm:flex">
                <FileCheck size={28} />
              </div>
              <div>
                <h2 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
                  Ready to Simplify Your Contract Management?
                </h2>
                <p className="text-[var(--color-primary-100)]">
                  Join thousands of legal professionals and businesses using LawSetu.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[var(--color-primary-700)] shadow-lg transition-all hover:bg-[var(--bg-secondary)]">
                Try Contract Agent Now <ArrowRight size={16} />
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-600)] text-white">
                  <Shield size={20} />
                </div>
                <span className="text-xl font-bold text-white">LawSetu</span>
              </div>
              <p className="mb-6 max-w-sm text-sm leading-relaxed text-slate-400">
                AI-powered contract drafting, review, and management platform for legal professionals and businesses.
              </p>
              <div className="flex gap-4">
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-[var(--color-primary-600)] hover:text-white">
                  <FaTwitter size={16} />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-[var(--color-primary-600)] hover:text-white">
                  <FaFacebookMessenger size={16} />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-[var(--color-primary-600)] hover:text-white">
                  <FaLinkedin size={16} />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-[var(--color-primary-600)] hover:text-white">
                  <FaInstagram size={16} />
                </a>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                Contact Us
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Mail size={14} className="shrink-0 text-slate-500" />
                  hello@lawsetu.com
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Phone size={14} className="shrink-0 text-slate-500" />
                  +91 98765 43210
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-slate-500" />
                  Jaipur, Rajasthan, India
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-8 text-center">
            <p className="text-xs text-slate-500">
              &copy; 2025 LawSetu. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}