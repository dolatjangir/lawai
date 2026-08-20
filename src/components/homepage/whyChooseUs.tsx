"use client";

import React from "react";
import { Star, ShieldCheck, FileText, Lock, Clock } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Instant AI Answers",
    desc: "Get accurate answers to your legal questions in seconds.",
  },
  {
    icon: FileText,
    title: "Expert-Trained AI",
    desc: "Our AI is trained on Indian laws, judgments & precedents.",
  },
  {
    icon: Lock,
    title: "Secure & Confidential",
    desc: "Your data and conversations are 100% secure.",
  },
  {
    icon: Clock,
    title: "Accessible Anytime",
    desc: "Available 24/7 on web, whenever you need us.",
  },
];

export default function WhyChooseLawSetu() {
  return (
    <section className="bg-[var(--bg-primary)] py-8 sm:py-10 lg:py-18">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-4 lg:grid-cols-3 lg:gap-8">
          {/* Left: Illustration Image */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-lg">
              {/* Soft watercolor-style background glow behind the image */}
              <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 scale-95 rounded-3xl bg-[var(--color-primary-100)] opacity-40 blur-2xl" />
              <img
                src="/court-home-page-img.png"
                alt="LawSetu Legal Illustration"
                className="h-auto w-full object-contain"
                draggable={false}
              />
            </div>
          </div>

          {/* mid: Content */}
          <div className="space-y-4">
            {/* Section Label */}
            <div className="inline-flex items-center border border-[var(--color-primary-600)] bg-[var(--color-primary-100)] rounded-2xl p-2 gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-primary-600)]">
              <Star
                size={12}
                className="fill-[var(--color-primary-500)] text-[var(--color-primary-500)]"
              />
              Why Choose LawAI?
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Law, Simplified.
                <br />
                For Everyone.
              </h2>
              {/* Accent divider line */}
              <div className="h-1 w-14 rounded-full bg-[var(--color-primary-600)]" />
            </div>

            {/* Description */}
            <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              We combine the power of Artificial Intelligence with legal
              expertise to make legal help accessible, affordable and reliable
              for everyone.
            </p>

          
          </div>
            {/* right: Features Grid */}
            <div className="grid gap-6 pt-2 sm:grid-rows-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] ring-1 ring-[var(--color-primary-100)]">
                    <feature.icon size={20} strokeWidth={2} />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="mb-1 text-sm font-bold text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}