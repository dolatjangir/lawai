"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

/* ─── Types ───────────────────────────────────────────────────────────────── */
interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

/* ─── FAQ Data ────────────────────────────────────────────────────────────── */
const FAQS: FaqItem[] = [
  {
    category: "Getting Started",
    question: "What is a Legal AI Agent? How is it different from a chatbot?",
    answer:
      "A chatbot only replies when someone asks a question. A Legal AI Agent works for you automatically in the background — 24/7. It handles tasks like researching statutes, drafting contracts, analyzing case law, and building court strategies without you needing to do anything manually. Each agent is trained specifically on Indian law.",
  },
  {
    category: "Getting Started",
    question: "How quickly can I start using LawAI?",
    answer:
      "You can get started very quickly. Just describe your legal matter or upload your documents, and your AI legal team will begin working immediately. Most lawyers and firms are up and running with their first case analysis within minutes.",
  },
  {
    category: "Agents",
    question: "Do I need to choose which legal AI agents to use?",
    answer:
      "No, everything works together for you. All 10 legal agents — from Criminal Law to Contract Analysis — share the same information and collaborate automatically. You don't have to manage anything manually; the right agent activates based on your case type.",
  },
  {
    category: "Agents",
    question: "Will the AI take legal actions on its own?",
    answer:
      "You are always in control. The AI can suggest legal strategies, draft documents, and assist with research based on your settings. It never files anything in court or sends notices without your explicit approval. You decide how much autonomy you want to give each agent.",
  },
  {
    category: "Agents",
    question: "How accurate is the legal AI for Indian law?",
    answer:
      "Our agents are trained on Indian statutes (BNS, BNSS, IPC, CrPC), Supreme Court judgments, High Court precedents, and legal commentaries. The system cites sources for every claim and improves over time. If something is unclear or ambiguous, it will flag it for your review instead of making an uncertain claim.",
  },
  {
    category: "Data & Security",
    question: "Is my legal data safe and confidential?",
    answer:
      "Yes, your data is fully secure, encrypted, and only accessible to you and your team. We use bank-grade security measures and strict confidentiality protocols. We never share your case details or client information with third parties.",
  },
  {
    category: "Data & Security",
    question: "Does this work for Indian law specifically?",
    answer:
      "Yes, LawAI is purpose-built for Indian law. Our agents understand the new criminal laws (BNS, BNSS), RERA, Consumer Protection Act, Family Court procedures, and all major Indian legal frameworks. The system references Indian case law and jurisdiction-specific rules.",
  },
  {
    category: "Pricing",
    question: "Are there any hidden charges?",
    answer:
      "No, there are no hidden fees. You only pay for your plan — everything from research to document drafting is included. No surprise charges for additional case analyses or agent usage.",
  },
  {
    category: "Pricing",
    question: "Can I try it before paying?",
    answer:
      "Yes, you can try LawAI for free and experience how the agents research, draft, and analyze before making any payment. Most users start with a free case analysis to see the value firsthand.",
  },
  {
    category: "Integration",
    question: "Can I connect this with my existing legal tools?",
    answer:
      "Yes, LawAI works with popular legal research platforms, document management systems, and calendar tools. You can also connect your own case management system if needed via our API.",
  },
  {
    category: "Support",
    question: "What if I need help with a complex legal matter?",
    answer:
      "Our support team includes legal tech experts who understand both the platform and Indian legal practice. Whether you need help setting up a workflow or interpreting an AI-generated strategy, we're always available to assist you.",
  },
];

/* ─── FaqSection Component ────────────────────────────────────────────────── */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number): void => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden py-24">

      {/* Decorative blobs */}
      <div
        className="pointer-events-none absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20"
        style={{ background: "var(--color-primary-200)" }}
      />
      <div
        className="pointer-events-none absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl opacity-20"
        style={{ background: "var(--color-primary-300)" }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ background: "var(--color-primary-600)" }}
          >
            <HelpCircle className="w-8 h-8 text-white" />
          </div>

          <h2
            className="text-4xl font-bold mb-4 block"
            style={{ color: "var(--text-primary)" }}
          >
            Frequently Asked Questions
          </h2>

          <p
            className="text-xl max-w-2xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Everything you need to know about how our AI legal agents help you research, draft, and win cases more efficiently.
          </p>
        </div>

        {/* ── FAQ Items ── */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: "var(--bg-primary)",
                  border: isOpen
                    ? "1px solid var(--color-primary-300)"
                    : "1px solid var(--border-light)",
                  boxShadow: isOpen
                    ? "0 4px 24px rgba(0,102,204,0.10)"
                    : "0 1px 6px rgba(0,60,120,0.05)",
                }}
              >
                {/* Question button */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 md:p-6 lg:p-8 flex items-start justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">

                      {/* Number bubble */}
                      <span
                        className="flex items-center justify-center min-w-8 min-h-8 w-8 h-8 rounded-full text-sm font-bold transition-all duration-300 flex-shrink-0"
                        style={{
                          backgroundColor: isOpen
                            ? "var(--color-primary-600)"
                            : "var(--color-primary-100)",
                          color: isOpen
                            ? "#ffffff"
                            : "var(--color-primary-600)",
                        }}
                      >
                        {index + 1}
                      </span>

                      {/* Category tag */}
                      <span
                        className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-full flex-shrink-0"
                        style={{
                          background: isOpen
                            ? "var(--color-primary-100)"
                            : "var(--color-primary-50)",
                          color: "var(--color-primary-600)",
                        }}
                      >
                        {faq.category}
                      </span>
                    </div>

                    <h3
                      className="text-sm md:text-base lg:text-lg font-bold transition-colors duration-300 mt-2 pl-11"
                      style={{
                        color: isOpen
                          ? "var(--color-primary-600)"
                          : "var(--text-primary)",
                      }}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  {/* Chevron */}
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 mt-1"
                    style={{
                      backgroundColor: isOpen
                        ? "var(--color-primary-100)"
                        : "var(--bg-tertiary, #f0f6ff)",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown
                      className="w-5 h-5"
                      style={{
                        color: isOpen
                          ? "var(--color-primary-600)"
                          : "var(--text-secondary)",
                      }}
                    />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: isOpen ? "480px" : "0",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="px-6 md:px-8 pb-6 md:pb-8">
                    <div
                      className="pl-6 pt-2 border-l-4 ml-11"
                      style={{ borderColor: "var(--color-primary-200)" }}
                    >
                      <p
                        className="leading-relaxed text-base md:text-lg"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── CTA strip ── */}
        <div
          className="mt-12 text-center rounded-2xl p-8 md:p-10 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary-700), var(--color-primary-600), var(--color-primary-500))",
            boxShadow: "0 8px 40px rgba(0,102,204,0.25)",
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative">
            {/* Pinging badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
              <span className="relative inline-flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-70" />
                <span className="relative rounded-full bg-white w-2 h-2" />
              </span>
              We usually reply within a few hours
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Still have questions?
            </h3>

            <p className="text-white/80 mb-6 text-lg">
              Our legal tech experts are here to help you understand everything — whether you want a quick demo or need clarity on a specific practice area.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                className="bg-white font-bold px-8 py-3 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-sm"
                style={{ color: "var(--color-primary-600)" }}
              >
                Contact Us
              </button>
              <button
                type="button"
                className="bg-white/10 border border-white/25 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 text-sm"
              >
                Book a Free Demo
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}