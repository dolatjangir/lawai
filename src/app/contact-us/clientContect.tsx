"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Headphones,
  MapPin,
  Pencil,
  Send,
  Check,
  Shield,
  Lock,
  Zap,
  ChevronDown,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@lawsetu.com",
    desc: "We usually reply within a few hours.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 98765 43210",
    desc: "Mon - Sat, 9:00 AM to 7:00 PM IST",
  },
  {
    icon: Headphones,
    title: "Support",
    value: "support@lawsetu.com",
    desc: "24/7 AI Assisted Support",
  },
  {
    icon: MapPin,
    title: "Our Office",
    value: "123, Legal Tech Park, Ajmer Road,",
    desc: "Jaipur, Rajasthan - 302021, India",
  },
];

const trustItems = [
  {
    icon: Shield,
    title: "Trusted by 10,000+ Users",
    desc: "Lawyers, businesses & individuals across India",
  },
  {
    icon: Lock,
    title: "Secure & Confidential",
    desc: "Your data and conversations are always safe with us.",
  },
  {
    icon: Zap,
    title: "AI-Powered Accuracy",
    desc: "Get precise legal insights powered by advanced AI.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "We're here for you, anytime, anywhere.",
  },
];

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    helpType: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(true);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* ─── Contact Section ─── */}
      <section className="relative overflow-hidden">
        {/* Soft purple gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-50)]/80 via-white to-white" />

        {/* Watermark illustration — place your image at /left-img.png or change the src */}
        <img
          src="/left-img.png"
          alt=""
          className="pointer-events-none absolute -bottom-10 left-[5%] top-auto h-auto w-[50%] max-w-[520px] select-none object-contain opacity-[0.06] sm:left-[8%] lg:left-[2%] lg:top-1/2 lg:w-[38%] lg:-translate-y-1/2 lg:opacity-[0.07]"
          draggable={false}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* ── Left Column ── */}
            <div className="space-y-8 lg:col-span-5">
              {/* Section Label */}
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--color-primary-600)]">
                  We&apos;d Love to Hear From You
                </span>
                <div className="h-px w-10 bg-[var(--color-primary-300)] sm:w-14" />
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Let&apos;s Connect.
                <br />
                We&apos;re Here to{" "}
                <span className="text-[var(--color-primary-600)]">Help.</span>
              </h1>

              {/* Subtext */}
              <p className="max-w-sm text-base leading-relaxed text-[var(--text-secondary)]">
                Have questions, feedback, or need support?
                <br />
                Our team is ready to assist you.
              </p>

              {/* Other Ways to Reach Us */}
              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Other Ways to Reach Us
                </h3>
                <div className="h-0.5 w-10 rounded-full bg-[var(--color-primary-600)]" />

                <div className="grid gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-1">
                  {contactMethods.map((method) => (
                    <div
                      key={method.title}
                      className="flex items-start gap-4 rounded-xl border border-[var(--border-light)] bg-white/70 p-4 backdrop-blur-sm transition-all hover:border-[var(--color-primary-200)] hover:shadow-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-600)] ring-1 ring-[var(--color-primary-100)]">
                        <method.icon size={18} strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[var(--text-primary)]">
                          {method.title}
                        </p>
                        <p className="text-sm font-semibold text-[var(--color-primary-600)]">
                          {method.value}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--text-tertiary)]">
                          {method.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right Column — Form Card ── */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-xl shadow-[var(--color-primary-600)]/5 sm:p-8 lg:p-10">
                <h2 className="mb-1 text-2xl font-bold text-[var(--text-primary)] sm:text-[1.75rem]">
                  Send Us a Message
                </h2>
                <p className="mb-6 text-sm text-[var(--text-secondary)]">
                  Fill out the form below and we will get back to you shortly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row: Full Name + Email */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Full Name */}
                    <div className="relative">
                      <User
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                      />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="w-full rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <Mail
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <Phone
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number (Optional)"
                      className="w-full rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                    />
                  </div>

                  {/* Dropdown */}
                  <div className="relative">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                    />
                    <select
                      name="helpType"
                      value={formData.helpType}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] py-3 pl-11 pr-10 text-sm text-[var(--text-primary)] outline-none transition-all focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                      required
                    >
                      <option value="" disabled>
                        How can we help you?
                      </option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="sales">Sales & Pricing</option>
                      <option value="partnership">Partnership</option>
                      <option value="feedback">Feedback</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                    />
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <Pencil
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--text-tertiary)]"
                    />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      rows={4}
                      className="w-full resize-none rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                      required
                    />
                  </div>

                  {/* Checkbox */}
                  <label className="flex cursor-pointer items-start gap-3">
                    <button
                      type="button"
                      onClick={() => setAgreed(!agreed)}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                        agreed
                          ? "border-[var(--color-primary-600)] bg-[var(--color-primary-600)]"
                          : "border-[var(--border-medium)] bg-white hover:border-[var(--color-primary-400)]"
                      }`}
                    >
                      {agreed && <Check size={12} className="text-white" strokeWidth={3} />}
                    </button>
                    <span className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      I agree to the{" "}
                      <a
                        href="#"
                        className="font-semibold text-[var(--color-primary-600)] hover:underline"
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a
                        href="#"
                        className="font-semibold text-[var(--color-primary-600)] hover:underline"
                      >
                        Terms of Service
                      </a>
                    </span>
                  </label>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary-600)] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--color-primary-600)]/25 transition-all hover:bg-[var(--color-primary-700)] active:scale-[0.98]"
                  >
                    Send Message
                    <Send size={16} strokeWidth={2} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Trust Bar ─── */}
      <section className="border-y border-[var(--border-light)] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--border-light)]">
            {trustItems.map((item, idx) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${
                  idx > 0 ? "lg:pl-8" : ""
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-600)] text-white shadow-md shadow-[var(--color-primary-600)]/20">
                  <item.icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="mb-0.5 text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}