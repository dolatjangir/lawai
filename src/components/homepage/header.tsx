"use client"
import {useState,useRef,useEffect} from 'react'
import { 
  ChevronDown,
  Sparkles,
  Play,
  Image,
  HelpCircle,
  MessageSquareCode,
  GraduationCap,
  PlayCircle,
  BookOpen,
  Cloud,
  Database,
  PieChart,
  Target,
  Layers,
  Workflow,
  LineChart,
  Users,
  Clock,
  Zap,
  BarChart3,
  Shield,
  Star,
  Headphones,
  ArrowRight,
  Menu,
  X,
  Scale,
  Gavel,
  FileText,
  Search,
  ShieldCheck,
  Briefcase,
  Landmark,
  BookMarked,
  FileCheck,
  AlertTriangle,
  MessageSquare
 } from 'lucide-react';

import Link from 'next/link'

interface NavItem {
  label: string;
  href: string;
  hasDropdown: boolean;
  dropdownContent?: {
    title: string;
    description: string;
    sections: {
      title: string;
      items: {
        icon: React.ReactNode;
        title: string;
        description: string;
        href: string;
        badge?: string;
      }[];
    }[];
    footer?: {
      text: string;
      link: string;
      href: string;
    };
  };
}

const navItems: NavItem[] = [
   {
    label: "AI Agents",
    href: "#ai-agents",
    hasDropdown: true,
    dropdownContent: {
     title: "Legal AI Agents",
      description: "Specialized AI agents trained on Indian law to automate your legal practice",
      sections: [
        {
          title: "Core Legal",
          items: [
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335520/img-1_nz99v7.png" className="max-w-16 max-h-16" />,
              title: "Indian Legal Research Agent",
              description: "The brain of your LawAI — researches statutes, precedents, and legal opinions instantly.",
              href: "/ai-agents/Indian-Legal-Research-Agent"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335520/img-2_l1xdll.png" className="max-w-16 max-h-16" />,
              title: "Contract & Agreement Agent",
              description: "Drafts, reviews, and validates contracts with clause-level precision.",
              href: "/ai-agents/Contract-&-Agreement-Agent",
              badge: "AI"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335520/img-3_scja92.png" className="max-w-16 max-h-16" />,
              title: "Indian Criminal Law Agent",
              description: "Navigate BNS, BNSS, and criminal procedure with AI-powered case strategy.",
              href: "/ai-agents/Indian-Criminal-Law-Agent"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335521/img-4_damgxf.png" className="max-w-16 max-h-16" />,
              title: "Property & Land Law Agent",
              description: "Resolve title disputes, RERA compliance, and land acquisiton queries.",
              href: "/ai-agents/Property-&-Land-Law-Agent"
            },
             {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335553/img-555_kabvyd.png" className="max-w-16 max-h-16" />,
              title: "Family Law Agent",
              description: "Handle divorce, custody, inheritance, and domestic matters sensitively.",
              href: "/ai-agents/family-law-agent",
              badge: "AI"
            },
          ]
        },
        {
          title: "Specialized Practice",
          items: [
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335521/img-6_mky5rb.png" className="max-w-16 max-h-16" />,
              title: "Consumer Law Agent",
              description: "Empower clients to fight defective products and service fraud under CPA.",
              href: "/ai-agents/Consumer-Law-Agent"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335523/img-7_xjwzbl.png" className="max-w-16 max-h-16" />,
              title: "Business & Corporate Law Agent",
              description: "Company formation, compliance, and governance for B2B legal teams.",
              href: "/ai-agents/Business-&-Corporate-Law-Agent"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335552/img-8_twulvb.png" className="max-w-16 max-h-16" />,
              title: "Employment & Labour Law Agent",
              description: "Draft employment contracts and resolve industrial disputes efficiently.",
              href: "/ai-agents/Employment-&-Labour-Law-Agent"
            },
             {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335553/img-9_i1wlut.png" className="max-w-16 max-h-16" />,
              title: "Legal Notice & Document Agent",
              description: "Generate demand notices, affidavits, and legal drafts in minutes.",
              href: "/ai-agents/Legal-Notice-&-Document-Agent"
            },
            {
              icon: <img src="https://res.cloudinary.com/djipgt6vc/image/upload/v1774335553/img-10_ajsusz.png" className="max-w-16 max-h-16 rounded-xl" />,
              title: "Case Analysis & Court Strategy Agent",
              description: "Analyze facts, predict outcomes, and build winning court strategies.",
              href: "/ai-agents/Case-Analysis-&-Court-Strategy-Agent"
            },
          ]
        }
      ],
      footer: {
        text: "Explore all legal AI capabilities",
        link: "Explore →",
        href: "/explore-ai-agents"
      }
    }
  },
  {
    label: "Features",
    href: "#features",
    hasDropdown: true,
    dropdownContent: {
      title: "Legal Platform Features",
      description: "Everything you need to run a modern legal practice with AI",
      sections: [
        {
          title: "Legal AI Core",
          items: [
            {
              icon: <Scale className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "AI Legal Research",
              description: "Search statutes, case law, and legal opinions in seconds, not hours.",
              href: "/features/ai-legal-research"
            },
            {
              icon: <FileText className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Smart Contract Analysis",
              description: "Identify risks, missing clauses, and compliance gaps automatically.",
              href: "/features/smart-contract-analysis",
              badge: "AI"
            },
            {
              icon: <Landmark className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Case Law Intelligence",
              description: "Find relevant precedents with AI-powered semantic case matching.",
              href: "/features/case-law-intelligence"
            }
          ]
        },
        {
          title: "Practice Operations",
          items: [
            {
              icon: <FileCheck className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Document Automation",
              description: "Generate petitions, contracts, and notices from smart templates.",
              href: "/features/document-automation"
            },
            {
              icon: <BarChart3 className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Legal Analytics",
              description: "Track case outcomes, client acquisition, and practice performance.",
              href: "/features/legal-analytics"
            },
            {
              icon: <ShieldCheck className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Compliance Tracking",
              description: "Monitor regulatory changes and deadline alerts across jurisdictions.",
              href: "/features/compliance-tracking"
            }
          ]
        }
      ],
      footer: {
        text: "See all platform features",
        link: "Explore →",
        href: "/explore-features"
      }
    }
  },
 {
  label: "Solutions",
  href: "#solutions",
  hasDropdown: true,
  dropdownContent: {
    title: "AI-Powered Legal Solutions",
    description: "End-to-end legal automation for every practice area",
    sections: [
      {
        title: "Practice Areas",
        items: [
          {
            icon: <Gavel className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Litigation Support",
            description: "Extract facts, predict outcomes, and manage court deadlines automatically.",
            href: "/solutions/litigation-support"
          },
          {
            icon: <Briefcase className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Corporate Legal",
            description: "Due diligence, contract lifecycle, and board governance automation.",
            href: "/solutions/corporate-legal"
          },
          {
            icon: <Landmark className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Property & Real Estate Law",
            description: "Title verification, RERA compliance, and dispute resolution workflows.",
            href: "/solutions/property-law-practice"
          }
        ]
      },
      {
        title: "Legal Operations",
        items: [
          {
            icon: <Users className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Client Intake Automation",
            description: "Smart forms, conflict checks, and lead qualification for law firms.",
            href: "/solutions/client-intake-automation"
          },
          {
            icon: <FileText className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Legal Document Drafting",
            description: "Automated templates with jurisdiction-specific customization.",
            href: "/solutions/legal-document-drafting"
          },
          {
            icon: <AlertTriangle className="w-5 h-5 text-[var(--color-primary-600)]" />,
            title: "Regulatory Compliance",
            description: "Track BCI, RBI, SEBI, and state bar regulatory changes.",
            href: "/solutions/regulatory-compliance"
          }
        ]
      }
    ],
    footer: {
      text: "Not sure which solution fits your practice?",
      link: "Talk to Legal Expert →",
      href: "/talk-to-expert"
    }
  }
},

  {
    label: "Resources",
    href: "#resources",
    hasDropdown: true,
    dropdownContent: {
      title: "Grow with LawAI",
      description: "Resources to help your legal practice succeed",
      sections: [
        {
          title: "Learn",
          items: [
            {
              icon: <BookOpen className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "How-It-Works",
              description: "Step-by-step guides to automate your legal workflows.",
              href: "/resources/howitworks"
            },
            {
              icon: <Landmark className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "About Us",
              description: "Our mission to democratize legal access across India.",
              href: "/resources/about-us"
            },
             {
              icon: <HelpCircle className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Help Center",
              description: "FAQs, troubleshooting, and platform documentation.",
              href: "/resources/help-center"
            },
          
          ]
        },
        {
          title: "Connect",
          items: [
         
            {
              icon: <MessageSquare className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Community",
              description: "Join legal tech conversations with fellow practitioners.",
              href: "/resources/community"
            },
            {
              icon: <Headphones className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Contact Us",
              description: "24/7 expert assistance for your legal queries.",
              href: "/contact-us"
            },
              {
              icon: <Star className="w-5 h-5 text-[var(--color-primary-600)]" />,
              title: "Pricing",
              description: "Transparent plans for solo lawyers and large firms.",
              href: "/resources/pricing"
            },
       
           
          ]
        }
      ],
      footer: {
        text: "Need personalized legal tech advice?",
        link: "Book a Demo →",
        href: "/book-demo"
      }
    }
  },
   {
      label: "Pricing",
      href: "/pricing",
       hasDropdown: false,
    },
    {
      label: "Contact",
      href: "/contact-us",
       hasDropdown: false,
    }
];

