import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Search,
  Globe,
  Zap,
  MapPin,
  Building2,
  Lock,
  LineChart,
  Users,
  Scale,
  Handshake,
  TrendingUp,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import ServiceCard from '../components/ServiceCard';
import RotatingGlobe from '../components/RotatingGlobe';
import HorizontalScrollRow from '../components/HorizontalScrollRow';

const trustIndicators = [
  {
    title: 'Trusted Advisory',
    subtitle: 'With Integrity',
    Icon: ShieldCheck,
  },
  {
    title: 'Data-Driven Insights',
    subtitle: 'for Informed Decisions',
    Icon: TrendingUp,
  },
  {
    title: 'Confidential & Professional',
    subtitle: 'at Every Step',
    Icon: Handshake,
  },
];

const keyServicesNav = [
  {
    id: 'strategic-risk-advisory',
    title: 'Strategic Risk Advisory',
    slug: 'strategic-risk-advisory',
    Icon: ShieldCheck,
  },
  {
    id: 'due-diligence',
    title: 'Due Diligence & Background Intelligence',
    slug: 'due-diligence',
    Icon: Search,
  },
  {
    id: 'osint-research',
    title: 'OSINT & Intelligence Research',
    slug: 'osint-research',
    Icon: Globe,
  },
  {
    id: 'cyber-digital-risk',
    title: 'Cyber & Digital Risk Advisory',
    slug: 'cyber-digital-risk',
    Icon: ShieldAlert,
  },
  {
    id: 'field-verification',
    title: 'Field Verification & Ground Intelligence',
    slug: 'field-verification',
    Icon: MapPin,
  },
  {
    id: 'corporate-intelligence',
    title: 'Corporate Intelligence & Investigative Advisory',
    slug: 'corporate-intelligence',
    Icon: Building2,
  },
];

const coreValues = [
  { name: 'Integrity', Icon: ShieldCheck },
  { name: 'Confidentiality', Icon: Lock },
  { name: 'Analytical Excellence', Icon: LineChart },
  { name: 'Client-Centricity', Icon: Users },
  { name: 'Ethical Responsibility', Icon: Scale },
];

const methodologySteps = [
  { number: '01', title: 'Understand the Requirement', desc: 'Identify core client objectives, strategic priorities, and organizational risk boundaries.' },
  { number: '02', title: 'Define the Scope', desc: 'Establish exact research parameters, authorized channels, deliverables, and timelines.' },
  { number: '03', title: 'Conduct Authorized Research', desc: 'Execute multi-source intelligence gathering and rigorous verification strictly within legal boundaries.' },
  { number: '04', title: 'Analyse Relevant Information', desc: 'Synthesize data through analytical frameworks, cross-reference findings, and extract actionable meaning.' },
  { number: '05', title: 'Deliver Clear Findings', desc: 'Present executive briefings and decision-grade reports designed for high-stakes governance.' },
];

