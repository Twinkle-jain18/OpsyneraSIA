import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, Mail, ShieldCheck, Search, Globe, Zap, MapPin, BarChart2, Building2, Landmark, Monitor, Layers, Briefcase } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import OpsyneraLogo from './OpsyneraLogo';
import { services } from '../data/services';
import { industries } from '../data/industries';

const serviceIcons = {
  'strategic-risk-advisory': ShieldCheck,
  'due-diligence': Search,
  'osint-research': Globe,
  'cyber-digital-risk': Zap,
  'field-verification': MapPin,
  'corporate-intelligence': BarChart2,
};

const industryIcons = {
  Building2, Landmark, Monitor, Layers, Briefcase,
};

export default function Navbar({ onLogoClick, splashDone = true, isReload = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [industriesDropdown, setIndustriesDropdown] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(71);
  const location = useLocation();

  const headerRef = useRef(null);
  const navRef = useRef(null);
  const servicesTimeoutRef = useRef(null);
  const industriesTimeoutRef = useRef(null);
  const servicesHoverOpenAtRef = useRef(0);
  const industriesHoverOpenAtRef = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [scrolled]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesDropdown(false);
        setIndustriesDropdown(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setServicesDropdown(false);
        setIndustriesDropdown(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileIndustriesOpen(false);
    setServicesDropdown(false);
    setIndustriesDropdown(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleServicesEnter = () => {
    clearTimeout(servicesTimeoutRef.current);
    if (!servicesDropdown) servicesHoverOpenAtRef.current = Date.now();
    setServicesDropdown(true);
  };
  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => setServicesDropdown(false), 150);
  };

  const handleIndustriesEnter = () => {
    clearTimeout(industriesTimeoutRef.current);
    if (!industriesDropdown) industriesHoverOpenAtRef.current = Date.now();
    setIndustriesDropdown(true);
  };
  const handleIndustriesLeave = () => {
    industriesTimeoutRef.current = setTimeout(() => setIndustriesDropdown(false), 150);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(7,26,61,0.06)] border-b border-slate-200/80 py-3' : 'border-b border-slate-100 py-3.5 sm:py-4'
        }`}
        role="banner"
      >
        <div className="site-container flex items-center justify-between gap-2">
          
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="min-w-0 flex-shrink"
            aria-label="Opsynera Strategic Intelligence Advisory"
            onClick={() => onLogoClick?.()}
          >
            <OpsyneraLogo
              size={38}
              idPrefix="nav"
              hideForSplash={!splashDone}
              isReload={isReload}
            />
          </Link>

          {/* Right Navigation & Action Container */}
          <div ref={navRef} className="hidden md:flex items-center gap-3.5 lg:gap-8 flex-shrink-0">
            <nav className="flex items-center gap-3.5 lg:gap-7 text-[13px] lg:text-[13.5px] font-semibold text-[#071A3D]" aria-label="Main Navigation">
            {/* Home */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1.5 transition-colors ${
                  isActive ? 'text-[#071A3D] font-bold' : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#C49A6C] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* About */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative py-1.5 transition-colors ${
                  isActive ? 'text-[#071A3D] font-bold' : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  About
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#C49A6C] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Services with Dropdown */}
            <div
              className="relative flex items-center"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `py-2 pr-1 transition-colors ${
                    isActive || location.pathname.startsWith('/services')
                      ? 'text-[#071A3D] font-bold'
                      : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                  }`
                }
              >
                Services
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Services menu"
                aria-expanded={servicesDropdown}
                onClick={() => {
                  if (servicesDropdown && Date.now() - servicesHoverOpenAtRef.current < 250) {
                    return;
                  }
                  setServicesDropdown((v) => !v);
                  setIndustriesDropdown(false);
                }}
                className="p-1.5 -mr-1 text-[#071A3D]/80 hover:text-[#071A3D] cursor-pointer"
              >
                <ChevronDown size={13} className={`transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-[#C49A6C]' : ''}`} />
              </button>

              <AnimatePresence>
                {servicesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full -left-12 lg:-left-20 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-[0_16px_40px_rgba(7,26,61,0.14)] border border-slate-100 p-3 z-50"
                  >
                    <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#C49A6C] px-3 py-1.5 border-b border-slate-100 mb-1">
                      Our Advisory Services
                    </div>
                    {services.map((s) => {
                      const Icon = serviceIcons[s.id] || ShieldCheck;
                      return (
                        <Link
                          key={s.id}
                          to={`/services#${s.slug}`}
                          onClick={() => {
                            setServicesDropdown(false);
                            window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: s.slug } }));
                          }}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-md bg-[#071A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C49A6C] transition-colors mt-0.5">
                            <Icon size={14} className="text-[#C49A6C] group-hover:text-[#071A3D] transition-colors" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#071A3D] group-hover:text-[#071A3D] leading-tight">
                              {s.title}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {s.shortDesc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries with Dropdown */}
            <div
              className="relative flex items-center"
              onMouseEnter={handleIndustriesEnter}
              onMouseLeave={handleIndustriesLeave}
            >
              <NavLink
                to="/industries"
                className={({ isActive }) =>
                  `py-2 pr-1 transition-colors ${
                    isActive || location.pathname.startsWith('/industries')
                      ? 'text-[#071A3D] font-bold'
                      : 'text-[#071A3D]/80 hover:text-[#071A3D]'
                  }`
                }
              >
                Industries
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Industries menu"
                aria-expanded={industriesDropdown}
                onClick={() => {
                  if (industriesDropdown && Date.now() - industriesHoverOpenAtRef.current < 250) {
                    return;
                  }
                  setIndustriesDropdown((v) => !v);
                  setServicesDropdown(false);
                }}
                className="p-1.5 -mr-1 text-[#071A3D]/80 hover:text-[#071A3D] cursor-pointer"
              >
                <ChevronDown size={13} className={`transition-transform duration-200 ${industriesDropdown ? 'rotate-180 text-[#C49A6C]' : ''}`} />
              </button>

              <AnimatePresence>
                {industriesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 lg:-left-20 lg:right-auto w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-[0_16px_40px_rgba(7,26,61,0.14)] border border-slate-100 p-3 z-50"
                  >
                    <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#C49A6C] px-3 py-1.5 border-b border-slate-100 mb-1">
                      Sectors We Serve
                    </div>
                    {industries.map((ind) => {
                      const Icon = industryIcons[ind.icon] || Building2;
                      return (
                        <Link
                          key={ind.id}
                          to={`/industries#${ind.id}`}
                          onClick={() => {
                            setIndustriesDropdown(false);
                            window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: ind.id } }));
                          }}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-md bg-[#071A3D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C49A6C] transition-colors mt-0.5">
                            <Icon size={14} className="text-[#C49A6C] group-hover:text-[#071A3D] transition-colors" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#071A3D] group-hover:text-[#071A3D] leading-tight">
                              {ind.title}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {ind.description}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

            {/* Get in Touch Button */}
            <Link
              to="/contact"
              className="btn-gold text-xs px-4 lg:px-5 py-2 min-h-[38px] flex items-center gap-1.5 shadow-xs flex-shrink-0"
            >
              <Mail size={13} />
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="md:hidden w-11 h-11 flex items-center justify-center -mr-1.5 text-[#071A3D] hover:bg-slate-100 rounded-lg transition-colors flex-shrink-0"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            style={{ paddingTop: `${headerHeight}px` }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white border-b border-slate-200 px-5 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] flex flex-col gap-1.5 shadow-2xl overflow-y-auto"
              style={{ maxHeight: `calc(100dvh - ${headerHeight}px)` }}
              onClick={(e) => e.stopPropagation()}
            >
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-base font-bold py-3 min-h-[44px] border-b border-slate-100 flex items-center justify-between ${
                    isActive ? 'text-[#C49A6C]' : 'text-[#071A3D]'
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-base font-bold py-3 min-h-[44px] border-b border-slate-100 flex items-center justify-between ${
                    isActive ? 'text-[#C49A6C]' : 'text-[#071A3D]'
                  }`
                }
              >
                About Us
              </NavLink>

              {/* Services Accordion */}
              <div className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <NavLink
                    to="/services"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex-1 text-base font-bold py-3 min-h-[44px] flex items-center ${
                        isActive || location.pathname.startsWith('/services') ? 'text-[#C49A6C]' : 'text-[#071A3D]'
                      }`
                    }
                  >
                    Services
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Expand Services"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="w-11 h-11 flex items-center justify-center text-[#071A3D]/70 hover:text-[#071A3D] rounded-lg"
                  >
                    <ChevronDown size={18} className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#C49A6C]' : ''}`} />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div className="pb-3 pl-2 flex flex-col gap-1">
                    {services.map((s) => (
                      <Link
                        key={s.id}
                        to={`/services#${s.slug}`}
                        onClick={() => {
                          setMobileOpen(false);
                          window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: s.slug } }));
                        }}
                        className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#071A3D]/85 hover:bg-slate-50 flex items-center justify-between gap-2 min-h-[44px]"
                      >
                        <span>{s.title}</span>
                        <ArrowRight size={13} className="text-[#C49A6C] flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries Accordion */}
              <div className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <NavLink
                    to="/industries"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex-1 text-base font-bold py-3 min-h-[44px] flex items-center ${
                        isActive || location.pathname.startsWith('/industries') ? 'text-[#C49A6C]' : 'text-[#071A3D]'
                      }`
                    }
                  >
                    Industries Served
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Expand Industries"
                    aria-expanded={mobileIndustriesOpen}
                    onClick={() => setMobileIndustriesOpen((v) => !v)}
                    className="w-11 h-11 flex items-center justify-center text-[#071A3D]/70 hover:text-[#071A3D] rounded-lg"
                  >
                    <ChevronDown size={18} className={`transition-transform duration-200 ${mobileIndustriesOpen ? 'rotate-180 text-[#C49A6C]' : ''}`} />
                  </button>
                </div>
                {mobileIndustriesOpen && (
                  <div className="pb-3 pl-2 flex flex-col gap-1">
                    {industries.map((ind) => (
                      <Link
                        key={ind.id}
                        to={`/industries#${ind.id}`}
                        onClick={() => {
                          setMobileOpen(false);
                          window.dispatchEvent(new CustomEvent('hash-nav', { detail: { id: ind.id } }));
                        }}
                        className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#071A3D]/85 hover:bg-slate-50 flex items-center justify-between gap-2 min-h-[44px]"
                      >
                        <span>{ind.title}</span>
                        <ArrowRight size={13} className="text-[#C49A6C] flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold justify-center w-full py-3 flex items-center gap-2"
                >
                  <Mail size={16} />
                  Get in Touch
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