function Header() {
     const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
     const [isVisible, setIsVisible] = useState(false);
     const [scrolled, setScrolled] = useState(false);
      const [isMenuOpen, setIsMenuOpen] = useState(false);
     const timeoutRef = useRef<NodeJS.Timeout | null>(null);
     const [openMobileItem, setOpenMobileItem] = useState<string | null>(null);

const toggleMobileItem = (label: string) => {
  setOpenMobileItem(prev => (prev === label ? null : label));
};

     
           const handleMouseEnter = (label: string) => {
         if (timeoutRef.current) {
           clearTimeout(timeoutRef.current);
         }
         setActiveDropdown(label);
         setIsVisible(true);
       };
     
       const handleMouseLeave = () => {
         timeoutRef.current = setTimeout(() => {
           setIsVisible(false);
           setTimeout(() => setActiveDropdown(null), 200);
         }, 150);
       };
     
       const activeItem = navItems.find(item => item.label === activeDropdown);
        useEffect(() => {
           const handleScroll = () => setScrolled(window.scrollY > 20);
           window.addEventListener('scroll', handleScroll);
           return () => window.removeEventListener('scroll', handleScroll);
         }, []);
  return (
   <div className=''>
  {/* Navigation */}
  <nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[var(--duration-normal)]  ${
      scrolled
        ? "bg-[var(--bg-primary)]/80 backdrop-blur-xl shadow-sm"
        : "bg-[var(--bg-primary)]"
    }`}
  >
    <div className="mx-auto px-[var(--space-4)] sm:px-[var(--space-2)] lg:px-[var(--space-4)]">
      <div className="flex justify-between items-center h-18">
        <div className="flex items-center gap-[var(--space-2)]">
          <div
            className="rounded-[var(--radius-xl)] bg-[var(--gradient-primary)] flex items-center justify-center shadow-lg"
            style={{
              boxShadow: "0 10px 15px -3px var(--color-primary-600)/25",
            }}
          >
           <Link href="/">  <img width={250} height={200} src="/assets/lawai-logo.png" alt="LawAI" /></Link>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
             onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.label)}
onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
            >
              {item.hasDropdown ? (
  <button
    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      activeDropdown === item.label
        ? "text-[var(--color-primary-600)] bg-[var(--color-primary-50)]"
        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
    }`}
  >
    {item.label}
    <ChevronDown
      className={`w-4 h-4 transition-transform duration-200 ${
        activeDropdown === item.label ? "rotate-180" : ""
      }`}
    />
  </button>
) : (
  <Link
    href={item.href}
    className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition"
  >
    {item.label}
  </Link>
)}

              {/* Mega Menu Dropdown */}

              {activeDropdown === item.label && item.dropdownContent && (
               <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[720px] transition-all duration-200 ease-out 
               ${ isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none" }`}>

                  <div className="bg-[var(--bg-primary)] rounded-2xl shadow-2xl border border-[var(--border-light)] overflow-hidden">
                    {/* Header */}
                    <div className="bg-[var(--bg-secondary)] px-6 py-4 border-b border-[var(--border-light)]">
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {item.dropdownContent.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        {item.dropdownContent.description}
                      </p>
                    </div>
                    {/* Content Grid */}
                    <div className="p-6 grid grid-cols-2 gap-8">
                      {item.dropdownContent.sections.map((section, idx) => (
                        <div key={idx} className="space-y-3">
                          <h4 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
                          {section.title}
                          </h4>

                          <div className="space-y-1">
                            {section.items.map((subItem, subIdx) => (
                              <Link
                                key={subIdx}
                                href={subItem.href}
                                className="group flex items-start gap-5 p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
                              >
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)] flex items-center justify-center group-hover:bg-[var(--color-primary-100)] transition-colors">
                                  {subItem.icon}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--color-primary-600)] transition-colors">
                                      {subItem.title}
                                    </span>

                                    {subItem.badge && (
                                      <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-[var(--color-primary-100)] text-[var(--color-primary-700)] rounded-full">
                                        {subItem.badge}
                                      </span>
                                    )}
                                  </div>

                                  <p className="text-xs text-[var(--text-tertiary)] mt-0.5 line-clamp-1">
                                    {subItem.description}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    {item.dropdownContent.footer && (
                      <div className="bg-[var(--bg-secondary)] px-6 py-3 border-t border-[var(--border-light)] flex items-center justify-between">
                        <span className="text-sm text-[var(--text-secondary)]">
                          {item.dropdownContent.footer.text}
                        </span>

                        <Link
                          href={item.dropdownContent.footer.href}
                          className="text-sm font-medium text-[var(--color-primary-600)] hover:text-[var(--color-primary-700)] flex items-center gap-1 group"
                        >
                          {item.dropdownContent.footer.link}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-[var(--space-4)]">
          <Link href="/login">
          <button className="text-[var(--text-secondary)] hover:text-[var(--color-primary-600)] font-medium transition-colors duration-[var(--duration-fast)]">
            Log in
          </button></Link>
          <Link href="/start-free-trial">
          <button
            className="px-[var(--space-6)] py-[var(--space-2)] bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] text-[var(--text-inverse)] font-semibold rounded-lg transition-all duration-[var(--duration-fast)] shadow-lg hover:shadow-xl"
            style={{
              boxShadow: "0 10px 15px -3px var(--color-primary-600)/25",
            }}
          >
          Start Free Trial
          </button></Link>
        </div>

        <button
          className="md:hidden p-2 text-[var(--text-secondary)]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>
    </div>
{/* humburger */}
{/* Overlay */}
<div
  onClick={() => setIsMenuOpen(false)}
  className={`
    fixed inset-0 bg-black/50 backdrop-blur-sm z-10
    transition-opacity duration-300
    ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
  `}
/>
  
 <div
  className={`
    md:hidden
    bg-[var(--color-primary-50)]
    border-t border-[var(--border-light)]
    absolute top-0 right-0 w-full  max-h-[100vh] overflow-y-auto
    transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
    transform z-20
    ${isMenuOpen
      ? "opacity-100 translate-x-0 pointer-events-auto"
      : "opacity-0 translate-x-full pointer-events-none"}
  `}
>
  <div className='flex justify-between items-center'>
 <Link href="/">  <img width={200} height={200} className='p-2' src="/assets/lawai-logo.png" alt="LawAI" /></Link>
 <div onClick={() => {setIsMenuOpen(!isMenuOpen)
  setOpenMobileItem(null)}
 } className={`  w-fit absolute p-1 right-2 shadow-xl rounded-md bg-[var(--color-primary-100)] ${isMenuOpen ? 'block' : 'hidden'}`}> <X className="w-6 h-6 text-[var(--color-primary-800)]" /></div></div>
   {/* Mobile Navigation */}
<div className="px-[var(--space-4)] py-[var(--space-6)] space-y-6">
  {navItems.map((item) => (
    <div key={item.label} className="space-y-3">
      
      {/* Check if item has dropdown */}
      {item.hasDropdown ? (
        <>
          {/* Dropdown Item - Toggle on click */}
          <button
            onClick={() => toggleMobileItem(item.label)}
            className="w-full flex justify-between items-center text-sm font-semibold text-[var(--text-primary)] py-2"
          >
            {item.label}
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openMobileItem === item.label ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Content */}
          {openMobileItem === item.label && (
            <>
              {item.dropdownContent?.sections.map((section, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-xs uppercase tracking-wide text-[var(--text-tertiary)]">
                    {section.title}
                  </div>
                  {section.items.map((subItem, subIdx) => (
                    <Link
                      key={subIdx}
                      href={subItem.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-start gap-5 p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[var(--color-primary-50)] text-[var(--color-primary-600)] flex items-center justify-center">
                        {subItem.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[var(--text-primary)]">
                            {subItem.title}
                          </span>
                          {subItem.badge && (
                            <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-[var(--color-primary-100)] text-[var(--color-primary-700)] rounded-full">
                              {subItem.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[var(--text-tertiary)]">
                          {subItem.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </>
          )}
        </>
      ) : (
        /* No Dropdown - Direct Link */
        <Link
          href={item.href}
          onClick={() => setIsMenuOpen(false)}
          className="block w-full text-sm font-semibold text-[var(--text-primary)] py-2 hover:text-[var(--color-primary-600)] transition-colors"
        >
          {item.label}
        </Link>
      )}
    </div>
  ))}

  {/* Sticky Bottom Auth Buttons */}
  <div className='sticky bottom-0 bg-[var(--color-primary-50)] border-t border-neutral-50 pt-4'>
    <Link href="/login">
      <button className="w-full py-[var(--space-3)] text-[var(--text-secondary)] font-medium">
        Log in
      </button>
    </Link>
    <Link href="/start-free-trial">
      <button className="w-full py-[var(--space-3)] bg-[var(--color-primary-600)] text-[var(--text-inverse)] font-semibold rounded-[var(--radius-xl)] mt-2">
        Start Free Trial
      </button>
    </Link>
  </div>
</div>
  </div>


  </nav>
</div>

  )
}

export default Header