export default function Home() {
  const { services, industries } = useSiteData();
  return (
    <main className="bg-transparent overflow-x-clip">

      {/* ── 1. HERO SECTION ───────────────────────────────── */}
      <section className="relative pt-[104px] md:pt-[84px] lg:pt-[76px] pb-8 lg:pb-10 bg-transparent overflow-x-clip">
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-4 items-center lg:min-h-[520px]">
            
            {/* Left Column: Headline & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Category Pill / Tag */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-2.5 mb-4"
              >
                <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
                <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.2em] text-[#071A3D] uppercase">
                  Strategic Intelligence Advisory
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-[32px] sm:text-5xl lg:text-[54px] xl:text-[58px] font-extrabold text-[#071A3D] leading-[1.12] tracking-tight mb-5"
              >
                Strategic Intelligence for{' '}
                <span className="text-[#C49A6C] inline-block">Better Decisions</span>
              </motion.h1>

              {/* Supporting Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-[15px] sm:text-[16px] text-[#17233D]/80 leading-relaxed max-w-xl mb-7 sm:mb-8"
              >
                Opsynera helps organisations assess risks, identify threats, and unlock strategic insights with confidence — through intelligence advisory, due diligence, and risk intelligence solutions.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10"
              >
                <Link to="/contact" className="btn-gold px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm">
                  Book a Consultation <ArrowRight size={15} />
                </Link>
                <Link to="/services" className="text-xs sm:text-sm font-bold text-[#071A3D] hover:text-[#C49A6C] transition-colors inline-flex items-center gap-1 min-h-[44px] px-1">
                  Explore Services <ChevronRight size={15} />
                </Link>
              </motion.div>

              {/* Three Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32 }}
                className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6"
              >
                {trustIndicators.map((item, idx) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#C49A6C]/40 shadow-sm flex items-center justify-center flex-shrink-0">
                      <item.Icon size={19} className="text-[#C49A6C]" strokeWidth={2} />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[12.5px] font-bold text-[#071A3D]">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                    {idx < trustIndicators.length - 1 && (
                      <div className="hidden md:block w-px h-8 bg-slate-200 ml-3" />
                    )}
                  </div>
                ))}
              </motion.div>

            </div>

            {/* Right Column: 3D Rotating Earth Globe (Package Component) */}
            <div className="lg:col-span-5 relative flex items-center justify-center mt-2 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative w-full max-w-[290px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[520px] aspect-square flex items-center justify-center z-10"
              >
                <RotatingGlobe />
              </motion.div>
            </div>

          </div>
        </div>
      </section>


      {/* ── 2. KEY SERVICES SHOWCASE PANEL ────────────────── */}
      <section className="relative site-container pb-8 lg:pb-10">
        <div className="bg-[#071A3D] rounded-xl sm:rounded-2xl shadow-[0_12px_36px_rgba(7,26,61,0.2)] py-4 px-4 sm:py-4 sm:px-6 lg:py-4 lg:px-7 border-t-2 border-[#C49A6C]/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            
            {/* Left Header Portion */}
            <div className="lg:col-span-3 lg:border-r lg:border-slate-700/60 lg:pr-5">
              <span className="w-5 h-[2px] bg-[#C49A6C] rounded-full inline-block mb-1" />
              <h2 className="text-sm sm:text-base font-extrabold !text-white leading-tight mb-0.5">
                Our Key Services
              </h2>
              <p className="text-[11px] text-slate-300 leading-snug">
                Comprehensive intelligence advisory for a complex world.
              </p>
            </div>

            {/* Right Horizontal Services Arrangement */}
            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-1.5">
              {keyServicesNav.map((service, idx) => {
                const Icon = service.Icon;
                return (
                  <Link
                    key={service.id}
                    to={`/services#${service.slug}`}
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: service.slug } }));
                    }}
                    className={`group flex flex-col items-center justify-center text-center py-2.5 px-2 min-h-[76px] rounded-lg transition-all duration-200 hover:bg-white/5 active:bg-white/10 relative ${
                      idx < keyServicesNav.length - 1 ? 'xl:border-r xl:border-slate-700/40' : ''
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                      <Icon size={18} className="text-[#C49A6C]" strokeWidth={1.8} />
                    </div>
                    <span className="text-[11px] sm:text-[11.5px] font-bold !text-white group-hover:!text-[#C49A6C] leading-tight transition-colors">
                      {service.title}
                    </span>
                  </Link>
                );
              })}
            </div>

          </div>
        </div>
      </section>


      {/* ── 3. ABOUT OPSYNERA SECTION ─────────────────────── */}
      <section className="site-container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: About Narrative */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
              <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#071A3D] uppercase">
                About Opsynera
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071A3D] leading-[1.18] tracking-tight mb-5">
              Bringing Clarity to{' '}
              <span className="text-[#C49A6C]">Complex Situations.</span>
            </h2>

            <p className="text-[15px] sm:text-[16px] text-slate-600 leading-relaxed mb-6">
              Opsynera is a Strategic Intelligence Advisory firm providing research-driven intelligence, risk assessment, and confidential advisory solutions to government bodies, public institutions, businesses, and individuals. Through strategic research, threat analysis, and due diligence, we support informed decision-making while upholding confidentiality, integrity, and professionalism.
            </p>

            <p className="text-[14px] text-slate-500 leading-relaxed mb-8">
              In an environment where information is constantly evolving, our structured research and analytical rigor provide executives and legal counsel with clear, defensible intelligence.
            </p>

            <Link to="/about" className="btn-pill-outline px-6 py-2.5 text-xs font-bold inline-flex items-center gap-2">
              Learn More <ArrowRight size={13} />
            </Link>
          </div>

          {/* Right Column: Our Core Values (5 values horizontally/grid) */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-10">
            <h3 className="text-2xl font-extrabold text-[#071A3D] mb-8">
              Our Core Values
            </h3>

            <div className="flex flex-wrap justify-center items-stretch gap-3 sm:gap-4">
              {coreValues.map((val) => {
                const Icon = val.Icon;
                return (
                  <div
                    key={val.name}
                    className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-4rem)/5)] flex flex-col items-center text-center p-3 rounded-xl border border-slate-100 bg-[#F5F7FA] hover:bg-white hover:border-[#C49A6C] transition-all duration-200 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3 shadow-xs">
                      <Icon size={20} className="text-[#C49A6C]" strokeWidth={2} />
                    </div>
                    <span className="text-xs font-bold text-[#071A3D] leading-tight">
                      {val.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-4 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-3">
              <ShieldCheck size={18} className="text-[#C49A6C] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#071A3D]">Confidentiality Guarantee:</strong> Every advisory engagement is conducted with strict professional discretion and in strict alignment with legal boundaries.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* ── 4. DETAILED SERVICES SHOWCASE ─────────────────── */}
      <section className="bg-[#F5F7FA]/75 backdrop-blur-[2px] py-12 lg:py-16 border-y border-slate-200/70">
        <div className="site-container">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
                <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#071A3D] uppercase">
                  Areas of Expertise
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071A3D] tracking-tight">
                Specialized Intelligence Services
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm md:text-right">
              Tailored scopes of engagement with clear analytical methodologies and actionable reporting.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-stretch gap-3 sm:gap-5 lg:gap-6">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3rem)/3)] flex"
              >
                <ServiceCard service={service} index={i} />
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ── 5. ENGAGEMENT METHODOLOGY ─────────────────────── */}
      <section className="site-container py-8 sm:py-10 lg:py-12">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-7">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#071A3D] uppercase">
              Our Methodology
            </span>
            <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#071A3D] tracking-tight mb-2.5 sm:mb-3">
            A Structured Approach to Every Engagement
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            We follow a transparent, five-phase protocol to guarantee analytical integrity and actionable results.
          </p>
        </div>

        <HorizontalScrollRow variant="light" ariaLabel="Engagement Methodology Phases">
          {methodologySteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="flex-shrink-0 snap-start w-[200px] sm:w-[225px] lg:w-[235px] bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 hover:border-[#C49A6C] hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] sm:text-[11px] font-black tracking-widest text-[#C49A6C] uppercase block mb-1.5 sm:mb-2">
                  Phase {step.number}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-[#071A3D] mb-1 sm:mb-1.5 leading-snug group-hover:text-[#1676C5] transition-colors">
                  {step.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-slate-400 group-hover:text-[#071A3D] transition-colors">
                <span>Step {idx + 1} of 5</span>
                <ChevronRight size={13} className="text-[#C49A6C]" />
              </div>
            </motion.div>
          ))}
        </HorizontalScrollRow>

        <div className="text-center mt-5 sm:mt-6">
          <Link to="/services" className="btn-pill-outline text-xs px-5 py-2 w-full sm:w-auto">
            Explore Full Engagement Protocol →
          </Link>
        </div>
      </section>


      {/* ── 6. INDUSTRIES SERVED & CONFIDENTIAL ENGAGEMENT ──────────────────── */}
      <section className="relative z-10 bg-[#071A3D] text-white py-8 sm:py-10 lg:py-12 overflow-hidden">
        <div className="site-container relative z-10">
          <div className="mb-5 sm:mb-6">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-7 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
              <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#C49A6C] uppercase">
                Sectors We Serve
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Tailored Advisory for Every Industry
            </h2>
          </div>

          <HorizontalScrollRow variant="dark" ariaLabel="Industries We Serve" className="mb-6">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={`/industries#${ind.id}`}
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: ind.id } }));
                }}
                className="flex-shrink-0 snap-start w-[205px] sm:w-[250px] lg:w-[290px] bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 hover:bg-white/10 hover:border-[#C49A6C]/50 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="text-base sm:text-lg font-black text-[#C49A6C] mb-1.5">
                    {ind.number}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white mb-1 leading-snug group-hover:text-[#C49A6C] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed mb-3 line-clamp-3">
                    {ind.description}
                  </p>
                </div>
                <span className="text-[10.5px] sm:text-[11px] font-bold text-[#C49A6C] group-hover:underline inline-flex items-center gap-1 mt-auto">
                  Read Industry Focus <ArrowRight size={12} className="transition-transform group-hover:translate-x-1 flex-shrink-0" />
                </span>
              </Link>
            ))}
          </HorizontalScrollRow>

          {/* Integrated Confidential Engagement CTA */}
          <div className="pt-6 sm:pt-7 border-t border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[3px] bg-[#C49A6C] rounded-full inline-block" />
                <span className="text-[10.5px] font-extrabold tracking-[0.2em] text-[#C49A6C] uppercase">
                  Confidential Engagement
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-2 tracking-tight">
                Need Greater Clarity on a Business Concern?
              </h2>
              <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-xl mb-3">
                Share your requirements with Opsynera and explore how structured intelligence advisory may support your critical decision-making.
              </p>
              <div className="flex items-start sm:items-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={15} className="text-[#C49A6C] flex-shrink-0 mt-0.5 sm:mt-0" />
                <span>All inquiries are held in strict legal and commercial confidentiality.</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link to="/contact" className="btn-gold px-6 py-2.5 text-sm w-full sm:w-auto">
                Book a Consultation <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
