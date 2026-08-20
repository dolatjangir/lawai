"use client";

import React from "react";
import {
  Scale,
  ShieldCheck,
  Lock,
  Award,
  Users,
  Mail,
  ChevronRight,
  Headphones,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { FaLinkedin, FaTwitter, FaYoutubeSquare } from "react-icons/fa";

const trustBadges = [
  { icon: ShieldCheck, label: "Built for Indian Laws & Context" },
  { icon: Lock, label: "Secure & Confidential" },
  { icon: Award, label: "Trusted by Legal Professionals" },
  { icon: Users, label: "AI Agents. Legal Expertise. Better Outcomes." },
];

const linkColumns = [
  {
    title: "PLATFORM",
    links: ["Home", "AI Legal Agents", "How It Works", "Pricing", "About LawAi", "Contact Us"],
  },
  {
    title: "LEGAL RESOURCES",
    links: ["Indian Laws & Acts", "Case Law", "Legal Research", "Legal Guides", "FAQs", "Blog"],
  },
  {
    title: "COMPANY",
    links: ["About Us", "Contact Us", "Privacy Policy", "Terms & Conditions", "Disclaimer"],
  },
];

const socialLinks = [
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaYoutubeSquare, href: "#", label: "YouTube" },
  { icon: Mail, href: "#", label: "Email" },
];

export default function LawSetuFooter() {
  return (
    <footer className="bg-[var(--bg-primary)]">
      {/* ─── Main Footer ─── */}
      <div className="mx-auto border-t border-l border-r border-(--color-primary-200) rounded-t-xl max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ── Left: Brand & Trust ── */}
          <div className="space-y-2 lg:col-span-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
             <img src="/lawsetu-logo.png" className="max-w-70"/>
             
            </div>

            {/* Description */}
            <p className="max-w-xs text-sm leading-[1.7] text-[var(--text-secondary)]">
              LawAi is India&apos;s AI-powered legal intelligence platform that brings
              specialized legal agents together to simplify complex legal work, save
              time, and empower professionals with reliable insights.
            </p>

            {/* Accent divider */}
            <div className="h-0.5 w-10 rounded-full bg-[var(--color-primary-600)]" />

            {/* Trust badges */}
            <div className="space-y-3 pt-1">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"
                >
                  <badge.icon
                    size={18}
                    className="shrink-0 text-[var(--color-primary-600)]"
                    strokeWidth={1.8}
                  />
                  <span className="font-medium">{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-all hover:border-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)] hover:text-[var(--color-primary-600)]"
                >
                  <social.icon size={16} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Links + Need Help + Watermark ── */}
          <div className="flex flex-col lg:col-span-8">
            {/* 3-column link grid */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {linkColumns.map((col) => (
                <div key={col.title}>
                  <h4 className="mb-4 text-xs font-extrabold tracking-[0.15em] text-[var(--text-primary)]">
                    {col.title}
                  </h4>
                  <div className="mb-4 h-0.5 w-8 rounded-full bg-[var(--color-primary-600)]" />
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--color-primary-600)]"
                        >
                          <ChevronRight
                            size={14}
                            className="text-[var(--color-primary-400)] transition-transform group-hover:translate-x-0.5"
                          />
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Need Help + Watermark */}
            <div className="mt-2 flex flex-col-reverse items-stretch gap-6 sm:flex-row sm:items-end sm:justify-between">
              {/* Need Help Box */}
              <div className="relative overflow-hidden rounded-lg mb-1 border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] p-3 sm:max-w-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-600)]">
                    <Headphones size={20} strokeWidth={1.8} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      Need Help?
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Our support team is here to assist you.
                    </p>
                    <a
                      href="mailto:support@LawAi.ai"
                      className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[var(--color-primary-600)] transition-colors hover:text-[var(--color-primary-700)]"
                    >
                      support@LawAi.ai
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Architectural Watermark */}
              <div className="relative flex justify-end sm:absolute sm:-right-8 sm:-bottom-1.5 lg:relative lg:justify-end">
                <img
                  src="/footer-watermark-img.png"
                  alt=""
                  className=" h-auto w-full max-w-[200px] object-contain  sm:max-w-[240px]  lg:max-w-[300px]"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Disclaimer ─── */}
      <div className="border-y border-[var(--border-light)] bg-[var(--bg-secondary)]">
        <div className="mx-auto flex max-w-7xl items-start gap-4 px-4 py-5 sm:items-center sm:px-6 lg:px-8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
            <Scale size={18} strokeWidth={1.8} />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            <span className="font-bold text-[var(--color-primary-600)]">
              Important Legal Disclaimer:{" "}
            </span>
            LawAi provides AI-powered legal information and assistance tools for
            research and productivity purposes. AI-generated content should not be
            considered legal advice and should be independently verified by a
            qualified legal professional before being relied upon.
          </p>
        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div className="bg-[var(--bg-secondary)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-[var(--text-tertiary)]">
            &copy; 2026 LawAi. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <ShieldCheck size={15} className="text-[var(--color-primary-600)]" strokeWidth={1.8} />
              Secure Platform
            </div>
            <div className="hidden h-4 w-px bg-[var(--border-medium)] sm:block" />
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <Scale size={15} className="text-[var(--color-primary-600)]" strokeWidth={1.8} />
              Indian Laws First
            </div>
            <div className="hidden h-4 w-px bg-[var(--border-medium)] sm:block" />
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <MapPin size={15} className="text-[var(--color-primary-600)]" strokeWidth={1.8} />
              Proudly Made in India
              <span className="text-base leading-none">🇮🇳</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}