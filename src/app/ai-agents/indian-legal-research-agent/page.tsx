"use client";

import Image from "next/image";
import Link from "next/link";

export default function LawSetuLanding() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
     

      {/* ========== HERO ========== */}
  <section className="relative overflow-hidden bg-white">
  {/* Colored top background (covers ~58% of height) */}
  <div className="absolute inset-x-0 top-0 h-[64%] bg-gradient-to-br from-[var(--color-primary-700)] via-[var(--color-primary-600)] to-[var(--color-secondary-800)]" />

  <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
    {/* Left content */}
    <div className="text-white pt-16 sm:pt-32">
      <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        MEET OUR INDIAN LEGAL
        <br />
        RESEARCH AGENT
      </h1>
      <p className="mt-4 text-lg font-medium text-white/90">
        Your Gateway to Comprehension and Precise
        <br />
        Indian Law Insights
      </p>
      <p className="mt-14 max-w-md text-md leading-relaxed font-bold text-black/80 ">
        Lorem ipsum profesionet sit next, senscetatur, India, lover traveled
        tructure and overall levery and delated modisited research insights.
      </p>
      <Link
        href="#learn-more"
        className="mt-8 inline-flex items-center rounded-full bg-[var(--color-secondary-600)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--color-secondary-700)]"
      >
        LEARN MORE
      </Link>
    </div>

    {/* Right image – positioned so lower part sits on white */}
    <div className="relative flex justify-center lg:justify-end">
      <div className="relative w-full max-w-lg translate-y-6 lg:translate-y-10">
        <Image
          src="/hero-right-img.png"   // ← use the exact image you just uploaded
          alt="Indian Legal Research Agent illustration"
          width={620}
          height={500}
          className="h-auto w-full object-contain drop-shadow-xl"
          priority
        />
      </div>
    </div>
  </div>
</section>

      {/* ========== KEY CAPABILITIES ========== */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-slate-900">KEY CAPABILITIES</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-50)]">
              <svg className="h-7 w-7 text-[var(--color-primary-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18c-2.5 2-4 5-4 9s1.5 7 4 9m0-18c2.5 2 4 5 4 9s-1.5 7-4 9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8" />
              </svg>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
              SUPREME COURT & HIGH
              <br />
              COURT CASE LAW
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Analyse policial profections and judgments across India.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-50)]">
              <svg className="h-7 w-7 text-[var(--color-primary-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h15M4.5 12h15m-15 5.25h15" />
              </svg>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
              CENTRAL & STATE
              <br />
              LEGISLATION
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Track laws, rotes, amendments, and notifications.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-50)]">
              <svg className="h-7 w-7 text-[var(--color-primary-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
              LEGAL SUMMARIES &
              <br />
              MEMORANDA
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Generate coneles merenories and detailed research papers.
            </p>
          </div>
        </div>
      </section>

      {/* ========== BENEFITS + AGENT CARDS ========== */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">BENEFITS</h2>

        {/* Tabs */}
        <div className="mb-10 flex flex-wrap gap-8 border-b border-slate-200 text-sm font-semibold">
          <button className="relative pb-3 text-slate-900">
            EFFICIENT RESEARCH
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[var(--color-primary-600)]" />
          </button>
          <button className="pb-3 text-slate-400 hover:text-slate-600">ACCURACY & RELIABILITY</button>
          <button className="pb-3 text-slate-400 hover:text-slate-600">UPDATED RESOURCE</button>
        </div>

        {/* Agent cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Highlighted card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] p-5 text-white shadow-lg">
            <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
              0-6
            </span>
            <div className="mt-6">
              <h3 className="text-sm font-bold leading-snug">
                1. INDIAN LEGAL
                <br />
                RESEARCH AGENT
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80">
                Vishaliacxoclure-temte and deccamies entigente.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <button className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
                  VIEW MORE
                </button>
                <svg className="h-5 w-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              3. CORPORATE LAW
              <br />
              AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              non-judicial proccedents and judgments endlaw Inis.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 11.25h6M9 15.75h6" />
              </svg>
            </div>
          </div>

          {/* Card 5 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              5. TAXATION AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Lorem ipsum proclomens and judgsants eaita ineis.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
              </svg>
            </div>
          </div>

          {/* Card 7 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              7. TAXATION AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              horem.ipsum.goussmirenits and didnkante reslicy wans.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
          </div>

          {/* Card 5 (second row) */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              5. CORPORATE
              <br />
              AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Ankcyz-adiholt pwontsars and judgments anai-India.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18c-2.5 2-4 5-4 9s1.5 7 4 9m0-18c2.5 2 4 5 4 9s-1.5 7-4 9" />
              </svg>
            </div>
          </div>

          {/* Card 6 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              6. TRRENITEE
              <br />
              RESOURCE
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              loowen realthiiet svontaws and jurigments asreia Indie.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
          </div>

          {/* Card 7 (second) */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              7. TAXATION
              <br />
              AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              lorem oolirent pwontaams and ddotfiet/ar aukans Indis.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
          </div>

          {/* Card 9 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              9. LAW LEGAL
              <br />
              RESEARCH AGENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              lorem aenwi amasaaooss and dupaite/ taraaite nagers.
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary-600)]">
                VIEW MORE
              </button>
              <svg className="h-5 w-5 text-[var(--color-primary-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Visit Website button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/"
            className="rounded-full bg-[var(--color-primary-600)] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--color-primary-700)]"
          >
            VISIT WEBSITE
          </Link>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-slate-100 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[var(--color-primary-600)]">
              About
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-primary-600)]">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-[var(--color-primary-600)]">
              Privacy
            </Link>
          </div>
          <p>© Copyright LawSetu 2024. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}