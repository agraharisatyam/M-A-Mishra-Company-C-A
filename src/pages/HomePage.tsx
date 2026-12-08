import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Calculator,
  Scale,
  TrendingUp,
  Bot,
  ArrowRight,
  Building2,
  BookOpen,
  Lock,
  Sparkles,
  Eye,
  Target,
  Lightbulb,
} from 'lucide-react';
import { servicePillars } from '../data/servicesData';
import { industrySectors } from '../data/industriesData';
import { blogPosts } from '../data/blogsData';

interface HomePageProps {
  onOpenAi: () => void;
}

const iconMap = {
  ShieldCheck,
  Calculator,
  Scale,
  TrendingUp,
};

export default function HomePage({ onOpenAi }: HomePageProps) {
  const [quickEnquirySent, setQuickEnquirySent] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['4%', '96%']);
  const dotTop = useTransform(scrollYProgress, [0, 1], ['4%', '96%']);
  const journeyBg = useTransform(scrollYProgress, [0, 0.45, 1], ['#FFFFFF', '#172B45', '#172B45']);
  const journeyHeadingColor = useTransform(scrollYProgress, [0, 0.45, 1], ['#172B45', '#FFFFFF', '#FFFFFF']);
  const journeyTextColor = useTransform(scrollYProgress, [0, 0.45, 1], ['#64748B', '#E7EBF0', '#E7EBF0']);

  return (
    <div className="overflow-hidden bg-[#F4F5F7]">
      {/* Hero Section */}
      <section className="relative border-b border-[#E7EBF0] bg-[#172B45] py-20 sm:py-28 text-[#FFFFFF] overflow-hidden">
        <img
          src="/images/hero-banner.jpg"
          alt="M A Mishra & Company Chartered Accountants Advisory Boardroom"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#172B45]/90 via-[#172B45]/60 to-[#172B45]/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B69A72]/40 bg-[#263445] px-3.5 py-1.5 text-xs font-semibold text-[#B69A72]">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Chartered Accountancy Digital Ecosystem
            </div>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-6xl">
              Precision Advisory.{' '}
              <span className="text-[#B69A72]">
                Intelligent Assurance.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#E7EBF0]/90">
              M A Mishra &amp; Company integrates deep Chartered Accountancy expertise with
              AI-assisted regulatory intelligence, sector-specific insights, and secure client
              collaboration.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B69A72] px-6 py-3.5 text-sm font-bold text-[#172B45] shadow-lg transition hover:bg-[#c8ae87]"
              >
                Explore Practice Areas
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={onOpenAi}
                className="inline-flex items-center gap-2 rounded-xl border border-[#B69A72]/40 bg-[#263445] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#172B45] cursor-pointer"
              >
                <Bot className="h-4 w-4 text-[#B69A72]" />
                Launch AI Assistant
              </button>
            </div>
          </motion.div>

          {/* Ecosystem Pillars Bar */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: '26+ Specialized Services', desc: 'Audit, Tax, Corporate & Financial' },
              { icon: Building2, title: '10 Industry Verticals', desc: 'Sector-specific regulatory depth' },
              { icon: BookOpen, title: 'Knowledge Intelligence', desc: 'Direct Tax, GST, MCA & Ind AS' },
              { icon: Lock, title: 'Encrypted Client Portal', desc: 'Document exchange & tracking' },
            ].map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#B69A72]/25 bg-[#263445]/75 p-5 backdrop-blur-sm"
              >
                <stat.icon className="h-6 w-6 text-[#B69A72]" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#FFFFFF]">{stat.title}</h3>
                <p className="mt-1 text-xs text-[#E7EBF0]/80">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial About Us Section */}
      <section className="border-b border-[#E7EBF0] bg-[#FFFFFF] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Visual Collage */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="flex flex-col justify-center">
                <div className="overflow-hidden rounded-2xl border border-[#E7EBF0] bg-[#F4F5F7] shadow-sm">
                  <img
                    src="/images/hero-banner.jpg"
                    alt="M A Mishra & Company Leadership & Advisory"
                    className="h-72 w-full object-cover object-left"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-[#E7EBF0] bg-[#172B45] p-6 text-[#FFFFFF] shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#B69A72]">
                    AI-Enabled Practice
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-snug">
                    Technology-Driven Assurance &amp; Regulatory Precision
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E7EBF0] bg-[#F4F5F7] p-6 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
                    ICAI Compliant
                  </p>
                  <p className="mt-2 font-display text-base font-semibold text-[#172B45]">
                    Built on integrity, independence, and international consulting standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
                &raquo; ABOUT M A MISHRA &amp; COMPANY
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#172B45] sm:text-4xl">
                Modern Chartered Accountancy.{' '}
                <span className="text-[#7B3038]">Built for the AI Era.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                M A Mishra &amp; Company is a technology-forward Chartered Accountancy firm
                delivering Audit &amp; Assurance, Taxation, Corporate &amp; Regulatory Advisory, and
                Business Intelligence to growing enterprises and multinational groups.
              </p>

              {/* Key Metrics Row */}
              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3.5 rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-4">
                  <span className="font-display text-3xl font-extrabold text-[#172B45]">26+</span>
                  <span className="text-xs font-medium leading-tight text-[#64748B]">
                    Specialized<br />Service Modules
                  </span>
                </div>
                <div className="flex items-center gap-3.5 rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-4">
                  <span className="font-display text-3xl font-extrabold text-[#172B45]">10+</span>
                  <span className="text-xs font-medium leading-tight text-[#64748B]">
                    Industry<br />Verticals Served
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#64748B]">
                Our digital ecosystem pairs seasoned Chartered Accountants with AI-assisted
                compliance workflows, sector-specific insights, and a secure client portal.
              </p>

              <div className="mt-7">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#172B45] px-6 py-3 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#263445]"
                >
                  Explore Our Firm &amp; Services
                  <ArrowRight className="h-4 w-4 text-[#B69A72]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Service Pillars - Asymmetric Editorial Index */}
      <section className="border-b border-[#263445] bg-[#172B45] py-24 text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B69A72]">
                &raquo; PRACTICE ARCHITECTURE
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl">
                Four Pillars of Financial &amp; Regulatory Precision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#E7EBF0]/85">
                Each practice pillar is structured around specialized statutory frameworks,
                technology-assisted workflows, and sector-specific partner oversight.
              </p>
              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B69A72] px-5 py-3 text-xs font-bold text-[#172B45] transition hover:bg-[#c8ae87]"
                >
                  Explore All 26 Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Numbered Editorial Strips */}
            <div className="space-y-4 lg:col-span-8">
              {servicePillars.map((pillar, idx) => {
                const Icon = iconMap[pillar.iconName];
                return (
                  <Link
                    key={pillar.id}
                    to="/services"
                    className="group flex flex-col justify-between gap-5 rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#B69A72] hover:shadow-md sm:flex-row sm:items-center sm:p-7"
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-display text-3xl font-extrabold text-[#B69A72]/70 transition group-hover:text-[#172B45]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[#7B3038]" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7B3038]">
                            {pillar.subtitle}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#172B45]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#64748B]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 self-end rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-4 py-2 text-xs font-bold text-[#172B45] transition group-hover:bg-[#172B45] group-hover:text-[#FFFFFF] sm:self-center">
                      <span>{pillar.services.length} Modules</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#B69A72]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Industry Sectors Preview - Full-Window Visual Showcase */}
      <section className="border-t border-[#E7EBF0] bg-[#E7EBF0]/60 py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
                &raquo; SECTOR-SPECIFIC EXPERTISE
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-4xl">
                Industries We Serve
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7B3038] hover:text-[#172B45]"
            >
              Explore all 10 sectors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {industrySectors.map((sector, idx) => (
              <Link
                key={sector.id}
                to="/industries"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] shadow-sm transition hover:-translate-y-1 hover:border-[#B69A72] hover:shadow-xl"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#172B45]">
                  <img
                    src={sector.imageUrl}
                    alt={sector.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B45]/80 via-[#172B45]/20 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-lg bg-[#172B45]/90 px-2.5 py-1 text-[11px] font-bold text-[#B69A72] backdrop-blur-xs">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-[#172B45] group-hover:text-[#7B3038] transition">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      {sector.tagline}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#7B3038]">
                    View Sector <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Client Engagement & Enquiry Section */}
      <section className="border-t border-[#263445] bg-gradient-to-br from-[#172B45] via-[#263445] to-[#7B3038]/90 py-20 text-[#FFFFFF]">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 rounded-3xl border border-[#B69A72]/30 bg-[#172B45]/40 p-8 shadow-2xl backdrop-blur-sm lg:grid-cols-12 lg:p-14">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B69A72]">
                &raquo; CLIENT ENGAGEMENT DESK
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl">
                Initiate a Confidential Practice Inquiry
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#E7EBF0]/85">
                Connect directly with our Chartered Accountancy practice leads for statutory audits,
                taxation, corporate structuring, or AI-enabled advisory.
              </p>

              <div className="mt-8 grid gap-6 border-t border-[#B69A72]/25 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#B69A72]">
                    Practice Headquarters
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E7EBF0]/80">
                    M A Mishra &amp; Company<br />
                    Chartered Accountants, India
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#B69A72]">
                    Direct Engagement
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E7EBF0]/80">
                    advisory@mamishra.co<br />
                    Mon – Sat • 10:00 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Enquiry Form */}
            <div className="rounded-2xl border border-[#E7EBF0] border-t-4 border-t-[#B69A72] bg-[#FFFFFF] p-6 shadow-xl sm:p-8 lg:col-span-7">
              {quickEnquirySent ? (
                <div className="py-10 text-center">
                  <h3 className="font-display text-xl font-bold text-[#172B45]">
                    Inquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">
                    Your request has been routed to the relevant practice team.
                  </p>
                  <button
                    onClick={() => setQuickEnquirySent(false)}
                    className="mt-6 rounded-xl bg-[#172B45] px-5 py-2.5 text-xs font-bold text-[#FFFFFF] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setQuickEnquirySent(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="font-display text-xl font-bold text-[#172B45]">
                    Request a Partner Callback
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Work Email"
                      className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Contact Number"
                      className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
                    />
                    <select className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#263445] focus:border-[#172B45] focus:outline-none">
                      <option>Audit &amp; Assurance</option>
                      <option>Direct &amp; Indirect Tax</option>
                      <option>Corporate &amp; Regulatory</option>
                      <option>Business &amp; Financial Advisory</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Briefly describe your requirement or regulatory timeline..."
                    className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#172B45] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#263445] cursor-pointer"
                  >
                    Submit Confidential Inquiry
                    <ArrowRight className="h-4 w-4 text-[#B69A72]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Our Journey - Full-Window Showcase */}
      <section className="border-t border-[#E7EBF0] bg-[#FFFFFF] py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
          {/* Vision & Mission Cards with Center Brand Identity */}
          <div className="relative grid items-stretch gap-8 lg:grid-cols-11">
            {/* Vision Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#E7EBF0] bg-[#172B45] text-[#FFFFFF] shadow-lg lg:col-span-5">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                  alt="M A Mishra & Company Vision"
                  className="h-full w-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172B45] via-[#172B45]/60 to-transparent" />
                <div className="absolute bottom-4 left-7 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B69A72] text-[#172B45] shadow-md">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF]">
                    Our Vision
                  </h3>
                </div>
              </div>
              <div className="relative p-7 pt-4">
                <ul className="relative z-10 space-y-3 text-sm text-[#E7EBF0]/90">
                  <li>• Trusted AI-Enabled CA Partner</li>
                  <li>• International Consulting Standards</li>
                  <li>• Proactive Regulatory Intelligence</li>
                  <li>• Transparent Governance &amp; Assurance</li>
                  <li>• Future-Ready Digital Ecosystem</li>
                </ul>
                {/* Detailed Duotone Lightbulb Illustration */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute right-3 bottom-2 h-44 w-44 opacity-35"
                  fill="none"
                >
                  <circle cx="60" cy="52" r="34" fill="#B69A72" fillOpacity="0.25" />
                  <path
                    d="M60 20C43.431 20 30 33.431 30 50C30 60.4 35.3 69.6 43.4 74.9C45.2 76.1 46.5 78.1 46.8 80.3L47.5 85H72.5L73.2 80.3C73.5 78.1 74.8 76.1 76.6 74.9C84.7 69.6 90 60.4 90 50C90 33.431 76.569 20 60 20Z"
                    fill="#B69A72"
                  />
                  <rect x="49" y="89" width="22" height="5" rx="2.5" fill="#B69A72" fillOpacity="0.8" />
                  <rect x="52" y="97" width="16" height="5" rx="2.5" fill="#B69A72" fillOpacity="0.6" />
                  <path d="M53 56V72M60 50V72M67 56V72" stroke="#172B45" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M60 8V14M26 24L31 29M94 24L89 29M16 50H22M98 50H104" stroke="#B69A72" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Center Brand Identity Badge */}
            <div className="flex flex-col items-center justify-center py-4 text-center lg:col-span-1">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[#B69A72] bg-[#172B45] font-display text-3xl font-extrabold text-[#FFFFFF] shadow-xl">
                MA
              </div>
              <p className="mt-4 font-display text-sm font-extrabold uppercase tracking-wider text-[#172B45]">
                M A Mishra &amp; Co.
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#7B3038]">
                Chartered Accountants
              </p>
            </div>

            {/* Mission Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#E7EBF0] bg-[#7B3038] text-[#FFFFFF] shadow-lg lg:col-span-5">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80"
                  alt="M A Mishra & Company Mission"
                  className="h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#7B3038] via-[#7B3038]/60 to-transparent" />
                <div className="absolute bottom-4 left-7 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#7B3038] shadow-md">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF]">
                    Our Mission
                  </h3>
                </div>
              </div>
              <div className="relative p-7 pt-4">
                <ul className="relative z-10 space-y-3 text-sm text-[#F4F5F7]/95">
                  <li>• Precision Audit, Tax &amp; Advisory</li>
                  <li>• Sector-Specific Financial Clarity</li>
                  <li>• Intelligent Client Engagement</li>
                  <li>• Encrypted Document &amp; Portal Workflows</li>
                  <li>• Strict ICAI Ethical Compliance</li>
                </ul>
                {/* Detailed Duotone Target & Arrow Illustration */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute right-3 bottom-2 h-44 w-44 opacity-30"
                  fill="none"
                >
                  <circle cx="58" cy="62" r="40" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.5" />
                  <circle cx="58" cy="62" r="28" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.7" />
                  <circle cx="58" cy="62" r="16" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="4" />
                  <circle cx="58" cy="62" r="6" fill="#FFFFFF" />
                  <path d="M96 24L63 57" stroke="#B69A72" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M88 24L96 24L96 32" stroke="#B69A72" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M93 19L98 22L101 27" stroke="#B69A72" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Our Journey - Full-Width Scroll-Animated Section */}
      <motion.section
        style={{ backgroundColor: journeyBg }}
        className="border-t border-[#E7EBF0] py-24"
      >
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
          {/* Our Journey Narrative */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B69A72]">
              &raquo; EVOLUTION &amp; MILESTONES
            </p>
            <motion.h2
              style={{ color: journeyHeadingColor }}
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              OUR JOURNEY
            </motion.h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#B69A72]" />
            <motion.p
              style={{ color: journeyTextColor }}
              className="mt-6 text-sm leading-relaxed sm:text-base"
            >
              M A Mishra &amp; Company began with a clear commitment: to combine deep Chartered
              Accountancy expertise with modern technology. Over the years, we have evolved from
              traditional statutory compliance into a full-scale, AI-enabled CA Digital Ecosystem
              serving enterprises across 10+ industry verticals.
            </motion.p>
          </div>

          {/* Alternating Vertical Timeline */}
          <div ref={timelineRef} className="relative mx-auto mt-16 max-w-4xl">
            {/* Static Background Vertical Line */}
            <div className="absolute left-4 top-0 h-full w-0.5 bg-[#E7EBF0] md:left-1/2 md:-translate-x-1/2" />

            {/* Scroll-Animated Progress Line */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-4 top-0 w-0.5 bg-gradient-to-b from-[#172B45] via-[#7B3038] to-[#B69A72] md:left-1/2 md:-translate-x-1/2"
            />

            {/* Scroll-Animated Traveling Glow Dot */}
            <motion.div
              style={{ top: dotTop }}
              className="pointer-events-none absolute left-4 z-20 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#FFFFFF] bg-[#172B45] shadow-[0_0_18px_5px_rgba(182,154,114,0.85)] ring-2 ring-[#B69A72] md:left-1/2"
            />

            <div className="space-y-10">
              {[
                {
                  period: 'Phase 01 — Foundation',
                  title: 'Core Audit & Taxation Practice',
                  desc: 'Established statutory audit, tax audit, and direct tax advisory with a focus on integrity and precision.',
                },
                {
                  period: 'Phase 02 — Expansion',
                  title: 'GST, Corporate Law & FEMA Advisory',
                  desc: 'Expanded into GST litigation, Companies Act compliance, Ind AS advisory, and cross-border structuring.',
                },
                {
                  period: 'Phase 03 — Sector Depth',
                  title: '10 Specialized Industry Verticals',
                  desc: 'Built dedicated industry frameworks for Manufacturing, Infrastructure, Real Estate, Startups, Healthcare, and IT.',
                },
                {
                  period: 'Phase 04 — AI Digital Ecosystem',
                  title: 'AI-Enabled Advisory & Client Portal',
                  desc: 'Launched intelligent service discovery, regulatory knowledge centre, and encrypted client document exchange.',
                },
              ].map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={item.period}
                    className={`relative flex flex-col md:flex-row ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#FFFFFF] bg-[#172B45] ring-2 ring-[#B69A72] md:left-1/2" />

                    <div
                      className={`ml-12 md:ml-0 md:w-[45%] ${
                        isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                      }`}
                    >
                      <div className="rounded-2xl border border-[#E7EBF0] bg-[#F4F5F7] p-6 shadow-xs transition hover:border-[#B69A72]">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#7B3038]">
                          {item.period}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#172B45]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Our Latest Blogs - Full-Window Editorial Showcase */}
      <section className="border-t border-[#E7EBF0] bg-[#F4F5F7] py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
                &raquo; EDITORIAL INSIGHTS &amp; PUBLICATIONS
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-4xl">
                Our Latest Blogs
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7B3038] hover:text-[#172B45]"
            >
              View All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Featured Editorial Post */}
            <Link
              to="/blogs"
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E7EBF0] bg-[#FFFFFF] shadow-sm transition hover:border-[#B69A72] hover:shadow-xl lg:col-span-6"
            >
              <div className="relative h-72 w-full overflow-hidden bg-[#172B45]">
                <img
                  src={blogPosts[0].imageUrl}
                  alt={blogPosts[0].title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-lg bg-[#172B45]/90 px-3 py-1 text-xs font-bold text-[#B69A72]">
                  {blogPosts[0].category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
                    {blogPosts[0].date} &bull; {blogPosts[0].readTime}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#172B45] group-hover:text-[#7B3038] transition">
                    {blogPosts[0].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {blogPosts[0].excerpt}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7B3038]">
                  Read Featured Article <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>

            {/* Secondary Editorial List */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {blogPosts.slice(1).map((post) => (
                <Link
                  key={post.id}
                  to="/blogs"
                  className="group flex flex-col gap-5 rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-5 shadow-xs transition hover:border-[#B69A72] hover:shadow-md sm:flex-row sm:items-center"
                >
                  <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#172B45] sm:w-40">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7B3038]">
                      <span>{post.category}</span>
                      <span className="text-[#64748B]">&bull; {post.date}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#172B45] group-hover:text-[#7B3038] transition">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="border-t border-[#E7EBF0] bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#B69A72]/40 bg-[#172B45] p-8 text-[#FFFFFF] sm:flex-row sm:items-center sm:p-12 shadow-lg">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
                Need tailored regulatory or audit assistance?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#E7EBF0]/85">
                Use our Intelligent Enquiry system to route your business requirements directly to
                the relevant Chartered Accountancy practice team.
              </p>
            </div>
            <Link
              to="/enquiry"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#B69A72] px-6 py-3.5 text-sm font-bold text-[#172B45] transition hover:bg-[#c8ae87]"
            >
              Start Intelligent Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
