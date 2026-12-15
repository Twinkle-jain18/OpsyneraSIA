import { Link } from 'react-router-dom';
import OpsyneraLogo from './OpsyneraLogo';
import { companyInfo } from '../data/companyInfo';
import { ShieldCheck, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#020817] text-white border-t border-slate-700/80" role="contentinfo">
      
      {/* Main Footer Container */}
      <div className="site-container pt-10 sm:pt-12 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1fr_0.95fr] gap-x-4 sm:gap-x-6 gap-y-7 lg:gap-6">
          
          {/* Row 1 (Mobile) / Col 1 (Desktop): Brand & Identity — no left divider */}
          <div className="col-span-2 lg:col-span-1 flex flex-col justify-between min-w-0">
            <div>
              <Link to="/" className="inline-block max-w-full mb-3 sm:mb-4" aria-label="Opsynera Home">
                <OpsyneraLogo dark={true} size={34} />
              </Link>
              <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed mb-4 sm:mb-5">
                Opsynera helps organisations assess risks, evaluate information, and make informed strategic decisions through structured intelligence advisory and research.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#C49A6C] flex-shrink-0" />
              <span>Advisory &amp; Intelligence Practice</span>
            </div>
          </div>

          {/* Row 2 Left (Mobile) / Col 2 (Desktop): Navigation Links */}
          <div className="lg:border-l lg:border-white/30 lg:pl-5 min-w-0">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C49A6C] mb-2.5 sm:mb-3.5">
              Navigation
            </h4>
            <ul className="space-y-0.5 text-[11.5px] sm:text-xs text-slate-300 font-medium leading-snug">
              <li>
                <Link to="/" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">About Opsynera</Link>
              </li>
              <li>
                <Link to="/services" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">Key Services</Link>
              </li>
              <li>
                <Link to="/industries" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">Industries Served</Link>
              </li>
              <li>
                <Link to="/contact" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">Contact &amp; Inquiries</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors">Privacy &amp; Confidentiality Notice</Link>
              </li>
            </ul>
          </div>

          {/* Row 2 Right (Mobile) / Col 3 (Desktop): Specialized Services */}
          <div className="border-l border-white/30 pl-3.5 sm:pl-5 min-w-0">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C49A6C] mb-2.5 sm:mb-3.5">
              Our Services
            </h4>
            <ul className="space-y-0.5 text-[11.5px] sm:text-xs text-slate-300 font-medium leading-snug">
              <li>
                <Link
                  to="/services#strategic-risk-advisory"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'strategic-risk-advisory' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  Strategic Risk Advisory
                </Link>
              </li>
              <li>
                <Link
                  to="/services#due-diligence"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'due-diligence' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  Due Diligence &amp; Background
                </Link>
              </li>
              <li>
                <Link
                  to="/services#osint-research"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'osint-research' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  OSINT &amp; Intelligence Research
                </Link>
              </li>
              <li>
                <Link
                  to="/services#cyber-digital-risk"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'cyber-digital-risk' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  Cyber &amp; Digital Risk Advisory
                </Link>
              </li>
              <li>
                <Link
                  to="/services#field-verification"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'field-verification' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  Field Verification &amp; Ground
                </Link>
              </li>
              <li>
                <Link
                  to="/services#corporate-intelligence"
                  onClick={() => window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: 'corporate-intelligence' } }))}
                  className="inline-flex items-center py-0.5 hover:text-[#C49A6C] transition-colors"
                >
                  Corporate Intelligence Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Row 3 (Mobile) / Col 4 (Desktop): Confidentiality & Inquiries */}
          <div className="col-span-2 lg:col-span-1 rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 lg:rounded-none lg:border-0 lg:border-l lg:border-white/30 lg:bg-transparent lg:p-0 lg:pl-5 lg:flex-col lg:items-stretch lg:justify-between min-w-0">
            <div className="min-w-0">
              <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C49A6C] mb-2 sm:mb-3 lg:mb-4">
                Engagement &amp; Discretion
              </h4>
              <p className="text-xs text-slate-300 lg:text-slate-400 leading-relaxed mb-0 lg:mb-4">
                All client engagements are governed by strict confidentiality protocols and authorized compliance parameters.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-gold text-xs px-5 py-2.5 w-full sm:w-auto lg:w-full justify-center flex items-center gap-1.5 font-bold flex-shrink-0"
            >
              Initiate Inquiry <ArrowRight size={13} className="flex-shrink-0" />
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Compact Dev Info Bar */}
      <div className="border-t border-slate-800/80 bg-[#010511]">
        <div className="site-container py-4 sm:py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-xs text-slate-400">
          <div className="contents sm:block sm:min-w-0 sm:text-left">
            <a
              href="mailto:opsynerastatintadvisory@gmail.com"
              className="order-1 inline-flex items-center justify-center sm:justify-start gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-200 hover:text-[#C49A6C] transition-colors sm:mb-1 max-w-full break-all sm:break-normal"
            >
              <Mail size={12} className="text-[#C49A6C] flex-shrink-0" />
              <span>opsynerastatintadvisory@gmail.com</span>
            </a>
            <p className="order-3 text-[10.5px] sm:text-[11.5px] text-slate-400 leading-snug text-center sm:text-left">
              &copy; {year} Opsynera – Strategic Intelligence Advisory. All Rights Reserved.
            </p>
          </div>

          <div className="order-2 sm:order-none flex flex-col items-center gap-1 text-center flex-shrink-0">
            <span className="font-serif italic text-[11.5px] sm:text-xs font-normal tracking-wide text-slate-300/90 leading-none">
              Designed and Developed By
            </span>
            <a
              href="https://vironix-omega.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-manrope inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#0B2450] via-[#102E63] to-[#0B2450] border border-[#C49A6C]/50 text-[11px] font-extrabold tracking-[0.12em] uppercase text-white shadow-[0_2px_12px_rgba(196,154,108,0.18)] hover:border-[#C49A6C] hover:text-[#C49A6C] hover:shadow-[0_2px_16px_rgba(196,154,108,0.3)] transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A6C]" aria-hidden="true" />
              <span>Vironix</span>
            </a>
            <div className="font-manrope flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-slate-200 font-semibold tracking-wide leading-tight whitespace-nowrap">
              <span>Twinkle T</span>
              <span className="text-[#C49A6C]" aria-hidden="true">•</span>
              <a
                href="https://shivanandvn.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-0.5 px-0.5 hover:text-[#C49A6C] transition-colors"
              >
                Shivanand VN
              </a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
