import React from 'react';
import { 
  Search, 
  BookOpen, 
  Scale, 
  Sparkles, 
  Filter, 
  Quote, 
  FolderOpen, 
  Database, 
  Link2, 
  Bell, 
  Share2, 
  Gavel, 
  BookText, 
  Building2, 
  FileText, 
  ShieldCheck, 
  Headphones,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,

  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';

export default function LawSetuLandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] font-sans text-[var(--text-primary)]">


      {/* --- Hero Section --- */}
      <section className="relative overflow-hidden bg-[var(--bg-secondary)] pb-10 pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 bg-[var(--color-primary-100)] border border-[var(--color-primary-200)] w-fit p-2 rounded-2xl text-[var(--color-primary-600)]">
                <Sparkles size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">AI Powered Legal Research</span>
              </div>
              
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                Indian Legal <br />
                Research <span className="text-[var(--color-primary-600)]">Agent</span>
              </h1>
              
              <p className="max-w-lg text-lg text-[var(--text-secondary)]">
                Your intelligent legal research partner for Indian laws, judgments, acts, rules and more. Get accurate, relevant and up-to-date legal insights within seconds.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  'Search Indian Laws, Acts, Rules & Regulations',
                  'Find Case Laws & Judgments Instantly',
                  'Analyze with AI for Better Insights',
                  'Save Time. Do Smarter Legal Research.'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-[var(--text-secondary)]">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-600)]">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 pt-2">
                <button className="flex items-center gap-2 rounded-lg bg-[var(--color-primary-600)] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[var(--color-primary-600)]/30 transition-transform hover:scale-105">
                  Start Legal Research <ArrowRight size={16} />
                </button>
                <button className="flex items-center gap-2 rounded-lg border border-[var(--border-medium)] bg-white px-6 py-3 text-sm font-bold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)]">
                  Book a Demo <Calendar size={16} />
                </button>
              </div>
            </div>

            {/* Right Content (Cards + Image) */}
            <div className="relative">
              {/* Floating Cards */}
              <div className="absolute -left-4 top-10 z-10  hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
               
               <div className="flex items-center gap-3 p-2">
                 <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <BookOpen size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Laws & Acts</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Access Bare Acts, Rules, Regulations & Notifications.</p>
                </div>
                </div>
              </div>

              <div className="absolute -right-4 top-0 z-10 hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
                <div className="flex items-center gap-3 p-2">
                <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-secondary-50)] text-[var(--color-secondary-600)]">
                  <Filter size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Advanced Filters</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Filter by court, date, citation, bench, keywords & more.</p>
              </div>
              </div>
              </div>

              <div className="absolute -left-12 bottom-42 z-10 hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
               <div className="flex items-center gap-3 p-2">
                <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Scale size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Case Law Search</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Search judgments from Supreme Court, High Courts & Tribunals.</p>
             </div>
             </div>
              </div>

              <div className="absolute -right-12 bottom-50 z-10 hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
                <div className="flex items-center gap-3 p-2">
                <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-secondary-50)] text-[var(--color-secondary-600)]">
                  <Quote size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Citations & Precedents</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Find relevant precedents and cited judgments instantly.</p>
              </div>
              </div>
              </div>

              <div className="absolute -bottom-2 -left-16 z-10 hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
                <div className="flex items-center gap-3 p-2">
                <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                  <Sparkles size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">AI Summaries</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Get AI-powered summaries of complex judgments & legal texts.</p>
             </div>
             </div>
              </div>

              <div className="absolute -bottom-4 -right-18 z-10 hidden w-48 rounded-xl bg-white  shadow-xl shadow-black/5 lg:block">
                 <div className="flex items-center gap-3 p-2">
                <div className="mb-2 flex min-h-12 min-w-12 items-center justify-center rounded-lg bg-[var(--color-secondary-50)] text-[var(--color-secondary-600)]">
                  <FolderOpen size={24} />
                </div>
                <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Save & Organize</h3>
                <p className="text-xs text-[var(--text-tertiary)]">Save research, create folders & access anytime.</p>
              </div>
              </div>
              </div>

              {/* Hero Image */}
              <div className="relative mx-auto w-full max-w-md lg:max-w-full">
                <img 
                  src="/hero-robo-with-book-and-search-image.png" 
                  alt="AI Legal Research Robot" 
                  className="relative z-0 mx-auto h-auto w-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mx-auto mt-4 max-w-3xl">
            <div className="flex items-center overflow-hidden rounded-full border border-[var(--border-medium)] bg-white shadow-lg shadow-black/5">
              <Search className="ml-5 h-5 w-5 text-[var(--text-tertiary)]" />
              <input 
                type="text" 
                placeholder="Search any law, act, case, judgment, rule or keyword..." 
                className="flex-1 bg-transparent px-4 py-4 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
              />
              <button className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-600)] text-white transition-transform hover:scale-105">
                <Search size={18} />
              </button>
            </div>
            
            {/* Quick Tags */}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {['IPC Section 302', 'Right to Privacy Judgment', 'RERA Act 2016', 'Cheque Bounce Cases', 'Property Law'].map((tag) => (
                <span key={tag} className="cursor-pointer rounded-full border border-[var(--border-medium)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--color-primary-600)] hover:text-[var(--color-primary-600)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 text-center flex flex-col items-center">
            <div className="mb-2 border border-[var(--color-primary-600)] w-fit rounded-2xl p-2 bg-[var(--color-primary-100)]  flex items-center justify-center gap-2 text-[var(--color-primary-600)]">
              <Sparkles size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">Powerful Capabilities</span>
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Everything You Need for <span className="text-[var(--color-primary-600)]">Powerful Legal Research</span> 
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Database, title: 'Comprehensive Database', desc: 'Access Indian Laws, Acts, Rules, Notifications, Circulars, and more in one place.', color: 'text-[var(--color-primary-600)] bg-[var(--color-primary-50)]' },
              { icon: Scale, title: 'Case Law Research', desc: 'Search across Supreme Court, High Courts, NCLT, NCLAT & other tribunals.', color: 'text-[var(--color-secondary-600)] bg-[var(--color-secondary-50)]' },
              { icon: Sparkles, title: 'Advanced AI Insights', desc: 'AI summarizes judgments and highlights key legal principles and points.', color: 'text-[var(--color-primary-600)] bg-[var(--color-primary-50)]' },
              { icon: Link2, title: 'Citation Tracker', desc: 'Find citing and cited judgments, track legal precedents easily.', color: 'text-[var(--color-secondary-600)] bg-[var(--color-secondary-50)]' },
              { icon: Bell, title: 'Keep Updated', desc: 'Stay updated with latest judgments, amendments and legal updates.', color: 'text-[var(--color-primary-600)] bg-[var(--color-primary-50)]' },
              { icon: Share2, title: 'Export & Share', desc: 'Export research in PDF, DOCX or share with your team securely.', color: 'text-[var(--color-secondary-600)] bg-[var(--color-secondary-50)]' },
            ].map((feature, idx) => (
              <div key={idx} className="group rounded-2xl bg-[var(--color-primary-100)]/20 border border-[var(--color-primary-300)]  p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Stats Section --- */}
      <section className="bg-linear-to-l from-[var(--color-secondary-700)] max-w-7xl mx-auto rounded-xl to-[var(--color-primary-600)] py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {[
              { icon: Gavel, val: '2M+', label: 'Judgments' },
              { icon: BookText, val: '500+', label: 'Bare Acts' },
              { icon: Building2, val: '150+', label: 'Tribunals & Courts' },
              { icon: FileText, val: '10K+', label: 'Legal Updates' },
              { icon: ShieldCheck, val: '98.7%', label: 'Accuracy' },
              { icon: Headphones, val: '24/7', label: 'AI Research Assistant' },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-row items-center text-center">
                <stat.icon className="mb-2 h-10 w-10 opacity-40" />
                <div className="ml-2 flex flex-col items-start">
                <div className="text-2xl font-bold sm:text-3xl">{stat.val}</div>
                <div className="text-xs font-medium opacity-80">{stat.label}</div>
              </div></div>
            ))}
          </div>
        </div>
      </section>

      {/* --- How It Works --- */}
      <section className="bg-[var(--bg-secondary)] py-10 my-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-2 flex items-center border border-[var(--color-primary-600]) bg-[var(--color-primary-100)] py-2 px-3 rounded-xl w-fit justify-center gap-2 text-[var(--color-primary-600)]">
              <Sparkles size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">How It Works</span>
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Simple Steps to Get <span className="text-[var(--color-primary-600)]">Legal Answers</span>
            </h2>
          </div>

          <div className="relative grid gap-12 md:grid-cols-4">
            {/* Connecting Line (Desktop) */}
            <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-[var(--border-medium)] md:block">
              <div className="mx-auto h-full w-3/4 bg-[var(--color-primary-200)]"></div>
            </div>

            {[
              { step: '1', icon: Search, title: 'Enter Your Query', desc: 'Type your legal question, keyword, act or case name.' },
              { step: '2', icon: Sparkles, title: 'AI Researches', desc: 'Our AI searches across laws, judgments & legal documents.' },
              { step: '3', icon: FileText, title: 'Analyze & Summarize', desc: 'Get AI summary, key points, citations & legal insights.' },
              { step: '4', icon: ShieldCheck, title: 'Use with Confidence', desc: 'Save, export or share your research easily.' },
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[var(--bg-secondary)] bg-[var(--color-primary-600)] text-white shadow-lg">
                  <item.icon size={24} />
                </div>
                <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Practice Areas --- */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="mb-2 flex items-center justify-center gap-2 border border-[var(--color-primary-600]) bg-[var(--color-primary-100)] py-2 px-3 rounded-xl text-[var(--color-primary-600)]">
              <Sparkles size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">Covers All Major Practice Areas</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
            {[
              { icon: Scale, label: 'Civil Law' },
              { icon: Gavel, label: 'Criminal Law' },
              { icon: Building2, label: 'Corporate Law' },
              { icon: FileText, label: 'Tax Law' },
              { icon: UsersIcon, label: 'Labour Law' },
              { icon: UsersIcon, label: 'Family Law' },
              { icon: Building2, label: 'Property Law' },
              { icon: GridIcon, label: '& More' },
            ].map((area, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 rounded-xl border border-[var(--border-light)] bg-white p-6 transition-all hover:border-[var(--color-primary-300)] hover:shadow-md">
                <area.icon className="h-8 w-8 text-[var(--color-primary-600)]" />
                <span className="text-xs font-bold text-[var(--text-primary)]">{area.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="bg-[var(--bg-secondary)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 text-[var(--color-primary-600)]">
              <Sparkles size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">Trusted by Legal Professionals</span>
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              What Legal Professionals Say
            </h2>
          </div>

          <div className="relative">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { 
                  text: "LawSetu Legal Research Agent saves me hours of research every day. The AI summaries and judgment insights are extremely accurate.", 
                  name: "Adv. Rohan Mehta", 
                  role: "High Court, Delhi",
                  color: "text-[var(--color-primary-600)]"
                },
                { 
                  text: "The most comprehensive and reliable legal research platform for Indian law. Highly recommended for every lawyer.", 
                  name: "Adv. Neha Sharma", 
                  role: "Supreme Court, New Delhi",
                  color: "text-[var(--color-secondary-600)]"
                },
                { 
                  text: "Excellent tool for case law research and keeping up with legal updates. Very user-friendly and insightful.", 
                  name: "Adv. Amit Verma", 
                  role: "Corporate Lawyer, Mumbai",
                  color: "text-[var(--color-primary-600)]"
                },
              ].map((t, idx) => (
                <div key={idx} className="relative rounded-2xl bg-white p-8 shadow-sm">
                  <Quote className={`absolute right-8 top-8 h-8 w-8 opacity-10 ${t.color}`} />
                  <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} alt={t.name} className="h-full w-full" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">{t.name}</div>
                      <div className="text-xs text-[var(--text-tertiary)]">{t.role}</div>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-1">
                    {[1,2,3,4,5].map(s => <div key={s} className="h-2 w-2 rounded-full bg-yellow-400" />)}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Arrows */}
            <button className="absolute -left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-medium)] bg-white text-[var(--text-secondary)] shadow-sm lg:flex">
              <ChevronLeft size={20} />
            </button>
            <button className="absolute -right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-medium)] bg-white text-[var(--text-secondary)] shadow-sm lg:flex">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="mx-4 mb-10 sm:mx-6 lg:mx-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-linear-to-l from-[var(--color-secondary-700)] to-[var(--color-primary-500)] p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="flex items-start gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Sparkles size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Smarter Research. Better Arguments. Stronger Cases.</h2>
                <p className="mt-2 text-[var(--color-primary-100)]">Unlock the power of AI for accurate, fast and reliable legal research.</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-4">
              <button className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[var(--color-primary-700)] transition-transform hover:scale-105">
                Start Legal Research
              </button>
              <button className="rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// Helper Icons not in main lucide import set
function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function GridIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}